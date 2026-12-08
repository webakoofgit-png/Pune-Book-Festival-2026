const festivalVenueName = "Fergusson College Ground";
const festivalStartDay = 12;
const festivalEndDay = 20;
const festivalDateRange = `${festivalStartDay}–${festivalEndDay}`;
const festivalDateMonth = "December";
const festivalYear = 2026;

export const festival2026 = {
  name: "Pune Book Festival 2026",
  year: festivalYear,
  marathiName: "पुणे पुस्तक महोत्सव २०२६",
  edition: "Fourth edition",
  dateRange: festivalDateRange,
  dateMonth: festivalDateMonth,
  dates: `${festivalDateRange} ${festivalDateMonth} ${festivalYear}`,
  startsOn: `${festivalYear}-12-${festivalStartDay}`,
  endsOn: `${festivalYear}-12-${festivalEndDay}`,
  marathiDates: "१२–२० डिसेंबर २०२६",
  hours: "11 AM–8 PM IST",
  marathiHours: "सकाळी ११ ते रात्री ८",
  timeZone: "Asia/Kolkata",
  venueName: festivalVenueName,
  venue: `${festivalVenueName}, Pune`,
  venueRegion: "Maharashtra, India",
  organiser: "National Book Trust, India",
  organiserAffiliation: "Ministry of Education, Government of India",
  instagramUrl: "https://www.instagram.com/punebookfestival/",
  facebookUrl: "https://www.facebook.com/PuneBookFestival",
  xUrl: "https://x.com/PuneBookFest",
  youtubeUrl: "https://www.youtube.com/@PuneBook_Festival/",
  exhibitions: { email: "nbtexhibition3@gmail.com", phone: "+91 70651 92354" },
  tagline: "Where Stories Come Alive",
  shantata: {
    photoUploadUrl: "https://thepunebookfestival2026.app",
    name: "शांतता... पुणेकर वाचत आहेत",
    date: "8 December 2026",
    hours: "11 AM–12 PM IST",
    marathiDate: "८ डिसेंबर २०२६",
    marathiHours: "सकाळी ११ ते दुपारी १२",
    startsAt: Date.parse("2026-12-08T05:30:00.000Z"),
    endsAt: Date.parse("2026-12-08T06:30:00.000Z"),
    announcementUrl: "https://timesofindia.indiatimes.com/city/pune/pune-book-fest-from-dec-12-to-20-at-fc-grounds/articleshow/136254510.cms",
  },
} as const;

export type ShantataPhase = "upcoming" | "live" | "complete";

export function getShantataPhase(now: Date): ShantataPhase {
  const timestamp = now.getTime();

  if (timestamp < festival2026.shantata.startsAt) return "upcoming";
  if (timestamp < festival2026.shantata.endsAt) return "live";
  return "complete";
}
