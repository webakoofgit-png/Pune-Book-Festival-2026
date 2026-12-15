import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Play } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { ArchiveHero, archiveHead } from "@/components/festival-archive";
import { Button } from "@/components/ui/button";
import { festival2026 } from "@/lib/festival";
import { loadYoutubeVideos } from "@/lib/youtube-shorts";

type HighlightTab = "videos" | "shorts" | "live";

const highlightSearch = (search: Record<string, unknown>) => ({
  lang: search["lang"] === "mr" ? ("mr" as const) : undefined,
  tab: ["videos", "shorts", "live"].includes(String(search["tab"]))
    ? (search["tab"] as HighlightTab)
    : ("shorts" as const),
});

const copy = {
  en: {
    title: "Highlights",
    description: "Catch the latest moments from Pune Book Festival on YouTube Shorts.",
    latest: "Latest Shorts",
    channel: "View YouTube channel",
    unavailable:
      "Highlights are temporarily unavailable. Visit our YouTube channel to see the latest Shorts.",
    watch: "Watch on YouTube",
  },
  mr: {
    title: "ठळक क्षण",
    description: "पुणे पुस्तक महोत्सवाचे नवीन क्षण YouTube Shorts वर पाहा.",
    latest: "नवीन Shorts",
    channel: "YouTube चॅनेल पहा",
    unavailable: "ठळक क्षण सध्या उपलब्ध नाहीत. नवीन Shorts पाहण्यासाठी आमचे YouTube चॅनेल उघडा.",
    watch: "YouTube वर पहा",
  },
} as const;

export const Route = createFileRoute("/highlights")({
  validateSearch: highlightSearch,
  head: ({ match }) => {
    const lang = match.search.lang ?? "en";
    return archiveHead("/highlights", lang, copy[lang].title, copy[lang].description);
  },
  component: Highlights,
});

function Highlights() {
  const lang = Route.useSearch().lang ?? "en";
  const tab = Route.useSearch().tab ?? "shorts";
  const text = copy[lang];
  const feed = useQuery({
    queryKey: ["youtube-videos", tab],
    queryFn: () => loadYoutubeVideos({ data: { shortsOnly: tab === "shorts" } }),
    staleTime: 5 * 60 * 1000,
    retry: 1,
    enabled: tab === "videos" || tab === "shorts",
  });
  const items = feed.data ?? [];

  return (
    <article className="festival-page festival-archive" lang={lang}>
      <ArchiveHero title={text.title} description={text.description} lang={lang} />
      <section
        className="section-wrap festival-archive__section highlights-page"
        aria-labelledby="latest-highlights"
      >
        <nav className="highlights-page__tabs" aria-label="YouTube sections">
          <a
            href={`?tab=videos${lang === "mr" ? "&lang=mr" : ""}`}
            aria-current={tab === "videos" ? "page" : undefined}
          >
            Videos
          </a>
          <a
            href={`?tab=shorts${lang === "mr" ? "&lang=mr" : ""}`}
            aria-current={tab === "shorts" ? "page" : undefined}
          >
            Shorts
          </a>
          <a href={festival2026.youtubeUrl + "streams"} target="_blank" rel="noopener noreferrer">
            Live
          </a>
        </nav>
        <div className="highlights-page__heading">
          <h2 id="latest-highlights">{tab === "videos" ? "Latest Videos" : text.latest}</h2>
          <Button asChild variant="outline">
            <a href={festival2026.youtubeUrl + "videos"} target="_blank" rel="noopener noreferrer">
              {text.channel} <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        {tab === "live" ? (
          <div className="highlights-page__channel-card">
            <h3>Live broadcasts</h3>
            <p>
              Open the official YouTube section to see the latest updates from Pune Book Festival.
            </p>
            <Button asChild>
              <a
                href={festival2026.youtubeUrl + "streams"}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open on YouTube <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        ) : feed.isPending ? (
          <p role="status">Loading highlights…</p>
        ) : items.length ? (
          <ul className="highlights-page__grid">
            {items.map((item) => (
              <li key={item.id} className="highlights-page__card">
                <div className="highlights-page__video">
                  <iframe
                    title={item.title}
                    src={`https://www.youtube.com/embed/${item.id}?rel=0`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="highlights-page__card-copy">
                  <p className="eyebrow">
                    <time dateTime={item.published}>
                      {new Intl.DateTimeFormat(lang === "mr" ? "mr-IN" : "en-IN", {
                        dateStyle: "medium",
                      }).format(new Date(item.published))}
                    </time>
                  </p>
                  <h3>{item.title}</h3>
                  <a
                    href={`https://www.youtube.com/shorts/${item.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Play size={15} aria-hidden="true" /> {text.watch}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status">{text.unavailable}</p>
        )}
      </section>
    </article>
  );
}
