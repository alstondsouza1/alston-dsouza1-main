"use client";

import { useEffect, useRef } from "react";

/**
 * Translates the element as the page scrolls. Replaces framer-motion's
 * useScroll + useTransform for the one place that actually needed them.
 *
 * Writes to style directly inside a rAF callback rather than through React
 * state, so scrolling never triggers a re-render.
 */
export function useParallax({ distance = 160, over = 500 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (prefersReduced.matches) {
      element.style.transform = "";
      return;
    }

    let frame = null;

    const update = () => {
      frame = null;
      const progress = Math.min(window.scrollY / over, 1);
      element.style.transform = `translate3d(0, ${progress * distance}px, 0)`;
    };

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [distance, over]);

  return ref;
}
