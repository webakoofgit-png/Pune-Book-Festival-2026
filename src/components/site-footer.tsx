import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, Instagram, MapPin } from "lucide-react";

import { festival2026 } from "@/lib/festival";

const footerGroups = [
  {
    title: "Plan your visit",
    links: [
      { label: "Festival 2026", to: "/festival/2026" },
      { label: "Schedule", to: "/schedule" },
      { label: "Visitor information", to: "/visit" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "About the festival", to: "/about" },
      { label: "Achievements", to: "/achievements" },
      { label: "World Records", to: "/world-record" },
      { label: "Past editions", to: "/editions" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Initiatives", to: "/initiatives" },
      { label: "Shantata", to: "/shantata-2026" },
      { label: "Media Centre", to: "/news" },
      { label: "Contact", to: "/contact" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__identity">
          <Link to="/" className="site-footer__title">
            Pune Book Festival
          </Link>
          <ul className="site-footer__details">
            <li>
              <CalendarDays aria-hidden="true" /> {festival2026.dates}
            </li>
            <li>
              <MapPin aria-hidden="true" /> {festival2026.venue}
            </li>
          </ul>
          <a
            className="site-footer__social"
            href={festival2026.instagramUrl}
            aria-label="Pune Book Festival on Instagram"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram aria-hidden="true" /> Instagram <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <nav aria-label="Footer navigation" className="site-footer__nav">
          {footerGroups.map(({ title, links }) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} activeOptions={{ exact: true }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="site-footer__note">
          <p>© {festival2026.year} Pune Book Festival</p>
          <p>
            Designed &amp; developed by{" "}
            <a href="https://www.praaviconsultants.in/">Praavi Consultants</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
