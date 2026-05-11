import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";

/**
 * Scopes GSAP tweens / ScrollTriggers to a container ref so they are auto-cleaned on unmount.
 * Pass a setup function; it runs inside gsap.context().
 */
export function useGsapContext<T extends HTMLElement>(
  setup: (self: gsap.Context) => void,
  deps: React.DependencyList = [],
) {
  const ref = useRef<T | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(setup, ref.current);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
