import { brand } from "@/data/brand";
const navigation = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
export default function Header() {
  return (
    <header className="site-header">
      <div className="brand-header brand-container">
        <a
          className="brand-logo"
          href="#home"
          aria-label={`${brand.name} home`}
        >
          WE<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-social" href={brand.github}>
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
