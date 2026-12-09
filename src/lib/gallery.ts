import rawManifest from "@/data/generated-gallery.json";
import type {
  GalleryImage,
  GalleryManifest,
  PhotographyCategory,
  ProjectEntry,
} from "@/types/gallery";

const manifest = rawManifest as GalleryManifest;

export function getAllProjects(): ProjectEntry[] {
  return [...manifest.projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): ProjectEntry[] {
  return getAllProjects().filter((project) => project.featuredOnHome);
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return manifest.projects.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectEntry | undefined {
  const projects = getAllProjects();
  if (projects.length <= 1) return undefined;
  const idx = projects.findIndex((project) => project.slug === currentSlug);
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
}

export function getArchiveImages(category?: PhotographyCategory | "all"): GalleryImage[] {
  if (!category || category === "all") {
    return manifest.archive;
  }
  return manifest.archive.filter((image) => image.category === category);
}

export function getAboutPortrait(): GalleryImage | null {
  return manifest.aboutPortrait;
}
