import { Icon } from "@/components/icons";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "#product" },
      { label: "Features", href: "#features" },
      { label: "UI components", href: "#components" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Changelog", href: "#product" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#testimonials" },
      { label: "Customers", href: "#testimonials" },
      { label: "Careers", href: "mailto:hello@northstar.app" },
      { label: "Contact", href: "mailto:hello@northstar.app" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help center", href: "mailto:hello@northstar.app" },
      { label: "Community", href: "mailto:hello@northstar.app" },
      { label: "Privacy", href: "mailto:hello@northstar.app" },
      { label: "Terms", href: "mailto:hello@northstar.app" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a aria-label="Northstar home" className="brand brand--footer" href="#home">
              <span className="brand__mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              <span>northstar</span>
            </a>
            <p>Make great work happen.</p>
            <a className="footer-email" href="mailto:hello@northstar.app">
              hello@northstar.app <Icon name="arrow-up-right" size={14} />
            </a>
          </div>
          {footerGroups.map((group) => (
            <div className="footer-column" key={group.title}>
              <h3>{group.title}</h3>
              {group.links.map((link) => (
                <a href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Northstar, Inc. All rights reserved.</span>
          <span className="footer-made">
            Made for teams going places <span aria-hidden="true">✳</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
