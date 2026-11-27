import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { festival2026, getShantataPhase, type ShantataPhase } from "@/lib/festival";
import { festivalPreviewMeta } from "@/lib/festival-preview";

export const Route = createFileRoute("/shantata-2026")({
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: "Shantata 2026 | Pune Book Festival" },
      {
        name: "description",
        content:
          "Join the Shantata reading hour on 3 December 2026, 11 AM–12 PM IST. Choose a book and read wherever you are.",
      },
      { property: "og:title", content: "Shantata 2026 | Pune Book Festival" },
      {
        property: "og:description",
        content: "शांतता... पुणेकर वाचत आहेत — a shared reading hour on 3 December 2026.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.punebookfestival.org/shantata-2026" }],
  }),
  component: Shantata2026,
});

function Shantata2026() {
  const [phase, setPhase] = useState<ShantataPhase | null>(null);

  useEffect(() => {
    const updatePhase = () => setPhase(getShantataPhase(new Date()));
    updatePhase();
    const interval = window.setInterval(updatePhase, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const phaseLabel =
    phase === "live" ? "Reading hour in progress" : phase === "complete" ? "Reading hour complete" : "A shared reading hour";

  return (
    <div className="festival-page">
      <section className="shantata-hero">
        <div className="shantata-hero__inner">
          <div className="shantata-hero__copy">
            <p className="eyebrow eyebrow--light">Pune Book Festival 2026 presents</p>
            <h1 lang="mr">शांतता...<br />पुणेकर वाचत आहेत</h1>
            <p className="shantata-hero__translation">Silence… Pune is reading.</p>
            <p className="shantata-hero__statement">
              One city. One hour. Everyone, wherever they are, with a book.
            </p>
            <div className="shantata-hero__date">
              <span>{phaseLabel}</span>
              <time dateTime="2026-12-03">{festival2026.shantata.date}</time>
              <strong>{festival2026.shantata.hours}</strong>
            </div>
          </div>
          <div className="reading-hour-art" aria-hidden="true">
            <div className="reading-hour-art__ring" />
            <div className="reading-hour-art__book">
              <BookOpen />
              <span>एक तास<br />एक पुस्तक</span>
            </div>
            <span className="reading-hour-art__note">11:00—12:00</span>
            <span className="reading-hour-art__seal">READ<br />TOGETHER</span>
          </div>
        </div>
      </section>

      <section className="shantata-intro section-wrap">
        <div className="section-index">01 <span>THE IDEA</span></div>
        <div className="shantata-intro__body">
          <p className="eyebrow">A moment for reading</p>
          <h2>Make room for a story.</h2>
          <p>
            On 3 December, readers across Pune are invited to pause for one hour and read. At home,
            at school, at work or wherever the day finds you—bring a book and join in.
          </p>
        </div>
        <div className="shantata-intro__stamp" aria-hidden="true">
          <span>03</span><span>DEC</span><span>2026</span>
        </div>
      </section>

      {phase === "complete" ? (
        <section className="campaign-recap section-wrap" aria-live="polite">
          <p className="eyebrow">Campaign archive</p>
          <h2>The reading hour has passed.</h2>
          <p>Official recap and approved photographs will be added after organiser review.</p>
        </section>
      ) : (
        <section className="participate-band">
          <div className="participate-band__inner">
            <div>
              <p className="eyebrow eyebrow--light">How to participate</p>
              <h2>Three simple steps.</h2>
            </div>
            <ol className="participate-steps">
              <li><span>01</span><p>Choose a book you want to read.</p></li>
              <li><span>02</span><p>Read wherever you are, from 11 AM to 12 PM IST.</p></li>
              <li><span>03</span><p>Share photos only through approved channels and with consent.</p></li>
            </ol>
          </div>
        </section>
      )}

      <section className="campaign-faq section-wrap">
        <div className="section-index">02 <span>GOOD TO KNOW</span></div>
        <div className="campaign-faq__content">
          <p className="eyebrow">Shantata, clearly</p>
          <h2>Before you join.</h2>
          <dl className="faq-list">
            <div>
              <dt>Do I need to register?</dt>
              <dd>A registration process has not been announced.</dd>
            </div>
            <div>
              <dt>Where should I read?</dt>
              <dd>Wherever you are during the reading hour.</dd>
            </div>
            <div>
              <dt>Where can I share a photo?</dt>
              <dd>Only through organiser-approved channels. No photo upload is enabled here.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="shantata-next">
        <div className="shantata-next__inner">
          <div>
            <p className="eyebrow eyebrow--light">Keep the page turning</p>
            <h2>See you at the festival.</h2>
          </div>
          <Button asChild size="lg" className="button-paper">
            <Link to="/festival/2026">
              Festival 2026 <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}