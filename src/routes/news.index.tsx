import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import {
  ArchiveHero,
  archiveHead,
  archiveSearch,
  languageSearch,
} from "@/components/festival-archive";
import { mediaPages, newsArticles } from "@/lib/festival-resources";

export const Route = createFileRoute("/news/")({
  validateSearch: languageSearch,
  head: ({ match }) =>
    archiveHead(
      "/news",
      match.search.lang ?? "en",
      match.search.lang ? "माध्यम केंद्र" : "Media Centre",
      match.search.lang
        ? "महोत्सवाच्या बातम्या, छायाचित्रे आणि सार्वजनिक माहितीपत्रके."
        : "Festival news, published reports, photos and videos.",
    ),
  component: News,
});

function News() {
  const lang = Route.useSearch().lang ?? "en";
  const [query, setQuery] = useState("");
  const entries = Object.entries(newsArticles).filter(([, entry]) =>
    `${entry.title[lang]} ${entry.intro[lang]}`
      .toLocaleLowerCase()
      .includes(query.trim().toLocaleLowerCase()),
  );
  const dates = new Intl.DateTimeFormat(lang === "mr" ? "mr-IN" : "en-IN", {
    dateStyle: "medium",
    timeZone: "UTC",
  });

  return (
    <article className="festival-page festival-archive" lang={lang}>
      <ArchiveHero
        title={lang === "mr" ? "माध्यम केंद्र" : "Media Centre"}
        description={
          lang === "mr"
            ? "पुणे पुस्तक महोत्सवाच्या बातम्या, छायाचित्रे आणि सार्वजनिक अहवाल."
            : "Festival news, published reports, photographs and videos."
        }
        lang={lang}
      />
      <section className="section-wrap festival-archive__section" aria-labelledby="festival-news">
        <h2 id="festival-news">{lang === "mr" ? "ताज्या बातम्या" : "Latest news"}</h2>
        <div className="festival-archive__filters">
          <label>
            {lang === "mr" ? "बातम्या शोधा" : "Search news"}
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
        </div>
        {entries.length ? (
          <ul className="festival-archive__results">
            {entries.map(([slug, entry]) => (
              <li key={slug}>
                <p className="eyebrow">
                  <time dateTime={entry.date}>{dates.format(new Date(entry.date))}</time>
                </p>
                <h3>
                  <Link to="/news/$slug" params={{ slug }} search={archiveSearch(lang)}>
                    {entry.title[lang]}
                  </Link>
                </h3>
                <p>{entry.intro[lang]}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status">
            {lang === "mr" ? "बातमी सापडली नाही." : "No news matches your search."}
          </p>
        )}
      </section>
      <section className="festival-archive__tint" aria-labelledby="media-resources">
        <div className="section-wrap festival-archive__section">
          <h2 id="media-resources">{lang === "mr" ? "माध्यमांसाठी साहित्य" : "Media resources"}</h2>
          <ul className="festival-archive__results">
            {Object.entries(mediaPages).map(([section, page]) => (
              <li key={section}>
                <h3>
                  <Link to="/media/$section" params={{ section }} search={archiveSearch(lang)}>
                    {page.title[lang]}
                  </Link>
                </h3>
                <p>{page.intro[lang]}</p>
              </li>
            ))}
            <li>
              <h3>
                <Link to="/gallery">{lang === "mr" ? "छायाचित्र संग्रह" : "Photo Gallery"}</Link>
              </h3>
            </li>
          </ul>
        </div>
      </section>
    </article>
  );
}
