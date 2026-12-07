import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import {
  ArchiveHero,
  archiveHead,
  archiveSearch,
  languageSearch,
} from "@/components/festival-archive";
import { evidence, localised } from "@/lib/festival-achievements";

const title = localised("Authors & Speakers", "लेखक आणि वक्ते");
const intro = localised(
  "A selection of documented sessions and speakers from previous editions.",
  "मागील महोत्सवांतील निवडक सत्रे आणि वक्ते.",
);
const speakers = [
  {
    name: localised("Akshat Gupta", "अक्षत गुप्ता"),
    year: 2024,
    topic: localised("Writing mythological fiction", "पौराणिक कथालेखन"),
    source: evidence.nbt2024,
  },
  {
    name: localised("Sameer Anjaan", "समीर अंजान"),
    year: 2024,
    topic: localised("Film songs and poetry", "चित्रपट गीते आणि कविता"),
    source: evidence.nbt2024,
  },
  {
    name: localised("S. Jaishankar", "एस. जयशंकर"),
    year: 2025,
    topic: localised("Diplomacy and public discourse", "राजनय आणि सार्वजनिक संवाद"),
    source: evidence.nbtDialogues,
  },
  {
    name: localised("Shubhanshu Shukla", "शुभांशू शुक्ला"),
    year: 2025,
    topic: localised("Experiences as an astronaut", "अंतराळवीर म्हणून अनुभव"),
    source: evidence.nbtDialogues,
  },
];

export const Route = createFileRoute("/authors")({
  validateSearch: languageSearch,
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    return archiveHead("/authors", lang, title[lang], intro[lang]);
  },
  component: Authors,
});

function Authors() {
  const lang = Route.useSearch().lang ?? "en";
  const [query, setQuery] = useState("");
  const matches = speakers.filter(({ name, topic, year }) =>
    `${name.en} ${name.mr} ${topic[lang]} ${year}`
      .toLocaleLowerCase()
      .includes(query.trim().toLocaleLowerCase()),
  );
  return (
    <article className="festival-page festival-archive" lang={lang}>
      <ArchiveHero
        title={title[lang]}
        description={intro[lang]}
        lang={lang}
        breadcrumbs={
          <Link to="/litfest" search={archiveSearch(lang)}>
            {lang === "mr" ? "पुणे लिट फेस्ट" : "Pune Lit Fest"}
          </Link>
        }
      />
      <section className="section-wrap festival-archive__section" aria-labelledby="speaker-archive">
        <h2 id="speaker-archive">{lang === "mr" ? "मागील महोत्सवांतील वक्ते" : "Speaker archive"}</h2>
        <div className="festival-archive__filters">
          <label>
            {lang === "mr" ? "नाव किंवा विषय शोधा" : "Search by name or topic"}
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
        </div>
        {matches.length ? (
          <ul className="festival-archive__results">
            {matches.map(({ name, year, topic, source }) => (
              <li key={name.en}>
                <p className="eyebrow">{year}</p>
                <h3>{name[lang]}</h3>
                <p>{topic[lang]}</p>
                <a className="text-link" href={source}>
                  {lang === "mr" ? "सत्राचा संदर्भ" : "Session source"}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status">
            {lang === "mr" ? "वक्ते सापडले नाहीत." : "No speakers match your search."}
          </p>
        )}
        <div className="festival-archive__source-links">
          <Link to="/schedule" className="text-link">
            {lang === "mr" ? "२०२६ च्या कार्यक्रमांच्या सूचना" : "Check the 2026 programme updates"}
          </Link>
        </div>
      </section>
    </article>
  );
}
