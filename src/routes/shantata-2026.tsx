import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BookOpen, Clock, Instagram } from "lucide-react";

import chooseBook from "@/assets/shantata/choose-book.webp";
import photoUploadQr from "@/assets/shantata/photo-upload-qr.png";
import readingBoy from "@/assets/shantata/reading-boy.webp";
import readingBooks from "@/assets/shantata/reading-books.webp";
import sharingPhotos from "@/assets/shantata/sharing-photos.webp";
import shushingBoy from "@/assets/shantata/shushing-boy.webp";
import { Button } from "@/components/ui/button";
import { useShantataPhase } from "@/hooks/use-shantata-phase";
import { festival2026 } from "@/lib/festival";
import { festivalPreviewMeta } from "@/lib/festival-preview";

const { shantata } = festival2026;

export const Route = createFileRoute("/shantata-2026")({
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: "Shantata 2026 | Pune Book Festival" },
      {
        name: "description",
        content: `Join the Shantata reading hour on ${shantata.date}, ${shantata.hours}. Choose a book and read wherever you are.`,
      },
      { property: "og:title", content: "Shantata 2026 | Pune Book Festival" },
      {
        property: "og:description",
        content: `${shantata.name} — a shared reading hour on ${shantata.date}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.punebookfestival.org/shantata-2026" }],
  }),
  component: Shantata2026,
});

function Shantata2026() {
  const phase = useShantataPhase();

  const phaseLabel =
    phase === "live" ? "Reading hour in progress" : phase === "complete" ? "Reading hour complete" : "A shared reading hour";

  return (
    <div className="festival-page">
      <section className="shantata-hero">
        <div className="shantata-hero__inner">
          <div className="shantata-hero__copy">
            <p className="eyebrow eyebrow--light">{festival2026.name} presents</p>
            <h1 lang="mr">शांतता...<br />पुणेकर वाचत आहेत</h1>
            <p className="shantata-hero__translation">Silence… Pune is reading.</p>
            <p className="shantata-hero__statement" lang="mr">
              {shantata.marathiDate} · {shantata.marathiHours} · वाचनाचा लोकोत्सव
            </p>
            <div className="shantata-hero__date">
              <span>{phaseLabel}</span>
              <time dateTime={new Date(shantata.startsAt).toISOString()}>{shantata.date}</time>
              <strong>{shantata.hours}</strong>
            </div>
          </div>
          <div className="reading-hour-art" aria-hidden="true">
            <div className="reading-hour-art__ring" />
            <div className="reading-hour-art__book">
              <img src={shushingBoy} alt="" width={420} height={550} decoding="async" />
              <span>एक तास<br />एक पुस्तक</span>
            </div>
            <span className="reading-hour-art__note">
              <Clock /> {shantata.hours}
            </span>
            <span className="reading-hour-art__seal">
              <BookOpen />
              <span>Read<br />together</span>
            </span>
          </div>
        </div>
      </section>

      <section className="shantata-intro section-wrap" aria-labelledby="shantata-intro-title">
        <div className="shantata-intro__body">
          <p className="eyebrow">A moment for reading</p>
          <h2 id="shantata-intro-title">Make room <span>for a story.</span></h2>
          <p>
            {phase === "complete"
              ? `The ${shantata.date} reading hour invited Pune to put aside an hour for a book of their choice, wherever they were.`
              : `On ${shantata.date}, set aside an hour for a book of your choice. Read at home, at school or college, in a library or at work, and join Pune in celebrating reading.`}
          </p>
          <div className="shantata-intro__links">
            <a className="text-link" href={shantata.announcementUrl}>
              Read the updated date announcement
            </a>
            <a
              className="shantata-intro__instagram"
              href={festival2026.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="shantata-intro__instagram-icon" aria-hidden="true">
                <Instagram size={18} />
              </span>
              <span>Campaign updates on Instagram</span>
              <ArrowUpRight className="shantata-intro__instagram-arrow" size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="shantata-intro__books">
          <img src={readingBooks} alt="" width={1200} height={800} loading="lazy" />
          <img
            className="shantata-intro__pink-book"
            src={readingBooks}
            alt=""
            width={1200}
            height={800}
            loading="lazy"
          />
          <div className="shantata-intro__book-date">
            <BookOpen aria-hidden="true" />
            <p>{shantata.date}</p>
            <span>{shantata.hours}</span>
          </div>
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
            <div className="participate-band__heading">
              <p className="eyebrow eyebrow--light">How to participate</p>
              <h2>Three simple steps.</h2>
            </div>
            <ol className="participate-steps">
              <li>
                <img className="participate-steps__image" src={chooseBook} alt="" width={256} height={256} loading="lazy" />
                <p><strong>Choose a book</strong> you want to read.</p>
              </li>
              <li>
                <img className="participate-steps__image" src={readingBoy} alt="" width={256} height={256} loading="lazy" />
                <p>
                  <strong>Read wherever you are</strong> during the reading hour,{" "}
                  <span>{shantata.hours}</span>.
                </p>
              </li>
              <li>
                <img className="participate-steps__image" src={sharingPhotos} alt="" width={256} height={256} loading="lazy" />
                <p><strong>Share photos</strong> only through approved channels and with consent.</p>
              </li>
            </ol>
          </div>
        </section>
      )}

      <section
        id="shantata-photo-upload"
        className="shantata-photo-upload section-wrap"
        aria-labelledby="shantata-photo-upload-title"
        lang="mr"
      >
        <div className="shantata-photo-upload__card">
          <img src={photoUploadQr} alt="फोटो अपलोड फॉर्मचा QR कोड" width={264} height={264} />
          <div>
            <h2 id="shantata-photo-upload-title">वाचन करतानाचा फोटो अपलोड करा.</h2>
            <p>QR कोड स्कॅन करा किंवा खालील बटणावर क्लिक करा.</p>
            <Button asChild>
              <a href={shantata.photoUploadUrl}>
                फोटो अपलोड करा <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="campaign-faq section-wrap">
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
              <dd>
                Scan the QR code or use the{" "}
                <a className="text-link" href={shantata.photoUploadUrl}>
                  campaign photo upload form
                </a>
                .
              </dd>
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
