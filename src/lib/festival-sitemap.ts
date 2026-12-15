import { achievementSlugs } from "./festival-achievements";
import { festivalRecapYears } from "./festival-recaps";
import { festivalRecords } from "./festival-records";
import {
  aboutPages,
  initiatives,
  mediaPages,
  newsArticles,
  programmePages,
  visitorPages,
} from "./festival-resources";

export const sitemapSections = [
  {
    title: "Festival & visitor information",
    paths: [
      "/",
      "/festival/2026",
      "/schedule",
      "/authors",
      "/litfest",
      "/visit",
      "/visit/faq",
      "/exhibitors",
      "/participate",
      "/contact",
      ...Object.keys(visitorPages).map((slug) => `/visit/${slug}`),
      ...Object.keys(programmePages).map((slug) => `/festival/2026/${slug}`),
    ],
  },
  {
    title: "About & annual editions",
    paths: [
      "/about",
      ...Object.keys(aboutPages).map((slug) => `/about/${slug}`),
      "/editions",
      ...festivalRecapYears.map((year) => `/recap/${year}`),
    ],
  },
  {
    title: "Achievements & world records",
    paths: [
      "/achievements",
      "/world-record",
      "/achievements/world-records",
      ...achievementSlugs.map((slug) => `/achievements/${slug}`),
      ...festivalRecords.map(({ year, slug }) => `/achievements/world-records/${year}/${slug}`),
    ],
  },
  {
    title: "Initiatives & media",
    paths: [
      "/initiatives",
      "/shantata-2026",
      ...Object.keys(initiatives).map((slug) => `/initiatives/${slug}`),
      "/news",
      "/pustakwari",
      "/highlights",
      "/gallery",
      ...Object.keys(newsArticles).map((slug) => `/news/${slug}`),
      ...Object.keys(mediaPages).map((slug) => `/media/${slug}`),
    ],
  },
];
