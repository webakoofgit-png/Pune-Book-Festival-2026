import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { archiveHead, languageSearch } from "@/components/festival-archive";
import { FestivalResource } from "@/components/festival-resource";
import { findResource, newsArticles } from "@/lib/festival-resources";

export const Route = createFileRoute("/news/$slug")({
  validateSearch: languageSearch,
  loader: ({ params }) => {
    const page = findResource(newsArticles, params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) return {};
    const lang = match.search.lang ?? "en";
    const head = archiveHead(match.pathname, lang, loaderData.title[lang], loaderData.intro[lang]);
    return {
      ...head,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: loaderData.title[lang],
            description: loaderData.intro[lang],
            datePublished: loaderData.date,
            inLanguage: lang,
            publisher: { "@type": "Organization", name: "Pune Book Festival" },
            mainEntityOfPage: head.links[0]?.href,
          }).replaceAll("<", "\\u003c"),
        },
      ],
    };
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
      breadcrumbs={<Link to="/news">{lang === "mr" ? "बातम्या" : "News"}</Link>}
    >
      <Link className="text-link" to="/festival/2026">
        {lang === "mr" ? "महोत्सव २०२६" : "Festival 2026"}
      </Link>
    </FestivalResource>
  );
}
