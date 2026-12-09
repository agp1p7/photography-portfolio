"use client";

import { useMemo, useState } from "react";
import { CategoryFilter } from "@/components/CategoryFilter";
import { FadeIn } from "@/components/FadeIn";
import { Lightbox } from "@/components/Lightbox";
import { ProtectedImage } from "@/components/ProtectedImage";
import type { GalleryImage, PhotographyCategory } from "@/types/gallery";

interface ArchiveWallClientProps {
  images: GalleryImage[];
}

export function ArchiveWallClient({ images }: ArchiveWallClientProps) {
  const [activeCategory, setActiveCategory] = useState<
    PhotographyCategory | "all"
  >("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const counts = useMemo(() => {
    const map: Record<PhotographyCategory | "all", number> = {
      all: images.length,
      events: 0,
      portraits: 0,
      street: 0,
    };
    for (const img of images) {
      map[img.category] += 1;
    }
    return map;
  }, [images]);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return images;
    return images.filter((img) => img.category === activeCategory);
  }, [images, activeCategory]);

  const handleCategoryChange = (category: PhotographyCategory | "all") => {
    setLightboxIndex(null);
    setActiveCategory(category);
  };

  return (
    <div className="space-y-12 md:space-y-14">
      <CategoryFilter
        active={activeCategory}
        onChange={handleCategoryChange}
        counts={counts}
      />

      {filtered.length === 0 ? (
        <div className="py-20 text-center text-sm text-ink-muted">
          此分類暫無單張作品。
        </div>
      ) : (
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 md:gap-8">
          {filtered.map((image, index) => (
            <FadeIn
              key={image.id}
              delayMs={(index % 3) * 60}
              className="mb-6 md:mb-8 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`放大檢視精選作品 ${index + 1}`}
                className="group block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
              >
                <ProtectedImage
                  image={image}
                  alt={image.projectTitle || "Selected frame"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={index < 3}
                  hoverZoom
                />
              </button>
            </FadeIn>
          ))}
        </div>
      )}

      <Lightbox
        images={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
