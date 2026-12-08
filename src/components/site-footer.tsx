import { Link } from "@tanstack/react-router";
import { CalendarDays, Facebook, Instagram, MapPin, Youtube } from "lucide-react";

import xLogo from "@/assets/social/x.svg";
import { festival2026 } from "@/lib/festival";

const socialLinks = [
  { name: "Instagram", href: festival2026.instagramUrl, icon: <Instagram aria-hidden="true" /> },
  { name: "Facebook", href: festival2026.facebookUrl, icon: <Facebook aria-hidden="true" /> },
  { name: "X (Twitter)", href: festival2026.xUrl, icon: <img src={xLogo} alt="" /> },
  { name: "YouTube", href: festival2026.youtubeUrl, icon: <Youtube aria-hidden="true" /> },
];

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
          <div className="site-footer__social-links">
            {socialLinks.map(({ name, href, icon }) => (
              <a
                key={name}
                className="site-footer__social"
                href={href}
                aria-label={`Pune Book Festival on ${name}`}
                title={name}
                target="_blank"
                rel="noopener noreferrer"
              >
                {icon}
              </a>
            ))}
          </div>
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
