import { z } from "zod";

const mediaResponse = z.object({
  data: z.array(
    z.object({
      id: z.string(),
      media_type: z.string(),
      media_url: z.string().optional(),
      thumbnail_url: z.string().optional(),
      permalink: z.string(),
    }),
  ),
  paging: z
    .object({ next: z.string().optional(), cursors: z.object({ after: z.string() }).optional() })
    .optional(),
});

export async function getInstagramFeed(after?: string) {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return null;

  const url = new URL("https://graph.instagram.com/me/media");
  url.searchParams.set("fields", "id,media_type,media_url,thumbnail_url,permalink");
  url.searchParams.set("limit", "12");
  if (after) url.searchParams.set("after", after);

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Instagram feed unavailable");

  const { data, paging } = mediaResponse.parse(await response.json());
  return {
    items: data.map(({ id, media_type, media_url, thumbnail_url, permalink }) => ({
      id,
      video: media_type === "VIDEO",
      mediaUrl: media_url,
      thumbnailUrl: thumbnail_url,
      permalink,
    })),
    nextCursor: paging?.next ? paging.cursors?.after : undefined,
  };
}
