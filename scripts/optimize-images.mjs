import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "content");
const PROJECTS_DIR = path.join(CONTENT_DIR, "projects");
const ARCHIVE_DIR = path.join(CONTENT_DIR, "archive");
const ABOUT_DIR = path.join(CONTENT_DIR, "about");
const OUTPUT_GALLERY_DIR = path.join(ROOT, "public", "gallery");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "generated-gallery.json");

const MAX_DIMENSION = 2200;
const WEBP_QUALITY = 86;
const SUPPORTED_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tiff"]);
const VALID_CATEGORIES = new Set(["events", "portraits", "street"]);

function isImageFile(filename) {
  return SUPPORTED_EXTS.has(path.extname(filename).toLowerCase());
}

function naturalSort(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

async function exists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

async function processImage({ inputPath, outputRelativePath, id, category, projectSlug, projectTitle }) {
  const outputAbsPath = path.join(OUTPUT_GALLERY_DIR, outputRelativePath);
  await ensureDir(path.dirname(outputAbsPath));

  const pipeline = sharp(inputPath).rotate();
  const resized = pipeline.resize({
    width: MAX_DIMENSION,
    height: MAX_DIMENSION,
    fit: "inside",
    withoutEnlargement: true,
  });

  const { data, info } = await resized
    .webp({ quality: WEBP_QUALITY, effort: 5 })
    .toBuffer({ resolveWithObject: true });

  await fs.writeFile(outputAbsPath, data);

  const blurBuffer = await sharp(data)
    .resize({ width: 20, height: 20, fit: "inside" })
    .webp({ quality: 45 })
    .toBuffer();

  const blurDataURL = `data:image/webp;base64,${blurBuffer.toString("base64")}`;
  const publicSrc = `/gallery/${outputRelativePath.replaceAll("\\", "/")}`;

  return {
    id,
    src: publicSrc,
    width: info.width,
    height: info.height,
    blurDataURL,
    aspectRatio: Number((info.width / info.height).toFixed(4)),
    category,
    ...(projectSlug ? { projectSlug } : {}),
    ...(projectTitle ? { projectTitle } : {}),
  };
}

async function buildAboutPortrait() {
  if (!(await exists(ABOUT_DIR))) return null;
  const entries = (await fs.readdir(ABOUT_DIR)).filter(isImageFile).sort(naturalSort);
  if (entries.length === 0) return null;

  const first = entries[0];
  return processImage({
    inputPath: path.join(ABOUT_DIR, first),
    outputRelativePath: path.join("about", `${path.parse(first).name}.webp`),
    id: "about-portrait",
    category: "portraits",
  });
}

async function buildProjects() {
  if (!(await exists(PROJECTS_DIR))) return { projects: [], projectArchiveImages: [] };

  const dirEntries = await fs.readdir(PROJECTS_DIR, { withFileTypes: true });
  const folders = dirEntries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort(naturalSort);

  const projects = [];
  const projectArchiveImages = [];

  for (const folderName of folders) {
    const folderPath = path.join(PROJECTS_DIR, folderName);
    const metaPath = path.join(folderPath, "project.json");
    if (!(await exists(metaPath))) {
      console.warn(`[optimize] Skipping ${folderName}: missing project.json`);
      continue;
    }

    const rawMeta = JSON.parse(await fs.readFile(metaPath, "utf8"));
    const slug = rawMeta.slug || folderName.replace(/^\d+-/, "");
    const category = VALID_CATEGORIES.has(rawMeta.category) ? rawMeta.category : "street";
    const imageFiles = (await fs.readdir(folderPath)).filter(isImageFile).sort(naturalSort);

    if (imageFiles.length === 0) {
      console.warn(`[optimize] Skipping ${folderName}: no images found`);
      continue;
    }

    const processedImages = [];
    const archivePickSet = new Set(
      Array.isArray(rawMeta.archiveImages) ? rawMeta.archiveImages : []
    );

    for (const file of imageFiles) {
      const stem = path.parse(file).name;
      const galleryImage = await processImage({
        inputPath: path.join(folderPath, file),
        outputRelativePath: path.join("projects", slug, `${stem}.webp`),
        id: `${slug}--${stem}`,
        category,
        projectSlug: slug,
        projectTitle: rawMeta.title || slug,
      });

      processedImages.push({ file, stem, galleryImage });

      if (archivePickSet.has(file) || archivePickSet.has(stem)) {
        projectArchiveImages.push(galleryImage);
      }
    }

    const coverMatch = processedImages.find(
      (item) => item.file === rawMeta.cover || item.stem === rawMeta.cover
    );
    const coverImage = coverMatch ? coverMatch.galleryImage : processedImages[0].galleryImage;

    projects.push({
      slug,
      title: rawMeta.title || slug,
      subtitle: rawMeta.subtitle || "",
      category,
      year: String(rawMeta.year || "2026"),
      featuredOnHome: Boolean(rawMeta.featuredOnHome),
      order: typeof rawMeta.order === "number" ? rawMeta.order : 999,
      homeLayout: rawMeta.homeLayout || "wide",
      cover: coverImage,
      images: processedImages.map((item) => item.galleryImage),
    });
  }

  projects.sort((a, b) => a.order - b.order);
  return { projects, projectArchiveImages };
}

async function buildStandaloneArchive() {
  if (!(await exists(ARCHIVE_DIR))) return [];
  const items = [];

  for (const category of VALID_CATEGORIES) {
    const catDir = path.join(ARCHIVE_DIR, category);
    if (!(await exists(catDir))) continue;

    const files = (await fs.readdir(catDir)).filter(isImageFile).sort(naturalSort);
    for (const file of files) {
      const stem = path.parse(file).name;
      const galleryImage = await processImage({
        inputPath: path.join(catDir, file),
        outputRelativePath: path.join("archive", category, `${stem}.webp`),
        id: `archive-${category}--${stem}`,
        category,
      });
      items.push(galleryImage);
    }
  }

  return items;
}

async function main() {
  await fs.rm(OUTPUT_GALLERY_DIR, { recursive: true, force: true });
  await ensureDir(OUTPUT_GALLERY_DIR);
  await ensureDir(path.dirname(MANIFEST_PATH));

  const aboutPortrait = await buildAboutPortrait();
  const { projects, projectArchiveImages } = await buildProjects();
  const standaloneArchive = await buildStandaloneArchive();

  const archive = [...standaloneArchive, ...projectArchiveImages];

  const manifest = {
    generatedAt: new Date().toISOString(),
    aboutPortrait,
    projects,
    archive,
  };

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");
  console.log(
    `[optimize] Built ${projects.length} projects, ${archive.length} archive frames, aboutPortrait=${Boolean(
      aboutPortrait
    )}`
  );
}

main().catch((err) => {
  console.error("[optimize] Failed to process gallery images:", err);
  process.exit(1);
});
