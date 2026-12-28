"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowLeftRight } from "lucide-react";
import { Skyline, Sunset } from "@/components/sunset";
import { site } from "@/content/site";

/**
 * "Reads both ways": the name in Latin and Arabic, on opposite sides.
 *
 * The opening movement is plain CSS (see .hero-latin in globals.css), so it
 * never waits for JavaScript and always ends on the readable layout. The Flip
 * button mirrors the whole composition, and GSAP is only fetched for that.
 */
export function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  // Once per visit. page.tsx reads the same note before the first paint; this
  // covers arriving from another page, when that script does not run.
  useLayoutEffect(() => {
    const markSeen = () => {
      document.documentElement.dataset.heroSeen = "";
      try {
        sessionStorage.setItem("hero-seen", "1");
      } catch {
        // Private browsing can refuse storage. The movement then plays again.
      }
    };
    try {
      if (sessionStorage.getItem("hero-seen")) markSeen();
    } catch {}
    const timer = setTimeout(markSeen, 1300);
    return () => {
      clearTimeout(timer);
      markSeen();
    };
  }, []);

  async function flip() {
    const parts = Array.from(
      root.current?.querySelectorAll<HTMLElement>("[data-mirror]") ?? [],
    );
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return setFlipped(!flipped);
    }

    // If GSAP cannot load, the layout still flips, without the movement.
    const gsap = await import("gsap").then((m) => m.default).catch(() => null);
    const before = parts.map((part) => part.getBoundingClientRect().left);
    gsap?.killTweensOf(parts);
    gsap?.set(parts, { clearProps: "transform" });
    flushSync(() => setFlipped((value) => !value));
    parts.forEach((part, index) => {
      const x = before[index] - part.getBoundingClientRect().left;
      gsap?.fromTo(
        part,
        { x },
        { x: 0, duration: 0.9, ease: "power3.inOut", clearProps: "transform" },
      );
    });
  }

  return (
    <Sunset>
      <div
        ref={root}
        dir={flipped ? "rtl" : "ltr"}
        className="flex min-h-0 flex-1 flex-col"
      >
        <h1 className="shell flex min-h-0 flex-1 pt-6 font-semibold tracking-tight md:pt-8">
          <span className="hero-names flex w-full flex-col justify-between">
          <span data-mirror dir="ltr" className="hero-latin sunset-text [--turn:0.42] w-min self-start text-[27cqw] leading-[0.95] md:w-auto md:text-[min(15cqw,25svh)] md:leading-none">
            {site.name}
          </span>{" "}
          <span
            data-mirror
            lang="ar"
            dir="rtl"
            className="hero-arabic sunset-text self-end text-[23cqw] leading-[1.35] tracking-normal md:text-[min(15cqw,25svh)] md:leading-[1.25]"
          >
            {site.nameArabic}
          </span>
          </span>
        </h1>
        <Skyline />
        <div className="bg-ground text-paper">
          <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
          <p
            data-mirror
            dir="ltr"
            className="text-xl font-semibold md:text-2xl"
          >
            {site.role}
          </p>
          <button
            type="button"
            data-mirror
            dir="ltr"
            onClick={flip}
            aria-pressed={flipped}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-control border-2 border-current px-5 font-semibold transition-colors duration-200 hover:border-paper hover:bg-paper hover:text-ink motion-reduce:transition-none"
          >
            <ArrowLeftRight aria-hidden="true" size={18} />
            Flip
            <span className="sr-only"> this layout to read right to left</span>
          </button>
          </div>
        </div>
      </div>
    </Sunset>
  );
}
