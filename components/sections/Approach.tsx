const principles = [
  {
    title: "Understand the problem",
    description:
      "Translate business requirements into clear, practical technical objectives.",
  },
  {
    title: "Design and implement",
    description:
      "Favour modular architecture, secure defaults and maintainable interfaces.",
  },
  {
    title: "Validate and improve",
    description:
      "Use testing, documentation and feedback to improve reliability and delivery.",
  },
];

export default function Approach() {
  return (
    <section className="brand-section" aria-labelledby="approach-title">
      <p className="brand-kicker">Engineering philosophy</p>
      <h2 id="approach-title">How I approach technology</h2>
      <div className="brand-grid brand-three">
        {principles.map((item, index) => (
          <article className="brand-card" key={item.title}>
            <p className="brand-project-number" aria-hidden="true">
              0{index + 1}
            </p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
