import { jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
const MorphText = ({
  words,
  intervalMs = 2600,
  className = ""
}) => {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState("visible");
  useEffect(() => {
    if (words.length <= 1) return;
    let swapTimer;
    const cycleTimer = window.setInterval(() => {
      setPhase("morphing");
      swapTimer = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setPhase("visible");
      }, 240);
    }, intervalMs);
    return () => {
      window.clearInterval(cycleTimer);
      if (swapTimer) window.clearTimeout(swapTimer);
    };
  }, [words, intervalMs]);
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: `inline-block transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${phase === "morphing" ? "opacity-0 blur-[6px] -translate-y-1.5 scale-95" : "opacity-100 blur-0 translate-y-0 scale-100"} ${className}`,
      children: words[index]
    }
  );
};
export {
  MorphText
};
