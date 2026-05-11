"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { streams } from "@/data/streams";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { BP } from "@/lib/media";
import type { StreamPlatform } from "@/lib/types";

/**
 * Two-platform live section. Switching tabs runs a Flip animation across the
 * clips panel — Flip is dynamic-imported only when first needed to keep the
 * initial bundle slim.
 */
export function Live() {
  const rootRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<StreamPlatform>("twitch");

  const previousActive = useRef<StreamPlatform>("twitch");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(`(not ${BP.reduce})`, () => {
        gsap.from(root.querySelectorAll("[data-clip]"), {
          opacity: 0,
          y: 30,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 75%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (previousActive.current === active) return;
    previousActive.current = active;

    const panel = panelRef.current;
    if (!panel) return;

    // Lazy-load Flip the first time someone switches tabs.
    let cancelled = false;
    (async () => {
      const { Flip } = await import("gsap/Flip");
      const { gsap: g } = await import("gsap");
      g.registerPlugin(Flip);
      if (cancelled) return;
      const state = Flip.getState(panel.querySelectorAll("[data-clip]"));
      // Wait one tick so React has rendered the new clip set.
      requestAnimationFrame(() => {
        Flip.from(state, {
          duration: 0.6,
          ease: "power3.inOut",
          absolute: true,
          stagger: 0.03,
          onEnter: (els) =>
            g.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }),
          onLeave: (els) => g.to(els, { opacity: 0, duration: 0.3 }),
        });
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [active]);

  const current = streams.find((s) => s.platform === active)!;

  return (
    <section
      ref={rootRef}
      id="live"
      className="relative isolate w-full overflow-hidden bg-bg py-28 md:py-40"
    >
      {/* Subtle stream-glow accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-[60%] w-[80%] rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--accent-glow)" }}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-6 md:px-10">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading eyebrow="Live" title="On stream." />
          <div className="flex gap-2 rounded-full bg-white/5 p-1 ring-1 ring-white/10">
            {streams.map((s) => (
              <button
                key={s.platform}
                type="button"
                onClick={() => setActive(s.platform)}
                className={`rounded-full px-5 py-2 text-sm uppercase tracking-[0.2em] transition-colors ${
                  active === s.platform
                    ? "bg-accent text-fg"
                    : "text-muted hover:text-fg"
                }`}
              >
                {s.platform}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <aside className="flex flex-1 flex-col gap-6">
            <p className="text-display text-3xl uppercase leading-none md:text-5xl">
              {current.handle}
            </p>
            <p className="text-muted">
              <span className="text-fg">{current.followers}</span> followers ·{" "}
              {current.scheduleNote}
            </p>
            <MagneticLink
              href={current.followHref}
              className="self-start"
              strength={0.2}
            >
              <span className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm uppercase tracking-[0.2em] text-fg transition-opacity hover:opacity-90">
                Follow on {current.platform}
                <span aria-hidden>↗</span>
              </span>
            </MagneticLink>
          </aside>

          <div ref={panelRef} className="grid flex-[2] grid-cols-1 gap-5 md:grid-cols-3">
            {current.topClips.map((clip) => (
              <article
                key={`${current.platform}-${clip.title}`}
                data-clip
                className="group relative aspect-video overflow-hidden rounded-xl ring-1 ring-white/5"
              >
                <Image
                  src={clip.posterUrl}
                  alt={clip.title}
                  fill
                  sizes="(min-width: 1024px) 20rem, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <h4 className="text-sm font-medium leading-snug">{clip.title}</h4>
                  <span className="shrink-0 text-xs uppercase tracking-wider text-muted">
                    {clip.views}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
