import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarDays, Clock, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { festival2026 } from "@/lib/festival";
import { festivalPreviewMeta } from "@/lib/festival-preview";
import { festivalSchedule } from "@/lib/festival-schedule";

const programmeDescription =
  "Browse the Pune Lit Fest sessions and Cultural Festival performances by date.";
const dayLabel = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  timeZone: "UTC",
});
const sessionTime = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "UTC",
});

function formatTime(time: string) {
  return sessionTime.format(new Date(`${festival2026.startsOn}T${time}:00Z`));
}

export const Route = createFileRoute("/schedule")({
  validateSearch: ({ day }: Record<string, unknown>) => ({
    day: festivalSchedule.find((entry) => entry.day === day)?.day ?? festivalSchedule[0].day,
  }),
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: "Schedule | Pune Book Festival 2026" },
      {
        name: "description",
        content: programmeDescription,
      },
      { property: "og:title", content: "Schedule | Pune Book Festival 2026" },
      {
        property: "og:description",
        content: programmeDescription,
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
  const { day: selectedDay } = Route.useSearch();
  const programme = festivalSchedule.find(({ day }) => day === selectedDay) ?? festivalSchedule[0];
  const { day, events } = programme;
  const date = `${festival2026.startsOn.slice(0, 8)}${day}`;
  const festivalDetails = [
    { label: "Festival dates", value: dates, Icon: CalendarDays },
    { label: "Book exhibition hours", value: hours, Icon: Clock },
    { label: "Venue", value: venue, Icon: MapPin },
  ];

  return (
    <div className="festival-page">
      <section className="subpage-hero subpage-hero--saffron">
        <div className="subpage-hero__inner">
          <h1>
            Festival <em>schedule</em>
          </h1>
          <p className="subpage-hero__lead">{programmeDescription}</p>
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
      <section className="programme-schedule section-wrap" aria-labelledby="festival-programme">
        <h2 id="festival-programme">Day-by-day programme</h2>
        <p>All times are in IST. Evening performances have their own timings.</p>
        <nav className="programme-schedule__dates" aria-label="Choose a programme date">
          {festivalSchedule.map(({ day: option }) => (
            <Link
              key={option}
              to="/schedule"
              search={{ day: option }}
              resetScroll={false}
              activeOptions={{ exact: true }}
              aria-current={option === selectedDay ? "date" : undefined}
              data-selected={option === selectedDay}
            >
              {option} Dec
            </Link>
          ))}
        </nav>

        <div aria-live="polite">
          <section className="programme-schedule__day" aria-labelledby={`schedule-dec-${day}`}>
            <h3 className="programme-schedule__date" id={`schedule-dec-${day}`}>
              <time dateTime={date}>
                <span>{dayLabel.format(new Date(`${date}T00:00:00Z`))}</span>
                {day} {festival2026.dateMonth}
              </time>
            </h3>
            <ul className="programme-schedule__events">
              {events.map((event) => {
                const [start, end] = event.time;
                const isLitFest = event.track === "lit-fest";

                return (
                  <li
                    className="programme-schedule__event"
                    key={event.title}
                    data-track={event.track}
                  >
                    <p className="programme-schedule__time">
                      <time dateTime={start}>{formatTime(start)}</time>
                      {" – "}
                      <time dateTime={end}>{formatTime(end)}</time>
                    </p>
                    <div>
                      <div className="programme-schedule__event-heading">
                        <h4 lang={isLitFest ? (event.titleLang ?? "mr") : "en"}>{event.title}</h4>
                        <div className="programme-schedule__labels">
                          <span className="programme-schedule__track">
                            {isLitFest ? "Pune Lit Fest" : "Cultural Festival"}
                          </span>
                          {isLitFest && <span>{event.language}</span>}
                          {isLitFest && event.venue && <span>{event.venue}</span>}
                        </div>
                      </div>
                      {isLitFest && (
                        <dl className="programme-schedule__people">
                          <div>
                            <dt>Speakers</dt>
                            <dd lang="mr">{event.speakers}</dd>
                          </div>
                          <div>
                            <dt>Moderator</dt>
                            <dd lang="mr">{event.moderator}</dd>
                          </div>
                        </dl>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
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
