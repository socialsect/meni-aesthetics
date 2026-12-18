"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const query = "(prefers-reduced-motion: reduce)";
const watch = (cb: () => void) => {
  const m = matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/** False on the server and for reduced motion, so the plain layout is always the base. */
export const useMoving = () =>
  useSyncExternalStore(
    watch,
    () => !matchMedia(query).matches,
    () => false,
  );

/** Every heading's letters and every [data-rise] inside arrive once, then the section's own scene runs. */
export function useScene<T extends HTMLElement>(scene?: (el: T) => void | (() => void)) {
  const ref = useRef<T>(null);
  const run = useRef(scene);
  const moving = useMoving();

  useEffect(() => {
    const el = ref.current;
    if (!el || !moving) return;
    gsap.registerPlugin(ScrollTrigger);
    let done: void | (() => void);
    // The browser reports what is on screen, so nothing stays hidden if the page above changes
    // height. The tall top margin also counts everything already scrolled past.
    const arrivals = new Map<Element, gsap.core.Tween>();
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          arrivals.get(e.target)?.play();
          seen.unobserve(e.target);
        }
      },
      { rootMargin: "100000px 0px -10% 0px" },
    );
    const ctx = gsap.context(() => {
      const arrive = (node: HTMLElement, tween: gsap.core.Tween) => {
        arrivals.set(node, tween);
        seen.observe(node);
      };
      el.querySelectorAll<HTMLElement>("[data-wave]").forEach((line) => {
        arrive(
          line,
          gsap.from(line.querySelectorAll("[data-char]"), {
            yPercent: 125,
            rotation: 9,
            duration: 1.1,
            stagger: 0.018,
            ease: "expo.out",
            paused: true,
          }),
        );
      });
      el.querySelectorAll<HTMLElement>("[data-rise]").forEach((node) => {
        arrive(
          node,
          gsap.from(node, {
            y: 36,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            delay: Number(node.dataset.rise) || 0,
            paused: true,
          }),
        );
      });
      done = run.current?.(el);
    }, el);
    return () => {
      seen.disconnect();
      done?.();
      ctx.revert();
    };
  }, [moving]);

  return ref;
}
