import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { TARGET_INDUSTRIES } from "../../data/agencyContent";
import { useScrollReveal } from "../../lib/useScrollReveal";
const IndustriesPage = ({
  onStartConsultation
}) => {
  const [market, setMarket] = useState("Pakistan");
  const registerReveal = useScrollReveal("industries");
  return /* @__PURE__ */ jsxs("div", { className: "qyn-page-enter", children: [
    /* @__PURE__ */ jsx("section", { className: "bg-[#03091E] text-white py-16 lg:py-24 qyn-grid-bg", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("p", { className: "qyn-stagger-1 text-xs font-semibold text-[#38BDF8] mb-3", children: "Qynvora Solutions \xB7 Industries & Global Markets" }),
      /* @__PURE__ */ jsx(
        "h1",
        {
          className: "qyn-stagger-2 font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl mb-5 leading-[1.08]",
          style: { textWrap: "balance" },
          children: "Built for Pakistani SMEs and international growth teams."
        }
      ),
      /* @__PURE__ */ jsx("p", { className: "qyn-stagger-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed", children: "Practical software and automation tailored for local market budgets in PKR and international delivery standards across the US, UK, UAE, Canada, and Australia." })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8", children: [
        /* @__PURE__ */ jsx("div", { className: "inline-flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-full self-start", children: ["Pakistan", "International"].map((region) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            "aria-pressed": market === region,
            onClick: () => setMarket(region),
            className: `px-4 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${market === region ? "bg-[#051336] text-white shadow-sm" : "text-slate-600 hover:text-[#051336]"}`,
            children: region === "Pakistan" ? "Pakistan Market (PKR)" : "International (USD)"
          },
          region
        )) }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            onClick: () => onStartConsultation(market),
            className: "group inline-flex items-center gap-2 text-xs font-semibold text-[#0066FF] hover:text-[#051336]",
            children: [
              /* @__PURE__ */ jsxs("span", { children: [
                "Start ",
                market,
                " consultation"
              ] }),
              /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mb-12 p-7 sm:p-8 rounded-3xl bg-[#F4F7FB] border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-8 space-y-2", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#0066FF]", children: market === "Pakistan" ? "Local Market Approach" : "International Remote Delivery" }),
          /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl font-bold text-[#051336]", children: market === "Pakistan" ? "Clear PKR milestone packages for growing Pakistani organizations" : "Time-zone overlapping engineering & async documentation in USD" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-600 leading-relaxed", children: market === "Pakistan" ? "Designed for clinics, schools, retail storefronts, real estate offices, and startups needing reliable software with direct WhatsApp and Google Meet partner contact." : "Structured for startups, SaaS teams, and marketing agencies in the US, UK, UAE, Canada, and Australia seeking dependable full-stack and AI execution." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "lg:col-span-4 space-y-2 text-xs text-slate-700 border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6", children: (market === "Pakistan" ? [
          "Landing pages starting PKR 15,000",
          "Custom software starting PKR 100,000",
          "50% / 30% / 20% milestone structure"
        ] : [
          "Web & commerce builds from USD 250",
          "Custom software builds from USD 1,000",
          "Weekly staging demos & GitHub handover"
        ]).map((pt) => /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ jsx(Check, { className: "w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsx("span", { children: pt })
        ] }, pt)) })
      ] }),
      /* @__PURE__ */ jsx(
        "div",
        {
          ref: registerReveal(0),
          className: "qyn-reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden",
          children: TARGET_INDUSTRIES.map((ind, idx) => /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => onStartConsultation(market),
              role: "button",
              tabIndex: 0,
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onStartConsultation(market);
                }
              },
              className: "sm-industry-tile group p-8 flex flex-col justify-between cursor-pointer",
              children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-6", children: [
                    /* @__PURE__ */ jsxs("span", { className: "sm-tile-index font-mono-num text-xl font-extrabold", children: [
                      "0",
                      idx + 1
                    ] }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" }) })
                  ] }),
                  /* @__PURE__ */ jsx("div", { className: "sm-tile-muted text-xs mb-1.5", children: ind.regionFit }),
                  /* @__PURE__ */ jsx("h3", { className: "font-display text-xl font-bold mb-3", children: ind.title }),
                  /* @__PURE__ */ jsx("p", { className: "sm-tile-muted text-sm leading-relaxed mb-6", children: ind.summary })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "pt-4 border-t border-current/10 text-xs font-semibold", children: ind.exampleBuild })
              ]
            },
            ind.id
          ))
        }
      )
    ] })
  ] });
};
export {
  IndustriesPage
};
