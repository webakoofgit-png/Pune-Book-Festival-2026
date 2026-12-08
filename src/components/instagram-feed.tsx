import { useInfiniteQuery } from "@tanstack/react-query";
import { ArrowUpRight, Instagram } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { festival2026 } from "@/lib/festival";
import { loadInstagramFeed } from "@/lib/instagram-feed";

const instagramProfile = new URL(festival2026.instagramUrl);

function InstagramProfilePreview() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    function resizePreview(event: MessageEvent) {
      if (
        event.origin !== instagramProfile.origin ||
        event.source !== frame.current?.contentWindow ||
        typeof event.data !== "string"
      ) {
        return;
      }

      // Instagram's embed reports its content height when the preview layout changes.
      try {
        const message = JSON.parse(event.data);
        const measured = message?.details?.height;
        if (
          message?.type === "MEASURE" &&
          typeof measured === "number" &&
          measured > 0 &&
          measured <= 4000
        ) {
          setHeight(Math.ceil(measured) + 2);
        }
      } catch {
        // Other messages from the embed are unrelated to its dimensions.
      }
    }

    window.addEventListener("message", resizePreview);
    return () => window.removeEventListener("message", resizePreview);
  }, []);

  return (
    <div className="instagram-feed__preview">
      <iframe
        ref={frame}
        className="instagram-feed__embed"
        src={new URL("embed/", instagramProfile).href}
        style={height ? { height } : undefined}
        title="Pune Book Festival Instagram profile preview"
        loading="lazy"
        scrolling="no"
      />
    </div>
  );
}

export function InstagramFeed() {
  const { instagramUrl } = festival2026;
  const feed = useInfiniteQuery({
    queryKey: ["festival-instagram"],
    queryFn: ({ pageParam }) => loadInstagramFeed({ data: { after: pageParam } }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page?.nextCursor,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
  const items = feed.data?.pages.flatMap((page) => page?.items ?? []) ?? [];

  return (
    <section
      className="section-wrap festival-archive__section instagram-feed"
      aria-labelledby="instagram-feed-title"
    >
      <div className="instagram-feed__header section-wrap">
        <h2 id="instagram-feed-title">Instagram updates</h2>
        <Button asChild variant="outline">
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
            <span>@punebookfestival</span> <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </div>
      <div className="instagram-feed__content">
        {items.length > 0 ? (
          <>
            <ul className="instagram-feed__grid">
              {items.map(({ id, video, mediaUrl, thumbnailUrl, permalink }) => (
                <li key={id}>
                  {video && mediaUrl ? (
                    <video
                      controls
                      playsInline
                      preload="none"
                      src={mediaUrl}
                      poster={thumbnailUrl}
                      aria-label="Festival Instagram video"
                    />
                  ) : (
                    <a
                      className="instagram-feed__photo"
                      href={permalink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View festival post on Instagram"
                    >
                      {mediaUrl ? (
                        <img src={mediaUrl} alt="" loading="lazy" decoding="async" />
                      ) : (
                        <Instagram aria-hidden="true" />
                      )}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            {feed.isFetchNextPageError && (
              <p role="status">More posts couldn’t load. Please try again.</p>
            )}
            {feed.hasNextPage && (
              <Button
                variant="outline"
                disabled={feed.isFetchingNextPage}
                onClick={() => void feed.fetchNextPage()}
              >
                {feed.isFetchingNextPage ? "Loading…" : "Load more posts and reels"}
              </Button>
            )}
          </>
        ) : (
          <InstagramProfilePreview />
        )}
      </div>
    </section>
  );
}
