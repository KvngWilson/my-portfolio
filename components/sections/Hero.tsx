import { brand } from "@/data/brand";

export default function Hero() {
  return (
    <section id="home" className="brand-hero" aria-labelledby="hero-title">
      <div>
        <p className="brand-kicker">Software development & technology</p>
        <h1 id="hero-title">
          {brand.name}
          <span>.</span>
        </h1>
        <p className="brand-role">
          Full-Stack Development & Backend Engineering
        </p>
        <p className="brand-lead">
          Building secure, scalable and reliable software systems. Exploring the
          intersection of enterprise applications, cloud-native technologies and
          application security.
        </p>
        <div className="brand-actions">
          <a className="brand-button primary" href="#projects">
            Explore my work <span aria-hidden="true">↗</span>
          </a>
          <a className="brand-button" href={brand.linkedin}>
            Connect on LinkedIn
          </a>
        </div>
      </div>
      <aside className="brand-focus" aria-label="Engineering focus">
        <p className="brand-kicker">Engineering focus</p>
        {[
          "Enterprise applications",
          "Backend & database systems",
          "Cloud-native development",
          "Application security",
        ].map((item, index) => (
          <div key={item}>
            <span aria-hidden="true">0{index + 1}</span>
            {item}
          </div>
        ))}
      </aside>
    </section>
  );
}
