import { brand } from "@/data/brand";

export default function Contact() {
  return (
    <footer id="contact" className="brand-footer brand-container">
      <p className="brand-kicker">Professional connections</p>
      <h2>Let’s build something meaningful.</h2>
      <p>
        I welcome professional connections, technical discussions and
        opportunities across software development, enterprise technology and
        cloud-native systems.
      </p>
      <div className="brand-actions">
        <a className="brand-button primary" href={brand.linkedin}>
          Connect on LinkedIn
        </a>
        <a className="brand-button" href={brand.github}>
          View GitHub
        </a>
      </div>
      <div className="brand-footer-bottom">
        <span>{brand.name} · Professional portfolio</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
