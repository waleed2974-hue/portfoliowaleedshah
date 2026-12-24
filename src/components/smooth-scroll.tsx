"use client";

import { useEffect } from "react";
import "lenis/dist/lenis.css";

/** Desktop pointer devices only, and off for people who prefer less motion. */
export function SmoothScroll() {
  useEffect(() => {
    const media = matchMedia(
      "(prefers-reduced-motion: no-preference) and (pointer: fine)",
    );
    let stop = () => {};
    let run = 0;

    async function update() {
      stop();
      stop = () => {};
      const current = ++run;
      if (!media.matches) return;

      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] =
        await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);
      if (current !== run) return; // the page or the preference changed meanwhile

      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      stop = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    }

    const start = () => void update().catch(() => {}); // normal scrolling stays
    start();
    media.addEventListener("change", start);
    return () => {
      media.removeEventListener("change", start);
      run++;
      stop();
    };
  }, []);

  return null;
}
