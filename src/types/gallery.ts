export type PhotographyCategory = "events" | "portraits" | "street";

export type HomeLayoutVariant =
  | "wide"
  | "editorial-left"
  | "editorial-right"
  | "compact";

export interface GalleryImage {
  id: string;
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
  aspectRatio: number;
  category: PhotographyCategory;
  projectSlug?: string;
  projectTitle?: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  subtitle: string;
  category: PhotographyCategory;
  year: string;
  featuredOnHome: boolean;
  order: number;
  homeLayout: HomeLayoutVariant;
  cover: GalleryImage;
  images: GalleryImage[];
}

export interface GalleryManifest {
  generatedAt: string;
  aboutPortrait: GalleryImage | null;
  projects: ProjectEntry[];
  archive: GalleryImage[];
}

export const CATEGORY_LABELS: Record<
  PhotographyCategory | "all",
  { zh: string; en: string }
> = {
  all: { zh: "全部作品", en: "All" },
  events: { zh: "活動紀錄", en: "Events" },
  portraits: { zh: "人像寫真", en: "Portraits" },
  street: { zh: "街頭紀實", en: "Street" },
};
