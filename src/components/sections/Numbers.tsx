"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { stats } from "@/data/stats";
import { BP } from "@/lib/media";

function format(value: number, current: number): string {
  // Preserve precision when the data value is a float (e.g. 1.8M).
  return Number.isInteger(value)
    ? Math.round(current).toLocaleString()
    : current.toFixed(1);
}

export function Numbers() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(`(not ${BP.reduce})`, () => {
        const cards = gsap.utils.toArray<HTMLLIElement>(root.querySelectorAll("[data-stat]"));
        cards.forEach((card) => {
          const target = Number(card.dataset.target);
          const numEl = card.querySelector<HTMLElement>("[data-num]");
          if (!numEl) return;
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 80%", once: true },
            onUpdate: () => {
              numEl.textContent = format(target, obj.v);
            },
          });
        });
      });

      mm.add(BP.reduce, () => {
        root.querySelectorAll<HTMLElement>("[data-num]").forEach((el) => {
          const target = Number(el.closest<HTMLElement>("[data-stat]")?.dataset.target ?? 0);
          el.textContent = Number.isInteger(target) ? target.toString() : target.toFixed(1);
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="numbers"
      className="relative w-full border-y border-white/5 py-28 md:py-40"
    >
      <ul className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-y-14 px-6 md:grid-cols-4 md:px-10">
        {stats.map((s) => (
          <li
            key={s.label}
            data-stat
            data-target={s.value}
            className="flex flex-col gap-2"
          >
            <span className="text-display text-[clamp(3rem,8vw,7rem)] leading-none">
              <span data-num>0</span>
              {s.suffix ? <span className="text-accent">{s.suffix}</span> : null}
            </span>
            <span className="text-sm uppercase tracking-[0.2em] text-muted">
              {s.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
