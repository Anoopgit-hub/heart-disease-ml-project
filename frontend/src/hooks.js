import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function getReducedQuery() {
  return typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia(REDUCED_QUERY)
    : null;
}

function subscribeReduced(callback) {
  const mq = getReducedQuery();
  if (!mq) return () => {};
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

/** True when the visitor asked their OS to reduce motion. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => getReducedQuery()?.matches ?? false,
    () => false,
  );
}

/** Returns [ref, inView]. inView flips to true once, the first time the element is visible. */
export function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

/**
 * Counts from 0 up to `target` in a handful of chunky steps (pixel feel).
 * Returns the target immediately when the visitor prefers reduced motion.
 */
export function useCountUp(
  target,
  { start = true, duration = 900, steps = 18 } = {},
) {
  const reduced = usePrefersReducedMotion();
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!start || reduced) return undefined;
    let current = 0;
    const id = setInterval(() => {
      current += 1;
      setFrame(current);
      if (current >= steps) clearInterval(id);
    }, duration / steps);
    return () => clearInterval(id);
  }, [start, reduced, duration, steps, target]);

  if (reduced) return target;
  const t = Math.min(frame / steps, 1);
  return target * (1 - (1 - t) * (1 - t)); // ease-out
}
