import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectArt } from "../visuals/ProjectArt";
import styles from "./sections.module.css";

export function ProjectCard({ project, compact }: { project: Project; compact?: boolean }) {
  const facts = compact ? [] : [
    ["Challenge", project.challenge],
    ["Our solution", project.solution],
    ["Outcome", project.outcome],
  ].filter(([, value]) => value);

  return (
    <article className={styles.project} data-pointer="tilt">
      <div className={styles.media}>{project.image
        ? <img src={project.image} alt={`${project.name} website homepage`} width={1440} height={900} loading="lazy" />
        : <ProjectArt kind={project.art ?? "catalog"} name={project.name} />}</div>
      <div className={styles.projectBody}>
        <h3>{project.name}</h3>
        <p className={styles.meta}>{project.industry} · {project.services}</p>
        {!compact && <p>{project.overview}</p>}
        {facts.length > 0 && <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        {!compact && project.url && (
          <a href={project.url} className="arrow-link" target="_blank" rel="noopener">Visit website<span className="visually-hidden"> of {project.name} (opens in a new tab)</span> <ArrowUpRight size={17} aria-hidden="true" /></a>
        )}
      </div>
    </article>
  );
}
