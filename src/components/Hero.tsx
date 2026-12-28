import { SEED_PROJECTS } from "../data";
import { Icon } from "./Icon";

interface HeroProps {
  onExplore: () => void;
}

const sourceProject = SEED_PROJECTS.find((project) => project.slug === "beat-machine");
const sourceLines = sourceProject?.snippet?.code.split("\n") ?? [];

export function Hero({ onExplore }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Curated by Design X Develop</p>
          <h1 className="hero-title" id="hero-title" aria-label="Blood(y) Projects">
            <span className="hero-title-line">
              BLOOD<span className="hero-title-y">(y)</span>
            </span>
            <span className="hero-title-line hero-title-outline">PROJECTS</span>
          </h1>
          <p className="hero-tagline">Real projects, built with Blood.</p>
          <p className="hero-lede">
            <a href="https://blood-lang.org" target="_blank" rel="noreferrer">
              Blood
            </a>{" "}
            is an early pre-alpha language from anomalyco. Here is what already runs on it: five
            projects from Design X Develop and seven official demos from blood-lang.org.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn--primary" onClick={onExplore}>
              Browse the projects <Icon name="arrow-down" size={16} />
            </button>
          </div>
          <p className="hero-footnote">
            Have a project built with Blood?{" "}
            <a href="#/submit">
              Submit it <Icon name="arrow-right" size={13} />
            </a>
          </p>
        </div>

        {sourceLines.length > 0 && (
          <aside className="hero-source" aria-label="Sample Blood source from Beat Machine">
            <div className="hero-source-top">
              <span className="mono-label">From the source</span>
              <a href="#/project/beat-machine">
                Beat Machine <Icon name="arrow-right" size={14} />
              </a>
            </div>
            <pre className="hero-source-code" tabIndex={0} aria-label="Beat Machine Blood snippet">
              <code>
                {sourceLines.map((line, index) => (
                  <span className="hero-source-line" key={index}>
                    {line || " "}
                  </span>
                ))}
              </code>
            </pre>
            <p className="hero-source-note">One native UI codebase. Web, macOS and Linux.</p>
            <div className="hero-source-foot">
              <span>Blood</span>
              <span>Official demo</span>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
