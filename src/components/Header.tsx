import { useEffect, useState } from "react";
import type { RefObject } from "react";
import type { Route } from "../lib";
import { Icon, Logo } from "./Icon";

interface HeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
  searchRef: RefObject<HTMLInputElement | null>;
  route: Route;
}

export function Header({ query, onQueryChange, searchRef, route }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isExplore = route.name === "home";

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />

        <form
          className="search"
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <Icon name="search" size={18} className="search-icon" />
          <label className="sr-only" htmlFor="site-search">
            Search projects or features
          </label>
          <input
            id="site-search"
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                if (query) onQueryChange("");
                else event.currentTarget.blur();
              }
            }}
            placeholder="Search projects or features"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
          />
          {query ? (
            <button
              type="button"
              className="search-clear"
              aria-label="Clear search"
              onClick={() => {
                onQueryChange("");
                searchRef.current?.focus();
              }}
            >
              <Icon name="close" size={16} />
            </button>
          ) : (
            <kbd className="search-kbd" aria-hidden="true">
              /
            </kbd>
          )}
        </form>

        <nav className="primary-nav" aria-label="Primary">
          <a href="#/" className={isExplore ? "is-active" : undefined} aria-current={isExplore ? "page" : undefined}>
            Explore
          </a>
          <a href="https://blood-lang.org" target="_blank" rel="noreferrer">
            Blood <Icon name="arrow-up-right" size={13} />
          </a>
        </nav>

        <a className="btn btn--ghost header-submit" href="#/submit">
          <Icon name="plus" size={16} />
          <span>
            Submit<span className="header-submit-long"> project</span>
          </span>
        </a>

        <button
          type="button"
          className="mobile-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((value) => !value)}
        >
          <Icon name={mobileOpen ? "close" : "menu"} size={22} />
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          <a href="#/" className={isExplore ? "is-active" : undefined}>
            Explore <Icon name="arrow-right" size={16} />
          </a>
          <a href="https://blood-lang.org" target="_blank" rel="noreferrer">
            Blood-lang.org <Icon name="arrow-up-right" size={16} />
          </a>
          <a href="#/submit" className="btn btn--ghost mobile-nav-submit">
            <Icon name="plus" size={16} /> Submit a project
          </a>
        </nav>
      )}
    </header>
  );
}
