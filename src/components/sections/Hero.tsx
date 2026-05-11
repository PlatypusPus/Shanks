"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText, ScrollTrigger } from "@/lib/gsap";
import { profile } from "@/data/profile";
import { BP } from "@/lib/media";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const reelRef = useRef<HTMLVideoElement>(null);
  const taglineRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const name = nameRef.current;
    const tagline = taglineRef.current;
    if (!root || !name || !tagline) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Tagline rotator (runs on all motion-allowed branches).
      mm.add(`(min-width: 0px) and (not ${BP.reduce})`, () => {
        const items = gsap.utils.toArray<HTMLLIElement>(tagline.querySelectorAll("li"));
        gsap.set(items, { yPercent: 100, opacity: 0 });
        gsap.set(items[0], { yPercent: 0, opacity: 1 });
        const tl = gsap.timeline({ repeat: -1, defaults: { duration: 0.6, ease: "power3.inOut" } });
        items.forEach((_, i) => {
          const next = items[(i + 1) % items.length];
          tl.to(items[i], { yPercent: -100, opacity: 0 }, "+=1.6")
            .fromTo(next, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1 }, "<");
        });
        return () => tl.kill();
      });

      // Name SplitText + reel parallax — only with motion allowed.
      mm.add(`(not ${BP.reduce})`, () => {
        const run = () => {
          const split = new SplitText(name, { type: "chars" });
          gsap.from(split.chars, {
            yPercent: 120,
            opacity: 0,
            stagger: 0.04,
            duration: 1.1,
            ease: "expo.out",
            delay: 0.1,
          });
          // Parallax-out on scroll
          gsap.to(name, {
            yPercent: -25,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          return split;
        };

        let split: ReturnType<typeof run> | null = null;
        if (document.fonts?.ready) {
          document.fonts.ready.then(() => {
            split = run();
            ScrollTrigger.refresh();
          });
        } else {
          split = run();
        }

        return () => {
          split?.revert();
        };
      });

      // Reduced motion: just show end-states.
      mm.add(BP.reduce, () => {
        gsap.set(name, { yPercent: 0, opacity: 1 });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const v = reelRef.current;
    if (!v) return;
    const onLoaded = () => ScrollTrigger.refresh();
    v.addEventListener("loadedmetadata", onLoaded);
    return () => v.removeEventListener("loadedmetadata", onLoaded);
  }, []);

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-bg"
    >
      <video
        ref={reelRef}
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
        src="/videos/hero-reel.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      />
      {/* Vignette so the type stays legible over the reel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--bg)_85%)]"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 pb-20 pt-40 md:px-10 md:pb-28">
        <span className="text-xs uppercase tracking-[0.3em] text-muted">
          Portfolio · 2026
        </span>
        <h1
          ref={nameRef}
          className="text-display select-none uppercase text-[clamp(5rem,22vw,22rem)]"
        >
          {profile.name}
        </h1>
        <div className="flex items-end justify-between gap-8">
          <div className="relative h-7 overflow-hidden md:h-10">
            <ul
              ref={taglineRef}
              className="relative text-base font-medium uppercase tracking-[0.2em] text-fg md:text-xl"
            >
              {profile.taglineWords.map((w) => (
                <li key={w} className="absolute inset-0 whitespace-nowrap">
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <span className="hidden text-xs uppercase tracking-[0.3em] text-muted md:inline">
            scroll ↓
          </span>
        </div>
      </div>
    </section>
  );
}
