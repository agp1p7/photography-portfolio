"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/types/gallery";
import { withBasePath } from "@/lib/paths";

interface LightboxProps {
  images: GalleryImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const [imageReady, setImageReady] = useState(false);

  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;
  const current = isOpen ? images[activeIndex] : null;
  const total = images.length;

  const goPrev = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    setImageReady(false);
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, total, onChangeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    setImageReady(false);
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, total, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    setImageReady(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  if (!isOpen || !current || activeIndex === null) return null;

  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="影像燈箱檢視"
      onContextMenu={(e) => e.preventDefault()}
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (Math.abs(delta) > 45) {
          if (delta > 0) goPrev();
          else goNext();
        }
        touchStartX.current = null;
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121110]/95 backdrop-blur-sm select-none"
    >
      {/* Minimal Top Bar: Counter + Close only, zero captions or EXIF clutter */}
      <div
        className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-5 md:px-10"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-xs tracking-[0.22em] text-paper/65 font-sans">
          {counterLabel}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉燈箱"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-paper/75 transition-colors hover:bg-white/10 hover:text-paper"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Previous Button */}
      {total > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="上一張照片"
          className="hidden md:flex absolute left-5 z-20 h-12 w-12 items-center justify-center rounded-full text-paper/60 transition-colors hover:bg-white/10 hover:text-paper"
        >
          <ChevronLeft className="h-6 w-6" strokeWidth={1.3} />
        </button>
      )}

      {/* Centered Pure Image Stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[86vh] max-w-[90vw] items-center justify-center"
      >
        <div className="relative flex items-center justify-center">
          <Image
            key={current.id}
            src={withBasePath(current.src)}
            alt={current.projectTitle || "Photography work"}
            width={current.width}
            height={current.height}
            sizes="90vw"
            priority
            draggable={false}
            placeholder="blur"
            blurDataURL={current.blurDataURL}
            onLoad={() => setImageReady(true)}
            className={`protected-image max-h-[85vh] w-auto max-w-[88vw] object-contain transition-opacity duration-300 ease-editorial ${
              imageReady ? "opacity-100" : "opacity-60"
            }`}
          />
          <div
            aria-hidden="true"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            className="absolute inset-0 z-10 bg-transparent"
          />
        </div>
      </div>

      {/* Next Button */}
      {total > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="下一張照片"
          className="hidden md:flex absolute right-5 z-20 h-12 w-12 items-center justify-center rounded-full text-paper/60 transition-colors hover:bg-white/10 hover:text-paper"
        >
          <ChevronRight className="h-6 w-6" strokeWidth={1.3} />
        </button>
      )}
    </div>
  );
}
