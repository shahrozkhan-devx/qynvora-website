import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import { CLIENT_REVIEWS } from "../data/agencyContent";
import { TestimonialsCard } from "./vengence/TestimonialsCard";
const ClientReviewSection = ({
  sectionNumber = "03.",
  onStartConsultation
}) => {
  const [selectedDivision, setSelectedDivision] = useState("All");
  const filtered = selectedDivision === "All" ? CLIENT_REVIEWS : CLIENT_REVIEWS.filter((r) => r.serviceDivision === selectedDivision);
  return /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
        /* @__PURE__ */ jsxs("p", { className: "text-xs font-semibold text-[#0066FF] mb-2", children: [
          sectionNumber,
          " Client Reviews & Outcomes"
        ] }),
        /* @__PURE__ */ jsx(
          "h2",
          {
            className: "font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#051336]",
            style: { textWrap: "balance" },
            children: "What leadership teams say after shipping with Qynvora Solutions."
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-full self-start", children: ["All", "Web Development", "Custom Software", "AI & Automation"].map(
        (div) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            "aria-pressed": selectedDivision === div,
            onClick: () => setSelectedDivision(div),
            className: `px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${selectedDivision === div ? "bg-[#051336] text-white shadow-sm" : "text-slate-600 hover:text-[#051336]"}`,
            children: div
          },
          div
        )
      ) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mb-14", children: /* @__PURE__ */ jsx(
      TestimonialsCard,
      {
        reviews: filtered,
        onStartConsultation
      }
    ) }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-slate-200", children: filtered.map((review, idx) => /* @__PURE__ */ jsxs(
      "article",
      {
        style: { animationDelay: `${idx * 70}ms` },
        className: "sm-card qyn-page-enter group p-7 flex flex-col justify-between",
        children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 mb-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "text-xs text-slate-500", children: [
                /* @__PURE__ */ jsx("span", { className: "font-semibold text-[#0066FF]", children: review.serviceDivision }),
                " \xB7 ",
                /* @__PURE__ */ jsx("span", { children: review.market })
              ] }),
              /* @__PURE__ */ jsx(Quote, { className: "w-4 h-4 text-[#0066FF]/35 shrink-0" })
            ] }),
            /* @__PURE__ */ jsx("h3", { className: "font-display text-sm font-bold text-[#051336] leading-snug mb-3 pb-3 border-b border-slate-100", children: review.outcomeSummary }),
            /* @__PURE__ */ jsxs("p", { className: "text-xs text-slate-600 leading-relaxed mb-6", children: [
              "\u201C",
              review.quote,
              "\u201D"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "pt-3 border-t border-slate-100 flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsx("div", { className: "text-xs font-bold text-[#051336] truncate", children: review.clientName }),
              /* @__PURE__ */ jsxs("div", { className: "text-[11px] text-slate-500 truncate", children: [
                review.role,
                ", ",
                review.organization
              ] })
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-label": `Discuss ${review.serviceDivision} project`,
                onClick: () => onStartConsultation(review.serviceDivision),
                className: "sm-corner-btn shrink-0",
                children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" })
              }
            )
          ] })
        ]
      },
      review.id
    )) })
  ] });
};
export {
  ClientReviewSection
};
