import { describe, expect, it } from "vitest";
import { MAKERS, SEED_PROJECTS, makerFor } from "./data";
import {
  NEW_ISSUE_URL,
  REPO_URL,
  buildSubmissionIssueUrl,
  buildSubmissionMarkdown,
  matchesQuery,
  parseHash,
  parseTags,
  queryProjects,
  routeToHash,
  sortProjects,
  validateSubmission,
} from "./lib";
import type { QueryState, SubmissionInput } from "./lib";

const baseQuery: QueryState = {
  cohort: "all",
  category: "all",
  feature: "all",
  query: "",
  sort: "curated",
};

const validInput: SubmissionInput = {
  title: "Drop Ledger",
  makerName: "Austin Thesing",
  tagline: "A tiny ledger written in Blood.",
  description: "A small Blood program that records drips and proves the total never goes negative.",
  repoUrl: "https://github.com/example/drop-ledger",
  demoUrl: "https://drop-ledger.example.com",
  category: "Web",
  tags: "WASM, Demo, wasm, CLI",
  features: ["WebAssembly", "Verification"],
};

describe("seed data", () => {
  it("has 12 unique seeded projects split between the studio and official demos", () => {
    expect(SEED_PROJECTS).toHaveLength(12);
    expect(new Set(SEED_PROJECTS.map((project) => project.slug)).size).toBe(12);
    expect(SEED_PROJECTS.filter((project) => project.cohort === "dxd")).toHaveLength(5);
    expect(SEED_PROJECTS.filter((project) => project.cohort === "official")).toHaveLength(7);
  });

  it("only references makers that exist and keeps order unique", () => {
    const handles = new Set(MAKERS.map((maker) => maker.handle));
    for (const project of SEED_PROJECTS) {
      expect(handles.has(project.makerHandle)).toBe(true);
      expect(makerFor(project.makerHandle)).toBeDefined();
    }
    expect(new Set(SEED_PROJECTS.map((project) => project.order)).size).toBe(12);
  });

  it("labels every project with a verifiable http(s) primary link", () => {
    for (const project of SEED_PROJECTS) {
      const primary = project.links.demo ?? project.links.repo;
      expect(primary, project.slug).toBeTruthy();
      expect(() => new URL(primary as string)).not.toThrow();
    }
  });
});

describe("search and filters", () => {
  it("matches search across title, maker, tags, features and specs, case-insensitively", () => {
    const webgl = SEED_PROJECTS.find((project) => project.slug === "fluid-webgl")!;
    expect(matchesQuery(webgl, "FLUID webgl2")).toBe(true);
    expect(matchesQuery(webgl, "anomalyco")).toBe(true);
    expect(matchesQuery(webgl, "graphics")).toBe(true);
    expect(matchesQuery(webgl, "percent")).toBe(false);
    expect(matchesQuery(webgl, "   ")).toBe(true);
  });

  it("filters by cohort without mixing studio and official entries", () => {
    const dxd = queryProjects(SEED_PROJECTS, { ...baseQuery, cohort: "dxd" });
    expect(dxd).toHaveLength(5);
    expect(dxd.every((project) => project.cohort === "dxd")).toBe(true);

    const official = queryProjects(SEED_PROJECTS, { ...baseQuery, cohort: "official" });
    expect(official).toHaveLength(7);
    expect(official.every((project) => project.cohort === "official")).toBe(true);
  });

  it("combines category, feature and query with AND semantics", () => {
    const results = queryProjects(SEED_PROJECTS, {
      ...baseQuery,
      category: "Language",
      feature: "Verification",
      query: "airlock",
    });
    expect(results.map((project) => project.slug)).toEqual(["airlock"]);

    const none = queryProjects(SEED_PROJECTS, {
      ...baseQuery,
      category: "Desktop",
      feature: "Concurrency",
    });
    expect(none).toEqual([]);
  });

  it("returns an empty list for queries that match nothing", () => {
    expect(queryProjects(SEED_PROJECTS, { ...baseQuery, query: "zzzz-no-match" })).toEqual([]);
  });
});

describe("sorting", () => {
  it("keeps featured order by default", () => {
    const sorted = sortProjects(SEED_PROJECTS, "curated");
    expect(sorted.map((project) => project.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });

  it("sorts A–Z by title", () => {
    const sorted = sortProjects(SEED_PROJECTS, "az");
    const titles = sorted.map((project) => project.title);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));
    expect(titles[0]).toBe("Airlock");
  });
});

describe("submission validation", () => {
  it("accepts a complete, valid submission", () => {
    expect(validateSubmission(validInput)).toEqual({});
  });

  it("reports missing required fields", () => {
    const errors = validateSubmission({
      ...validInput,
      title: "",
      makerName: "",
      tagline: "",
      description: "too short",
      repoUrl: "",
      category: "",
    });
    expect(Object.keys(errors).sort()).toEqual([
      "category",
      "description",
      "makerName",
      "repoUrl",
      "tagline",
      "title",
    ]);
  });

  it("rejects non-http urls and malformed optional demo urls", () => {
    expect(validateSubmission({ ...validInput, repoUrl: "javascript:alert(1)" }).repoUrl).toBeTruthy();
    expect(validateSubmission({ ...validInput, repoUrl: "github.com/a/b" }).repoUrl).toBeTruthy();
    expect(validateSubmission({ ...validInput, demoUrl: "ftp://example.com" }).demoUrl).toBeTruthy();
    expect(validateSubmission({ ...validInput, demoUrl: "" }).demoUrl).toBeUndefined();
  });

  it("caps tags at 5 and features at 4", () => {
    expect(validateSubmission({ ...validInput, tags: "a, b, c, d, e, f" }).tags).toBeTruthy();
    expect(
      validateSubmission({
        ...validInput,
        features: ["WebAssembly", "Native UI", "Verification", "Property tests", "Concurrency"],
      }).features,
    ).toBeTruthy();
  });

  it("trims, dedupes and limits parsed tags", () => {
    expect(parseTags(" WASM, Demo, wasm ,  , CLI ")).toEqual(["WASM", "Demo", "CLI"]);
  });
});

describe("GitHub issue submission builder", () => {
  it("formats markdown with deduped tags and features", () => {
    const markdown = buildSubmissionMarkdown(validInput);
    expect(markdown).toContain("### Project name\nDrop Ledger");
    expect(markdown).toContain("### Maker or team\nAustin Thesing");
    expect(markdown).toContain("### Source URL\nhttps://github.com/example/drop-ledger");
    expect(markdown).toContain("### Live URL\nhttps://drop-ledger.example.com");
    expect(markdown).toContain("### Tags\nWASM, Demo, CLI");
    expect(markdown).toContain("- WebAssembly\n- Verification");
  });

  it("builds a pre-filled GitHub issue URL for designxdevelop/dxd-bloody-projects", () => {
    const url = new URL(buildSubmissionIssueUrl({ ...validInput, demoUrl: "" }));
    expect(`${url.origin}${url.pathname}`).toBe(`${REPO_URL}/issues/new`);
    expect(url.searchParams.get("labels")).toBe("submission");
    expect(url.searchParams.get("title")).toBe("Project: Drop Ledger");
    expect(url.searchParams.get("body")).not.toContain("### Live URL");
  });

  it("points the blank issue link at the submit-project issue form", () => {
    const url = new URL(NEW_ISSUE_URL);
    expect(`${url.origin}${url.pathname}`).toBe(`${REPO_URL}/issues/new`);
    expect(url.searchParams.get("template")).toBe("submit-project.yml");
  });
});

describe("hash routing", () => {
  it("parses every route and round-trips back to a hash", () => {
    const routes = [
      parseHash(""),
      parseHash("#/"),
      parseHash("#/explore"),
      parseHash("#/project/percent-blood"),
      parseHash("#/makers"),
      parseHash("#/maker/designxdevelop"),
      parseHash("#/saved"),
      parseHash("#/submit"),
      parseHash("#/unknown"),
      parseHash("#/project/drop%20ledger/"),
    ];
    expect(routes.map((route) => route.name)).toEqual([
      "home",
      "home",
      "home",
      "project",
      "home",
      "maker",
      "home",
      "submit",
      "home",
      "project",
    ]);
    const project = routes[3];
    expect(project).toEqual({ name: "project", slug: "percent-blood" });
    expect(routeToHash(project)).toBe("#/project/percent-blood");
    const maker = routes[5];
    expect(routeToHash(maker)).toBe("#/maker/designxdevelop");
    expect(routeToHash({ name: "submit" })).toBe("#/submit");
    expect(routeToHash({ name: "home" })).toBe("#/");
  });
});
