import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  Medal,
  Newspaper,
  Target,
  Trophy,
} from "lucide-react";

import { festivalPreviewMeta } from "@/lib/festival-preview";

const title = "World Record Achievement";
const description = "Explore Pune Book Festival’s Guinness World Records from 2023 to 2025.";
const albumRecord =
  "https://www.guinnessworldrecords.com/world-records/433348-largest-online-photo-album-of-books";
const sculptureRecord =
  "https://www.guinnessworldrecords.com/world-records/481662-largest-sculpture-of-books";
const pledgeRecord =
  "https://www.guinnessworldrecords.com/world-records/439662-largest-online-video-album-of-people-reciting-an-oath-pledge";
const inauguralReport =
  "https://www.nbtindia.gov.in/writereaddata/attachment/wednesday-august-27-20255-32-33-pmannual-report-2023-2024-english-.pdf#page=49";

const highlights = [
  {
    title: "2023 · Four Guinness World Records",
    description:
      "The inaugural edition set records for a group reading activity, a word and a sentence made from books, and a video album of people reading aloud.",
    url: inauguralReport,
  },
  {
    title: "2024 · Largest book sculpture",
    description:
      "A 9.94-metre sculpture built from books commemorated the 75th anniversary of the adoption of the Indian Constitution.",
    url: sculptureRecord,
  },
  {
    title: "2024 · Largest book photo album",
    description:
      "Readers contributed more than 11 lakh book photos to the record-setting online album.",
    url: albumRecord,
  },
  {
    title: "2025 · Largest online pledge video album",
    description:
      "Pune Book Festival, National Book Trust and Bisleri International collected 21,498 videos of people reciting a pledge.",
    url: pledgeRecord,
  },
];

export const Route = createFileRoute("/world-record")({
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: `${title} | Pune Book Festival` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    links: [{ rel: "canonical", href: "https://www.punebookfestival.org/world-record" }],
  }),
  component: WorldRecord,
});

function WorldRecord() {
  return (
    <article className="world-record">
      <section className="world-record__hero" aria-labelledby="world-record-title">
        <div className="section-wrap">
          <Trophy aria-hidden="true" />
          <h1 id="world-record-title">{title}</h1>
          <p>Pune Book Festival · Guinness World Records</p>
          <Link to="/achievements/world-records" className="text-link mt-4">
            Browse the full records archive <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section-wrap world-record__section" aria-labelledby="record-details">
        <header className="world-record__heading">
          <h2 id="record-details">
            <Medal aria-hidden="true" /> Official Record Details
          </h2>
          <p>Guinness World Records recognises the festival’s 2024 book photo album.</p>
        </header>
        <div className="world-record__certificate">
          <div className="world-record__certificate-title">
            <h3>World Record Certificate</h3>
            <p>Largest Online Photo Album of Books</p>
          </div>
          <dl className="world-record__details">
            <div>
              <dt>Record total</dt>
              <dd>
                <strong>11,11,238 photos</strong>
              </dd>
            </div>
            <div>
              <dt>Achievement date</dt>
              <dd>
                <time dateTime="2024-12-22">22 December 2024</time>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Pune, Maharashtra, India</dd>
            </div>
            <div>
              <dt>Record holders</dt>
              <dd>Pune Book Festival, Sakal Media Group and SPPU – Department of Technology</dd>
            </div>
            <div>
              <dt>Verification</dt>
              <dd>
                <a className="world-record__verified" href={albumRecord}>
                  <BadgeCheck aria-hidden="true" /> Guinness World Records
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="world-record__milestones" aria-labelledby="record-milestones">
        <div className="section-wrap world-record__section">
          <header className="world-record__heading">
            <h2 id="record-milestones">
              <Target aria-hidden="true" /> Achievement Milestones
            </h2>
          </header>
          <ol className="world-record__timeline">
            {highlights.map(({ title, description, url }, index) => (
              <li key={title}>
                <span className="world-record__marker" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href={url}>View the record</a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-wrap world-record__section" aria-labelledby="record-coverage">
        <header className="world-record__heading">
          <h2 id="record-coverage">
            <Newspaper aria-hidden="true" /> Media Coverage &amp; Recognition
          </h2>
        </header>
        <ul className="world-record__coverage">
          <li>
            <Medal aria-hidden="true" />
            <h3>Official recognition</h3>
            <a href={albumRecord}>Guinness World Records</a>
          </li>
          <li>
            <BookOpen aria-hidden="true" />
            <h3>Organiser’s report</h3>
            <a href={inauguralReport}>National Book Trust annual report</a>
          </li>
          <li>
            <Newspaper aria-hidden="true" />
            <h3>Press coverage</h3>
            <a href="https://www.hindustantimes.com/cities/pune-news/pune-book-festival-sets-records-over-40-crore-in-book-sales-101734891082117.html">
              Hindustan Times on the 2024 festival
            </a>
          </li>
        </ul>
      </section>

      <section className="world-record__next" aria-labelledby="record-next">
        <div className="section-wrap world-record__section">
          <header className="world-record__heading">
            <h2 id="record-next">The Next Chapter</h2>
          </header>
          <div className="world-record__next-links">
            <Link to="/festival/2026">
              <CalendarDays aria-hidden="true" />
              <span>Explore Festival 2026</span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/recap/$year" params={{ year: "2025" }}>
              <BookOpen aria-hidden="true" />
              <span>Read the 2025 Recap</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
