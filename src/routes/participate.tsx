import { Link, createFileRoute } from "@tanstack/react-router";
import { archiveHead, languageSearch } from "@/components/festival-archive";
import { FestivalResource } from "@/components/festival-resource";
import { audiencePages } from "@/lib/festival-resources";

const page = audiencePages.participate;

export const Route = createFileRoute("/participate")({
  validateSearch: languageSearch,
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    return archiveHead("/participate", lang, page.title[lang], page.intro[lang]);
  },
  component: Page,
});

function Page() {
  const lang = Route.useSearch().lang ?? "en";
  return (
    <FestivalResource page={page} lang={lang}>
      <Link to="/shantata-2026" className="text-link">
        {lang === "mr" ? "शांतता उपक्रम" : "Explore Shantata"}
      </Link>
      <Link to="/schedule" className="text-link">
        {lang === "mr" ? "कार्यक्रमपत्रिका" : "View schedule"}
      </Link>
    </FestivalResource>
  );
}
