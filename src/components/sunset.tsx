"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A pinned scene whose sun goes down as you scroll. This only sets --p, from 0
 * to 1. Every colour and position follows from it in globals.css. With reduced
 * motion nothing is pinned and the sky stays as it is.
 */
export function Sunset({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, height } = section.getBoundingClientRect();
      const distance = height - innerHeight;
      const progress =
        still.matches || distance <= 0
          ? 0
          : Math.min(Math.max(-top / distance, 0), 1);
      section.style.setProperty("--p", progress.toFixed(4));
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    still.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
      still.removeEventListener("change", request);
    };
  }, []);

  return (
    <section ref={ref} data-sheet className={cn("sunset", className)}>
      <div className="sunset-scene">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="sunset-sky sunset-day" />
          <div className="sunset-sky sunset-golden" />
          <div className="sunset-sky sunset-dusk" />
          <div className="sunset-sky sunset-night" />
          <div className="sunset-sky sunset-stars" />
          <div className="sunset-sun" />
        </div>
        {children}
      </div>
    </section>
  );
}

/** Dubai as a paper cut-out. Its windows light up once the sun is down. */
export function Skyline() {
  const windows = [
    [96, 128], [118, 150], [214, 112], [214, 138], [236, 158], [420, 120],
    [444, 144], [560, 134], [584, 158], [700, 104], [700, 130], [722, 152],
    [860, 142], [968, 112], [990, 136], [1090, 150], [1296, 126], [1318, 150],
  ];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 200"
      preserveAspectRatio="xMidYMax slice"
      className="-mb-px block h-[14svh] w-full overflow-visible md:h-[19svh]"
    >
      <path
        className="fill-ground"
        d="M0 201V150H40V132H74V112H88L104 96L120 112H134V146H176V120H196V96H232L250 84V146H286V126H306V112H314V84H320V60H325V34H329L331 2L333 34H337V60H342V84H348V112H356V130H384V104H402V92H462V128H492V150H530V118H546L570 98L594 118H606V146H650V108H676V88H704V72L738 88V136H782V152H824V126H882V146H924V94H950V80H962V66H970V80H982V94H1010V134H1056V122H1108V150H1152C1156 112 1166 70 1192 38L1194 20L1197 38C1206 74 1210 112 1212 150H1262V112H1284V98H1332V130H1368V142H1404V126H1440V201Z"
      />
      {/* The Burj Khalifa's full height, where the name leaves room for it. */}
      <path
        className="hidden fill-ground md:block"
        d="M314 90V52H319V20H324V-14H328L330 -78H332L334 -14H338V20H343V52H348V90Z"
      />
      <g className="sunset-windows" fill="#ffc45c">
        {windows.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="6" height="9" />
        ))}
      </g>
    </svg>
  );
}
