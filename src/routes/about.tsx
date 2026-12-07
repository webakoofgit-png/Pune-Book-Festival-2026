import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import photo1 from "@/assets/gallery/photo-1.webp";
import photo2 from "@/assets/gallery/photo-2.webp";
import photo3 from "@/assets/gallery/photo-3.webp";
import photo4 from "@/assets/gallery/photo-4.webp";
import photo5 from "@/assets/gallery/photo-5.webp";
import photo6 from "@/assets/gallery/photo-6.webp";
import photo7 from "@/assets/gallery/photo-7.webp";
import photo8 from "@/assets/gallery/photo-8.webp";
import photo9 from "@/assets/gallery/photo-9.webp";
import photo10 from "@/assets/gallery/photo-10.webp";
import photo11 from "@/assets/gallery/photo-11.webp";
import photo12 from "@/assets/gallery/photo-12.webp";
import photo13 from "@/assets/gallery/photo-13.webp";
import photo14 from "@/assets/gallery/photo-14.webp";
import photo15 from "@/assets/gallery/photo-15.webp";
import photo16 from "@/assets/gallery/photo-16.webp";
import photo17 from "@/assets/gallery/photo-17.webp";
import photo18 from "@/assets/gallery/photo-18.webp";
import photo19 from "@/assets/gallery/photo-19.webp";
import photo20 from "@/assets/gallery/photo-20.webp";
import missionPhoto from "@/assets/gallery/our-mission.webp";
import rajeshPande from "@/assets/gallery/rajesh-pande.webp";
import educationLogo from "@/assets/logos/ministry-of-education.webp";
import nbtLogo from "@/assets/logos/national-book-trust.webp";
import samarthLogo from "@/assets/logos/samarth-yuva.webp";
import fergussonLogo from "@/assets/logos/fergusson-college.png";
import pmcLogo from "@/assets/logos/pune-municipal-corporation.webp";
import maharashtraLogo from "@/assets/logos/maharashtra-government.png";
import { festivalPreviewMeta } from "@/lib/festival-preview";
import { festival2026 } from "@/lib/festival";

const festivalPhotos = [
  { src: photo1, alt: "Children seated together on the festival floor" },
  { src: photo2, alt: "Festival procession in colorful traditional dress" },
  { src: photo3, alt: "Aerial view of the festival exhibition tents" },
  { src: photo4, alt: "Two speakers in conversation onstage" },
  { src: photo5, alt: "Audience gathered for a session inside a festival tent" },
  { src: photo6, alt: "Two speakers looking at a book together" },
  { src: photo7, alt: "Literary panel on the festival stage" },
  { src: photo8, alt: "Festival audience in a packed auditorium" },
  { src: photo9, alt: "Ribbon-cutting ceremony at the festival" },
  { src: photo10, alt: "Visitors browsing a table of books" },
  { src: photo11, alt: "Pune Book Festival entrance gate" },
  { src: photo12, alt: "Visitor browsing rows of book tables" },
  { src: photo13, alt: "Readers examining books at an exhibition stall" },
  { src: photo14, alt: "Crowd gathered around a book display" },
  { src: photo15, alt: "Visitors browsing colorful books at a stall" },
  { src: photo16, alt: "Festival group holding a framed certificate and Indian flags" },
  { src: photo17, alt: "A group celebrating with a framed certificate" },
  { src: photo18, alt: "Readers browsing books inside the exhibition" },
  { src: photo19, alt: "Bookseller assisting visitors at a stall" },
  { src: photo20, alt: "Colorful shelves at a book display" },
  { src: missionPhoto, alt: "Globe and books on a wooden desk" },
  { src: rajeshPande, alt: "Portrait of Rajesh Pande" },
];

const achievements = [
  {
    title: "Guinness World Records",
    description: "Four records in 2023 and a record album of 11 lakh+ book photos in 2024.",
  },
  {
    title: "Economic Impact",
    description: "In 2024, 600+ stalls brought in over ₹40 crore in book sales.",
  },
  {
    title: "Cultural Impact",
    description: "Multilingual books, author talks, book launches and cultural performances.",
  },
  {
    title: "2025 Festival Highlights",
    description: "12.5 lakh visits, 30 lakh books sold and over ₹50 crore in sales.",
  },
];

const values = [
  {
    title: "Inclusivity",
    description:
      "We celebrate writing in many languages and forms, and welcome readers and writers from every background.",
    icon: "🌍",
  },
  {
    title: "Innovation",
    description:
      "Through V-Blogs, author interviews and book reviews, readers can discover new voices beyond the festival grounds.",
    icon: "💡",
  },
  {
    title: "Community",
    description:
      "We bring readers, writers and booksellers together to build a lasting literary community in Pune.",
    icon: "🤝",
  },
];

const archiveLogos = [
  { src: educationLogo, alt: "Ministry of Education" },
  { src: nbtLogo, alt: "National Book Trust, India" },
  { src: samarthLogo, alt: "Samarth Yuva Foundation" },
  { src: fergussonLogo, alt: "Fergusson College" },
  { src: pmcLogo, alt: "Pune Municipal Corporation" },
  { src: maharashtraLogo, alt: "Government of Maharashtra" },
];

export const Route = createFileRoute("/about")({
  head: ({ match }) => ({
    meta: [
      ...festivalPreviewMeta(match.pathname),
      { title: "About | Pune Book Festival 2026" },
      {
        name: "description",
        content: "Learn about Pune Book Festival and its place in the city’s reading culture.",
      },
      { property: "og:title", content: "About | Pune Book Festival 2026" },
      {
        property: "og:description",
        content: "A citywide gathering for readers, books and stories in Pune.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.punebookfestival.org/about" }],
  }),
  component: About,
});

function About() {
  return (
    <div className="festival-page">
      <section className="subpage-hero subpage-hero--teal">
        <div className="subpage-hero__inner">
          <p className="eyebrow eyebrow--light">Pune, united by reading</p>
          <h1>About <em>the festival</em></h1>
          <p className="subpage-hero__lead">
            A place for the curious, the devoted, and everyone ready to discover a new story.
          </p>
        </div>
      </section>
      <nav className="section-wrap festival-archive__section" aria-label="About the festival">
        <div className="festival-archive__source-links">
          <Link to="/about/$topic" params={{ topic: "our-story" }} className="text-link">Our Story</Link>
          <Link to="/about/$topic" params={{ topic: "vision" }} className="text-link">Our Vision</Link>
          <Link to="/about/$topic" params={{ topic: "committee" }} className="text-link">Festival Organisation</Link>
          <Link to="/about/$topic" params={{ topic: "partners" }} className="text-link">Festival Partners</Link>
        </div>
      </nav>
      <section className="about-feature section-wrap" aria-labelledby="about-rajesh-pande">
        <img
          className="about-feature__image"
          src={rajeshPande}
          alt="Rajesh Pande"
          width={1200}
          height={675}
          decoding="async"
        />
        <div className="about-feature__body">
          <h2 id="about-rajesh-pande">About Mr. Rajesh Pande</h2>
          <p>
            Rajesh Pande helped establish Pune Book Festival and served as convenor for its inaugural
            edition. He presented the idea to National Book Trust, India during Pune’s G20 Education
            Working Group meeting in 2023.
          </p>
          <p>
            The festival brought readers, authors and publishers to Fergusson College later that year.
            Pande’s vision for the festival includes encouraging young readers and giving emerging
            authors a platform to share their work.
          </p>
        </div>
      </section>

      <section
        className="about-feature about-feature--achievements section-wrap"
        aria-labelledby="about-achievements"
      >
        <div className="about-feature__body">
          <h2 id="about-achievements">2023–2025 Achievements</h2>
          <ul className="about-achievements">
            {achievements.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link to="/world-record" className="text-link">
              Explore the world records <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/recap/$year" params={{ year: "2024" }} className="text-link">
              Read the 2024 recap <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/recap/$year" params={{ year: "2025" }} className="text-link">
              Read the 2025 recap <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <img
          className="about-feature__image"
          src={photo11}
          alt="Entrance to the 2024 Pune Book Festival at Fergusson College"
          width={1280}
          height={683}
          loading="lazy"
          decoding="async"
        />
      </section>

      <section className="about-feature section-wrap" aria-labelledby="about-mission">
        <img
          className="about-feature__image"
          src={missionPhoto}
          alt="Globe and books on a wooden desk"
          width={749}
          height={498}
          loading="lazy"
          decoding="async"
        />
        <div className="about-feature__body">
          <h2 id="about-mission">Our Mission</h2>
          <p>
            Pune Book Festival began in 2023 as a meeting place for readers, writers and publishers.
            The festival brings together books in many languages and gives young readers and emerging
            writers a place to discover and share stories.
          </p>
          <p>
            Past editions have featured author talks and panels, writing workshops, storytelling and
            puppet shows for children, and stalls run by publishers and independent booksellers.
          </p>
          <p className="approval-note">
            Organised by {festival2026.organiser}, under the {festival2026.organiserAffiliation}.
          </p>
        </div>
      </section>

      <section className="about-values" aria-labelledby="about-values">
        <div className="section-wrap">
          <h2 id="about-values">Our Values</h2>
          <p className="about-values__intro">The principles that guide our festival and community</p>
          <ul className="about-values__list">
            {values.map(({ title, description, icon }) => (
              <li key={title}>
                <span aria-hidden="true" className="about-values__icon">
                  {icon}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="festival-photos" className="about-archive" aria-labelledby="festival-photos-title">
        <div className="section-wrap about-archive__inner">
          <h2 id="festival-photos-title">Festival photo archive</h2>
          <ul className="festival-photo-grid">
            {festivalPhotos.map(({ src, alt }) => (
              <li key={src}>
                <img src={src} alt={alt} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
          <details className="festival-archive-details">
            <summary>Logos from the festival archive</summary>
            <ul className="festival-logo-grid">
              {archiveLogos.map(({ src, alt }) => (
                <li key={src}>
                  <img src={src} alt={alt} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </details>
          <a href="https://www.punebookfestival.org/videos.html" className="text-link mt-5">
            Watch festival videos and V-Blogs <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="campaign-callout section-wrap">
        <p className="eyebrow">Join the next chapter</p>
        <h2>Meet us among the books.</h2>
        <Link to="/festival/2026" className="text-link">
          Explore the 2026 edition <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
