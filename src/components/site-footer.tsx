import { Link } from "@tanstack/react-router";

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
          <Link to="/schedule">Schedule</Link>
          <Link to="/shantata-2026">Shantata</Link>
          <Link to="/visit">Visit</Link>
        </nav>
        <p className="site-footer__note">Official programme details will be shared when approved.</p>
      </div>
    </footer>
  );
}