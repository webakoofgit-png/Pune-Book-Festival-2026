import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { festivalRecapYears } from "@/lib/festival-recaps";

export const Route = createFileRoute("/editions/$year")({
  beforeLoad: ({ params: { year } }) => {
    if (year === "2026") throw redirect({ to: "/festival/2026", statusCode: 301 });
    if (festivalRecapYears.includes(year))
      throw redirect({ to: "/recap/$year", params: { year }, statusCode: 301 });
    throw notFound();
  },
});
