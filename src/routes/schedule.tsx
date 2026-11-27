import { createFileRoute } from "@tanstack/react-router";

import { festivalPreviewMeta } from "@/lib/festival-preview";

export const Route = createFileRoute("/schedule")({
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: "Schedule | Pune Book Festival 2026" },
      {
        name: "description",
        content: "Official programme and session updates for Pune Book Festival 2026.",
      },
      { property: "og:title", content: "Schedule | Pune Book Festival 2026" },
      {
        property: "og:description",
        content: "The 2026 programme will be published after organiser approval.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.punebookfestival.org/schedule" }],
  }),
  component: Schedule,
});

function Schedule() {
  return (
    <div className="festival-page">
      <section className="subpage-hero subpage-hero--saffron">
        <div className="subpage-hero__inner">
          <p className="eyebrow">12—20 December 2026</p>
          <h1>The <em>schedule.</em></h1>
          <p className="subpage-hero__lead">A clear programme is worth waiting for.</p>
        </div>
      </section>
      <section className="schedule-empty section-wrap" aria-live="polite">
        <div className="section-index">01 <span>PROGRAMME</span></div>
        <div className="schedule-empty__body">
          <p className="eyebrow">Official update</p>
          <h2>Sessions haven’t been announced yet.</h2>
          <p>
            No speakers, stages or session times are listed until the programme is approved. Please
            check back for confirmed details.
          </p>
        </div>
      </section>
    </div>
  );
}