import type { Metadata } from "next";
import { ArchiveWallClient } from "@/components/ArchiveWallClient";
import { getArchiveImages } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Archive 精選單張牆",
  description: "快速瀏覽橫跨活動現場、人像寫真與街頭紀實的單幅代表作品。",
};

export default function ArchivePage() {
  const images = getArchiveImages();

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-24">
      <header className="mb-12 md:mb-16 max-w-2xl space-y-3">
        <p className="text-[11px] uppercase tracking-[0.26em] text-ink-muted">
          Selected Frames
        </p>
        <h1 className="font-serif text-3xl md:text-5xl font-normal tracking-[0.04em] text-ink">
          精選單張牆 Archive
        </h1>
      </header>

      <ArchiveWallClient images={images} />
    </section>
  );
}
