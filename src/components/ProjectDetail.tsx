import type { CSSProperties } from "react";
import { cohortLabel, cohortLongLabel } from "../lib";
import type { Maker, Project } from "../types";
import { Icon } from "./Icon";
import { PlateArt } from "./PlateArt";
import { ProjectCard } from "./ProjectCard";

interface ProjectDetailProps {
  project: Project;
  maker: Maker;
  related: Project[];
  onCopy: (text: string, message: string) => void;
}

export function ProjectDetail({ project, maker, related, onCopy }: ProjectDetailProps) {
  const makerHref = `#/maker/${encodeURIComponent(maker.handle)}`;
  const demoUrl = project.links.demo;
  const repoUrl = project.links.repo;
  const demoLabel = project.cohort === "official" ? "Open demo on blood-lang.org" : "Open live project";
  const versionLabel = project.cohort === "official" ? "Not listed" : project.bloodVersion;
  const folioNumber = String(project.order || 1).padStart(2, "0");

  return (
    <article
      className="detail container"
      style={{ "--accent": project.accent, "--accent-2": project.accent2 } as CSSProperties}
    >
      <div className="detail-topbar">
        <a className="back-link" href="#/">
          <Icon name="arrow-left" size={16} /> Back to the index
        </a>
        <span className="detail-folio">Project {folioNumber}</span>
      </div>

      <header className="detail-head">
        <div className="detail-badges">
          <span className={`cohort-badge cohort-badge--${project.cohort}`}>{cohortLabel(project.cohort)}</span>
          <span>{cohortLongLabel(project.cohort)}</span>
          <span className="detail-badge-sep" aria-hidden="true">
            /
          </span>
          <span>{project.category}</span>
        </div>
        <h1 className="detail-title">{project.title}</h1>
        <p className="detail-tagline">{project.tagline}</p>
      </header>

      <div className="detail-grid">
        <div className="detail-main">
          <figure className="detail-figure">
            <div className={`detail-plate${project.image ? " detail-plate--image" : ""}`}>
              <PlateArt project={project} detail />
            </div>
            <figcaption>
              <span>
                № {folioNumber} · {project.title}
              </span>
              <span>
                {project.target} · {project.year}
              </span>
            </figcaption>
          </figure>

          <section className="detail-section" aria-labelledby="overview-heading">
            <div className="detail-section-head">
              <span className="mono-label">01 / Overview</span>
              <h2 id="overview-heading">What it is</h2>
            </div>
            {project.story.map((paragraph, index) => (
              <p key={index} className="detail-paragraph">
                {paragraph}
              </p>
            ))}
          </section>

          {project.snippet && (
            <section className="detail-section" aria-labelledby="snippet-heading">
              <div className="detail-section-head">
                <span className="mono-label">02 / Source</span>
                <h2 id="snippet-heading">{project.snippet.caption}</h2>
              </div>
              <div className="code-card">
                <div className="code-card-bar">
                  <span className="code-card-lang">
                    <span className="code-dot" aria-hidden="true" /> blood
                  </span>
                  <button
                    type="button"
                    className="code-copy"
                    onClick={() => onCopy(project.snippet!.code, "Snippet copied.")}
                  >
                    <Icon name="copy" size={14} /> Copy
                  </button>
                </div>
                <pre tabIndex={0} aria-label={`${project.title} Blood snippet`}>
                  <code>{project.snippet.code}</code>
                </pre>
              </div>
            </section>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <section className="detail-section" aria-labelledby="gallery-heading">
              <div className="detail-section-head">
                <span className="mono-label">{project.snippet ? "03" : "02"} / Gallery</span>
                <h2 id="gallery-heading">A closer look</h2>
              </div>
              {project.gallery.map((item) => (
                <figure className="detail-gallery-item" key={item.src}>
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </section>
          )}

          <section className="detail-section" aria-labelledby="notes-heading">
            <div className="detail-section-head">
              <span className="mono-label">
                {project.snippet && project.gallery?.length
                  ? "04"
                  : project.snippet || project.gallery?.length
                    ? "03"
                    : "02"}{" "}
                / Build notes
              </span>
              <h2 id="notes-heading">Worth knowing</h2>
            </div>
            <ul className="notes-list">
              {project.notes.map((note) => (
                <li key={note}>
                  <Icon name="check" size={16} />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="detail-side" aria-label="Project details and actions">
          <div className="side-card maker-card">
            <span className="mono-label">Built by</span>
            <div className="maker-card-head">
              <span className="maker-avatar maker-avatar--lg" style={{ "--avatar": maker.accent } as CSSProperties}>
                {maker.initials}
              </span>
              <div>
                <h2>{maker.name}</h2>
                <p>{maker.role}</p>
              </div>
            </div>
            <p className="maker-card-bio">{maker.bio}</p>
            <a className="text-link" href={makerHref}>
              See all projects by {maker.name} <Icon name="arrow-right" size={14} />
            </a>
          </div>

          <div className="side-actions">
            {demoUrl && (
              <a className="btn btn--primary btn--block" href={demoUrl} target="_blank" rel="noreferrer">
                {demoLabel} <Icon name="arrow-up-right" size={16} />
              </a>
            )}
            {repoUrl && (
              <a className="btn btn--ghost btn--block" href={repoUrl} target="_blank" rel="noreferrer">
                View source <Icon name="external" size={16} />
              </a>
            )}
            <button
              type="button"
              className="share-btn"
              onClick={() => {
                const url = `${window.location.origin}${window.location.pathname}${window.location.search}#/project/${project.slug}`;
                onCopy(url, "Project link copied.");
              }}
            >
              <Icon name="copy" size={15} /> Copy project link
            </button>
          </div>

          <dl className="spec-table">
            {project.specs.map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
            <div>
              <dt>Category</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt>Target</dt>
              <dd>{project.target}</dd>
            </div>
            <div>
              <dt>Blood version</dt>
              <dd>{versionLabel}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>

          {project.features.length > 0 && (
            <div className="side-tags">
              <span className="mono-label">Blood features</span>
              <ul className="tag-row">
                {project.features.map((feature) => (
                  <li key={feature} className="tag-feature">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="side-tags">
            <span className="mono-label">Tags</span>
            <ul className="tag-row">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="related" aria-labelledby="related-heading">
          <div className="section-head">
            <h2 className="section-title" id="related-heading">
              More projects
            </h2>
            <a className="text-link" href="#/">
              See all projects <Icon name="arrow-right" size={14} />
            </a>
          </div>
          <div className="related-grid">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
