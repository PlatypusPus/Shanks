"use client";

import { useEffect, useRef } from "react";
import type Lenis from "lenis";
import { ScrollTrigger } from "@/lib/gsap";
import { createLenis } from "@/lib/lenis";

/**
 * Mounts a single Lenis instance for the whole app and wires it into ScrollTrigger.
 * Refreshes ScrollTrigger after fonts.ready + on resize so pin distances are correct.
 * Respects prefers-reduced-motion (no Lenis at all — native scroll).
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduce) {
      lenisRef.current = createLenis();
    }

    // Refresh ScrollTrigger once fonts have loaded — pinned section heights depend
    // on display-font line metrics, and SplitText splits after fonts.ready too.
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
