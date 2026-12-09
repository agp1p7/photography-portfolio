"use client";

import { useMemo, useState } from "react";
import { FadeIn } from "@/components/FadeIn";
import { Lightbox } from "@/components/Lightbox";
import { ProtectedImage } from "@/components/ProtectedImage";
import type { GalleryImage } from "@/types/gallery";

interface ProjectFlowClientProps {
  projectTitle: string;
  images: GalleryImage[];
}

type FlowRow =
  | { type: "single"; items: Array<{ image: GalleryImage; index: number }> }
  | { type: "pair"; items: Array<{ image: GalleryImage; index: number }> };

export function ProjectFlowClient({
  projectTitle,
  images,
}: ProjectFlowClientProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Pair consecutive vertical photos side-by-side like an editorial spread,
  // while keeping landscape photos full-width for uninterrupted rhythm.
  const rows = useMemo<FlowRow[]>(() => {
    const result: FlowRow[] = [];
    let i = 0;

    while (i < images.length) {
      const current = images[i];
      const next = images[i + 1];
      const isCurrentPortrait = current.aspectRatio < 0.95;
      const isNextPortrait = next ? next.aspectRatio < 0.95 : false;

      if (isCurrentPortrait && next && isNextPortrait) {
        result.push({
          type: "pair",
          items: [
            { image: current, index: i },
            { image: next, index: i + 1 },
          ],
        });
        i += 2;
      } else {
        result.push({
          type: "single",
          items: [{ image: current, index: i }],
        });
        i += 1;
      }
    }

    return result;
  }, [images]);

  return (
    <>
      <div className="space-y-12 md:space-y-20">
        {rows.map((row, rowIdx) => {
          if (row.type === "pair") {
            return (
              <FadeIn key={`row-${rowIdx}`}>
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 items-start">
                  {row.items.map(({ image, index }) => (
                    <button
                      key={image.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`放大檢視 ${projectTitle} 第 ${index + 1} 張照片`}
                      className="group block w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                    >
                      <ProtectedImage
                        image={image}
                        alt={projectTitle}
                        sizes="(max-width: 768px) 100vw, 45vw"
                        priority={index === 0}
                        hoverZoom
                      />
                    </button>
                  ))}
                </div>
              </FadeIn>
            );
          }

          const { image, index } = row.items[0];
          const isPortrait = image.aspectRatio < 0.95;

          return (
            <FadeIn key={`row-${rowIdx}`}>
              <div
                className={`mx-auto ${
                  isPortrait ? "max-w-xl md:max-w-2xl" : "max-w-5xl"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`放大檢視 ${projectTitle} 第 ${index + 1} 張照片`}
                  className="group block w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                >
                  <ProtectedImage
                    image={image}
                    alt={projectTitle}
                    sizes={
                      isPortrait
                        ? "(max-width: 768px) 100vw, 672px"
                        : "(max-width: 768px) 100vw, 1024px"
                    }
                    priority={index === 0}
                    hoverZoom
                  />
                </button>
              </div>
            </FadeIn>
          );
        })}
      </div>

      <Lightbox
        images={images}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
