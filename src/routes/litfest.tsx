import { Link, createFileRoute } from "@tanstack/react-router";

import { archiveHead, archiveSearch, languageSearch } from "@/components/festival-archive";
import { FestivalResource } from "@/components/festival-resource";
import { litFest } from "@/lib/festival-resources";

export const Route = createFileRoute("/litfest")({
  validateSearch: languageSearch,
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    return archiveHead("/litfest", lang, litFest.title[lang], litFest.intro[lang]);
  },
  component: LitFestPage,
});

function LitFestPage() {
  const lang = Route.useSearch().lang ?? "en";
  return (
    <FestivalResource
      page={litFest}
      lang={lang}
      breadcrumbs={
        <Link to="/initiatives" search={archiveSearch(lang)}>
          {lang === "mr" ? "उपक्रम" : "Initiatives"}
        </Link>
      }
    >
      <Link className="text-link" to="/schedule">
        {lang === "mr" ? "कार्यक्रमपत्रिका पाहा" : "View the festival schedule"}
      </Link>
      <Link
        className="text-link"
        to="/achievements/$category"
        params={{ category: "literary-impact" }}
        search={archiveSearch(lang)}
      >
        {lang === "mr" ? "साहित्यिक कामगिरी" : "Explore literary impact"}
      </Link>
    </FestivalResource>
  );
}
