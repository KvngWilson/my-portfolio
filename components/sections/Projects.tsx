import { brand } from "@/data/brand";
import { Section } from "@/components/shared/Section";
import ProjectCard from "@/components/shared/ProjectCard";
export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected work / 01"
      title="Engineering projects"
      intro="Practical and academic projects exploring business requirements, system design and implementation."
    >
      <div className="brand-grid">
        {brand.projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
      <a className="brand-button all-projects" href={brand.github}>
        Explore all repositories ↗
      </a>
    </Section>
  );
}
