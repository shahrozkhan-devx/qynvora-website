import { jsx } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from "react";
const GLYPHS = "01QYNVORA<>/{}[]#*+:=~";
const COLS = 28;
const ROWS = 10;
function generateGrid(seed = 0) {
  const arr = [];
  for (let i = 0; i < COLS * ROWS; i++) {
    arr.push(GLYPHS[(i * 7 + seed) % GLYPHS.length]);
  }
  return arr;
}
const AsciiGlitchRipple = ({
  className = "",
  label = "Interactive Verification Matrix"
}) => {
  const [cells, setCells] = useState(() => generateGrid(3));
  const [activeCenter, setActiveCenter] = useState(null);
  const containerRef = useRef(null);
  const lastRippleRef = useRef(0);
  const triggerRipple = useCallback((clientX, clientY) => {
    const now = performance.now();
    if (now - lastRippleRef.current < 45) return;
    lastRippleRef.current = now;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const col = Math.max(0, Math.min(COLS - 1, Math.floor((clientX - rect.left) / rect.width * COLS)));
    const row = Math.max(0, Math.min(ROWS - 1, Math.floor((clientY - rect.top) / rect.height * ROWS)));
    setActiveCenter({ row, col });
    setCells(
      (prev) => prev.map((ch, idx) => {
        const r = Math.floor(idx / COLS);
        const c = idx % COLS;
        const dist = Math.hypot(r - row, c - col);
        if (dist <= 3.6) {
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        return ch;
      })
    );
  }, []);
  useEffect(() => {
    if (!activeCenter) return;
    const t = window.setTimeout(() => setActiveCenter(null), 650);
    return () => window.clearTimeout(t);
  }, [activeCenter]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: containerRef,
      onMouseMove: (e) => triggerRipple(e.clientX, e.clientY),
      onMouseLeave: () => setActiveCenter(null),
      "aria-label": label,
      className: `relative select-none overflow-hidden font-mono text-[11px] leading-tight tracking-[0.22em] ${className}`,
      children: /* @__PURE__ */ jsx(
        "div",
        {
          "aria-hidden": "true",
          className: "grid gap-y-1.5",
          style: { gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` },
          children: cells.map((ch, idx) => {
            const r = Math.floor(idx / COLS);
            const c = idx % COLS;
            const dist = activeCenter ? Math.hypot(r - activeCenter.row, c - activeCenter.col) : 99;
            const highlighted = dist <= 3.4;
            return /* @__PURE__ */ jsx(
              "span",
              {
                className: `text-center transition-colors duration-200 ${highlighted ? dist <= 1.5 ? "text-[#38BDF8] font-bold scale-110" : "text-[#0066FF]" : "text-slate-600/60"}`,
                children: ch
              },
              idx
            );
          })
        }
      )
    }
  );
};
export {
  AsciiGlitchRipple
};
