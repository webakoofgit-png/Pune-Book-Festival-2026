import { NewspaperReader } from "@/components/newspaper-reader";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download, ExternalLink, Newspaper } from "lucide-react";
import { ArchiveHero, archiveHead, languageSearch } from "@/components/festival-archive";
import { Button } from "@/components/ui/button";

const intro = {
  en: "Read the Pune Book Festival’s daily newspaper. Select an edition to read it here or download the PDF.",
  mr: "पुणे पुस्तक महोत्सवाचे दैनिक येथे वाचा. अंक वाचण्यासाठी किंवा पीडीएफ डाउनलोड करण्यासाठी तारीख निवडा.",
};

export const Route = createFileRoute("/pustakwari")({
  validateSearch: languageSearch,
  head: ({ match }) =>
    archiveHead(
      "/pustakwari",
      match.search.lang ?? "en",
      match.search.lang ? "पुस्तकवारी" : "Pustakwari",
      intro[match.search.lang ?? "en"],
    ),
  component: Pustakwari,
});

const files = import.meta.glob<string>("../assets/pustakwari/*.pdf", {
  eager: true,
  query: "?url&no-inline",
  import: "default",
});
const editions = Object.entries(files)
  .flatMap(([path, url]) => {
    const match = path.match(/\/(\d{4}-\d{2}-\d{2})(?:-(\d+))?\.pdf$/);
    const date = match?.[1];
    if (!date || !Number.isFinite(Date.parse(date))) return [];
    return [
      { date, url, number: Number(match?.[2] ?? 1), id: path.slice(path.lastIndexOf("/") + 1, -4) },
    ];
  })
  .sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);
const issueDates = [...new Set(editions.map((item) => item.date))];

function Pustakwari() {
  const lang = Route.useSearch().lang ?? "en";
  const mr = lang === "mr";
  const [selected, setSelected] = useState("");
  const issue = editions.find((item) => item.id === selected) ?? editions[0];
  const sameDay = editions.filter((item) => item.date === issue?.date);
  const label = (number: number) => (mr ? "अंक " : "Edition ") + number;
  useEffect(() => {
    const saved = sessionStorage.getItem("pustakwari-upload");
    if (saved) {
      sessionStorage.removeItem("pustakwari-upload");
      setSelected(saved);
      document.getElementById("reader")?.scrollIntoView();
    }
  }, []);
  const dates = new Intl.DateTimeFormat(mr ? "mr-IN" : "en-IN", {
    dateStyle: "long",
    timeZone: "UTC",
  });
  const format = (date: string) => dates.format(new Date(date));
  return (
    <article className="festival-page festival-archive pustakwari" lang={lang}>
      <ArchiveHero title={mr ? "पुस्तकवारी" : "Pustakwari"} description={intro[lang]} lang={lang} />
      <section id="reader" className="section-wrap festival-archive__section scroll-mt-24">
        {issue ? (
          <>
            <div className="flex flex-wrap gap-3 items-center mb-4 max-sm:grid max-sm:grid-cols-2 max-sm:gap-2">
              <label className="flex items-center font-semibold max-sm:col-span-2">
                {mr ? "तारीख" : "Date"}
                <select
                  className="ml-3 border rounded-md p-2 min-w-0 h-11 max-sm:flex-1 max-sm:text-sm"
                  value={issue.date}
                  onChange={(e) =>
                    setSelected(editions.find((item) => item.date === e.target.value)?.id ?? "")
                  }
                >
                  {issueDates.map((date, index) => (
                    <option key={date} value={date}>
                      {format(date)}
                      {index === 0 ? (mr ? " • नवीनतम" : " • Latest") : ""}
                    </option>
                  ))}
                </select>
              </label>
              {sameDay.length > 1 && (
                <div className="flex flex-wrap gap-2 max-sm:col-span-2">
                  {sameDay
                    .slice()
                    .reverse()
                    .map((item) => (
                      <Button
                        key={item.id}
                        variant={item.id === issue.id ? "default" : "outline"}
                        aria-pressed={item.id === issue.id}
                        onClick={() => setSelected(item.id)}
                      >
                        {label(item.number)}
                      </Button>
                    ))}
                </div>
              )}
              <Button
                className="min-h-11 max-sm:px-1 max-sm:gap-1 max-sm:text-xs"
                asChild
                variant="outline"
              >
                <a href={issue.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink />
                  {mr ? "नवीन टॅबमध्ये उघडा" : "Open PDF"}
                </a>
              </Button>
              <Button className="min-h-11 max-sm:px-1 max-sm:gap-1 max-sm:text-xs" asChild>
                <a href={issue.url} download={"Pustakwari-" + issue.id + ".pdf"}>
                  <Download />
                  {mr ? "डाउनलोड करा" : "Download PDF"}
                </a>
              </Button>
            </div>
            <NewspaperReader
              key={issue.id}
              title={"Pustakwari " + format(issue.date) + " " + label(issue.number)}
              url={issue.url}
              mr={mr}
            />
          </>
        ) : (
          <div className="rounded-xl border border-[var(--festival-rule)] text-center py-14 px-4">
            <Newspaper className="mx-auto mb-4 text-[var(--festival-wine)]" size={44} aria-hidden />
            <h2>{mr ? "पहिला अंक लवकरच" : "First edition coming soon"}</h2>
            <p className="mt-3">
              {mr
                ? "प्रकाशित झालेले सर्व अंक येथे वाचता येतील."
                : "Each daily edition will appear here when published."}
            </p>
          </div>
        )}
      </section>
    </article>
  );
}
