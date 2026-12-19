import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Quote } from "lucide-react";
const TestimonialsCard = ({
  reviews,
  onStartConsultation
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    setActiveIdx(0);
  }, [reviews.length]);
  useEffect(() => {
    if (paused || reviews.length <= 1) return;
    const t = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % reviews.length);
    }, 5500);
    return () => window.clearInterval(t);
  }, [paused, reviews.length]);
  if (reviews.length === 0) return null;
  const active = reviews[activeIdx % reviews.length] || reviews[0];
  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + reviews.length) % reviews.length);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % reviews.length);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-center",
      children: [
        /* @__PURE__ */ jsx("div", { className: "lg:col-span-5 relative h-[320px] sm:h-[340px] flex items-center justify-center", children: reviews.map((rev, idx) => {
          const offset = (idx - activeIdx + reviews.length) % reviews.length;
          const isFront = offset === 0;
          const rotateDeg = offset === 0 ? 0 : offset === 1 ? 4 : -4;
          const translateY = offset * 12;
          const translateX = offset === 1 ? 14 : offset === 2 ? -12 : 0;
          const scale = isFront ? 1 : 0.94 - offset * 0.03;
          return /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveIdx(idx),
              style: {
                transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotateDeg}deg)`,
                zIndex: reviews.length - offset,
                transition: "transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease"
              },
              className: `absolute inset-x-0 mx-auto max-w-md text-left rounded-2xl p-6 sm:p-7 border shadow-xl cursor-pointer ${isFront ? "bg-[#03091E] text-white border-[#38BDF8]/40" : "bg-[#051336]/95 text-slate-300 border-white/10 opacity-85"}`,
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 mb-5", children: [
                  /* @__PURE__ */ jsxs("div", { className: "text-xs font-medium text-[#7DD3FC]", children: [
                    rev.serviceDivision,
                    " \xB7 ",
                    rev.market
                  ] }),
                  /* @__PURE__ */ jsx(Quote, { className: "w-5 h-5 text-[#38BDF8]/50 shrink-0" })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "font-display text-lg font-bold leading-snug mb-6 text-white", children: rev.outcomeSummary }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 pt-4 border-t border-white/10", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                    /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-full bg-[#0066FF] text-white font-display text-xs font-bold flex items-center justify-center shrink-0", children: rev.initials }),
                    /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-white truncate", children: rev.clientName }),
                      /* @__PURE__ */ jsxs("div", { className: "text-xs text-slate-300 truncate", children: [
                        rev.role,
                        ", ",
                        rev.organization
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "font-mono-num text-xs text-slate-400", children: [
                    "0",
                    idx + 1
                  ] })
                ] })
              ]
            },
            rev.id
          );
        }) }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7 space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "qyn-page-enter space-y-5", children: [
            /* @__PURE__ */ jsxs("div", { className: "text-xs font-semibold text-[#0066FF]", children: [
              "Verified Client Story \xB7 ",
              active.serviceDivision
            ] }),
            /* @__PURE__ */ jsxs("blockquote", { className: "font-display text-xl sm:text-2xl lg:text-[1.65rem] font-semibold text-[#051336] leading-snug", children: [
              "\u201C",
              active.quote,
              "\u201D"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-[#051336]", children: active.clientName }),
                /* @__PURE__ */ jsxs("div", { className: "text-xs text-slate-500", children: [
                  active.role,
                  ", ",
                  active.organization,
                  " \xB7 ",
                  active.market
                ] })
              ] }),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => onStartConsultation(active.serviceDivision),
                  className: "group inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#051336] hover:bg-[#0066FF] rounded-full transition-colors cursor-pointer",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Discuss similar build" }),
                    /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 qyn-arrow-diag" })
                  ]
                }
              )
            ] })
          ] }, active.id),
          reviews.length > 1 && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 pt-2", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-label": "Previous client review",
                onClick: handlePrev,
                className: "w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#051336] hover:text-white hover:border-[#051336] text-[#051336] inline-flex items-center justify-center transition-colors cursor-pointer",
                children: /* @__PURE__ */ jsx(ArrowLeft, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-label": "Next client review",
                onClick: handleNext,
                className: "w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#051336] hover:text-white hover:border-[#051336] text-[#051336] inline-flex items-center justify-center transition-colors cursor-pointer",
                children: /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-label": paused ? "Resume review rotation" : "Pause review rotation",
                onClick: () => setPaused(!paused),
                className: "w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-600 inline-flex items-center justify-center transition-colors cursor-pointer",
                children: paused ? /* @__PURE__ */ jsx(Play, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsx(Pause, { className: "w-3.5 h-3.5" })
              }
            ),
            /* @__PURE__ */ jsxs("span", { className: "ml-2 font-mono-num text-xs text-slate-500", children: [
              activeIdx + 1,
              " / ",
              reviews.length
            ] })
          ] })
        ] })
      ]
    }
  );
};
export {
  TestimonialsCard
};
