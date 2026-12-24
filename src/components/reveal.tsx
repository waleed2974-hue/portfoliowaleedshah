"use client";

import { useEffect, useRef } from "react";

/**
 * A short, one-time reveal for images further down the page. The image is
 * visible in the HTML and only hidden once GSAP is ready and the image is still
 * off screen, so it can never get stuck invisible.
 */
export function Reveal({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const belowScreen = () =>
      element && element.getBoundingClientRect().top > window.innerHeight;
    if (!belowScreen()) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stopped = false;
    let undo = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ default: gsap }, { ScrollTrigger }]) => {
        if (stopped || !belowScreen()) return;
        gsap.registerPlugin(ScrollTrigger);
        const tween = gsap.from(element, {
          y: 32,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
        undo = () => {
          tween.scrollTrigger?.kill();
          tween.revert();
        };
      })
      .catch(() => {}); // no GSAP, no movement: the image is already visible
    return () => {
      stopped = true;
      undo();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
