"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryImage } from "@/types/gallery";
import { withBasePath } from "@/lib/paths";

interface ProtectedImageProps {
  image: GalleryImage;
  alt: string;
  sizes: string;
  priority?: boolean;
  hoverZoom?: boolean;
  className?: string;
  imgClassName?: string;
}

export function ProtectedImage({
  image,
  alt,
  sizes,
  priority = false,
  hoverZoom = false,
  className = "",
  imgClassName = "",
}: ProtectedImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-paper-muted select-none ${className}`}
      onContextMenu={(e) => e.preventDefault()}
    >
      <Image
        src={withBasePath(image.src)}
        alt={alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        draggable={false}
        placeholder="blur"
        blurDataURL={image.blurDataURL}
        onLoad={() => setLoaded(true)}
        className={`protected-image w-full h-auto block transition-all duration-700 ease-editorial ${
          loaded ? "opacity-100" : "opacity-90"
        } ${
          hoverZoom
            ? "group-hover:scale-[1.022] transition-transform duration-700 ease-editorial"
            : ""
        } ${imgClassName}`}
      />
      {/* Transparent shield prevents direct right-click save or dragging the underlying img element */}
      <div
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className="absolute inset-0 z-10 bg-transparent"
      />
    </div>
  );
}
