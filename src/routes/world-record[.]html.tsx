import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/world-record.html")({
  beforeLoad: () => {
    throw redirect({ to: "/world-record", statusCode: 301 });
  },
});
