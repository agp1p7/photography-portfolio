import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="font-serif text-lg tracking-[0.14em] text-ink">
              {siteConfig.brandName}
              {siteConfig.brandChineseName
                ? ` · ${siteConfig.brandChineseName}`
                : ""}
            </p>
            <p className="text-xs tracking-[0.06em] text-ink-muted">
              {siteConfig.location}
            </p>
            <p className="text-xs text-ink-muted/80">
              {siteConfig.availabilityNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs tracking-[0.14em] uppercase text-ink-muted">
            <Link href="/works" className="hover:text-ink transition-colors">
              Works
            </Link>
            <Link href="/archive" className="hover:text-ink transition-colors">
              Archive
            </Link>
            <Link href="/about" className="hover:text-ink transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-ink transition-colors">
              Contact
            </Link>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-hairline/70 pt-6 text-[11px] tracking-[0.08em] text-ink-muted/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.photographerName}. All rights reserved.
          </p>
          <p>{siteConfig.roleLabel}</p>
        </div>
      </div>
    </footer>
  );
}
