"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, Observer } from "@/lib/gsap";
import { shorts } from "@/data/shorts";
import { ShortCard } from "@/components/ui/ShortCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BP } from "@/lib/media";

/**
 * Desktop: pin a viewport-height section and convert vertical scroll into horizontal
 * translation of the rail (scroll-jacked). Snaps to card centers.
 * Mobile / reduced-motion: native horizontal overflow with CSS scroll-snap.
 */
export function ShortsRail() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(`${BP.desktop} and (not ${BP.reduce})`, () => {
        const getDistance = () => track.scrollWidth - window.innerWidth + 64;

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: (progress) => {
                const cards = track.querySelectorAll("[data-short]").length;
                if (!cards) return progress;
                return Math.round(progress * (cards - 1)) / (cards - 1);
              },
              duration: { min: 0.2, max: 0.5 },
              ease: "power3.out",
            },
          },
        });

        // Trackpad horizontal swipe → drive ScrollTrigger via window scroll.
        const obs = Observer.create({
          target: root,
          type: "wheel,touch,pointer",
          preventDefault: false,
          onChangeX: (self) => {
            if (!tween.scrollTrigger) return;
            window.scrollBy({ top: self.deltaX, behavior: "auto" });
          },
        });

        return () => {
          obs.kill();
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      mm.add(`${BP.mobile}, ${BP.reduce}`, () => {
        // No pin — track is horizontally scrollable via touch + scroll-snap.
        gsap.set(track, { x: 0 });
        track.classList.add("snap-x", "snap-mandatory", "overflow-x-auto");
      });
    }, root);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="shorts"
      className="relative w-full overflow-hidden bg-bg py-24 md:py-0 md:h-[100svh]"
    >
      <div className="mx-auto flex h-full w-full max-w-7xl flex-col gap-12 px-6 md:gap-16 md:px-10 md:pt-28">
        <SectionHeading eyebrow="Shorts" title="Bite-size." />

        <div
          ref={trackRef}
          className="flex h-full flex-row items-center gap-6 md:gap-10 md:will-change-transform"
        >
          {shorts.map((s) => (
            <div key={s.id} data-short className="snap-center">
              <ShortCard short={s} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
