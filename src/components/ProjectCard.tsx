import type { CSSProperties } from "react";
import { getMakerForProject } from "../data";
import { cohortLabel } from "../lib";
import type { Project } from "../types";
import { Icon } from "./Icon";
import { PlateArt } from "./PlateArt";

interface ProjectCardProps {
  project: Project;
  showCode?: boolean;
}

export function ProjectCard({ project, showCode = false }: ProjectCardProps) {
  const maker = getMakerForProject(project);
  const projectHref = `#/project/${encodeURIComponent(project.slug)}`;
  const makerHref = `#/maker/${encodeURIComponent(maker.handle)}`;
  const snippetPreview = project.snippet?.code.split("\n").slice(0, 7).join("\n") ?? "";
  const versionLabel = project.cohort === "official" ? "Official demo" : project.bloodVersion;

  return (
    <article
      className="project-card"
      style={{ "--accent": project.accent, "--accent-2": project.accent2 } as CSSProperties}
      aria-labelledby={`project-title-${project.slug}`}
    >
      <a className="card-plate-link" href={projectHref} aria-label={`Open ${project.title}`}>
        <div className="plate">
          <PlateArt project={project} />
          {project.snippet && (
            <div className={`plate-code${showCode ? " is-visible" : ""}`} aria-hidden="true">
              <div className="plate-code-top">
                <span>blood</span>
                <span>code preview</span>
              </div>
              <pre>{snippetPreview}</pre>
            </div>
          )}
          <div className="plate-shade" aria-hidden="true" />
          <div className="plate-top">
            <span className="plate-folio">№ {String(project.order || 1).padStart(2, "0")}</span>
            <span className={`cohort-badge cohort-badge--${project.cohort}`}>
              {cohortLabel(project.cohort)}
            </span>
          </div>
          <span className="plate-open" aria-hidden="true">
            Open project <Icon name="arrow-up-right" size={15} />
          </span>
        </div>
      </a>

      <div className="card-body">
        <div className="card-topline">
          <a className="maker-chip" href={makerHref} title={`Projects by ${maker.name}`}>
            <span className="maker-avatar" style={{ "--avatar": maker.accent } as CSSProperties}>
              {maker.initials}
            </span>
            <span className="maker-chip-name">{maker.name}</span>
          </a>
        </div>

        <h3 className="card-title" id={`project-title-${project.slug}`}>
          <a href={projectHref}>{project.title}</a>
        </h3>
        <p className="card-tagline">{project.tagline}</p>

        <ul className="tag-row" aria-label="Tags">
          {project.tags.slice(0, 3).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="card-foot">
          <span className="card-category">{project.category}</span>
          <span className="card-version">{versionLabel}</span>
          <span className="card-foot-arrow" aria-hidden="true">
            <Icon name="arrow-right" size={15} />
          </span>
        </div>
      </div>
    </article>
  );
}
