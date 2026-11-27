export const festival2026 = {
  name: "Pune Book Festival 2026",
  marathiName: "पुणे पुस्तक महोत्सव २०२६",
  edition: "Fourth edition",
  dates: "12–20 December 2026",
  hours: "11 AM–8 PM IST",
  venue: "Fergusson College Ground, Pune",
  tagline: "Where Stories Come Alive",
  shantata: {
    name: "शांतता... पुणेकर वाचत आहेत",
    date: "3 December 2026",
    hours: "11 AM–12 PM IST",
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