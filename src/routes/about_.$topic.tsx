import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { archiveHead, archiveSearch, languageSearch } from "@/components/festival-archive";
import { FestivalResource } from "@/components/festival-resource";
import { aboutPages, findResource } from "@/lib/festival-resources";

export const Route = createFileRoute("/about_/$topic")({
  validateSearch: languageSearch,
  loader: ({ params }) => {
    const page = findResource(aboutPages, params.topic);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) return {};
    const lang = match.search.lang ?? "en";
    return archiveHead(match.pathname, lang, loaderData.title[lang], loaderData.intro[lang]);
  },
  component: AboutTopic,
});

function AboutTopic() {
  const page = Route.useLoaderData();
  const lang = Route.useSearch().lang ?? "en";
  return (
    <FestivalResource
      page={page}
      lang={lang}
      breadcrumbs={<Link to="/about">{lang === "mr" ? "महोत्सवाविषयी" : "About"}</Link>}
    >
      <Link className="text-link" to="/editions" search={archiveSearch(lang)}>
        {lang === "mr" ? "वर्षनिहाय महोत्सव" : "Browse festival editions"}
      </Link>
    </FestivalResource>
  );
}
