import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { ProtectedImage } from "@/components/ProtectedImage";
import { siteConfig } from "@/config/site";
import { getArchiveImages, getFeaturedProjects } from "@/lib/gallery";
import { CATEGORY_LABELS, type ProjectEntry } from "@/types/gallery";

function ProjectSpread({
  project,
  index,
}: {
  project: ProjectEntry;
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");
  const cat = CATEGORY_LABELS[project.category];
  const isLeft = project.homeLayout === "editorial-left";
  const isRight = project.homeLayout === "editorial-right";

  if (isLeft || isRight) {
    return (
      <FadeIn>
        <Link
          href={`/works/${project.slug}`}
          className="group grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end md:gap-10"
        >
          <div
            className={`md:col-span-8 ${
              isRight ? "md:order-2 md:col-start-5" : "md:order-1"
            }`}
          >
            <ProtectedImage
              image={project.cover}
              alt={`${project.title} — ${project.subtitle}`}
              sizes="(max-width: 768px) 100vw, 66vw"
              priority={index === 0}
              hoverZoom
            />
          </div>

          <div
            className={`md:col-span-4 space-y-2 pb-1 ${
              isRight ? "md:order-1 md:text-right" : "md:order-2"
            }`}
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              {num} — {cat.en}
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal tracking-[0.04em] text-ink transition-colors group-hover:text-accent">
              {project.title}
            </h2>
            {project.subtitle && (
              <p className="text-xs tracking-[0.14em] uppercase text-ink-muted">
                {project.subtitle}
              </p>
            )}
            <p className="pt-2 text-xs tracking-[0.12em] text-ink-muted">
              {cat.zh} · {project.year}
            </p>
          </div>
        </Link>
      </FadeIn>
    );
  }

  return (
    <FadeIn>
      <Link
        href={`/works/${project.slug}`}
        className={`group block ${
          project.homeLayout === "compact" ? "mx-auto max-w-4xl" : ""
        }`}
      >
        <ProtectedImage
          image={project.cover}
          alt={`${project.title} — ${project.subtitle}`}
          sizes="(max-width: 768px) 100vw, 90vw"
          priority={index === 0}
          hoverZoom
        />
        <div className="mt-4 flex flex-col gap-2 border-b border-hairline/70 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-[11px] tracking-[0.22em] text-ink-muted">
              {num}
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-normal tracking-[0.04em] text-ink transition-colors group-hover:text-accent">
              {project.title}
            </h2>
            {project.subtitle && (
              <span className="w-full sm:w-auto text-xs uppercase tracking-[0.16em] text-ink-muted">
                {project.subtitle}
              </span>
            )}
          </div>
          <span className="text-xs tracking-[0.14em] text-ink-muted">
            {cat.zh} · {project.year}
          </span>
        </div>
      </Link>
    </FadeIn>
  );
}

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const archivePreview = getArchiveImages().slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-6 md:px-10">
      {/* Editorial Opening Statement */}
      <section className="py-16 md:py-28 border-b border-hairline">
        <div className="max-w-3xl space-y-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ink-muted">
            {siteConfig.heroKicker}
          </p>
          <h1 className="font-serif text-3xl/[1.55] sm:text-4xl/[1.5] md:text-[52px]/[1.45] font-normal tracking-[0.02em] text-ink">
            {siteConfig.heroHeadline}
          </h1>
          <p className="max-w-xl text-sm md:text-base leading-relaxed text-ink-muted">
            {siteConfig.heroSubline}
          </p>
          <div className="pt-3 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link
              href="/works"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ink border-b border-ink pb-1 transition-colors hover:text-accent hover:border-accent"
            >
              <span>Explore Works</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
            <Link
              href="/contact"
              className="text-xs tracking-[0.16em] text-ink-muted hover:text-ink transition-colors"
            >
              檔期洽詢與接案聯繫 →
            </Link>
          </div>
        </div>
      </section>

      {/* Curated Magazine Flow */}
      <section
        aria-label="精選攝影系列"
        className="py-16 md:py-24 space-y-20 md:space-y-32"
      >
        {featuredProjects.length === 0 ? (
          <div className="py-16 text-center text-sm text-ink-muted">
            尚未載入精選作品，請於 content/projects 放入照片並執行圖片最佳化腳本。
          </div>
        ) : (
          featuredProjects.map((project, index) => (
            <ProjectSpread key={project.slug} project={project} index={index} />
          ))
        )}
      </section>

      {/* Archive Preview Strip */}
      {archivePreview.length > 0 && (
        <FadeIn>
          <section className="border-t border-hairline py-16 md:py-24">
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-ink-muted">
                  Selected Frames
                </p>
                <h2 className="mt-1 font-serif text-2xl md:text-3xl font-normal tracking-[0.04em] text-ink">
                  精選單張牆 Archive
                </h2>
              </div>
              <Link
                href="/archive"
                className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-muted hover:text-ink transition-colors"
              >
                <span>View All Frames</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 md:gap-8 items-start">
              {archivePreview.map((image) => (
                <Link
                  key={image.id}
                  href="/archive"
                  className="group block"
                >
                  <ProtectedImage
                    image={image}
                    alt={image.projectTitle || "Archive frame"}
                    sizes="(max-width: 640px) 100vw, 31vw"
                    hoverZoom
                  />
                </Link>
              ))}
            </div>
          </section>
        </FadeIn>
      )}

      {/* Closing Client Inquiry Band */}
      <FadeIn>
        <section className="border-t border-hairline py-16 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-2">
              <p className="text-[11px] uppercase tracking-[0.24em] text-ink-muted">
                Inquiries & Commissions
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-normal tracking-[0.03em] text-ink">
                有活動紀錄、人像寫真或品牌拍攝需求嗎？
              </h2>
              <p className="text-sm text-ink-muted">
                {siteConfig.availabilityNote}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-ink px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-paper self-start md:self-auto"
            >
              Get in Touch · 聯繫合作
            </Link>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
