import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";

import festivalLogo from "@/assets/logos/pune-book-festival-logo.webp";
import { Button } from "@/components/ui/button";
import { festival2026 } from "@/lib/festival";

const navItems = [
  { label: "Festival 2026", to: "/festival/2026" as const },
  { label: "About", to: "/about" as const },
  { label: "Schedule", to: "/schedule" as const },
  { label: "Shantata", to: "/shantata-2026" as const },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = useLocation({ select: (location) => location.pathname === "/" });
  const { shantata } = festival2026;

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-header__inner">
        <Link to="/" className="festival-brand" aria-label="Pune Book Festival 2026 home">
          <img className="festival-brand__mark" src={festivalLogo} alt="" width={230} height={90} />
          <span className="festival-brand__name">
            <strong>Pune Book Festival</strong>
            <span>{festival2026.dates}</span>
          </span>
        </Link>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="hidden [@media(max-width:760px)]:inline-flex"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="festival-navigation"
          title={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>

        <nav
          id="festival-navigation"
          aria-label="Main navigation"
          className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "site-nav__link site-nav__link--active" }}
              className="site-nav__link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild size="sm" className="site-nav__visit text-sm">
            <Link to="/visit" onClick={() => setMenuOpen(false)}>
              Plan your visit
            </Link>
          </Button>
        </nav>
      </div>
      {isHome && (
        <div className="announcement-strip">
          <p>
            <span lang="mr">{shantata.name}</span>
            <span className="announcement-strip__timing">
              <time dateTime={new Date(shantata.startsAt).toISOString().slice(0, 10)}>
                {shantata.date}
              </time>
              <span aria-hidden="true"> · </span>
              {shantata.hours}
            </span>
          </p>
          <Link
            to="/shantata-2026"
            className="announcement-strip__link"
            onClick={() => setMenuOpen(false)}
          >
            <span className="announcement-strip__link-label">Join the reading hour</span>
            <span className="announcement-strip__link-short">Join in</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
