"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const NAV_ITEMS = [
  { href: "/works", label: "Works", sublabel: "作品系列" },
  { href: "/archive", label: "Archive", sublabel: "精選牆" },
  { href: "/about", label: "About", sublabel: "關於" },
  { href: "/contact", label: "Contact", sublabel: "合作聯繫" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 md:h-20 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-baseline gap-2.5"
        >
          <span className="font-serif text-xl md:text-2xl tracking-[0.14em] text-ink font-medium">
            {siteConfig.brandName}
          </span>
          {siteConfig.brandChineseName && (
            <span className="hidden sm:inline-block text-[11px] tracking-[0.18em] text-ink-muted">
              {siteConfig.brandChineseName}
            </span>
          )}
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="主要導覽" className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-xs uppercase tracking-[0.2em] transition-colors ${
                  active ? "text-ink font-medium" : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-ink" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "關閉導覽選單" : "開啟導覽選單"}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center text-ink"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="行動版導覽"
          className="md:hidden border-t border-hairline bg-paper px-6 py-6"
        >
          <ul className="space-y-4">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-baseline justify-between py-1.5 transition-colors ${
                      active ? "text-ink font-medium" : "text-ink-muted"
                    }`}
                  >
                    <span className="font-serif text-xl tracking-[0.12em]">
                      {item.label}
                    </span>
                    <span className="text-xs tracking-[0.14em]">{item.sublabel}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
