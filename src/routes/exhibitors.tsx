import { Link, createFileRoute } from "@tanstack/react-router";
import { archiveHead, languageSearch } from "@/components/festival-archive";
import { FestivalResource } from "@/components/festival-resource";
import { audiencePages } from "@/lib/festival-resources";

const page = audiencePages.exhibitors;

export const Route = createFileRoute("/exhibitors")({
  validateSearch: languageSearch,
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    return archiveHead("/exhibitors", lang, page.title[lang], page.intro[lang]);
  },
  component: Page,
});

function Page() {
  const lang = Route.useSearch().lang ?? "en";
  return (
    <FestivalResource page={page} lang={lang}>
      <Link to="/visit" className="text-link">
        {lang === "mr" ? "भेटीचे नियोजन" : "Plan your visit"}
      </Link>
    </FestivalResource>
  );
}
