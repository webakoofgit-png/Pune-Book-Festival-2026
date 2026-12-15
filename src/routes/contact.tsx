import { Link, createFileRoute } from "@tanstack/react-router";
import { archiveHead, languageSearch } from "@/components/festival-archive";
import { FestivalResource } from "@/components/festival-resource";
import { audiencePages } from "@/lib/festival-resources";

const page = audiencePages.contact;

export const Route = createFileRoute("/contact")({
  validateSearch: languageSearch,
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    return archiveHead("/contact", lang, page.title[lang], page.intro[lang]);
  },
  component: Page,
});

function Page() {
  const lang = Route.useSearch().lang ?? "en";
  return (
    <FestivalResource page={page} lang={lang}>
      <Link to="/visit/faq" search={lang === "mr" ? { lang } : {}} className="text-link">
        {lang === "mr" ? "भेटीबद्दल प्रश्न" : "Visitor FAQs"}
      </Link>
    </FestivalResource>
  );
}
