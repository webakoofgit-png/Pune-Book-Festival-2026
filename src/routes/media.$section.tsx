import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { archiveHead, languageSearch } from "@/components/festival-archive";
import { FestivalResource } from "@/components/festival-resource";
import { findResource, mediaPages } from "@/lib/festival-resources";

export const Route = createFileRoute("/media/$section")({
  validateSearch: languageSearch,
  loader: ({ params }) => {
    const page = findResource(mediaPages, params.section);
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
      breadcrumbs={<Link to="/news">{lang === "mr" ? "माध्यम केंद्र" : "Media Centre"}</Link>}
    >
      <Link className="text-link" to="/gallery">
        {lang === "mr" ? "महोत्सवाची छायाचित्रे" : "Festival photos"}
      </Link>
    </FestivalResource>
  );
}
