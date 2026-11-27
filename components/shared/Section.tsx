import type { ReactNode } from "react";
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="brand-section" aria-labelledby={`${id}-title`}>
      <div className="section-heading">
        <p className="brand-kicker">{eyebrow}</p>
        <h2 id={`${id}-title`}>{title}</h2>
        {intro && <p className="brand-intro">{intro}</p>}
      </div>
      {children}
    </section>
  );
}
export function Tags({
  items,
  label,
}: {
  items: readonly string[];
  label: string;
}) {
  return (
    <ul className="brand-tags" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
