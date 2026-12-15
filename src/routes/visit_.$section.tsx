import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { archiveHead, languageSearch } from "@/components/festival-archive";
import { FestivalResource } from "@/components/festival-resource";
import { findResource, visitorPages } from "@/lib/festival-resources";

export const Route = createFileRoute("/visit_/$section")({
  validateSearch: languageSearch,
  loader: ({ params }) => {
    const page = findResource(visitorPages, params.section);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) return {};
    const lang = match.search.lang ?? "en";
    return archiveHead(match.pathname, lang, loaderData.title[lang], loaderData.intro[lang]);
  },
  component: Page,
});

function Page() {
  const page = Route.useLoaderData();
  const lang = Route.useSearch().lang ?? "en";
  return (
    <FestivalResource
      page={page}
      lang={lang}
      breadcrumbs={<Link to="/visit">{lang === "mr" ? "भेटीचे नियोजन" : "Plan Your Visit"}</Link>}
    >
      <Link className="text-link" to="/schedule">
        {lang === "mr" ? "कार्यक्रमपत्रिका पाहा" : "View schedule"}
      </Link>
    </FestivalResource>
  );
}
