"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { BP } from "@/lib/media";

const PARAGRAPH = [
  "I make videos at the intersection of three lives —",
  { accent: true, text: "creating" },
  "for an audience that grew up with a camera in their pocket,",
  { accent: true, text: "streaming" },
  "for a chat that's become a second classroom, and",
  { accent: true, text: "studying" },
  "to one day actually deserve the stethoscope. None of these is a side project. All three are the work.",
];

export function Manifesto() {
  const rootRef = useRef<HTMLElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const para = paraRef.current;
    if (!root || !para) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(`(not ${BP.reduce})`, () => {
        const split = new SplitText(para, { type: "words" });
        gsap.set(split.words, { yPercent: 100, opacity: 0 });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: "top 75%", once: true },
        });
        tl.to(split.words, {
          yPercent: 0,
          opacity: 1,
          stagger: 0.018,
          duration: 0.9,
          ease: "expo.out",
        });
        return () => split.revert();
      });

      mm.add(BP.reduce, () => {
        gsap.set(para.querySelectorAll("span, em"), { opacity: 1, yPercent: 0 });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="manifesto"
      className="relative mx-auto w-full max-w-5xl px-6 py-32 md:px-10 md:py-44"
    >
      <p
        ref={paraRef}
        className="text-display text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.15] tracking-tight"
      >
        {PARAGRAPH.map((part, i) =>
          typeof part === "string" ? (
            <span key={i}>{part} </span>
          ) : (
            <em key={i} className="not-italic text-accent">
              {part.text}{" "}
            </em>
          ),
        )}
      </p>
    </section>
  );
}
