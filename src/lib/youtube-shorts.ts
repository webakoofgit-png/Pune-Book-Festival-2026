import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const loadYoutubeVideos = createServerFn({ method: "GET" })
  .validator(z.object({ shortsOnly: z.boolean().default(true) }))
  .handler(async ({ data }) => {
    const { getYoutubeVideos } = await import("./youtube-shorts.server");
    return getYoutubeVideos(data.shortsOnly);
  });
