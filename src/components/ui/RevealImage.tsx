"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Image revealed via clip-path inset on scroll-into-view, with a slight scale-in.
 * Wrapping div carries the clip-path; inner Image gets the scale so the
 * mask edge stays crisp.
 */
export function RevealImage({
  src,
  alt,
  className = "",
  aspect = "aspect-[4/5]",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
  priority?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = imgRef.current;
    if (!wrap || !inner) return;

    const ctx = gsap.context(() => {
      gsap.set(wrap, { clipPath: "inset(100% 0% 0% 0% round 1rem)" });
      gsap.set(inner, { scale: 1.15 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
      });
      tl.to(wrap, {
        clipPath: "inset(0% 0% 0% 0% round 1rem)",
        duration: 1.1,
        ease: "power3.out",
      }).to(inner, { scale: 1, duration: 1.4, ease: "power3.out" }, "<");
    }, wrap);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`relative overflow-hidden rounded-2xl ${aspect} ${className}`}
    >
      <div ref={imgRef} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 30rem, 90vw"
          className="object-cover"
          priority={priority}
        />
      </div>
    </div>
  );
}
