"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CategoryFilter } from "@/components/CategoryFilter";
import { FadeIn } from "@/components/FadeIn";
import { ProtectedImage } from "@/components/ProtectedImage";
import {
  CATEGORY_LABELS,
  type PhotographyCategory,
  type ProjectEntry,
} from "@/types/gallery";

interface WorksGalleryClientProps {
  projects: ProjectEntry[];
  initialCategory?: PhotographyCategory | "all";
}

const VALID_FILTERS = new Set<PhotographyCategory>([
  "events",
  "portraits",
  "street",
]);

export function WorksGalleryClient({
  projects,
  initialCategory = "all",
}: WorksGalleryClientProps) {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<
    PhotographyCategory | "all"
  >(initialCategory);

  useEffect(() => {
    const param = searchParams.get("category") as PhotographyCategory | null;
    if (param && VALID_FILTERS.has(param)) {
      setActiveCategory(param);
    }
  }, [searchParams]);

  const counts = useMemo(() => {
    const map: Record<PhotographyCategory | "all", number> = {
      all: projects.length,
      events: 0,
      portraits: 0,
      street: 0,
    };
    for (const project of projects) {
      map[project.category] += 1;
    }
    return map;
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <div className="space-y-12 md:space-y-16">
      <CategoryFilter
        active={activeCategory}
        onChange={setActiveCategory}
        counts={counts}
      />

      {filtered.length === 0 ? (
        <div className="py-20 text-center text-sm text-ink-muted">
          此分類尚無公開專案作品。
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-20">
          {filtered.map((project, index) => {
            const cat = CATEGORY_LABELS[project.category];
            return (
              <FadeIn
                key={project.slug}
                delayMs={(index % 2) * 80}
                className={index % 2 === 1 ? "md:mt-10" : ""}
              >
                <Link href={`/works/${project.slug}`} className="group block">
                  <ProtectedImage
                    image={project.cover}
                    alt={`${project.title} — ${project.subtitle}`}
                    sizes="(max-width: 768px) 100vw, 48vw"
                    priority={index < 2}
                    hoverZoom
                  />
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-hairline/70 pb-3">
                    <div>
                      <h2 className="font-serif text-xl md:text-2xl tracking-[0.04em] text-ink transition-colors group-hover:text-accent">
                        {project.title}
                      </h2>
                      {project.subtitle && (
                        <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                          {project.subtitle}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 text-[11px] tracking-[0.12em] text-ink-muted">
                      {cat.zh} · {project.year}
                    </span>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      )}
    </div>
  );
}
