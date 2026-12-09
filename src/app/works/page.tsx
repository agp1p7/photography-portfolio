import type { Metadata } from "next";
import { Suspense } from "react";
import { WorksGalleryClient } from "@/components/WorksGalleryClient";
import { getAllProjects } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Works 作品系列",
  description: "瀏覽活動紀錄、人像寫真與街頭紀實攝影系列專案。",
};

export default function WorksPage() {
  const projects = getAllProjects();

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-24">
      <header className="mb-12 md:mb-16 max-w-2xl space-y-3">
        <p className="text-[11px] uppercase tracking-[0.26em] text-ink-muted">
          Selected Series
        </p>
        <h1 className="font-serif text-3xl md:text-5xl font-normal tracking-[0.04em] text-ink">
          作品系列 Works
        </h1>
      </header>

      <Suspense fallback={null}>
        <WorksGalleryClient projects={projects} />
      </Suspense>
    </section>
  );
}
