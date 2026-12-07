import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock, Info, MapPin } from "lucide-react";

import festivalEntrance from "@/assets/gallery/photo-11.webp";
import { Button } from "@/components/ui/button";
import { festival2026 } from "@/lib/festival";
import { festivalPreviewMeta } from "@/lib/festival-preview";

export const Route = createFileRoute("/visit")({
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: "Plan Your Visit | Pune Book Festival 2026" },
      {
        name: "description",
        content:
          "Find confirmed dates, hours and venue information for Pune Book Festival 2026.",
      },
      { property: "og:title", content: "Plan Your Visit | Pune Book Festival 2026" },
      {
        property: "og:description",
        content: `${festival2026.name} runs ${festival2026.dates} at ${festival2026.venue}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.punebookfestival.org/visit" }],
  }),
  component: Visit,
});

function Visit() {
  return (
    <div className="festival-page">
      <section className="subpage-hero visit-hero" aria-labelledby="visit-heading">
        <div className="subpage-hero__inner">
          <div>
            <p className="eyebrow">Plan ahead</p>
            <h1 id="visit-heading">Your visit, <em>in Pune.</em></h1>
            <p className="subpage-hero__lead">
              The essential details for finding your way to the festival.
            </p>
          </div>
          <img
            className="visit-hero__photo"
            src={festivalEntrance}
            alt="2024 Pune Book Festival entrance gate decorated with open books"
            width={1280}
            height={683}
            fetchPriority="high"
          />
        </div>
      </section>
      <section className="visit-details section-wrap" aria-labelledby="visit-dates-heading">
        <div className="visit-details__body">
          <div className="visit-details__labels">
            <div className="section-index">01 <span>WHEN & WHERE</span></div>
            <p className="eyebrow">Festival 2026</p>
          </div>
          <h2 id="visit-dates-heading">Save the dates.</h2>
          <dl className="visit-facts">
            <div className="visit-facts__date">
              <dt>
                <CalendarDays aria-hidden="true" /> Dates
              </dt>
              <dd>
                <span className="visit-facts__date-range">{festival2026.dateRange}</span>{" "}
                <span>{festival2026.dateMonth} {festival2026.year}</span>
              </dd>
            </div>
            <div>
              <dt>
                <Clock aria-hidden="true" /> Hours
              </dt>
              <dd>{festival2026.hours}</dd>
            </div>
            <div>
              <dt>
                <MapPin aria-hidden="true" /> Venue
              </dt>
              <dd>{festival2026.venue}, {festival2026.venueRegion}</dd>
            </div>
          </dl>
          <div className="visit-details__footer">
            <p className="visit-details__note">
              <Info aria-hidden="true" />
              <span>
                Entry, directions, transport, parking and accessibility details will be announced
                once confirmed.
              </span>
            </p>
            <Button asChild size="lg" className="shrink-0">
              <Link to="/festival/2026">
                Festival information <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section-wrap festival-archive__section" aria-labelledby="visitor-guide">
        <h2 id="visitor-guide">Visitor guide</h2>
        <ul className="festival-archive__results">
          <li><h3><Link to="/visit/$section" params={{ section: "map" }}>Map &amp; directions</Link></h3><p>Find the festival grounds and check the status of the site map.</p></li>
          <li><h3><Link to="/visit/$section" params={{ section: "facilities" }}>On-site facilities</Link></h3><p>Find directions and visitor advisory updates.</p></li>
          <li><h3><Link to="/visit/$section" params={{ section: "faq" }}>Visitor FAQs</Link></h3><p>Answers about opening hours, location and entry updates.</p></li>
        </ul>
      </section>
    </div>
  );
}
