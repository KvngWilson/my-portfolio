import { Code2, Database, Cloud, ShieldCheck } from "lucide-react";
import { brand } from "@/data/brand";
import { Section, Tags } from "@/components/shared/Section";
const icons = [Code2, Database, Cloud, ShieldCheck];
export default function Expertise() {
  return (
    <Section
      id="expertise"
      eyebrow="Capabilities / 02"
      title="Engineering expertise"
      intro="A multidisciplinary toolkit spanning application development, infrastructure and secure systems."
    >
      <div className="brand-grid">
        {brand.competencies.map((item, index) => {
          const Icon = icons[index] ?? Code2;
          return (
            <article className="brand-card" key={item.title}>
              <Icon className="expertise-icon" size={25} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Tags items={item.skills} label={`${item.title} technologies`} />
            </article>
          );
        })}
      </div>
    </Section>
  );
}
