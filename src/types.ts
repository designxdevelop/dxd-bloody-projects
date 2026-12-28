export type Cohort = "dxd" | "official";

export type Category =
  | "Web"
  | "Desktop"
  | "CLI / TUI"
  | "Testing"
  | "Systems"
  | "Language"
  | "Cross-platform";

export type Feature =
  | "WebAssembly"
  | "Native UI"
  | "Verification"
  | "Property tests"
  | "Concurrency"
  | "Metaprogramming"
  | "Zero unsafe";

export type PlateKind =
  | "percent"
  | "terminal"
  | "lab"
  | "film"
  | "link"
  | "beat"
  | "fluid"
  | "airlock"
  | "vault"
  | "bytes"
  | "derive"
  | "race";

export interface Maker {
  handle: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  accent: string;
  links: { label: string; href: string }[];
}

export interface Snippet {
  caption: string;
  code: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  story: string[];
  notes: string[];
  makerHandle: string;
  cohort: Cohort;
  category: Category;
  tags: string[];
  features: Feature[];
  plate: PlateKind;
  year: string;
  bloodVersion: string;
  target: string;
  accent: string;
  accent2: string;
  links: { demo?: string; repo?: string; docs?: string };
  specs: { label: string; value: string }[];
  snippet?: Snippet;
  image?: string;
  imageAlt?: string;
  gallery?: GalleryItem[];
  order: number;
}

export type CohortFilter = "all" | Cohort;
export type CategoryFilter = "all" | Category;
export type FeatureFilter = "all" | Feature;
export type SortKey = "curated" | "newest" | "az";
