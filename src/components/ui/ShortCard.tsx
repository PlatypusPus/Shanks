"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Short } from "@/lib/types";

const PLATFORM_LABEL: Record<Short["platform"], string> = {
  tiktok: "TikTok",
  instagram: "Reels",
  shorts: "Shorts",
};

export function ShortCard({ short }: { short: Short }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const onEnter = () => {
    const v = videoRef.current;
    if (v && short.videoSrc) v.play().catch(() => {});
  };
  const onLeave = () => {
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <article
      className="group relative aspect-[9/16] w-[18rem] shrink-0 overflow-hidden rounded-2xl bg-black/40 ring-1 ring-white/5 md:w-[22rem]"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <Image
        src={short.posterUrl}
        alt={short.title}
        fill
        sizes="(min-width: 1024px) 22rem, 18rem"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {short.videoSrc ? (
        <video
          ref={videoRef}
          src={short.videoSrc}
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      ) : null}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
        <h3 className="max-w-[70%] text-sm font-medium leading-snug md:text-base">
          {short.title}
        </h3>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.65rem] uppercase tracking-wider text-fg/80 backdrop-blur">
          {PLATFORM_LABEL[short.platform]}
        </span>
      </div>
    </article>
  );
}
