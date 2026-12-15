import { createFileRoute } from "@tanstack/react-router";

import { sitemapSections } from "@/lib/festival-sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = sitemapSections.flatMap(({ paths }) => paths);
        const urls = paths
          .map((path) => `<url><loc>https://www.punebookfestival.org${path}</loc></url>`)
          .join("\n");
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
          { headers: { "Content-Type": "application/xml; charset=utf-8" } },
        );
      },
    },
  },
});
