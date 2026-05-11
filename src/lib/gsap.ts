import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Observer } from "gsap/Observer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Observer);
  gsap.ticker.lagSmoothing(0);
}

export { gsap, ScrollTrigger, SplitText, Observer };
