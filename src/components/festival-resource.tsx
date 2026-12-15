import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import { ArchiveHero } from "@/components/festival-archive";
import type { ArchiveLanguage } from "@/lib/festival-achievements";
import type { ResourcePage } from "@/lib/festival-resources";

export function FestivalResource({
  page,
  lang,
  breadcrumbs,
  children,
}: {
  page: ResourcePage;
  lang: ArchiveLanguage;
  breadcrumbs?: ReactNode;
  children?: ReactNode;
}) {
  const date = page.date
    ? new Intl.DateTimeFormat(lang === "mr" ? "mr-IN" : "en-IN", {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(new Date(page.date))
    : undefined;
  return (
    <article className="festival-page festival-archive" lang={lang}>
      <ArchiveHero
        title={page.title[lang]}
        description={page.intro[lang]}
        lang={lang}
        breadcrumbs={breadcrumbs}
        eyebrow={date}
        photo={page.photo?.src}
        alt={page.photo?.alt[lang]}
      />
      <div className="section-wrap festival-archive__section">
        {page.photo && (
          <p className="festival-archive__note">
            {lang === "mr" ? "छायाचित्र" : "Photo"} · {page.photo.credit}
          </p>
        )}
        <div className="festival-archive__split">
          {page.sections.map(({ title, text, url, linkLabel }) => (
            <section key={title.en}>
              <h2>{title[lang]}</h2>
              <p>{text[lang]}</p>
              {url && linkLabel && (
                <a className="text-link" href={url}>
                  {linkLabel[lang]} <ArrowRight aria-hidden="true" />
                </a>
              )}
            </section>
          ))}
        </div>
        {children && <div className="festival-archive__source-links">{children}</div>}
      </div>
    </article>
  );
}
