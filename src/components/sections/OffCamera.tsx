"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { offCameraColumns } from "@/data/offCamera";
import { RevealImage } from "@/components/ui/RevealImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BP } from "@/lib/media";

export function OffCamera() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(`${BP.desktop} and (not ${BP.reduce})`, () => {
        // Parallax columns at opposite speeds for a subtle counter-drift.
        gsap.utils.toArray<HTMLElement>("[data-col]", root).forEach((col, i) => {
          gsap.to(col, {
            yPercent: i === 0 ? -6 : 6,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="offcamera"
      className="relative w-full py-28 md:py-44"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 md:px-10">
        <SectionHeading eyebrow="Off-camera" title="Two more lives." />

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {offCameraColumns.map((col) => (
            <div key={col.key} data-col className="flex flex-col gap-8">
              <header className="flex flex-col gap-3">
                <h3 className="text-display text-3xl uppercase md:text-5xl">
                  {col.heading}
                </h3>
                <p className="max-w-md text-base text-muted md:text-lg">
                  {col.caption}
                </p>
              </header>

              <div className="flex flex-col gap-6">
                {col.photos.map((p, i) => (
                  <RevealImage
                    key={p.src}
                    src={p.src}
                    alt={p.alt}
                    aspect={i % 2 === 0 ? "aspect-[4/5]" : "aspect-[3/4]"}
                    className={i % 2 === 0 ? "ml-0" : "ml-8 md:ml-16"}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
