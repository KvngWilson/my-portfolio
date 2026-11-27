import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";
import Projects from "@/components/sections/Projects";
import Approach from "@/components/sections/Approach";
import Contact from "@/components/sections/Contact";
import { brand } from "@/data/brand";
export default function Home() {
  return (
    <div className="professional-portfolio">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="brand-container" tabIndex={-1}>
        <Hero />
        <Projects />
        <Expertise />
        <About />
        <Approach />
      </main>
      <Contact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: brand.name,
            jobTitle: "Software Developer",
            description: brand.description,
            sameAs: [brand.github, brand.linkedin],
            knowsAbout: brand.competencies.flatMap((item) => item.skills),
          }).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
