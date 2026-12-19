import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { AsciiGlitchRipple } from "./AsciiGlitchRipple";
import { SolarSystem } from "./SolarSystem";
import { StatsCounter } from "./StatsCounter";
const WhyUsBento = ({ onStartConsultation }) => {
  return /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7 rounded-2xl bg-[#03091E] text-white p-7 sm:p-9 border border-white/10 qyn-grid-bg flex flex-col md:flex-row items-center justify-between gap-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-4 max-w-sm", children: [
        /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#38BDF8]", children: "Connected Engineering Architecture" }),
        /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl sm:text-3xl font-bold leading-tight", children: "One partner team across web, software, APIs, and QA." }),
        /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm text-slate-300 leading-relaxed", children: "Instead of stitching together separate freelancers, Shahroz Khan leads technical architecture alongside Ahmed Iqbal and Ghazi Hussain from initial scope to verified deployment." }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            onClick: onStartConsultation,
            className: "group inline-flex items-center gap-2 text-xs font-semibold text-[#7DD3FC] hover:text-white transition-colors pt-1",
            children: [
              /* @__PURE__ */ jsx("span", { children: "Explore delivery workflow" }),
              /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx(SolarSystem, {})
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "lg:col-span-5 rounded-2xl bg-[#F5F7FB] border border-slate-200 p-7 sm:p-9 flex flex-col justify-between gap-6", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#0066FF] mb-2", children: "Transparent Billing & Governance" }),
        /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl font-bold text-[#051336] mb-3", children: "Predictable milestone structure in PKR or USD." }),
        /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm text-slate-600 leading-relaxed", children: "Every engagement runs on a written Statement of Work with clear exclusions and staging sign-off prior to milestone billing." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-4 pt-5 border-t border-slate-200", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "font-display text-3xl font-extrabold text-[#0066FF]", children: /* @__PURE__ */ jsx(StatsCounter, { target: 50, suffix: "%" }) }),
          /* @__PURE__ */ jsx("div", { className: "text-xs font-medium text-slate-600 mt-1", children: "Kickoff SOW" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "font-display text-3xl font-extrabold text-[#051336]", children: /* @__PURE__ */ jsx(StatsCounter, { target: 30, suffix: "%" }) }),
          /* @__PURE__ */ jsx("div", { className: "text-xs font-medium text-slate-600 mt-1", children: "Staging Demo" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "font-display text-3xl font-extrabold text-[#051336]", children: /* @__PURE__ */ jsx(StatsCounter, { target: 20, suffix: "%" }) }),
          /* @__PURE__ */ jsx("div", { className: "text-xs font-medium text-slate-600 mt-1", children: "Code Handover" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "lg:col-span-5 rounded-2xl bg-[#03091E] text-white p-7 sm:p-8 border border-white/10 flex flex-col justify-between gap-5", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#38BDF8] mb-1", children: "Human-in-the-Loop AI Control" }),
          /* @__PURE__ */ jsx("h3", { className: "font-display text-xl font-bold text-white", children: "Move cursor to inspect verification wave" })
        ] }),
        /* @__PURE__ */ jsx(ShieldCheck, { className: "w-5 h-5 text-[#38BDF8] shrink-0" })
      ] }),
      /* @__PURE__ */ jsx(
        AsciiGlitchRipple,
        {
          className: "py-2 border-y border-white/10",
          label: "Interactive AI verification matrix"
        }
      ),
      /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-300 leading-relaxed", children: "AI accelerates research, scoping, and Playwright checks while partner review approves every client-facing message or production change." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-7 sm:p-9 flex flex-col justify-between gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#0066FF] mb-1", children: "Minimum Delivery Standard" }),
          /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl font-bold text-[#051336]", children: "Engineering rigor built into every release." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsx("div", { className: "font-display text-3xl font-extrabold text-[#0066FF]", children: /* @__PURE__ */ jsx(StatsCounter, { target: 100, suffix: "%" }) }),
          /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-500", children: "Code & credential handover" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4 border-t border-slate-100 text-xs text-slate-700", children: [
        "Version-controlled GitHub repository & setup guide",
        "Responsive QA across 375px mobile & 1440px desktop",
        "Least-privilege database rules & isolated user roles",
        "Live staging review links before final handover"
      ].map((item) => /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2.5", children: [
        /* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" }),
        /* @__PURE__ */ jsx("span", { children: item })
      ] }, item)) })
    ] })
  ] });
};
export {
  WhyUsBento
};
