import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/brand";
import { Tags } from "./Section";
export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="brand-card brand-project">
      <div className="project-top">
        <span className="brand-project-number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="project-category">{project.category}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <Tags items={project.skills} label={`${project.name} technologies`} />
      <a className="brand-link" href={project.url}>
        View repository <ArrowUpRight size={17} aria-hidden="true" />
        <span className="sr-only"> for {project.name}</span>
      </a>
    </article>
  );
}
