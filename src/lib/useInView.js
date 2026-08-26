"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Flips to true the first time the element scrolls into view, then stops
 * observing. Replaces framer-motion's `whileInView` with ~15 lines instead of
 * ~50KB gzipped.
 */
export function useInView({ amount = 0.2 } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // No IntersectionObserver (very old browser): show the content rather than
    // leaving it stuck at opacity 0.
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: amount }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [amount]);

  return { ref, inView };
}
