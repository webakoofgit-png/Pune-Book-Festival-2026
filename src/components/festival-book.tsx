import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import logo from "@/assets/logos/pune-book-festival-logo.webp";
import festival2023 from "@/assets/recap/2023-festival.jpg";
import festival2024 from "@/assets/gallery/photo-13.webp";
import festival2025 from "@/assets/recap/2025-childrens-pavilion.webp";
import { festival2026 } from "@/lib/festival";

const chapters = [
  {
    year: 2023,
    title: "The first chapter",
    dates: "16–24 December 2023",
    summary: "Pune’s first edition brought readers, publishers and authors to Fergusson College.",
    image: festival2023,
    imageAlt: "Visitors outside the Pune Book Festival exhibition in 2023",
    credit: "National Book Trust, India",
    facts: [
      { label: "Visitors", value: "5 lakh+" },
      { label: "Stalls", value: "About 250" },
      { label: "Guinness records", value: "4" },
    ],
  },
  {
    year: 2024,
    title: "The next chapter",
    dates: "14–22 December 2024",
    summary:
      "The second edition brought authors, literary conversations and cultural performances to Pune.",
    image: festival2024,
    imageAlt: "Readers browsing the exhibition stalls in the festival photo archive",
    credit: "Festival photo archive",
    facts: [
      { label: "Edition", value: "Second" },
      { label: "Duration", value: "9 days" },
      { label: "Programme", value: "Book launches" },
    ],
  },
  {
    year: 2025,
    title: "Joy of Reading",
    dates: "13–21 December 2025",
    summary:
      "The third edition featured author conversations, a Children’s Pavilion and Books on Wheels.",
    image: festival2025,
    imageAlt: "Children raising their hands at the festival’s Children’s Pavilion",
    credit: "National Book Trust, India",
    facts: [
      { label: "Edition", value: "Third" },
      { label: "Duration", value: "9 days" },
      { label: "Programme", value: "Author talks" },
    ],
  },
  {
    year: festival2026.year,
    title: "A new chapter",
    dates: festival2026.dates,
    summary: "The fourth edition celebrates books, literature and reading. A recap will follow after the festival.",
  },
] as const;

type Chapter = (typeof chapters)[number];
const scrollSteps = chapters.length + 1;

function PhotoPage({ chapter }: { chapter: Chapter }) {
  return (
    <div className="festival-book__paper festival-book__paper--left">
      <p className="festival-book__year">{chapter.year}</p>
      {"image" in chapter ? (
        <figure>
          <img src={chapter.image} alt={chapter.imageAlt} decoding="async" />
          <figcaption>{chapter.credit}</figcaption>
        </figure>
      ) : (
        <img className="festival-book__page-logo" src={logo} alt="" width={230} height={90} />
      )}
      <p className="festival-book__date">{chapter.dates}</p>
    </div>
  );
}

function RecapPage({ chapter }: { chapter: Chapter }) {
  return (
    <div className="festival-book__paper festival-book__paper--right">
      <h2>{chapter.title}</h2>
      <p>{chapter.summary}</p>
      {"facts" in chapter ? (
        <dl className="festival-book__facts">
          {chapter.facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <dl className="festival-book__facts">
          <div>
            <dt>Venue</dt>
            <dd>{festival2026.venue}</dd>
          </div>
          <div>
            <dt>Daily hours</dt>
            <dd>{festival2026.hours}</dd>
          </div>
        </dl>
      )}
    </div>
  );
}

function Cover() {
  return (
    <div className="festival-book__cover">
      <img src={logo} alt="" width={230} height={90} />
      <strong>
        Pune Book
        <br />
        Festival
      </strong>
      <span>2023–{festival2026.year}</span>
    </div>
  );
}

function MobileChapter({ chapter }: { chapter: Chapter }) {
  return (
    <div className="festival-book__mobile-chapter">
      <PhotoPage chapter={chapter} />
      <RecapPage chapter={chapter} />
    </div>
  );
}

export function FestivalBook() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const chapter = chapters[page - 1];
  const nextChapter = chapters[page];

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const book = bookRef.current;
    if (!section || !stage || !book) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previousTime = 0;
    let animatedProgress: number | undefined;
    let shownPage = -1;

    const update = (time: number) => {
      frame = 0;
      const top = Number.parseFloat(getComputedStyle(stage).top) || 0;
      const travel = section.offsetHeight - stage.offsetHeight;
      const distance = top - section.getBoundingClientRect().top;
      const target =
        travel > 0 ? Math.max(0, Math.min(scrollSteps, (distance / travel) * scrollSteps)) : 0;
      const elapsed = Math.min(32, time - previousTime);
      previousTime = time;
      const previous = animatedProgress ?? target;
      const gap = target - previous;
      animatedProgress =
        motion.matches || Math.abs(gap) < 0.002
          ? target
          : previous + gap * (1 - Math.exp(-elapsed / 62));

      const current = Math.min(chapters.length, Math.floor(animatedProgress));
      const renderedPage = Number(book.dataset["page"]);
      const turn =
        motion.matches || renderedPage === chapters.length
          ? 0
          : Math.max(0, Math.min(1, (animatedProgress - renderedPage - 0.24) / 0.76));
      const easedTurn = turn * turn * (3 - 2 * turn);
      const lift = Math.sin(easedTurn * Math.PI);

      book.style.setProperty("--opening", String(renderedPage === 0 ? easedTurn : 1));
      book.style.setProperty("--turn", `${easedTurn * -180}deg`);
      book.style.setProperty("--page-lift", String(lift));
      if (current !== shownPage) {
        shownPage = current;
        section.toggleAttribute("data-book-reading", current < chapters.length);
        setPage(current);
      }

      if (animatedProgress !== target || renderedPage !== current) schedule();
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  function turnWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const target = Math.max(0, Math.min(chapters.length, page + direction));
    if (target === page) return;

    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const top = Number.parseFloat(getComputedStyle(stage).top) || 0;
    const travel = section.offsetHeight - stage.offsetHeight;
    const offset = (travel * (target + 0.14)) / scrollSteps;
    window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top - top + offset,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section ref={sectionRef} className="festival-book-section" aria-labelledby="home-title">
      <h1 id="home-title" className="sr-only">
        {festival2026.name}
      </h1>
      <div ref={stageRef} className="festival-book-stage">
        <div className="festival-book">
          <div
            className="festival-book__scene"
            role="group"
            aria-label="Festival book, use the left and right arrow keys to turn pages"
            aria-keyshortcuts="ArrowLeft ArrowRight"
            tabIndex={0}
            onKeyDown={turnWithKeyboard}
          >
            <div ref={bookRef} className="festival-book__volume" data-page={page}>
              <div className="festival-book__binding" aria-hidden="true" />
              <article
                className="festival-book__spread"
                aria-label={chapter ? `${chapter.year} festival chapter` : undefined}
                aria-hidden={!chapter || undefined}
              >
                {chapter && <PhotoPage chapter={chapter} />}
                <RecapPage chapter={chapter ?? chapters[0]} />
              </article>
              {nextChapter && (
                <>
                  <div className="festival-book__incoming" aria-hidden="true">
                    <RecapPage chapter={nextChapter} />
                    <MobileChapter chapter={nextChapter} />
                  </div>
                  <div className="festival-book__leaf" aria-hidden="true">
                    <div className="festival-book__face">
                      {chapter ? (
                        <>
                          <RecapPage chapter={chapter} />
                          <MobileChapter chapter={chapter} />
                        </>
                      ) : <Cover />}
                    </div>
                    <div className="festival-book__face festival-book__face--back">
                      <PhotoPage chapter={nextChapter} />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
