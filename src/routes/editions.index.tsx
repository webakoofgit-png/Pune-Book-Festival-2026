import { Link, createFileRoute } from "@tanstack/react-router";

import {
  ArchiveHero,
  EditionLinks,
  archiveHead,
  archiveSearch,
  languageSearch,
} from "@/components/festival-archive";

export const Route = createFileRoute("/editions/")({
  validateSearch: languageSearch,
  head: ({ match }) =>
    archiveHead(
      "/editions",
      match.search.lang ?? "en",
      match.search.lang ? "वर्षनिहाय महोत्सव" : "Festival Editions",
      match.search.lang
        ? "पुणे पुस्तक महोत्सवाचा वर्षनिहाय संग्रह."
        : "Recaps and information for each Pune Book Festival edition.",
    ),
  component: Editions,
});

function Editions() {
  const lang = Route.useSearch().lang ?? "en";
  return (
    <article className="festival-page festival-archive" lang={lang}>
      <ArchiveHero
        title={lang === "mr" ? "वर्षनिहाय महोत्सव" : "Festival Editions"}
        description={
          lang === "mr"
            ? "२०२३ पासून प्रत्येक महोत्सवातील कार्यक्रम, छायाचित्रे आणि कामगिरी."
            : "Revisit each year’s programmes, photos and highlights since the first festival in 2023."
        }
        lang={lang}
      />
      <section
        className="section-wrap festival-archive__section"
        aria-label={lang === "mr" ? "महोत्सव" : "Festival editions"}
      >
        <EditionLinks lang={lang} />
        <div className="festival-archive__source-links">
          <Link to="/achievements" search={archiveSearch(lang)} className="text-link">
            {lang === "mr" ? "महोत्सवाची कामगिरी" : "Explore festival achievements"}
          </Link>
        </div>
      </section>
    </article>
  );
}
