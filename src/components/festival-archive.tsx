import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import festivalEntrance from "@/assets/gallery/photo-11.webp";
import {
  achievementCategories,
  achievementSlugs,
  displayMetric,
  recordCategory,
  type ArchiveLanguage,
} from "@/lib/festival-achievements";
import { festival2026 } from "@/lib/festival";
import { festivalPreviewMeta } from "@/lib/festival-preview";
import { festivalRecaps } from "@/lib/festival-recaps";
import { festivalRecords } from "@/lib/festival-records";

export const languageSearch = (search: Record<string, unknown>): { lang?: "mr" } =>
  search["lang"] === "mr" ? { lang: "mr" } : {};

export const archiveSearch = (lang: ArchiveLanguage) => (lang === "mr" ? { lang } : {});

export function archiveHead(
  path: string,
  lang: ArchiveLanguage,
  title: string,
  description: string,
) {
  const canonical = `https://www.punebookfestival.org${path}`;
  const translated = `${canonical}?lang=mr`;
  return {
    meta: [
      ...festivalPreviewMeta(lang === "mr" ? `${path}?lang=mr` : path),
      { title: `${title} | Pune Book Festival` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    links: [
      { rel: "canonical", href: lang === "mr" ? translated : canonical },
      { rel: "alternate", hrefLang: "en", href: canonical },
      { rel: "alternate", hrefLang: "mr", href: translated },
    ],
  };
}

export function ArchiveLanguageLinks({ lang }: { lang: ArchiveLanguage }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  return (
    <span className="festival-archive__language" aria-label={lang === "mr" ? "भाषा" : "Language"}>
      <a href={pathname} lang="en" hrefLang="en" aria-current={lang === "en" ? "page" : undefined}>
        English
      </a>
      <a
        href={`${pathname}?lang=mr`}
        lang="mr"
        hrefLang="mr"
        aria-current={lang === "mr" ? "page" : undefined}
      >
        मराठी
      </a>
    </span>
  );
}

export function ArchiveHero({
  title,
  description,
  lang,
  photo,
  alt,
  breadcrumbs,
  eyebrow,
}: {
  title: string;
  description: string;
  lang: ArchiveLanguage;
  photo?: string | undefined;
  alt?: string | undefined;
  breadcrumbs?: ReactNode;
  eyebrow?: string | undefined;
}) {
  return (
    <section
      className="subpage-hero subpage-hero--teal festival-archive__hero"
      aria-labelledby="archive-title"
    >
      <div className="section-wrap festival-archive__hero-inner">
        <div className="festival-archive__hero-copy">
          <div className="festival-archive__bar">
            <nav aria-label={lang === "mr" ? "पृष्ठाचा मार्ग" : "Breadcrumb"}>
              <Link to="/">{lang === "mr" ? "मुखपृष्ठ" : "Home"}</Link>
              {breadcrumbs && (
                <>
                  {" "}
                  <span aria-hidden="true">/</span> {breadcrumbs}
                </>
              )}
            </nav>
            <ArchiveLanguageLinks lang={lang} />
          </div>
          {eyebrow && <p className="eyebrow eyebrow--light">{eyebrow}</p>}
          <h1 id="archive-title">{title}</h1>
          <p className="subpage-hero__lead">{description}</p>
        </div>
        {photo && <img src={photo} alt={alt ?? ""} width={720} height={480} />}
      </div>
    </section>
  );
}

export function AchievementTiles({ lang, limit }: { lang: ArchiveLanguage; limit?: number }) {
  const categories = [
    { slug: "world-records", ...recordCategory },
    ...achievementSlugs.map((slug) => ({ slug, ...achievementCategories[slug] })),
  ].slice(0, limit);
  return (
    <ul className="festival-archive__tiles">
      {categories.map(({ slug, title, intro, photo, alt }) => {
        const content = (
          <>
            <img
              src={photo}
              alt={alt[lang]}
              width={400}
              height={267}
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3>
                {title[lang]} <ArrowRight aria-hidden="true" />
              </h3>
              <p>{intro[lang]}</p>
            </div>
          </>
        );
        return (
          <li key={slug}>
            {slug === "world-records" ? (
              <Link to="/achievements/world-records" search={archiveSearch(lang)}>
                {content}
              </Link>
            ) : (
              <Link
                to="/achievements/$category"
                params={{ category: slug }}
                search={archiveSearch(lang)}
              >
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function EditionLinks({ lang = "en" }: { lang?: ArchiveLanguage }) {
  const mr = lang === "mr";
  return (
    <div className="festival-editions">
      <Link to="/festival/2026" className="festival-editions__feature">
        <div className="festival-editions__photo">
          <img
            src={festivalEntrance}
            alt=""
            width={1280}
            height={683}
            loading="lazy"
            decoding="async"
          />
          <span>{mr ? "२०२४ · संग्रहातील छायाचित्र" : "2024 · Archive photo"}</span>
        </div>
        <div className="festival-editions__feature-copy">
          <div>
            <p className="eyebrow eyebrow--light">{mr ? "चौथा महोत्सव" : festival2026.edition}</p>
            <strong>{mr ? "महोत्सव २०२६" : `Festival ${festival2026.year}`}</strong>
            <p>{mr ? festival2026.marathiDates : festival2026.dates}</p>
          </div>
          <ArrowRight aria-hidden="true" />
        </div>
      </Link>

      <div className="festival-editions__archive">
        <p className="eyebrow">{mr ? "मागील महोत्सव" : "Past editions"}</p>
        <ol aria-label={mr ? "मागील महोत्सव" : "Past editions"}>
          {festivalRecaps.map(({ year, title, dates, image }) => (
            <li key={year}>
              <Link
                to="/recap/$year"
                params={{ year: String(year) }}
                className="festival-editions__row"
              >
                <img src={image} alt="" width={120} height={80} loading="lazy" decoding="async" />
                <div className="festival-editions__year-copy">
                  <strong>{year}</strong>
                  <span>{mr ? "वर्षाचा आढावा" : title}</span>
                  <small>{dates}</small>
                </div>
                <ArrowRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function ArchiveImpact({ lang }: { lang: ArchiveLanguage }) {
  const attendance = achievementCategories.footfall.entries.find(({ year }) => year === 2025);
  const sales = achievementCategories["book-sales"].entries.find(
    ({ year, metric }) => year === 2025 && metric.unit === "INR",
  );
  const search = archiveSearch(lang);
  return (
    <ul className="festival-archive__results festival-archive__impact">
      <li>
        <p className="eyebrow">2023–2025</p>
        <h3>
          <Link to="/achievements/world-records" search={search}>
            {festivalRecords.length} {lang === "mr" ? "नोंदवलेले विश्वविक्रम" : "documented records"}
          </Link>
        </h3>
        <p>{lang === "mr" ? "या संग्रहातील विक्रम" : "Records documented in this archive"}</p>
      </li>
      {attendance && (
        <li>
          <p className="eyebrow">{attendance.year}</p>
          <h3>
            <Link to="/achievements/$category" params={{ category: "footfall" }} search={search}>
              {displayMetric(attendance.metric, lang)}
            </Link>
          </h3>
          <p>
            <a className="text-link" href={attendance.source}>
              {lang === "mr" ? "आयोजकांची नोंद · पीटीआय" : "Organiser figures via PTI"}
            </a>
          </p>
        </li>
      )}
      {sales && (
        <li>
          <p className="eyebrow">{sales.year}</p>
          <h3>
            <Link to="/achievements/$category" params={{ category: "book-sales" }} search={search}>
              {displayMetric(sales.metric, lang)} {lang === "mr" ? "पुस्तक विक्री" : "in book sales"}
            </Link>
          </h3>
          <p>
            <a className="text-link" href={sales.source}>
              {lang === "mr" ? "आयोजकांची नोंद · पीटीआय" : "Organiser figures via PTI"}
            </a>
          </p>
        </li>
      )}
    </ul>
  );
}
