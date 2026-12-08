import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CalendarDays, Camera, Clock, MapPin } from "lucide-react";

import festivalGrounds from "@/assets/gallery/photo-3.webp";
import shantataLogo from "@/assets/logos/shantata logo .png";
import childrenReading from "@/assets/programme/children-reading.webp";
import { FestivalBook } from "@/components/festival-book";
import { InstagramFeed } from "@/components/instagram-feed";
import { AchievementTiles, ArchiveImpact, EditionLinks } from "@/components/festival-archive";
import { Button } from "@/components/ui/button";
import { festival2026 } from "@/lib/festival";
import { festivalPreviewMeta } from "@/lib/festival-preview";
import { newsArticles } from "@/lib/festival-resources";

const shantataDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: festival2026.timeZone,
}).format(festival2026.shantata.startsAt);

const homeTitle = `${festival2026.name} | Dates, Schedule, Authors & Book Exhibition`;
const homeDescription =
  `Explore the fourth edition at ${festival2026.venue}. Find festival dates, programme updates, book exhibitions, reading initiatives and visitor information.`;

export const Route = createFileRoute("/")({
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: homeTitle },
      {
        name: "description",
        content: homeDescription,
      },
      { property: "og:title", content: homeTitle },
      {
        property: "og:description",
        content: homeDescription,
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
            A celebration of books, ideas and the joy of reading. Join Pune for the fourth edition
            at {festival2026.venue}.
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
            className="shantata-band__logo"
            src={shantataLogo}
            alt=""
            width={1080}
            height={1080}
            loading="lazy"
            decoding="async"
          />
          <div className="shantata-band__copy">
            <p className="eyebrow eyebrow--light">A citywide reading hour</p>
            <h2 lang="mr">{festival2026.shantata.name}</h2>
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
            Browse Pune Lit Fest sessions and Cultural Festival performances by date.
          </p>
          <Button asChild size="lg" className="rounded-full px-5">
            <Link to="/schedule">
              View schedule <ArrowRight aria-hidden="true" />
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

      <section
        className="bg-festival-wine-dark text-white [&_h2]:text-white [&_a]:text-white"
        aria-labelledby="visitor-shortcuts"
      >
        <div className="section-wrap festival-archive__section">
          <h2 id="visitor-shortcuts">Find your way around the festival</h2>
          <nav className="festival-archive__source-links" aria-label="Festival shortcuts">
            <Link className="text-link" to="/schedule">View Schedule <ArrowRight aria-hidden="true" /></Link>
            <Link className="text-link" to="/visit/$section" params={{ section: "map" }}>Map &amp; directions <ArrowRight aria-hidden="true" /></Link>
            <Link className="text-link" to="/authors">Authors &amp; Speakers <ArrowRight aria-hidden="true" /></Link>
            <Link className="text-link" to="/exhibitors">Exhibitors <ArrowRight aria-hidden="true" /></Link>
            <Link className="text-link" to="/litfest">Pune Lit Fest <ArrowRight aria-hidden="true" /></Link>
            <Link className="text-link" to="/initiatives/$initiative" params={{ initiative: "childrens-corner" }}>Children’s Corner <ArrowRight aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>

      <section className="festival-archive__tint" aria-labelledby="home-achievements">
        <div className="section-wrap festival-archive__section">
          <h2 id="home-achievements">Our Achievements</h2>
          <ArchiveImpact lang="en" />
          <AchievementTiles lang="en" limit={6} />
          <div className="festival-archive__source-links"><Link className="text-link" to="/achievements">View all achievements <ArrowRight aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="section-wrap festival-archive__section" aria-labelledby="home-editions">
        <h2 id="home-editions">The festival by year</h2>
        <EditionLinks />
      </section>

      <section className="festival-archive__tint" aria-labelledby="home-news">
        <div className="section-wrap festival-archive__section">
          <h2 id="home-news">Latest festival news</h2>
          <ul className="festival-archive__results">{Object.entries(newsArticles).map(([slug, news]) => <li key={slug}>
            <p className="eyebrow"><time dateTime={news.date}>{new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(news.date))}</time></p>
            <h3><Link to="/news/$slug" params={{ slug }}>{news.title.en}</Link></h3><p>{news.intro.en}</p>
          </li>)}</ul>
          <div className="festival-archive__source-links">
            <Link className="text-link" to="/initiatives">Explore all initiatives <ArrowRight aria-hidden="true" /></Link>
            <Link className="text-link" to="/news">Media Centre <ArrowRight aria-hidden="true" /></Link>
            <Link className="text-link" to="/gallery">Photo Gallery <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <InstagramFeed />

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
