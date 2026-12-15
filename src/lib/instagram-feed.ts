import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const loadInstagramFeed = createServerFn({ method: "GET" })
  .validator(z.object({ after: z.string().max(2048).optional() }))
  .handler(async ({ data }) => {
    const { getInstagramFeed } = await import("./instagram-feed.server");
    return getInstagramFeed(data.after);
  });
