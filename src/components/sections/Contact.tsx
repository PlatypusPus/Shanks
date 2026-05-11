"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { profile } from "@/data/profile";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { BP } from "@/lib/media";

export function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const heading = headingRef.current;
    if (!root || !heading) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(`(not ${BP.reduce})`, () => {
        const split = new SplitText(heading, { type: "lines,words", mask: "lines" });
        gsap.from(split.words, {
          yPercent: 100,
          opacity: 0,
          stagger: 0.04,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: root, start: "top 70%", once: true },
        });
        return () => split.revert();
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="contact"
      className="relative isolate w-full overflow-hidden py-32 md:py-44"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 md:px-10">
        <h2
          ref={headingRef}
          className="text-display uppercase leading-[0.9] text-[clamp(3rem,12vw,11rem)]"
        >
          Let&apos;s work{" "}
          <span className="text-accent">together</span>
        </h2>

        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <MagneticLink
            href={`mailto:${profile.email}`}
            strength={0.25}
            className="text-display text-2xl uppercase tracking-tight md:text-4xl"
          >
            <span className="border-b border-fg/40 pb-1 transition-colors hover:border-accent hover:text-accent">
              {profile.email}
            </span>
          </MagneticLink>

          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm uppercase tracking-[0.2em] text-muted">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <MagneticLink
                  href={s.href}
                  className="transition-colors hover:text-accent"
                >
                  {s.label}
                </MagneticLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
