import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";

import {
  ArchiveHero,
  archiveHead,
  archiveSearch,
  languageSearch,
} from "@/components/festival-archive";
import { Button } from "@/components/ui/button";
import { festivalRecaps } from "@/lib/festival-recaps";
import { festivalRecords } from "@/lib/festival-records";

export const Route = createFileRoute("/achievements/world-records/$year/$slug")({
  validateSearch: languageSearch,
  loader: ({ params }) => {
    const record = festivalRecords.find(
      ({ year, slug }) => String(year) === params.year && slug === params.slug,
    );
    if (!record) throw notFound();
    return record;
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) return {};
    const lang = match.search.lang ?? "en";
    return archiveHead(
      match.pathname,
      lang,
      lang === "mr" ? loaderData.marathiTitle : loaderData.title,
      lang === "mr" ? loaderData.marathiStory : loaderData.story,
    );
  },
  component: RecordPage,
});

function RecordPage() {
  const record = Route.useLoaderData();
  const lang = Route.useSearch().lang ?? "en";
  const mr = lang === "mr";
  const search = archiveSearch(lang);
  const [copyMessage, setCopyMessage] = useState("");
  const edition = festivalRecaps.find(({ year }) => year === record.year);
  const related = festivalRecords.filter(
    ({ year, slug }) => year === record.year && slug !== record.slug,
  );
  const locale = mr ? "mr-IN" : "en-IN";
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(record.date),
  );
  const measurement = new Intl.NumberFormat(locale).format(record.value);
  const unit = mr ? record.marathiUnit : record.unit;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyMessage(mr ? "दुवा कॉपी झाला." : "Link copied.");
    } catch {
      setCopyMessage(
        mr ? "ब्राउझरमधील पत्त्याचा दुवा कॉपी करा." : "Copy this page’s address from your browser.",
      );
    }
  }

  return (
    <article key={record.slug} className="festival-page festival-archive record-detail" lang={lang}>
      <ArchiveHero
        title={mr ? record.marathiTitle : record.title}
        description={`${date} · ${record.location}`}
        lang={lang}
        breadcrumbs={
          <>
            <Link to="/achievements" search={search}>
              {mr ? "कामगिरी" : "Achievements"}
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/achievements/world-records" search={search}>
              {mr ? "विश्वविक्रम" : "World Records"}
            </Link>
          </>
        }
        eyebrow={mr ? "गिनीज विश्वविक्रम" : "Guinness World Records"}
      />
      <div className="section-wrap festival-archive__section record-detail__body">
        <section className="record-detail__panel" aria-labelledby="record-facts">
          <h2 id="record-facts">{mr ? "विक्रमाची माहिती" : "Record details"}</h2>
          <dl className="record-detail__facts">
            <div className="record-detail__measurement">
              <dt>{mr ? "मोजमाप" : "Measurement"}</dt>
              <dd>
                <strong>{measurement}</strong> {unit}
              </dd>
            </div>
            <div>
              <dt>{mr ? "तारीख" : "Achieved"}</dt>
              <dd>
                <time dateTime={record.date}>{date}</time>
              </dd>
            </div>
            <div>
              <dt>{mr ? "स्थळ" : "Location"}</dt>
              <dd>{record.location}</dd>
            </div>
            {record.holders && (
              <div>
                <dt>{mr ? "विक्रमधारक" : "Record holders"}</dt>
                <dd>{record.holders}</dd>
              </div>
            )}
          </dl>
          <Button asChild>
            <a
              href={record.source}
              className="record-detail__source h-auto min-h-10 whitespace-normal text-center"
            >
              {record.organiserReport
                ? mr
                  ? "राष्ट्रीय पुस्तक न्यासाचा अहवाल"
                  : "National Book Trust report"
                : mr
                  ? "गिनीजची अधिकृत नोंद"
                  : "Official Guinness listing"}
              <ExternalLink aria-hidden="true" />
            </a>
          </Button>
        </section>

        <section className="record-detail__story" aria-labelledby="record-story">
          <h2 id="record-story">{mr ? "विक्रमामागची कहाणी" : "The story"}</h2>
          <p>{mr ? record.marathiStory : record.story}</p>
          {edition && (
            <figure className="record-detail__photo">
              <img
                src={edition.image}
                alt={edition.imageAlt}
                width={540}
                height={360}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                {mr ? "महोत्सवाचा छायाचित्र संग्रह" : "Festival archive"} · {record.year}
                {edition.credit !== "Festival photo archive" && ` · ${edition.credit}`}
              </figcaption>
            </figure>
          )}
        </section>
      </div>
      <section className="festival-archive__tint" aria-labelledby="related-records">
        <div className="section-wrap festival-archive__section">
          <h2 id="related-records">{mr ? "संबंधित विक्रम" : "More from this edition"}</h2>
          <ul className="record-detail__related">
            {related.map((entry) => (
              <li key={entry.slug}>
                <Link
                  to="/achievements/world-records/$year/$slug"
                  params={{ year: String(entry.year), slug: entry.slug }}
                  search={search}
                >
                  {mr ? entry.marathiTitle : entry.title}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="festival-archive__source-links record-detail__actions">
            <Link className="text-link" to="/achievements/world-records" search={search}>
              <ArrowLeft aria-hidden="true" /> {mr ? "सर्व विश्वविक्रम" : "All world records"}
            </Link>
            <Link className="text-link" to="/recap/$year" params={{ year: String(record.year) }}>
              {mr ? "महोत्सवाचा आढावा" : `Read the ${record.year} recap`}{" "}
              <ArrowRight aria-hidden="true" />
            </Link>
            <button className="text-link" type="button" onClick={copyLink}>
              <Copy aria-hidden="true" /> {mr ? "दुवा कॉपी करा" : "Copy record link"}
            </button>
            {copyMessage && <span role="status">{copyMessage}</span>}
          </div>
        </div>
      </section>
    </article>
  );
}
