import { Link, createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { archiveHead, languageSearch } from "@/components/festival-archive";
import { FestivalResource } from "@/components/festival-resource";
import { findResource, initiatives } from "@/lib/festival-resources";

export const Route = createFileRoute("/initiatives/$initiative")({
  validateSearch: languageSearch,
  loader: ({ params }) => {
    if (params.initiative === "shantata") throw redirect({ to: "/shantata-2026", statusCode: 301 });
    const page = findResource(initiatives, params.initiative);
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
      breadcrumbs={<Link to="/initiatives">{lang === "mr" ? "उपक्रम" : "Initiatives"}</Link>}
    >
      <Link className="text-link" to="/schedule">
        {lang === "mr" ? "कार्यक्रमपत्रिका पाहा" : "View schedule"}
      </Link>
    </FestivalResource>
  );
}
