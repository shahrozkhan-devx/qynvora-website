import { jsx } from "react/jsx-runtime";
const FlipText = ({
  text,
  className = "",
  staggerMs = 45
}) => {
  const words = text.split(" ");
  return /* @__PURE__ */ jsx("span", { className: `inline-flex flex-wrap gap-x-[0.26em] ${className}`, children: words.map((word, idx) => /* @__PURE__ */ jsx(
    "span",
    {
      className: "qyn-flip-char",
      style: { animationDelay: `${idx * staggerMs}ms` },
      children: word
    },
    `${word}-${idx}`
  )) });
};
export {
  FlipText
};
