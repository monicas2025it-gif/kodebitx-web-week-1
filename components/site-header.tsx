"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Components", href: "#components" },
  { label: "Customers", href: "#testimonials" },
];

interface SiteHeaderProps {
  onGetStarted: () => void;
}

export function SiteHeader({ onGetStarted }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a aria-label="Northstar home" className="brand" href="#home" onClick={closeMenu}>
          <span className="brand__mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>northstar</span>
        </a>

        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <Button className="header-cta" onClick={onGetStarted} size="small">
            Start for free <Icon name="arrow-right" size={15} />
          </Button>
          <Button
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            ref={menuButtonRef}
            variant="ghost"
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </Button>
        </div>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="mobile-nav" id="mobile-navigation">
          {links.map((link) => (
            <a href={link.href} key={link.label} onClick={closeMenu}>
              {link.label}
              <Icon name="arrow-up-right" size={16} />
            </a>
          ))}
          <Button
            onClick={() => {
              closeMenu();
              onGetStarted();
            }}
          >
            Start for free <Icon name="arrow-right" size={16} />
          </Button>
        </nav>
      )}
    </header>
  );
}
