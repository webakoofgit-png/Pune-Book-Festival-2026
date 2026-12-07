import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { festival2026 } from "@/lib/festival";
import { festivalRecaps, festivalRecapYears } from "@/lib/festival-recaps";
import { festivalRecords } from "@/lib/festival-records";

export const Route = createFileRoute("/recap/$year")({
  loader: ({ params }) => {
    const recap = festivalRecaps.find(({ year }) => String(year) === params.year);
    if (!recap) throw notFound();
    return recap;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};

    const title = `Pune Book Festival ${loaderData.year} Recap`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: FestivalRecap,
});

function FestivalRecap() {
  const recap = Route.useLoaderData();
  const records = festivalRecords.filter(({ year }) => year === recap.year);

  return (
    <article className="festival-page">
      <section className="subpage-hero subpage-hero--teal">
        <div className="subpage-hero__inner recap-hero">
          <div>
            <p className="eyebrow eyebrow--light">Pune Book Festival · {recap.title}</p>
            <h1>
              <em>{recap.year}</em> Recap
            </h1>
            <p className="recap-hero__dates">
              {recap.dates} · {festival2026.venue}
            </p>
            <p className="subpage-hero__lead">{recap.summary}</p>
          </div>
          <figure className="recap-hero__photo">
            <img src={recap.image} alt={recap.imageAlt} />
            <figcaption>{recap.credit}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section-wrap recap-content" aria-labelledby="recap-highlights">
        <dl className="recap-facts">
          {recap.facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <h2 id="recap-highlights">Festival highlights</h2>
        <ul className="recap-highlights">
          {recap.highlights.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <div className="recap-sources">
          <h2>World records from {recap.year}</h2>
          <ul>
            {records.map((record) => (
              <li key={record.slug}>
                <Link to="/achievements/world-records/$year/$slug" params={{ year: String(record.year), slug: record.slug }}>
                  {record.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="recap-sources">
          <h2>From the archive</h2>
          <ul>
            {recap.sources.map(({ label, url }) => (
              <li key={url}>
                <a href={url}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <nav className="recap-editions" aria-label="Festival recaps by year">
          <Link to="/editions">All editions</Link>
          {festivalRecapYears.map((year) => (
            <Link key={year} to="/recap/$year" params={{ year }}>
              {year} Recap
            </Link>
          ))}
        </nav>
      </section>
    </article>
  );
}
