"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowLeftRight } from "lucide-react";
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
    <section className="on-dark overflow-hidden bg-wine text-paper">
      <div
        ref={root}
        dir={flipped ? "rtl" : "ltr"}
        className="shell py-8 md:py-10"
      >
        <h1 className="hero-names flex flex-col text-[11vw] leading-[1.2] font-semibold tracking-tight md:text-[min(9vw,8.5rem)]">
          <span data-mirror dir="ltr" className="hero-latin self-start">
            {site.name}
          </span>{" "}
          <span
            data-mirror
            lang="ar"
            dir="rtl"
            className="hero-arabic self-end tracking-normal"
          >
            {site.nameArabic}
          </span>
        </h1>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p
            data-mirror
            dir="ltr"
            className="text-xl font-semibold text-sky md:text-2xl"
          >
            {site.role}
          </p>
          <button
            type="button"
            data-mirror
            dir="ltr"
            onClick={flip}
            aria-pressed={flipped}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-control border border-sky px-4 font-semibold text-sky transition-colors duration-200 hover:bg-sky hover:text-ink motion-reduce:transition-none"
          >
            <ArrowLeftRight aria-hidden="true" size={18} />
            Flip
            <span className="sr-only"> this layout to read right to left</span>
          </button>
        </div>
      </div>
    </section>
  );
}
