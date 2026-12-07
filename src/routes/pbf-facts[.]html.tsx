import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/pbf-facts.html")({
  beforeLoad: () => {
    throw redirect({ to: "/achievements", statusCode: 301 });
  },
});
