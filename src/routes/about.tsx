import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";


import banner1 from "@/assets/banners/banner-1.webp";
import banner2 from "@/assets/banners/banner-2.webp";
import banner3 from "@/assets/banners/banner-3.webp";
import banner4 from "@/assets/banners/banner-4.webp";
import banner5 from "@/assets/banners/banner-5.webp";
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

const festivalBanners = [
  { src: banner1, alt: "Pune Book Festival banner with a photograph of the exhibition" },
  { src: banner2, alt: "Devendra Fadnavis inaugurates Pune Book Festival" },
  { src: banner3, alt: "Group presenting an award at the festival" },
  { src: banner4, alt: "Lens of the Pune Book Festival banner featuring festival rangoli" },
  { src: banner5, alt: "The Cultural Stage at Pune Book Festival" },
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
      <section className="about-story section-wrap">
        <div className="section-index">01 <span>OUR PURPOSE</span></div>
        <div className="about-story__body">
          <p className="eyebrow">Since 2023</p>
          <h2>Reading belongs to everyone.</h2>
          <p>
            Pune Book Festival began in 2023 as a platform for books, literature and reading. It
            brings publishers, authors, readers and institutions together.
          </p>
          <p className="approval-note">
            Organised by {festival2026.organiser}, under the {festival2026.organiserAffiliation}.
          </p>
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
            <summary>Festival banners</summary>
            <ul className="festival-banner-grid">
              {festivalBanners.map(({ src, alt }) => (
                <li key={src}>
                  <img src={src} alt={alt} width={1920} height={682} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </details>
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
