import { Link, createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { archiveHead, languageSearch } from "@/components/festival-archive";
import { FestivalResource } from "@/components/festival-resource";
import { findResource, programmePages } from "@/lib/festival-resources";

export const Route = createFileRoute("/festival/2026_/$programme")({
  validateSearch: languageSearch,
  loader: ({ params }) => {
    if (params.programme === "childrens-corner")
      throw redirect({
        to: "/initiatives/$initiative",
        params: { initiative: "childrens-corner" },
        statusCode: 301,
      });
    const page = findResource(programmePages, params.programme);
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
      breadcrumbs={
        <Link to="/festival/2026">{lang === "mr" ? "महोत्सव २०२६" : "Festival 2026"}</Link>
      }
    >
      <Link className="text-link" to="/schedule">
        {lang === "mr" ? "कार्यक्रमपत्रिका पाहा" : "View schedule"}
      </Link>
    </FestivalResource>
  );
}
