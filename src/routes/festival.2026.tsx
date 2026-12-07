import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";

import festivalGrounds from "@/assets/gallery/photo-3.webp";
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
        content: `Plan for ${festival2026.name}, ${festival2026.dates} at ${festival2026.venue}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.punebookfestival.org/festival/2026" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Event",
        name: festival2026.name,
        startDate: festival2026.startsOn,
        endDate: festival2026.endsOn,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: festival2026.venueName, address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" } },
        organizer: { "@type": "Organization", name: festival2026.organiser, url: "https://www.nbtindia.gov.in/" },
        url: "https://www.punebookfestival.org/festival/2026",
      }).replaceAll("<", "\\u003c"),
    }],
  }),
  component: Festival2026,
});

function Festival2026() {
  return (
    <div className="festival-page">
      <section className="subpage-hero">
        <div className="subpage-hero__inner">
          <p className="eyebrow eyebrow--light">{festival2026.edition}</p>
          <h1>Festival <em>{festival2026.year}</em></h1>
          <p className="subpage-hero__lead">
            Nine days of books, literature and reading, organised by {festival2026.organiser}.
          </p>
          <p className="subpage-hero__marathi" lang="mr">{festival2026.marathiName}</p>
        </div>
      </section>

      <section className="edition-overview section-wrap" aria-labelledby="edition-overview-title">
        <div className="edition-overview__body">
          <h2 id="edition-overview-title">See you in Pune.</h2>
          <p className="edition-overview__date">
            <span>{festival2026.dateRange}</span> {festival2026.dateMonth} {festival2026.year}
          </p>
          <dl className="edition-overview__facts">
            <div><dt><Clock aria-hidden="true" /> Daily hours</dt><dd>{festival2026.hours}</dd></div>
            <div><dt><MapPin aria-hidden="true" /> Venue</dt><dd>{festival2026.venue}</dd></div>
          </dl>
          <Button asChild><Link to="/visit">Plan your visit <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
        <figure className="edition-overview__photo">
          <img src={festivalGrounds} alt="Aerial view of the Pune Book Festival exhibition tents" width={1600} height={900} loading="lazy" decoding="async" />
          <figcaption>From the festival photo archive</figcaption>
        </figure>
      </section>

      <section className="programme-update" aria-labelledby="programme-update-title">
        <div className="section-wrap programme-update__inner">
          <span className="programme-update__icon" aria-hidden="true"><CalendarDays /></span>
          <div>
            <p className="eyebrow eyebrow--light">Schedule announcement pending</p>
            <h2 id="programme-update-title">Programme updates</h2>
            <p>
              Once confirmed, session times, speakers and stages will be listed in the schedule.
            </p>
          </div>
          <Button asChild className="button-paper">
            <Link to="/schedule">View schedule updates <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>

      <section className="section-wrap festival-archive__section" aria-labelledby="edition-tracks">
        <h2 id="edition-tracks">Festival programmes</h2>
        <ul className="festival-archive__results">
          <li><h3><Link to="/litfest">Pune Lit Fest</Link></h3><p>Literary conversations and the previous edition’s programme.</p></li>
          <li><h3><Link to="/festival/2026/$programme" params={{ programme: "book-launches" }}>Book launches</Link></h3><p>Programme information and highlights from past launches.</p></li>
          <li><h3><Link to="/initiatives/$initiative" params={{ initiative: "childrens-corner" }}>Children’s Corner</Link></h3><p>Storytelling and creative activities for young readers.</p></li>
          <li><h3><Link to="/festival/2026/$programme" params={{ programme: "cultural-programmes" }}>Cultural programmes</Link></h3><p>Discover the festival’s processions and performances.</p></li>
        </ul>
        <div className="festival-archive__source-links">
          <Link to="/authors" className="text-link">Authors and speakers <ArrowRight aria-hidden="true" /></Link>
          <Link to="/participate" className="text-link">Take part <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="campaign-callout section-wrap">
        <p className="eyebrow">Before the festival</p>
        <h2 lang="mr">{festival2026.shantata.name}</h2>
        <p>Take part in the reading hour on {festival2026.shantata.date}, {festival2026.shantata.hours}.</p>
        <Link to="/shantata-2026" className="text-link">
          Discover Shantata <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
