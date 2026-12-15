import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

import {
  AchievementTiles,
  ArchiveImpact,
  ArchiveHero,
  EditionLinks,
  archiveHead,
  archiveSearch,
  languageSearch,
} from "@/components/festival-archive";
import {
  achievementCategories,
  achievementSlugs,
  evidence,
  recordCategory,
} from "@/lib/festival-achievements";
import { festival2026 } from "@/lib/festival";
import { festivalRecaps } from "@/lib/festival-recaps";
import { festivalRecords, recordYears } from "@/lib/festival-records";

export const Route = createFileRoute("/achievements/")({
  validateSearch: languageSearch,
  head: ({ match }) =>
    match.search.lang === "mr"
      ? archiveHead(
          "/achievements",
          "mr",
          "आमची कामगिरी",
          "पुणे पुस्तक महोत्सवाची कामगिरी, विश्वविक्रम आणि वाचन उपक्रम.",
        )
      : archiveHead(
          "/achievements",
          "en",
          "Our Achievements",
          "Explore the festival’s documented world records, book sales, readership and cultural impact.",
        ),
  component: Achievements,
});

const archiveEntries = [
  ...festivalRecords.map((record) => ({
    type: "record" as const,
    category: "world-records",
    record,
    year: record.year,
    title: { en: record.title, mr: record.marathiTitle },
    detail: { en: record.story, mr: record.marathiStory },
  })),
  ...achievementSlugs.flatMap((slug) =>
    achievementCategories[slug].entries.map((entry) => ({
      type: "category" as const,
      category: slug,
      year: entry.year,
      title: entry.title,
      detail: entry.copy,
    })),
  ),
];

const yearGroups = [...recordYears].reverse().flatMap((edition) => {
  const entries = archiveEntries.filter((entry) => entry.year === edition);
  const recap = festivalRecaps.find(({ year }) => year === edition);
  return entries.length ? [{ edition, entries, recap }] : [];
});

function Achievements() {
  const lang = Route.useSearch().lang ?? "en";
  const mr = lang === "mr";
  const search = archiveSearch(lang);
  const archiveYears = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const collections = archiveYears.current?.querySelectorAll<HTMLElement>(
      ".living-archive__collection",
    );
    if (!collections?.length) return;

    const setHeight = (collection: Element) => {
      if (collection instanceof HTMLElement) {
        collection.style.setProperty("--archive-collection-height", `${collection.offsetHeight}px`);
      }
    };
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) setHeight(target);
    });

    for (const collection of collections) {
      setHeight(collection);
      observer.observe(collection, { box: "border-box" });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <article className="festival-page festival-archive" lang={lang}>
      <ArchiveHero
        title={mr ? "आमची कामगिरी" : "Our Achievements"}
        description={
          mr
            ? "विश्वविक्रमांपासून वाचन चळवळीपर्यंत पुणे पुस्तक महोत्सवाच्या वाटचालीचा मागोवा."
            : "From world records to a citywide reading movement, explore the festival’s impact year by year."
        }
        lang={lang}
        photo={recordCategory.photo}
        alt={recordCategory.alt[lang]}
      />
      <section className="festival-archive__tint" aria-labelledby="living-archive">
        <div className="section-wrap festival-archive__section">
          <h2 id="living-archive">{mr ? "महोत्सवाचा संग्रह" : "Living Archive"}</h2>
          <div className="living-archive__years" ref={archiveYears}>
            {yearGroups.map(({ edition, entries, recap }) => (
              <section
                key={edition}
                className="living-archive__collection"
                id={`archive-year-${edition}`}
                aria-labelledby={`archive-heading-${edition}`}
              >
                <header className="living-archive__collection-heading">
                  <h3 id={`archive-heading-${edition}`}>{edition}</h3>
                  <p>{recap?.dates ?? (mr ? festival2026.marathiDates : festival2026.dates)}</p>
                </header>
                <ul className="living-archive__cards">
                  {entries.map((entry) => {
                    const row = (
                      <>
                        <span className="eyebrow">
                          {
                            (entry.type === "record"
                              ? recordCategory
                              : achievementCategories[entry.category]
                            ).title[lang]
                          }
                        </span>
                        <div>
                          <h4>{entry.title[lang]}</h4>
                          <p>{entry.detail[lang]}</p>
                        </div>
                        <ArrowRight aria-hidden="true" />
                      </>
                    );
                    return (
                      <li
                        key={
                          entry.type === "record"
                            ? entry.record.slug
                            : `${entry.category}-${entry.title.en}`
                        }
                      >
                        {entry.type === "record" ? (
                          <Link
                            className="living-archive__entry-card"
                            to="/achievements/world-records/$year/$slug"
                            params={{ year: String(edition), slug: entry.record.slug }}
                            search={search}
                          >
                            {row}
                          </Link>
                        ) : (
                          <Link
                            className="living-archive__entry-card"
                            to="/achievements/$category"
                            params={{ category: entry.category }}
                            search={search}
                          >
                            {row}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
      <section
        className="section-wrap festival-archive__section"
        aria-labelledby="achievement-categories"
      >
        <h2 id="achievement-categories">{mr ? "कामगिरीचे विभाग" : "Explore the achievements"}</h2>
        <ArchiveImpact lang={lang} />
        <AchievementTiles lang={lang} />
      </section>
      <section
        className="section-wrap festival-archive__section"
        aria-labelledby="archive-editions"
      >
        <h2 id="archive-editions">{mr ? "वर्षनिहाय महोत्सव" : "The festival by year"}</h2>
        <EditionLinks lang={lang} />
        <div className="festival-archive__source-links">
          <a href={evidence.nbt2024} className="text-link">
            {mr ? "२०२४ चा राष्ट्रीय पुस्तक न्यास अहवाल" : "National Book Trust’s 2024 report"}{" "}
            <ArrowRight aria-hidden="true" />
          </a>
          <Link to="/achievements/world-records" search={search} className="text-link">
            {mr ? "विश्वविक्रमांचे संदर्भ" : "World records and evidence"}{" "}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
