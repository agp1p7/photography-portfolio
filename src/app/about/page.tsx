import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { ProtectedImage } from "@/components/ProtectedImage";
import { siteConfig } from "@/config/site";
import { getAboutPortrait } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "About 關於",
  description: `認識攝影師 ${siteConfig.photographerName} — ${siteConfig.location}`,
};

export default function AboutPage() {
  const portrait = getAboutPortrait();

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
        {/* Photographer Portrait */}
        <div className="lg:col-span-5">
          {portrait ? (
            <ProtectedImage
              image={portrait}
              alt={siteConfig.photographerName}
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          ) : (
            <div className="aspect-[3/4] w-full bg-paper-muted border border-hairline flex items-center justify-center text-xs text-ink-muted">
              請將個人肖像放進 content/about/
            </div>
          )}
        </div>

        {/* Bio & Base City */}
        <FadeIn className="lg:col-span-6 lg:col-start-7 space-y-8 pt-2">
          <header className="space-y-3 border-b border-hairline pb-8">
            <p className="text-[11px] uppercase tracking-[0.26em] text-ink-muted">
              {siteConfig.about.eyebrow}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-normal leading-[1.5] tracking-[0.03em] text-ink">
              {siteConfig.about.headline}
            </h1>
          </header>

          <div className="space-y-5 text-sm md:text-[15px] leading-[1.9] text-ink/90">
            {siteConfig.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="border-t border-hairline pt-7 space-y-2 text-xs tracking-[0.08em] text-ink-muted">
            <p className="text-ink font-medium">{siteConfig.photographerName}</p>
            <p>{siteConfig.location}</p>
            <p>{siteConfig.availabilityNote}</p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-8">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 border border-ink px-6 py-3 text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <span>Contact & Inquiry</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-[0.18em] text-ink-muted hover:text-ink transition-colors"
            >
              Instagram {siteConfig.instagramHandle}
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
