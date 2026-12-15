import { describe, expect, it } from "vitest";

import { festival2026, getShantataPhase } from "@/lib/festival";

describe("Pune Book Festival 2026 published details", () => {
  it("uses the announced festival dates", () => {
    expect(festival2026.dates).toBe("12–20 December 2026");
  });

  it("uses the announced daily hours", () => {
    expect(festival2026.hours).toBe("11 AM–8 PM IST");
  });

  it("uses the announced venue", () => {
    expect(festival2026.venue).toBe("Fergusson College Ground, Pune");
  });

  it("uses the announced Shantata date and hours", () => {
    expect(festival2026.shantata.date).toBe("8 December 2026");
    expect(festival2026.shantata.hours).toBe("11 AM–12 PM IST");
  });
});

describe("Shantata campaign timing", () => {
  it("is upcoming before 11 AM IST on 8 December 2026", () => {
    expect(getShantataPhase(new Date("2026-12-08T05:29:59.000Z"))).toBe("upcoming");
  });

  it("is live from 11 AM until noon IST on 8 December 2026", () => {
    expect(getShantataPhase(new Date("2026-12-08T05:30:00.000Z"))).toBe("live");
  });

  it("switches to archive mode at noon IST on 8 December 2026", () => {
    expect(getShantataPhase(new Date("2026-12-08T06:30:00.000Z"))).toBe("complete");
  });
});
