import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import {
  ArchiveHero,
  archiveHead,
  archiveSearch,
  languageSearch,
} from "@/components/festival-archive";
import { festival2026 } from "@/lib/festival";
import { initiatives, litFest } from "@/lib/festival-resources";

export const Route = createFileRoute("/initiatives/")({
  validateSearch: languageSearch,
  head: ({ match }) =>
    archiveHead(
      "/initiatives",
      match.search.lang ?? "en",
      match.search.lang ? "वाचन उपक्रम" : "Reading Initiatives",
      match.search.lang
        ? "पुणे पुस्तक महोत्सवाचे वाचन उपक्रम."
        : "Explore the reading initiatives and programmes of Pune Book Festival.",
    ),
  component: Initiatives,
});

function Initiatives() {
  const lang = Route.useSearch().lang ?? "en";
  return (
    <article className="festival-page festival-archive" lang={lang}>
      <ArchiveHero
        title={lang === "mr" ? "वाचन उपक्रम" : "Beyond the festival"}
        description={
          lang === "mr"
            ? "पुण्याच्या वाचन चळवळीशी जोडणारे महोत्सवाचे उपक्रम."
            : "Citywide reading, mobile exhibitions and programmes for readers of every age."
        }
        lang={lang}
      />
      <section
        className="section-wrap festival-archive__section"
        aria-label={lang === "mr" ? "उपक्रम" : "Initiatives"}
      >
        <ul className="festival-archive__results">
          <li>
            <h3>
              <Link to="/shantata-2026" lang="mr">
                {festival2026.shantata.name}
              </Link>
            </h3>
            <p>
              {lang === "mr"
                ? `${festival2026.shantata.marathiDate} · ${festival2026.shantata.marathiHours}`
                : `${festival2026.shantata.date} · ${festival2026.shantata.hours}`}
            </p>
          </li>
          {Object.entries(initiatives).map(([slug, page]) => (
            <li key={slug}>
              <h3>
                <Link
                  to="/initiatives/$initiative"
                  params={{ initiative: slug }}
                  search={archiveSearch(lang)}
                >
                  {page.title[lang]}
                </Link>
              </h3>
              <p>{page.intro[lang]}</p>
            </li>
          ))}
          <li>
            <h3>
              <Link to="/litfest" search={archiveSearch(lang)}>
                {litFest.title[lang]}
              </Link>
            </h3>
            <p>{litFest.intro[lang]}</p>
          </li>
        </ul>
        <div className="festival-archive__source-links">
          <Link
            className="text-link"
            to="/achievements/$category"
            params={{ category: "reading-movement" }}
            search={archiveSearch(lang)}
          >
            {lang === "mr" ? "वाचन चळवळीची कामगिरी" : "Explore the reading movement"}{" "}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
