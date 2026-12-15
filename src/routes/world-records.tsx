import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/world-records")({
  beforeLoad: () => {
    throw redirect({ to: "/achievements/world-records", statusCode: 301 });
  },
});
