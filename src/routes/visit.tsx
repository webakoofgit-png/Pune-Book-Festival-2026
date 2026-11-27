import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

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
        content: "Pune Book Festival runs 12–20 December 2026 at Fergusson College Ground, Pune.",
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
      <section className="subpage-hero subpage-hero--coral">
        <div className="subpage-hero__inner">
          <p className="eyebrow eyebrow--light">Plan ahead</p>
          <h1>Your visit, <em>in Pune.</em></h1>
          <p className="subpage-hero__lead">The essential details for finding your way to the festival.</p>
        </div>
      </section>
      <section className="visit-details section-wrap">
        <div className="section-index">01 <span>WHEN & WHERE</span></div>
        <div className="visit-details__body">
          <p className="eyebrow">Festival 2026</p>
          <h2>Save the dates.</h2>
          <dl className="detail-list detail-list--large">
            <div><dt>Dates</dt><dd>{festival2026.dates}</dd></div>
            <div><dt>Hours</dt><dd>{festival2026.hours}</dd></div>
            <div><dt>Venue</dt><dd>{festival2026.venue}</dd></div>
          </dl>
          <p className="approval-note">
            Directions, entry policy, transport, parking and accessibility details will be added
            after organiser confirmation.
          </p>
          <Link to="/festival/2026" className="text-link">
            Festival information <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}