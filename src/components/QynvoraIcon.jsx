import { jsx, jsxs } from "react/jsx-runtime";
const QynvoraIcon = ({
  className = "w-8 h-8",
  variant = "default"
}) => {
  const ringStroke = variant === "light" ? "#38BDF8" : "#0066FF";
  const bodyPrimary = variant === "light" ? "#FFFFFF" : "#051336";
  const globeFill = variant === "light" ? "#0EA5E9" : "#0066FF";
  return /* @__PURE__ */ jsxs(
    "svg",
    {
      viewBox: "0 0 64 64",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      "aria-hidden": "true",
      className,
      children: [
        /* @__PURE__ */ jsxs("defs", { children: [
          /* @__PURE__ */ jsxs("linearGradient", { id: "qynGradMain", x1: "8", y1: "8", x2: "56", y2: "56", gradientUnits: "userSpaceOnUse", children: [
            /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: variant === "light" ? "#38BDF8" : "#0088FF" }),
            /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: variant === "light" ? "#0066FF" : "#051336" })
          ] }),
          /* @__PURE__ */ jsxs("linearGradient", { id: "qynOrbitGrad", x1: "4", y1: "44", x2: "60", y2: "18", gradientUnits: "userSpaceOnUse", children: [
            /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "#38BDF8" }),
            /* @__PURE__ */ jsx("stop", { offset: "50%", stopColor: "#0066FF" }),
            /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "#7DD3FC" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          "circle",
          {
            cx: "30",
            cy: "31",
            r: "20",
            stroke: "url(#qynGradMain)",
            strokeWidth: "7.5"
          }
        ),
        /* @__PURE__ */ jsx("circle", { cx: "30", cy: "31", r: "11", fill: globeFill, fillOpacity: "0.14", stroke: ringStroke, strokeWidth: "1.75" }),
        /* @__PURE__ */ jsx("ellipse", { cx: "30", cy: "31", rx: "5.5", ry: "11", stroke: ringStroke, strokeWidth: "1.4" }),
        /* @__PURE__ */ jsx("path", { d: "M19.5 31H40.5", stroke: ringStroke, strokeWidth: "1.4" }),
        /* @__PURE__ */ jsx("path", { d: "M21.5 25.5C24.5 27 35.5 27 38.5 25.5", stroke: ringStroke, strokeWidth: "1.2", strokeLinecap: "round" }),
        /* @__PURE__ */ jsx("path", { d: "M21.5 36.5C24.5 35 35.5 35 38.5 36.5", stroke: ringStroke, strokeWidth: "1.2", strokeLinecap: "round" }),
        /* @__PURE__ */ jsx(
          "path",
          {
            d: "M36 39L53 55H43.5L31.5 43.5L36 39Z",
            fill: bodyPrimary
          }
        ),
        /* @__PURE__ */ jsx(
          "path",
          {
            d: "M36 39L53 55H46.5L33.5 42L36 39Z",
            fill: "url(#qynOrbitGrad)"
          }
        ),
        /* @__PURE__ */ jsx(
          "path",
          {
            d: "M7 42.5C12.5 47.5 30 43 44.5 32.5C55.5 24.5 59 17.5 54 14.5C51 12.8 45.5 14 40 16.8",
            stroke: "url(#qynOrbitGrad)",
            strokeWidth: "3.2",
            strokeLinecap: "round"
          }
        )
      ]
    }
  );
};
export {
  QynvoraIcon
};
