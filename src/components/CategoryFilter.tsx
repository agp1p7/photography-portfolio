"use client";

import { CATEGORY_LABELS, type PhotographyCategory } from "@/types/gallery";

const CATEGORIES: Array<PhotographyCategory | "all"> = [
  "all",
  "events",
  "portraits",
  "street",
];

interface CategoryFilterProps {
  active: PhotographyCategory | "all";
  onChange: (category: PhotographyCategory | "all") => void;
  counts?: Partial<Record<PhotographyCategory | "all", number>>;
}

export function CategoryFilter({
  active,
  onChange,
  counts,
}: CategoryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="作品題材分類篩選"
      className="flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-hairline pb-4"
    >
      {CATEGORIES.map((category) => {
        const selected = active === category;
        const label = CATEGORY_LABELS[category];
        const count = counts?.[category];

        return (
          <button
            key={category}
            role="tab"
            type="button"
            aria-selected={selected}
            onClick={() => onChange(category)}
            className={`group relative pb-1 text-left transition-colors ${
              selected ? "text-ink" : "text-ink-muted hover:text-ink"
            }`}
          >
            <span className="text-xs uppercase tracking-[0.18em]">
              {label.en}
            </span>
            <span className="ml-2 text-xs tracking-[0.06em]">{label.zh}</span>
            {typeof count === "number" && (
              <span className="ml-1.5 text-[10px] text-ink-muted/70">
                ({count})
              </span>
            )}
            <span
              className={`absolute left-0 right-0 -bottom-[17px] h-px bg-ink transition-opacity duration-300 ${
                selected ? "opacity-100" : "opacity-0 group-hover:opacity-30"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
