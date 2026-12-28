import { CATEGORIES, FEATURES, getMakerForProject } from "./data";
import type {
  Category,
  CategoryFilter,
  CohortFilter,
  Feature,
  FeatureFilter,
  Project,
  SortKey,
} from "./types";

export const REPO_SLUG = "designxdevelop/dxd-bloody-projects";
export const REPO_URL = `https://github.com/${REPO_SLUG}`;
export const NEW_ISSUE_URL = `${REPO_URL}/issues/new?template=submit-project.yml`;
export const CONTACT_EMAIL = "hello@designxdevelop.com";

export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function cohortLabel(cohort: Project["cohort"]): string {
  return cohort === "dxd" ? "DXD" : "BLOOD";
}

export function cohortLongLabel(cohort: Project["cohort"]): string {
  return cohort === "dxd" ? "Built by Design X Develop" : "Official demo on blood-lang.org";
}

export interface QueryState {
  cohort: CohortFilter;
  category: CategoryFilter;
  feature: FeatureFilter;
  query: string;
  sort: SortKey;
}

export function matchesQuery(project: Project, rawQuery: string): boolean {
  const query = normalize(rawQuery);
  if (!query) return true;
  const maker = getMakerForProject(project);
  const haystack = normalize(
    [
      project.title,
      project.tagline,
      project.summary,
      project.category,
      project.year,
      project.target,
      project.bloodVersion,
      maker.name,
      cohortLongLabel(project.cohort),
      ...project.tags,
      ...project.features,
      ...project.specs.flatMap((spec) => [spec.label, spec.value]),
    ].join(" "),
  );
  return query
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

export function projectMatches(project: Project, state: QueryState): boolean {
  if (state.cohort !== "all" && project.cohort !== state.cohort) return false;
  if (state.category !== "all" && project.category !== state.category) return false;
  if (state.feature !== "all" && !project.features.includes(state.feature)) return false;
  return matchesQuery(project, state.query);
}

export function sortProjects(projects: Project[], sort: SortKey): Project[] {
  const copy = [...projects];
  switch (sort) {
    case "az":
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case "newest":
      return copy.sort((a, b) => Number(b.year) - Number(a.year) || a.order - b.order);
    case "curated":
    default:
      return copy.sort((a, b) => a.order - b.order);
  }
}

export function queryProjects(projects: Project[], state: QueryState): Project[] {
  return sortProjects(
    projects.filter((project) => projectMatches(project, state)),
    state.sort,
  );
}

export interface SubmissionInput {
  title: string;
  makerName: string;
  tagline: string;
  description: string;
  repoUrl: string;
  demoUrl: string;
  category: Category | "";
  tags: string;
  features: Feature[];
}

export type SubmissionErrors = Partial<Record<keyof SubmissionInput, string>>;

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (url.protocol === "http:" || url.protocol === "https:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

export function parseTags(raw: string): string[] {
  const seen = new Set<string>();
  const tags: string[] = [];
  for (const piece of raw.split(",")) {
    const tag = piece.trim().replace(/\s+/g, " ").slice(0, 24);
    const key = tag.toLowerCase();
    if (tag && !seen.has(key)) {
      seen.add(key);
      tags.push(tag);
    }
  }
  return tags;
}

export function validateSubmission(input: SubmissionInput): SubmissionErrors {
  const errors: SubmissionErrors = {};
  const title = input.title.trim();
  const makerName = input.makerName.trim();
  const tagline = input.tagline.trim();
  const description = input.description.trim();
  const repoUrl = input.repoUrl.trim();
  const demoUrl = input.demoUrl.trim();

  if (title.length < 2) errors.title = "Give the project a name (2–60 characters).";
  else if (title.length > 60) errors.title = "Keep the name under 60 characters.";

  if (makerName.length < 2) errors.makerName = "Add a maker or team name.";
  else if (makerName.length > 50) errors.makerName = "Keep the maker name under 50 characters.";

  if (tagline.length < 6) errors.tagline = "Add a one-line tagline (6–90 characters).";
  else if (tagline.length > 90) errors.tagline = "Keep the tagline under 90 characters.";

  if (description.length < 20) errors.description = "Tell us what it does in at least 20 characters.";
  else if (description.length > 600) errors.description = "Keep the description under 600 characters.";

  if (!repoUrl) errors.repoUrl = "A source URL is required.";
  else if (!isHttpUrl(repoUrl)) errors.repoUrl = "Use a full http:// or https:// URL.";

  if (demoUrl && !isHttpUrl(demoUrl)) errors.demoUrl = "Use a full http:// or https:// URL, or leave it blank.";

  if (!input.category || !CATEGORIES.includes(input.category)) {
    errors.category = "Pick a category.";
  }

  const tags = parseTags(input.tags);
  if (tags.length > 5) errors.tags = "Use at most 5 tags.";

  const validFeatures = input.features.filter((feature) => FEATURES.includes(feature));
  if (validFeatures.length > 4) errors.features = "Pick at most 4 Blood features.";

  return errors;
}

export function buildSubmissionMarkdown(input: SubmissionInput): string {
  const tags = parseTags(input.tags).slice(0, 5);
  const features = input.features.filter((feature) => FEATURES.includes(feature)).slice(0, 4);
  const lines = [
    `### Project name\n${input.title.trim()}`,
    `### Maker or team\n${input.makerName.trim()}`,
    `### Tagline\n${input.tagline.trim()}`,
    `### Source URL\n${input.repoUrl.trim()}`,
    input.demoUrl.trim() ? `### Live URL\n${input.demoUrl.trim()}` : null,
    `### What does it do?\n${input.description.trim()}`,
    `### Category\n${input.category}`,
    tags.length > 0 ? `### Tags\n${tags.join(", ")}` : null,
    features.length > 0 ? `### Blood features used\n${features.map((feature) => `- ${feature}`).join("\n")}` : null,
  ].filter((section): section is string => Boolean(section));

  return lines.join("\n\n");
}

export function buildSubmissionIssueUrl(input: SubmissionInput): string {
  const params = new URLSearchParams({
    labels: "submission",
    title: `Project: ${input.title.trim()}`,
    body: buildSubmissionMarkdown(input),
  });
  return `${REPO_URL}/issues/new?${params.toString()}`;
}

/* ---------- Hash routing ---------- */

export type Route =
  | { name: "home" }
  | { name: "project"; slug: string }
  | { name: "maker"; handle: string }
  | { name: "submit" };

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  if (!clean) return { name: "home" };
  const [head, ...rest] = clean.split("/");
  const tail = rest.join("/");
  if (head === "project" && tail) return { name: "project", slug: decodeURIComponent(tail) };
  if (head === "maker" && tail) return { name: "maker", handle: decodeURIComponent(tail) };
  if (head === "submit") return { name: "submit" };
  if (head === "explore" || head === "index" || head === "makers" || head === "saved") return { name: "home" };
  return { name: "home" };
}

export function routeToHash(route: Route): string {
  switch (route.name) {
    case "project":
      return `#/project/${encodeURIComponent(route.slug)}`;
    case "maker":
      return `#/maker/${encodeURIComponent(route.handle)}`;
    case "submit":
      return "#/submit";
    case "home":
    default:
      return "#/";
  }
}
