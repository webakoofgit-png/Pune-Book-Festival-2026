import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import {
  ArchiveHero,
  archiveHead,
  archiveSearch,
  languageSearch,
} from "@/components/festival-archive";
import { festivalRecaps } from "@/lib/festival-recaps";

export const Route = createFileRoute("/gallery")({
  validateSearch: languageSearch,
  head: ({ match }) =>
    archiveHead(
      "/gallery",
      match.search.lang ?? "en",
      match.search.lang ? "छायाचित्र संग्रह" : "Photo Gallery",
      match.search.lang
        ? "पुणे पुस्तक महोत्सवाची वर्षनिहाय छायाचित्रे."
        : "A selection of festival photos from the annual archive.",
    ),
  component: Gallery,
});

function Gallery() {
  const lang = Route.useSearch().lang ?? "en";
  const [year, setYear] = useState("");
  const photos = festivalRecaps.filter((entry) => !year || String(entry.year) === year);
  return (
    <article className="festival-page festival-archive" lang={lang}>
      <ArchiveHero
        title={lang === "mr" ? "छायाचित्र संग्रह" : "Photo Gallery"}
        description={
          lang === "mr"
            ? "मागील महोत्सवांची निवडक छायाचित्रे."
            : "Selected moments from Pune Book Festival’s annual archive."
        }
        lang={lang}
        breadcrumbs={
          <Link to="/news" search={archiveSearch(lang)}>
            {lang === "mr" ? "माध्यम केंद्र" : "Media Centre"}
          </Link>
        }
      />
      <section
        className="section-wrap festival-archive__section"
        aria-label={lang === "mr" ? "छायाचित्रे" : "Festival photos"}
      >
        <fieldset className="festival-archive__year-filter">
          <legend>{lang === "mr" ? "वर्षानुसार निवडा" : "Filter by year"}</legend>
          {["", ...festivalRecaps.map(({ year }) => String(year))].map((value) => (
            <button
              type="button"
              key={value}
              aria-pressed={year === value}
              onClick={() => setYear(value)}
            >
              {value || (lang === "mr" ? "सर्व" : "All years")}
            </button>
          ))}
        </fieldset>
        <ul className="festival-archive__tiles">
          {photos.map((photo) => (
            <li key={photo.year}>
              <Link to="/recap/$year" params={{ year: String(photo.year) }}>
                <img
                  src={photo.image}
                  alt={photo.imageAlt}
                  width={400}
                  height={267}
                  loading="lazy"
                />
                <div>
                  <h3>{photo.year}</h3>
                  <p>{photo.credit}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="festival-archive__source-links">
          <Link className="text-link" to="/about" hash="festival-photos">
            {lang === "mr" ? "संपूर्ण छायाचित्र संग्रह" : "Browse the complete photo archive"}
          </Link>
        </div>
      </section>
    </article>
  );
}
