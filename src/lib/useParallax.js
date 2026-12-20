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

    let frame = null;
    const update = () => {
      frame = null;
      if (prefersReduced.matches) return;
      const progress = Math.min(window.scrollY / over, 1);
      element.style.transform = `translate3d(0, ${progress * distance}px, 0)`;
    };
    const onScroll = () => {
      if (!prefersReduced.matches && frame === null)
        frame = window.requestAnimationFrame(update);
    };
    const onMotionChange = () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      if (prefersReduced.matches) element.style.transform = "";
      else update();
    };
    onMotionChange();
    prefersReduced.addEventListener("change", onMotionChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      prefersReduced.removeEventListener("change", onMotionChange);
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
      element.style.transform = "";
    };
  }, [distance, over]);

  return ref;
}
