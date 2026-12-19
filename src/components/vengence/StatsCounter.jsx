import { jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
const StatsCounter = ({
  target,
  suffix = "",
  prefix = "",
  durationMs = 1100,
  className = ""
}) => {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);
  useEffect(() => {
    if (!started) return;
    let rafId = 0;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setValue(Math.round(target * eased));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, target, durationMs]);
  return /* @__PURE__ */ jsxs("span", { ref, className: `font-mono-num tabular-nums ${className}`, children: [
    prefix,
    value,
    suffix
  ] });
};
export {
  StatsCounter
};
