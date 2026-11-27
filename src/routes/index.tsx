import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CalendarDays, Camera, Clock, MapPin } from "lucide-react";

import festivalGrounds from "@/assets/gallery/photo-3.webp";
import childrenReading from "@/assets/programme/children-reading.webp";
import shushingBoy from "@/assets/shantata/shushing-boy.webp";
import { FestivalBook } from "@/components/festival-book";
import { Button } from "@/components/ui/button";
import { festival2026 } from "@/lib/festival";
import { festivalPreviewMeta } from "@/lib/festival-preview";

const shantataDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
}).format(festival2026.shantata.startsAt);

export const Route = createFileRoute("/")({
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: "Pune Book Festival 2026 | Where Stories Come Alive" },
      {
        name: "description",
        content:
          "Join Pune Book Festival 2026 at Fergusson College Ground from 12–20 December, 11 AM–8 PM IST. Discover the Shantata reading campaign.",
      },
      { property: "og:title", content: "Pune Book Festival 2026 | Where Stories Come Alive" },
      {
        property: "og:description",
        content:
          "Nine days of books and shared stories in Pune, 12–20 December 2026 at Fergusson College Ground.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.punebookfestival.org/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="festival-page">
      <FestivalBook />

      <section className="festival-facts" aria-label="Festival details">
        <ul className="festival-facts__inner">
          <li>
            <CalendarDays aria-hidden="true" />
            <dl>
              <dt>Dates</dt>
              <dd>{festival2026.dates}</dd>
            </dl>
          </li>
          <li>
            <Clock aria-hidden="true" />
            <dl>
              <dt>Daily hours</dt>
              <dd>{festival2026.hours}</dd>
            </dl>
          </li>
          <li>
            <MapPin aria-hidden="true" />
            <dl>
              <dt>Venue</dt>
              <dd>{festival2026.venue}</dd>
            </dl>
          </li>
        </ul>
      </section>

      <section id="festival-intro" className="festival-intro" aria-labelledby="festival-intro-title">
        <div className="festival-intro__body">
          <p className="eyebrow">Pune Book Festival</p>
          <h2 id="festival-intro-title">
            A city, <em>a million stories.</em>
          </h2>
          <p className="festival-intro__lead">
            Browse books in Marathi, Hindi and English, meet writers and publishers, and find
            something new to read.
          </p>
          <Button asChild size="lg" className="h-11 px-5">
            <Link to="/about">
              Discover the festival <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <figure className="festival-intro__photo">
          <img
            src={festivalGrounds}
            alt="Aerial view of the Pune Book Festival exhibition tents"
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span>
              <Camera aria-hidden="true" /> Festival from above
            </span>
            <Link to="/about" hash="festival-photos">
              View photo archive <ArrowUpRight aria-hidden="true" />
            </Link>
          </figcaption>
        </figure>
      </section>

      <section className="shantata-band">
        <div className="shantata-band__inner">
          <img
            className="shantata-band__illustration"
            src={shushingBoy}
            alt=""
            width={420}
            height={550}
            loading="lazy"
            decoding="async"
          />
          <div>
            <p className="eyebrow eyebrow--light">A citywide reading hour</p>
            <h2 lang="mr">शांतता... पुणेकर वाचत आहेत</h2>
            <p>
              Read anywhere · {shantataDate} · {festival2026.shantata.hours}
            </p>
          </div>
          <Button asChild size="lg" className="button-paper">
            <Link to="/shantata-2026">
              Explore Shantata <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      <section
        className="programme-preview programme-preview--home"
        aria-labelledby="programme-preview-title"
      >
        <div>
          <p className="eyebrow">The 2026 programme</p>
          <h2 id="programme-preview-title">
            Every page <em>has a place.</em>
          </h2>
          <p className="programme-preview__summary">
            The schedule will be published once the organisers confirm the sessions.
          </p>
          <Button asChild size="lg" className="rounded-full px-5">
            <Link to="/schedule">
              Programme updates <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <img
          className="programme-preview__illustration"
          src={childrenReading}
          alt="Illustration of four children reading colourful books together"
          width={760}
          height={727}
          loading="lazy"
          decoding="async"
        />
      </section>

      <section className="visit-band">
        <div className="visit-band__inner">
          <div>
            <p className="eyebrow eyebrow--light">Make a day of it</p>
            <h2>Meet us among the books.</h2>
            <p>{festival2026.venue}</p>
          </div>
          <Button asChild size="lg" className="button-paper">
            <Link to="/visit">
              Plan your visit <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
