"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/lib/types";

/**
 * Lite YouTube card — poster only until the user clicks Play.
 * Lazily imports the lite-youtube-embed custom element so it doesn't ship in the initial bundle.
 */
export function VideoCard({ video }: { video: Video }) {
  const ref = useRef<HTMLDivElement>(null);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    // Register the custom element once per page-load (idempotent).
    import("lite-youtube-embed").catch(() => {
      /* element may already be defined */
    });
  }, []);

  return (
    <article
      ref={ref}
      className="group relative overflow-hidden rounded-2xl bg-black/40 ring-1 ring-white/5"
    >
      <div
        className="relative aspect-video"
        onClick={() => setActivated(true)}
      >
        {/* @ts-expect-error custom element */}
        <lite-youtube
          videoid={video.id}
          style={{ backgroundImage: `url(${video.posterUrl})` }}
          {...(activated ? { class: "lyt-activated" } : {})}
        >
          <button type="button" className="lty-playbtn" aria-label={`Play ${video.title}`}>
            Play
          </button>
        {/* @ts-expect-error custom element */}
        </lite-youtube>
      </div>
      <div className="flex items-end justify-between gap-6 p-6">
        <h3 className="text-xl font-medium leading-tight md:text-2xl">
          {video.title}
        </h3>
        <span className="shrink-0 text-sm text-muted">{video.views}</span>
      </div>
    </article>
  );
}
