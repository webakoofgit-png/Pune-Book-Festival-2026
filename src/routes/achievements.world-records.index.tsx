import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import {
  ArchiveHero,
  archiveHead,
  archiveSearch,
  languageSearch,
} from "@/components/festival-archive";
import { recordCategory } from "@/lib/festival-achievements";
import { festivalRecords, inauguralReport, recordYears } from "@/lib/festival-records";

export const Route = createFileRoute("/achievements/world-records/")({
  validateSearch: languageSearch,
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    return archiveHead(
      "/achievements/world-records",
      lang,
      recordCategory.title[lang],
      recordCategory.intro[lang],
    );
  },
  component: WorldRecords,
});

function WorldRecords() {
  const lang = Route.useSearch().lang ?? "en";
  const mr = lang === "mr";
  const [year, setYear] = useState("");
  const records = festivalRecords.filter((record) => !year || String(record.year) === year);
  const format = new Intl.NumberFormat(mr ? "mr-IN" : "en-IN");

  return (
    <article className="festival-page festival-archive" lang={lang}>
      <ArchiveHero
        title={recordCategory.title[lang]}
        description={recordCategory.intro[lang]}
        lang={lang}
        photo={recordCategory.photo}
        alt={recordCategory.alt[lang]}
        breadcrumbs={
          <Link to="/achievements" search={archiveSearch(lang)}>
            {mr ? "कामगिरी" : "Achievements"}
          </Link>
        }
      />
      <section
        className="section-wrap festival-archive__section"
        aria-labelledby="verified-records"
      >
        <h2 id="verified-records">{mr ? "नोंदवलेले विक्रम" : "Documented records"}</h2>
        <p className="festival-archive__note">
          {mr
            ? `${format.format(festivalRecords.length)} विक्रम या संग्रहात आहेत. काही विक्रम महोत्सवाच्या तारखांबाहेर नोंदले गेले.`
            : `${festivalRecords.length} completed records are documented in this archive. Some were set outside the main exhibition dates with the festival as a co-holder.`}
        </p>
        <fieldset className="festival-archive__year-filter">
          <legend>{mr ? "वर्षानुसार निवडा" : "Filter by year"}</legend>
          {["", ...recordYears.map(String)].map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={year === value}
              onClick={() => setYear(value)}
            >
              {value || (mr ? "सर्व" : "All years")}
            </button>
          ))}
        </fieldset>
        <p className="festival-archive__result-count" role="status">
          {format.format(records.length)}{" "}
          {mr ? "विक्रम" : records.length === 1 ? "record" : "records"}
        </p>
        {records.length ? (
          <ul className="festival-archive__results">
            {records.map((record) => (
              <li key={record.slug}>
                <p className="eyebrow">{record.year}</p>
                <h3>
                  <Link
                    to="/achievements/world-records/$year/$slug"
                    params={{ year: String(record.year), slug: record.slug }}
                    search={archiveSearch(lang)}
                  >
                    {mr ? record.marathiTitle : record.title}
                  </Link>
                </h3>
                <p className="festival-archive__metric">
                  {format.format(record.value)} {mr ? record.marathiUnit : record.unit}
                </p>
                <p>{mr ? record.marathiStory : record.story}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>
            {mr
              ? "या वर्षाचे पडताळलेले विक्रम अजून प्रकाशित झालेले नाहीत."
              : "No records for this year have been verified for publication yet."}
          </p>
        )}
      </section>
      <section className="festival-archive__tint" aria-labelledby="record-evidence">
        <div className="section-wrap festival-archive__section">
          <h2 id="record-evidence">{mr ? "अहवाल आणि संदर्भ" : "Reports and evidence"}</h2>
          <p>
            {mr
              ? "प्रत्येक विक्रमाच्या पृष्ठावर त्याचा मूळ संदर्भ दिला आहे."
              : "Each record page links to its Guinness listing or the organiser’s published documentation."}
          </p>
          <a className="text-link" href={inauguralReport}>
            {mr
              ? "राष्ट्रीय पुस्तक न्यासाचा वार्षिक अहवाल"
              : "National Book Trust’s inaugural edition report"}{" "}
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </article>
  );
}
