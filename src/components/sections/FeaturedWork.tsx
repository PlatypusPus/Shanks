"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { featuredVideos } from "@/data/videos";
import { VideoCard } from "@/components/ui/VideoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BP } from "@/lib/media";

/**
 * Pinned card stack: each card enters with a clip-path reveal + slight scale.
 * Cards stack with a small vertical offset so the previous card peeks through.
 * On mobile we drop the pin and just play the per-card reveal on enter.
 */
export function FeaturedWork() {
  const rootRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stack = stackRef.current;
    if (!root || !stack) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(stack.querySelectorAll("[data-card]"));
      if (!cards.length) return;

      const mm = gsap.matchMedia();

      mm.add(`${BP.desktop} and (not ${BP.reduce})`, () => {
        // Initial: stack collapsed — first visible, rest below + clipped.
        cards.forEach((card, i) => {
          gsap.set(card, {
            yPercent: i === 0 ? 0 : 8,
            scale: 1,
            clipPath: i === 0 ? "inset(0% round 1.25rem)" : "inset(100% 0% 0% 0% round 1.25rem)",
            zIndex: i + 1,
          });
        });

        // Pin and scrub each card-to-card transition.
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stack,
            start: "top top+=80",
            end: () => `+=${cards.length * 80}%`,
            pin: true,
            scrub: 1,
          },
        });
        cards.slice(1).forEach((card, i) => {
          tl.to(
            card,
            {
              clipPath: "inset(0% round 1.25rem)",
              yPercent: 0,
              duration: 1,
              ease: "power2.out",
            },
            i,
          ).to(
            cards[i],
            { yPercent: -6, scale: 0.96, opacity: 0.5, duration: 1, ease: "power2.out" },
            "<",
          );
        });
        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      mm.add(`${BP.mobile}, ${BP.reduce}`, () => {
        // Mobile / reduced motion: each card reveals on enter, no pin.
        cards.forEach((card) => {
          gsap.set(card, { clipPath: "inset(0% round 1.25rem)", opacity: 0, y: 40 });
          gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });
        });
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
      id="work"
      className="relative w-full py-28 md:py-40"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-6 md:px-10">
        <SectionHeading eyebrow="Featured work" title="Long-form" />
        <div ref={stackRef} className="relative flex flex-col gap-6 md:gap-10">
          {featuredVideos.map((v) => (
            <div key={v.id} data-card>
              <VideoCard video={v} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
