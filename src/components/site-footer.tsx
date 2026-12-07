import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

import { festival2026 } from "@/lib/festival";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__identity">
          <p className="site-footer__eyebrow">Pune, December 2026</p>
          <p className="site-footer__title">A city gathers around stories.</p>
          <p className="site-footer__detail">
            {festival2026.dates} <span aria-hidden="true">·</span> {festival2026.venue}
          </p>
        </div>
        <nav aria-label="Footer navigation" className="site-footer__nav">
          <Link to="/festival/2026">Festival</Link>
          <Link to="/about">About</Link>
          <Link to="/world-record">World Record</Link>
          <Link to="/achievements">Achievements</Link>
          <Link to="/initiatives">Initiatives</Link>
          <Link to="/news">Media Centre</Link>
          <Link to="/schedule">Schedule</Link>
          <Link to="/shantata-2026">Shantata</Link>
          <Link to="/visit">Visit</Link>
          <Link to="/contact">Contact</Link>
          <a
            className="site-footer__social"
            href={festival2026.instagramUrl}
            aria-label="Pune Book Festival on Instagram"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram aria-hidden="true" />
          </a>
        </nav>
        <p className="site-footer__note">
          © {festival2026.year} Pune Book Festival · {festival2026.venueName}. Designed &amp;
          Developed By <a href="https://www.praaviconsultants.in/">Praavi Consultants</a>
        </p>
      </div>
    </footer>
  );
}
