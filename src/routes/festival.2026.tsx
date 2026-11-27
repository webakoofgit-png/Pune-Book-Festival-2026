import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { festival2026 } from "@/lib/festival";
import { festivalPreviewMeta } from "@/lib/festival-preview";

export const Route = createFileRoute("/festival/2026")({
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: "Festival 2026 | Pune Book Festival" },
      {
        name: "description",
        content:
          "Festival dates, hours, venue and confirmed programme updates for Pune Book Festival 2026.",
      },
      { property: "og:title", content: "Festival 2026 | Pune Book Festival" },
      {
        property: "og:description",
        content: "Plan for Pune Book Festival, 12–20 December 2026 at Fergusson College Ground.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.punebookfestival.org/festival/2026" }],
  }),
  component: Festival2026,
});

function Festival2026() {
  return (
    <div className="festival-page">
      <section className="subpage-hero">
        <div className="subpage-hero__inner">
          <p className="eyebrow eyebrow--light">{festival2026.edition}</p>
          <h1>Festival <em>2026</em></h1>
          <p className="subpage-hero__lead">
            Nine December days for books, readers and stories in Pune.
          </p>
          <p className="subpage-hero__marathi" lang="mr">{festival2026.marathiName}</p>
        </div>
      </section>

      <section className="edition-overview section-wrap">
        <div className="section-index">01 <span>THE EDITION</span></div>
        <div className="edition-overview__body">
          <p className="eyebrow">Save the dates</p>
          <h2>See you in Pune.</h2>
          <dl className="detail-list">
            <div><dt>Dates</dt><dd>{festival2026.dates}</dd></div>
            <div><dt>Hours</dt><dd>{festival2026.hours}</dd></div>
            <div><dt>Venue</dt><dd>{festival2026.venue}</dd></div>
          </dl>
        </div>
      </section>

      <section className="programme-preview programme-preview--subpage">
        <div className="section-wrap programme-preview__inner">
          <div>
            <div className="section-index">02 <span>PROGRAMME</span></div>
            <p className="eyebrow">Confirmed details only</p>
            <h2>Programme updates</h2>
          </div>
          <div className="programme-preview__notice">
            <p className="programme-preview__status">Announcement pending</p>
            <p>
              Session times, stages, speakers and visitor information will be published after
              organiser approval. No sessions are listed yet.
            </p>
            <Button asChild variant="outline">
              <Link to="/schedule">View schedule updates <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="campaign-callout section-wrap">
        <p className="eyebrow">Before the festival</p>
        <h2 lang="mr">शांतता... पुणेकर वाचत आहेत</h2>
        <p>Take part in the reading hour on {festival2026.shantata.date}.</p>
        <Link to="/shantata-2026" className="text-link">
          Discover Shantata <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}