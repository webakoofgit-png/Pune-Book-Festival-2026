const channelId = "UCv5IU2CPwIhMf9ufMwuLf8w";
const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

type ShortItem = {
  id: string;
  title: string;
  published: string;
  thumbnail: string;
};

function decodeXml(value: string) {
  return value
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export async function getYoutubeVideos(shortsOnly = true): Promise<ShortItem[]> {
  const response = await fetch(feedUrl, {
    headers: { Accept: "application/atom+xml" },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("YouTube feed unavailable");

  const xml = await response.text();
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map((match) => match[1] ?? "")
    .filter((entry) => !shortsOnly || /href="https:\/\/www\.youtube\.com\/shorts\//.test(entry))
    .slice(0, 6)
    .flatMap((entry) => {
      const id = entry.match(/<yt:videoId>([^<]+)</)?.[1];
      const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
      const published = entry.match(/<published>([^<]+)</)?.[1];
      if (!id || !title || !published) return [];
      return [
        {
          id,
          title: decodeXml(title.trim()),
          published,
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        },
      ];
    });
}
