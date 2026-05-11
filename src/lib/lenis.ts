import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Creates a Lenis instance bridged to ScrollTrigger:
 *   - Lenis raf is driven by gsap.ticker (single rAF source).
 *   - Every Lenis scroll dispatches ScrollTrigger.update so pins/scrubs stay in sync.
 */
export function createLenis(): Lenis {
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);

  // Return a wrapped destroy that removes the ticker hook too.
  const originalDestroy = lenis.destroy.bind(lenis);
  lenis.destroy = () => {
    gsap.ticker.remove(raf);
    originalDestroy();
  };

  return lenis;
}
