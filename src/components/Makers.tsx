import type { CSSProperties } from "react";
import type { Maker, Project } from "../types";
import { Icon } from "./Icon";
import { ProjectCard } from "./ProjectCard";

interface MakerEntry {
  maker: Maker;
  projects: Project[];
}

function MakerProfile({ entry }: { entry: MakerEntry }) {
  const { maker, projects } = entry;
  const features = Array.from(new Set(projects.flatMap((project) => project.features)));
  const categories = Array.from(new Set(projects.map((project) => project.category)));

  return (
    <div className="maker-profile">
      <div className="maker-profile-id">
        <span className="maker-avatar maker-avatar--xl" style={{ "--avatar": maker.accent } as CSSProperties}>
          {maker.initials}
        </span>
        <div>
          <p className="mono-label">Builder</p>
          <h1 className="maker-profile-name">{maker.name}</h1>
          <p className="maker-profile-role">{maker.role}</p>
        </div>
      </div>
      <div className="maker-profile-body">
        <p className="maker-profile-bio">{maker.bio}</p>
        <div className="maker-profile-meta">
          <span>
            <strong>{String(projects.length).padStart(2, "0")}</strong> {projects.length === 1 ? "project" : "projects"}
          </span>
          <span>
            <strong>{categories.join(" · ")}</strong>
          </span>
          {features.length > 0 && (
            <span>
              <strong>{features.join(" · ")}</strong>
            </span>
          )}
        </div>
        {maker.links.length > 0 && (
          <div className="maker-profile-links">
            {maker.links.map((link) => (
              <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noreferrer">
                {link.label} <Icon name="arrow-up-right" size={14} />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface MakerPageProps {
  entry: MakerEntry;
  entries: MakerEntry[];
}

export function MakerPage({ entry, entries }: MakerPageProps) {
  const others = entries.filter((item) => item.maker.handle !== entry.maker.handle);
  return (
    <div className="page container maker-page">
      <div className="detail-topbar">
        <a className="back-link" href="#/">
          <Icon name="arrow-left" size={16} /> Back to the index
        </a>
        <span className="detail-folio">{entry.maker.name}</span>
      </div>
      <section className="maker-block" aria-label={`${entry.maker.name} projects`}>
        <MakerProfile entry={entry} />
        <div className="maker-projects">
          {entry.projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
      {others.length > 0 && (
        <section className="maker-others" aria-labelledby="other-makers">
          <div className="section-head">
            <h2 className="section-title" id="other-makers">
              Also in the index
            </h2>
            <a className="text-link" href="#/">
              See all projects <Icon name="arrow-right" size={14} />
            </a>
          </div>
          <div className="maker-other-list">
            {others.map((item) => (
              <a
                key={item.maker.handle}
                href={`#/maker/${encodeURIComponent(item.maker.handle)}`}
                className="maker-other-card"
              >
                <span className="maker-avatar maker-avatar--lg" style={{ "--avatar": item.maker.accent } as CSSProperties}>
                  {item.maker.initials}
                </span>
                <span>
                  <strong>{item.maker.name}</strong>
                  <em>
                    {item.projects.length} {item.projects.length === 1 ? "project" : "projects"} · {item.maker.role}
                  </em>
                </span>
                <Icon name="arrow-right" size={18} />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
