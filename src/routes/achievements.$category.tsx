import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import {
  ArchiveHero,
  EditionLinks,
  archiveHead,
  archiveSearch,
  languageSearch,
} from "@/components/festival-archive";
import { displayMetric, getAchievement } from "@/lib/festival-achievements";

export const Route = createFileRoute("/achievements/$category")({
  validateSearch: languageSearch,
  loader: ({ params }) => {
    const category = getAchievement(params.category);
    if (!category) throw notFound();
    return category;
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) return {};
    const lang = match.search.lang ?? "en";
    return archiveHead(match.pathname, lang, loaderData.title[lang], loaderData.intro[lang]);
  },
  component: CategoryPage,
});

function CategoryPage() {
  const category = Route.useLoaderData();
  const lang = Route.useSearch().lang ?? "en";
  const mr = lang === "mr";
  const metrics = category.entries.flatMap(({ year, metric, source }) =>
    metric ? [{ year, ...metric, source }] : [],
  );
  const comparable = metrics.filter(({ unit }) => unit === metrics[0]?.unit);
  const max = Math.max(1, ...comparable.map(({ value }) => value));

  return (
    <article className="festival-page festival-archive" lang={lang}>
      <ArchiveHero
        title={category.title[lang]}
        description={category.intro[lang]}
        lang={lang}
        photo={category.photo}
        alt={category.alt[lang]}
        breadcrumbs={
          <Link to="/achievements" search={archiveSearch(lang)}>
            {mr ? "कामगिरी" : "Achievements"}
          </Link>
        }
      />
      {metrics.length > 0 && (
        <section
          className="section-wrap festival-archive__section"
          aria-labelledby="annual-measures"
        >
          <h2 id="annual-measures">{mr ? "वर्षनिहाय आकडे" : "Reported figures by year"}</h2>
          <div className="festival-archive__chart" aria-hidden="true">
            {comparable.map((metric) => (
              <div key={metric.year}>
                <strong>{metric.year}</strong>
                <span>
                  <i style={{ width: `${(metric.value / max) * 100}%` }} />
                </span>
                <b>{displayMetric(metric, lang)}</b>
              </div>
            ))}
          </div>
          <table className="festival-archive__table">
            <thead>
              <tr>
                <th scope="col">{mr ? "वर्ष" : "Year"}</th>
                <th scope="col">{mr ? "नोंदवलेली आकडेवारी" : "Reported measure"}</th>
                <th scope="col">{mr ? "संदर्भ" : "Source"}</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map((metric) => (
                <tr key={`${metric.year}-${metric.unit}`}>
                  <th scope="row">{metric.year}</th>
                  <td>{displayMetric(metric, lang)}</td>
                  <td>
                    <a href={metric.source}>{mr ? "मूळ स्रोत" : "Original source"}</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {category.note && <p className="festival-archive__note">{category.note[lang]}</p>}
        </section>
      )}
      <section className="festival-archive__tint" aria-labelledby="category-stories">
        <div className="section-wrap festival-archive__section">
          <h2 id="category-stories">{mr ? "वर्षनिहाय ठळक घडामोडी" : "Stories by year"}</h2>
          <ul className="festival-archive__results">
            {category.entries.map(({ year, title, copy, source }) => (
              <li key={`${year}-${title.en}`}>
                <p className="eyebrow">{year}</p>
                <h3>{title[lang]}</h3>
                <p>{copy[lang]}</p>
                <a href={source} className="text-link">
                  {mr ? "मूळ स्रोत" : "Read the source"} <ArrowRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section
        className="section-wrap festival-archive__section"
        aria-labelledby="related-editions"
      >
        <h2 id="related-editions">{mr ? "संबंधित महोत्सव" : "Visit the annual archive"}</h2>
        <EditionLinks lang={lang} />
      </section>
    </article>
  );
}
