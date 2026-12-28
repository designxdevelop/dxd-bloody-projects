import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { FeedSection } from "./components/FeedSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { DropMark, Icon } from "./components/Icon";
import { MakerPage } from "./components/Makers";
import { ProjectDetail } from "./components/ProjectDetail";
import { SubmitModal } from "./components/SubmitModal";
import { Toast } from "./components/Toast";
import type { ToastData } from "./components/Toast";
import { SEED_PROJECTS, getMakerForProject, makerFor } from "./data";
import type {
  CategoryFilter,
  CohortFilter,
  FeatureFilter,
  Maker,
  Project,
  SortKey,
} from "./types";
import { parseHash, queryProjects, sortProjects } from "./lib";
import type { Route } from "./lib";

interface MakerEntry {
  maker: Maker;
  projects: Project[];
}

function NotFound({ title, message }: { title: string; message: string }) {
  return (
    <div className="page container not-found">
      <div className="empty-state empty-state--page">
        <DropMark size={32} className="empty-drop" />
        <p className="mono-label">404 / no such entry</p>
        <h1>{title}</h1>
        <p>{message}</p>
        <div className="empty-actions">
          <a className="btn btn--primary" href="#/">
            Back to the index <Icon name="arrow-right" size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  const [query, setQuery] = useState("");
  const [cohort, setCohort] = useState<CohortFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [feature, setFeature] = useState<FeatureFilter>("all");
  const [sort, setSort] = useState<SortKey>("curated");
  const [toast, setToast] = useState<ToastData | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<number | null>(null);
  const skipNextScroll = useRef(false);
  const previousRoute = useRef<Route>(route);

  const makerEntries = useMemo<MakerEntry[]>(() => {
    const handles: string[] = [];
    for (const project of SEED_PROJECTS) {
      if (!handles.includes(project.makerHandle)) handles.push(project.makerHandle);
    }
    return handles
      .map((handle) => {
        const maker = makerFor(handle);
        if (!maker) return null;
        return {
          maker,
          projects: sortProjects(
            SEED_PROJECTS.filter((project) => project.makerHandle === handle),
            "curated",
          ),
        };
      })
      .filter((entry): entry is MakerEntry => entry !== null);
  }, []);

  const counts = useMemo(
    () => ({
      all: SEED_PROJECTS.length,
      dxd: SEED_PROJECTS.filter((project) => project.cohort === "dxd").length,
      official: SEED_PROJECTS.filter((project) => project.cohort === "official").length,
    }),
    [],
  );

  const results = useMemo(
    () =>
      queryProjects(SEED_PROJECTS, {
        cohort,
        category,
        feature,
        query,
        sort,
      }),
    [cohort, category, feature, query, sort],
  );

  const showToast = useCallback((message: string) => {
    setToast({ id: Date.now() + Math.random(), message });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const previous = previousRoute.current;
    previousRoute.current = route;
    if (route.name === "submit") return;
    const closingToHome = previous.name === "submit" && route.name === "home";
    if (closingToHome && skipNextScroll.current) {
      skipNextScroll.current = false;
      return;
    }
    skipNextScroll.current = false;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [route]);

  useEffect(() => {
    let title = "Blood(y)Projects — Real projects, built with Blood";
    if (route.name === "project") {
      const project = SEED_PROJECTS.find((item) => item.slug === route.slug);
      title = project ? `${project.title} — Blood(y)Projects` : "Project not found — Blood(y)Projects";
    } else if (route.name === "maker") {
      const entry = makerEntries.find((item) => item.maker.handle === route.handle);
      title = entry ? `${entry.maker.name} — Blood(y)Projects` : "Maker not found — Blood(y)Projects";
    } else if (route.name === "submit") {
      title = "Submit a project — Blood(y)Projects";
    }
    document.title = title;
  }, [route, makerEntries]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) return;
      if (route.name === "submit") return;
      event.preventDefault();
      searchRef.current?.focus();
      searchRef.current?.select();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [route.name]);

  const copyText = useCallback(
    async (text: string, message: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(message);
      } catch {
        showToast("Couldn't copy automatically. Select and copy it from the page.");
      }
    },
    [showToast],
  );

  const handleQueryChange = useCallback(
    (value: string) => {
      setQuery(value);
      if (route.name !== "home" && route.name !== "submit") {
        window.location.hash = "#/";
      }
    },
    [route.name],
  );

  const resetFilters = useCallback(() => {
    setCohort("all");
    setCategory("all");
    setFeature("all");
    setSort("curated");
    setQuery("");
  }, []);

  const closeSubmit = useCallback(() => {
    skipNextScroll.current = true;
    window.location.hash = "#/";
  }, []);

  const scrollToIndex = useCallback(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("index")?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const homeView = (
    <>
      <Hero onExplore={scrollToIndex} />
      <FeedSection
        results={results}
        total={counts.all}
        query={query}
        cohort={cohort}
        category={category}
        feature={feature}
        sort={sort}
        counts={counts}
        onCohort={setCohort}
        onCategory={setCategory}
        onFeature={setFeature}
        onSort={setSort}
        onResetAll={resetFilters}
        onClearSearch={() => setQuery("")}
      />
    </>
  );

  let content: ReactNode;
  switch (route.name) {
    case "project": {
      const project = SEED_PROJECTS.find((item) => item.slug === route.slug);
      if (!project) {
        content = (
          <NotFound
            title="That project is not in the index."
            message="The link may be outdated or misspelled."
          />
        );
        break;
      }
      const maker = getMakerForProject(project);
      const pool = SEED_PROJECTS.filter((item) => item.slug !== project.slug);
      const related = sortProjects(
        [
          ...pool.filter(
            (item) => item.category === project.category || item.makerHandle === project.makerHandle,
          ),
          ...pool.filter(
            (item) => item.category !== project.category && item.makerHandle !== project.makerHandle,
          ),
        ].slice(0, 3),
        "curated",
      );
      content = <ProjectDetail project={project} maker={maker} related={related} onCopy={copyText} />;
      break;
    }
    case "maker": {
      const entry = makerEntries.find((item) => item.maker.handle === route.handle);
      if (!entry) {
        content = (
          <NotFound
            title="No builder with that handle."
            message="Browse the index to see projects from Design X Develop and official Blood demos."
          />
        );
        break;
      }
      content = <MakerPage entry={entry} entries={makerEntries} />;
      break;
    }
    case "submit":
    case "home":
    default:
      content = homeView;
      break;
  }

  return (
    <div className="app">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main");
          main?.focus();
          main?.scrollIntoView();
        }}
      >
        Skip to content
      </a>

      <div className="top-rail">
        <div className="container top-rail-inner">
          <span>The Blood project index</span>
          <span className="top-rail-mid">Independent index · Blood early pre-alpha</span>
          <a href="https://blood-lang.org" target="_blank" rel="noreferrer">
            blood-lang.org <Icon name="arrow-up-right" size={12} />
          </a>
        </div>
      </div>

      <Header
        query={query}
        onQueryChange={handleQueryChange}
        searchRef={searchRef}
        route={route.name === "submit" ? { name: "home" } : route}
      />

      <main id="main" tabIndex={-1}>
        {route.name === "home" || route.name === "submit" ? (
          content
        ) : (
          <div className="route-enter" key={`${route.name}-${"slug" in route ? route.slug : "handle" in route ? route.handle : ""}`}>
            {content}
          </div>
        )}
      </main>

      <Footer />

      {route.name === "submit" && (
        <SubmitModal onClose={closeSubmit} onCopy={copyText} onNotify={showToast} />
      )}

      <Toast toast={toast} />

      <div className="sr-only" aria-live="polite">
        {SEED_PROJECTS.length} projects indexed.
      </div>
    </div>
  );
}
