const festivalVenueName = "Fergusson College Ground";
const festivalDateRange = "12–20";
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
  hours: "11 AM–8 PM IST",
  timeZone: "Asia/Kolkata",
  venueName: festivalVenueName,
  venue: `${festivalVenueName}, Pune`,
  venueRegion: "Maharashtra, India",
  organiser: "National Book Trust, India",
  organiserAffiliation: "Ministry of Education, Government of India",
  instagramUrl: "https://www.instagram.com/punebookfestival/",
  tagline: "Where Stories Come Alive",
  shantata: {
    name: "शांतता... पुणेकर वाचत आहेत",
    date: "3 December 2026",
    hours: "11 AM–12 PM IST",
    marathiDate: "३ डिसेंबर २०२६",
    marathiHours: "सकाळी ११ ते दुपारी १२",
    startsAt: Date.parse("2026-12-03T05:30:00.000Z"),
    endsAt: Date.parse("2026-12-03T06:30:00.000Z"),
  },
} as const;

export type ShantataPhase = "upcoming" | "live" | "complete";

export function getShantataPhase(now: Date): ShantataPhase {
  const timestamp = now.getTime();

  if (timestamp < festival2026.shantata.startsAt) return "upcoming";
  if (timestamp < festival2026.shantata.endsAt) return "live";
  return "complete";
}
