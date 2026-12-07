import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarDays, Clock, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { festivalPreviewMeta } from "@/lib/festival-preview";
import { festival2026 } from "@/lib/festival";

export const Route = createFileRoute("/schedule")({
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: "Schedule | Pune Book Festival 2026" },
      {
        name: "description",
        content: "Official programme and session updates for Pune Book Festival 2026.",
      },
      { property: "og:title", content: "Schedule | Pune Book Festival 2026" },
      {
        property: "og:description",
        content: "The 2026 programme will be published after organiser approval.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.punebookfestival.org/schedule" }],
  }),
  component: Schedule,
});

function Schedule() {
  const { dates, hours, venue, shantata } = festival2026;
  const festivalDetails = [
    { label: "Festival dates", value: dates, Icon: CalendarDays },
    { label: "Daily opening hours", value: hours, Icon: Clock },
    { label: "Venue", value: venue, Icon: MapPin },
  ];

  return (
    <div className="festival-page">
      <section className="subpage-hero subpage-hero--saffron">
        <div className="subpage-hero__inner">
          <h1>
            Festival <em>schedule</em>
          </h1>
          <p className="subpage-hero__lead">
            Programme and session updates for {festival2026.name}.
          </p>
        </div>
      </section>
      <section className="festival-facts" aria-label="Festival dates, hours and venue">
        <ul className="festival-facts__inner">
          {festivalDetails.map(({ label, value, Icon }) => (
            <li key={label}>
              <Icon aria-hidden="true" />
              <dl>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </dl>
            </li>
          ))}
        </ul>
      </section>
      <section className="schedule-empty section-wrap" aria-labelledby="festival-programme">
        <div className="section-index">
          01 <span>PROGRAMME</span>
        </div>
        <div className="schedule-empty__body">
          <h2 id="festival-programme">Day-by-day programme to follow</h2>
          <p>
            Confirmed session titles, times, stages and speakers will appear here after organiser
            approval.
          </p>
        </div>
      </section>
      <section className="programme-update" aria-labelledby="schedule-shantata">
        <div className="programme-update__inner section-wrap">
          <span className="programme-update__icon">
            <BookOpen aria-hidden="true" />
          </span>
          <div>
            <p className="eyebrow">Before the festival</p>
            <h2 id="schedule-shantata">Shantata reading hour</h2>
            <p>
              {shantata.date} · {shantata.hours}
            </p>
          </div>
          <Button asChild className="button-paper">
            <Link to="/shantata-2026">
              View campaign details <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
