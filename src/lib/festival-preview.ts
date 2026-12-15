import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";

import { festival2026 } from "./festival";

const getOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export function festivalPreviewMeta(pathname: string) {
  const origin = getOrigin();
  const image = new URL("/festival-preview.jpg", origin).href;
  const alt = `${festival2026.name} logo. ${festival2026.dates}, ${festival2026.venue}.`;

  return [
    { property: "og:url", content: new URL(pathname, origin).href },
    { property: "og:image", content: image },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: alt },
  ];
}
