import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { QynvoraIcon } from "../QynvoraIcon";
const ORBIT_NODES = [
  {
    id: "web",
    label: "Web",
    detail: "React & Next.js storefronts with fast Core Web Vitals",
    ring: "inner",
    angleDeg: 35
  },
  {
    id: "ai",
    label: "AI",
    detail: "Human-reviewed Gemini & MCP operational automations",
    ring: "inner",
    angleDeg: 215
  },
  {
    id: "software",
    label: "Software",
    detail: "Role-isolated CRM, clinic & inventory dashboards",
    ring: "middle",
    angleDeg: 115
  },
  {
    id: "api",
    label: "APIs",
    detail: "Stripe, PayFast, WhatsApp & webhook integrations",
    ring: "middle",
    angleDeg: 295
  },
  {
    id: "qa",
    label: "QA",
    detail: "Playwright end-to-end verification before handover",
    ring: "outer",
    angleDeg: 65
  },
  {
    id: "cloud",
    label: "Cloud",
    detail: "API integrations, email delivery & CI/CD deployment",
    ring: "outer",
    angleDeg: 245
  }
];
const SolarSystem = () => {
  const [activeNode, setActiveNode] = useState(ORBIT_NODES[0]);
  const renderRing = (ringName, sizeClass, duration) => {
    const nodes = ORBIT_NODES.filter((n) => n.ring === ringName);
    return /* @__PURE__ */ jsx(
      "div",
      {
        className: `absolute rounded-full border border-white/15 qyn-orbit-cw ${sizeClass}`,
        style: { "--orbit-duration": duration },
        children: nodes.map((node) => {
          const isSelected = activeNode.id === node.id;
          return /* @__PURE__ */ jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none",
              style: { transform: `rotate(${node.angleDeg}deg)` },
              children: /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveNode(node),
                  onMouseEnter: () => setActiveNode(node),
                  style: { "--orbit-duration": duration },
                  className: `pointer-events-auto absolute -top-4 left-1/2 -translate-x-1/2 qyn-orbit-ccw px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors whitespace-nowrap shadow-lg cursor-pointer ${isSelected ? "bg-[#0066FF] text-white border border-[#7DD3FC]" : "bg-[#051336]/95 text-slate-200 border border-white/20 hover:border-[#38BDF8]"}`,
                  children: /* @__PURE__ */ jsx("span", { style: { display: "inline-block", transform: `rotate(-${node.angleDeg}deg)` }, children: node.label })
                }
              )
            },
            node.id
          );
        })
      }
    );
  };
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ jsxs("div", { className: "qyn-solar-wrap relative w-[290px] h-[290px] sm:w-[320px] sm:h-[320px] flex items-center justify-center", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-full bg-[#0066FF]/15 blur-2xl pointer-events-none" }),
      renderRing("outer", "w-[270px] h-[270px] sm:w-[300px] sm:h-[300px]", "34s"),
      renderRing("middle", "w-[200px] h-[200px] sm:w-[222px] sm:h-[222px]", "24s"),
      renderRing("inner", "w-[126px] h-[126px] sm:w-[140px] sm:h-[140px]", "16s"),
      /* @__PURE__ */ jsx("div", { className: "relative z-10 w-16 h-16 rounded-full bg-[#03091E] border border-[#38BDF8]/40 shadow-xl shadow-[#0066FF]/30 flex items-center justify-center", children: /* @__PURE__ */ jsx(QynvoraIcon, { variant: "light", className: "w-10 h-10" }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-4 w-full text-center px-3 py-2.5 rounded-xl bg-white/5 border border-white/10", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-xs font-bold text-[#7DD3FC]", children: [
        activeNode.label,
        " Division"
      ] }),
      /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-300 mt-0.5", children: activeNode.detail })
    ] })
  ] });
};
export {
  SolarSystem
};
