import { useState } from "react";
import { CATEGORIES, FEATURES } from "../data";
import type {
  CategoryFilter,
  CohortFilter,
  FeatureFilter,
  Project,
  SortKey,
} from "../types";
import { FilterMenu } from "./FilterMenu";
import { DropMark, Icon } from "./Icon";
import { ProjectCard } from "./ProjectCard";

interface FeedSectionProps {
  results: Project[];
  total: number;
  query: string;
  cohort: CohortFilter;
  category: CategoryFilter;
  feature: FeatureFilter;
  sort: SortKey;
  counts: { all: number; dxd: number; official: number };
  onCohort: (value: CohortFilter) => void;
  onCategory: (value: CategoryFilter) => void;
  onFeature: (value: FeatureFilter) => void;
  onSort: (value: SortKey) => void;
  onResetAll: () => void;
  onClearSearch: () => void;
}

const CATEGORY_OPTIONS = [
  { value: "all", label: "All categories" },
  ...CATEGORIES.map((category) => ({ value: category, label: category })),
];

const FEATURE_OPTIONS = [
  { value: "all", label: "Any feature" },
  ...FEATURES.map((feature) => ({ value: feature, label: feature })),
];

const SORT_OPTIONS = [
  { value: "curated", label: "Featured" },
  { value: "newest", label: "Newest first" },
  { value: "az", label: "A–Z" },
];

export function FeedSection({
  results,
  total,
  query,
  cohort,
  category,
  feature,
  sort,
  counts,
  onCohort,
  onCategory,
  onFeature,
  onSort,
  onResetAll,
  onClearSearch,
}: FeedSectionProps) {
  const tabs: { value: CohortFilter; label: string; short: string; count: number }[] = [
    { value: "all", label: "All projects", short: "All", count: counts.all },
    { value: "dxd", label: "Built by DXD", short: "DXD", count: counts.dxd },
    { value: "official", label: "Official demos", short: "Official", count: counts.official },
  ];

  const [showCode, setShowCode] = useState(false);
  const hasActiveFilters =
    query.trim() !== "" || cohort !== "all" || category !== "all" || feature !== "all" || sort !== "curated";
  const trimmedQuery = query.trim();
  const snippetCount = results.filter((project) => project.snippet).length;
  const codeVisible = showCode && snippetCount > 0;

  return (
    <section className="feed container" id="index" aria-labelledby="feed-title">
      <div className="section-head">
        <h2 className="section-title" id="feed-title">
          The index
        </h2>
        <p className="feed-count" role="status" aria-live="polite">
          Showing <strong>{results.length}</strong> of {total}
        </p>
      </div>

      <div className="cohort-tabs" role="tablist" aria-label="Project cohort">
        {tabs.map((tab) => {
          const active = cohort === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              id={`tab-${tab.value}`}
              aria-selected={active}
              aria-controls="project-grid"
              aria-label={`${tab.label}, ${tab.count} ${tab.count === 1 ? "project" : "projects"}`}
              tabIndex={active ? 0 : -1}
              className={`cohort-tab${active ? " is-active" : ""}`}
              onClick={() => onCohort(tab.value)}
              onKeyDown={(event) => {
                const index = tabs.findIndex((item) => item.value === cohort);
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  const direction = event.key === "ArrowRight" ? 1 : -1;
                  const next = tabs[(index + direction + tabs.length) % tabs.length];
                  if (next) {
                    onCohort(next.value);
                    window.requestAnimationFrame(() =>
                      document.getElementById(`tab-${next.value}`)?.focus(),
                    );
                  }
                }
              }}
            >
              <span className="cohort-tab-long">{tab.label}</span>
              <span className="cohort-tab-short" aria-hidden="true">
                {tab.short}
              </span>
              <span className="cohort-tab-count">{String(tab.count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <div className="filter-bar">
        <div className="filter-pills">
          <FilterMenu
            label="Category"
            value={category}
            defaultValue="all"
            options={CATEGORY_OPTIONS}
            onChange={(value) => onCategory(value as CategoryFilter)}
          />
          <FilterMenu
            label="Feature"
            value={feature}
            defaultValue="all"
            options={FEATURE_OPTIONS}
            onChange={(value) => onFeature(value as FeatureFilter)}
          />
          <FilterMenu
            label="Sort"
            value={sort}
            defaultValue="curated"
            options={SORT_OPTIONS}
            onChange={(value) => onSort(value as SortKey)}
          />
        </div>
        <div className="filter-bar-right">
          {snippetCount > 0 && (
            <button
              type="button"
              className={`peek-toggle${codeVisible ? " is-active" : ""}`}
              aria-pressed={codeVisible}
              aria-label={`Show demo code on cards. ${snippetCount} of ${results.length} visible projects include a Blood snippet.`}
              title="Overlay Blood source on official demo cards"
              onClick={() => setShowCode((value) => !value)}
            >
              <Icon name="code" size={15} />
              <span>{codeVisible ? "Hide demo code" : "Show demo code"}</span>
              <span className="peek-count" aria-hidden="true">
                {snippetCount}
              </span>
            </button>
          )}
          {hasActiveFilters && (
            <button type="button" className="reset-btn" onClick={onResetAll}>
              <Icon name="close" size={14} /> Reset filters
            </button>
          )}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="active-chips" aria-label="Active filters">
          {trimmedQuery && (
            <button type="button" className="active-chip" onClick={onClearSearch}>
              <span className="active-chip-key">search</span> “{trimmedQuery}” <Icon name="close" size={13} />
            </button>
          )}
          {category !== "all" && (
            <button type="button" className="active-chip" onClick={() => onCategory("all")}>
              <span className="active-chip-key">category</span> {category} <Icon name="close" size={13} />
            </button>
          )}
          {feature !== "all" && (
            <button type="button" className="active-chip" onClick={() => onFeature("all")}>
              <span className="active-chip-key">feature</span> {feature} <Icon name="close" size={13} />
            </button>
          )}
          {sort !== "curated" && (
            <button type="button" className="active-chip" onClick={() => onSort("curated")}>
              <span className="active-chip-key">sort</span> {SORT_OPTIONS.find((option) => option.value === sort)?.label}{" "}
              <Icon name="close" size={13} />
            </button>
          )}
        </div>
      )}

      <div
        className="project-grid"
        id="project-grid"
        role="tabpanel"
        aria-labelledby={`tab-${cohort}`}
        tabIndex={0}
      >
        {results.length > 0 ? (
          results.map((project) => (
            <ProjectCard key={project.slug} project={project} showCode={codeVisible} />
          ))
        ) : (
          <div className="empty-state">
            <DropMark size={26} className="empty-drop" />
            <p className="mono-label">No matches</p>
            <h3>No projects match those filters.</h3>
            <p>
              {trimmedQuery
                ? `Nothing in the index matches “${trimmedQuery}” with the current filters.`
                : "Try a broader category or feature, or reset the filters."}
            </p>
            <div className="empty-actions">
              {trimmedQuery && (
                <button type="button" className="btn btn--primary" onClick={onClearSearch}>
                  Clear search
                </button>
              )}
              <button type="button" className="btn btn--ghost" onClick={onResetAll}>
                Reset all filters
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
