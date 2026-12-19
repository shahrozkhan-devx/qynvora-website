import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { CheckCircle2, Eye } from "lucide-react";
import { FOUNDING_PARTNERS } from "../../data/agencyContent";
const TeamRevealGrid = ({
  variant = "dark"
}) => {
  const [revealedIdx, setRevealedIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setRevealedIdx((prev) => (prev + 1) % FOUNDING_PARTNERS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [autoCycle]);
  const isDark = variant === "dark";
  return /* @__PURE__ */ jsx(
    "div",
    {
      onMouseEnter: () => setAutoCycle(false),
      onMouseLeave: () => setAutoCycle(true),
      className: "grid grid-cols-1 md:grid-cols-3 gap-6",
      children: FOUNDING_PARTNERS.map((partner, idx) => {
        const isRevealed = revealedIdx === idx;
        return /* @__PURE__ */ jsxs(
          "div",
          {
            onClick: () => {
              setAutoCycle(false);
              setRevealedIdx(idx);
            },
            onMouseEnter: () => {
              setAutoCycle(false);
              setRevealedIdx(idx);
            },
            role: "button",
            tabIndex: 0,
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setAutoCycle(false);
                setRevealedIdx(idx);
              }
            },
            className: `group relative overflow-hidden rounded-2xl p-7 sm:p-8 border transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[340px] ${isDark ? isRevealed ? "bg-[#07163B] border-[#38BDF8]/55 shadow-2xl -translate-y-1" : "bg-white/[0.03] border-white/10 hover:border-white/25" : isRevealed ? "bg-[#051336] text-white border-[#051336] shadow-2xl -translate-y-1" : "bg-white text-[#051336] border-slate-200 hover:border-[#0066FF]/45"}`,
            children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 mb-6", children: [
                  /* @__PURE__ */ jsx(
                    "div",
                    {
                      className: `w-13 h-13 rounded-full font-display text-sm font-extrabold flex items-center justify-center transition-colors ${isRevealed ? "bg-[#0066FF] text-white shadow-lg shadow-[#0066FF]/30" : isDark ? "bg-white/10 text-[#38BDF8]" : "bg-[#F5F7FB] text-[#0066FF]"}`,
                      children: partner.initials
                    }
                  ),
                  /* @__PURE__ */ jsxs(
                    "span",
                    {
                      className: `inline-flex items-center gap-1.5 text-xs font-mono-num ${isRevealed ? "text-[#38BDF8]" : isDark ? "text-slate-400" : "text-slate-500"}`,
                      children: [
                        /* @__PURE__ */ jsx(Eye, { className: "w-3.5 h-3.5" }),
                        /* @__PURE__ */ jsx("span", { children: isRevealed ? "Active Focus" : partner.number })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: `text-xs font-semibold mb-1 ${isRevealed ? "text-[#7DD3FC]" : isDark ? "text-[#38BDF8]" : "text-[#0066FF]"}`,
                    children: partner.roleTitle
                  }
                ),
                /* @__PURE__ */ jsx(
                  "h3",
                  {
                    className: `font-display text-2xl font-bold tracking-tight mb-1 ${isDark || isRevealed ? "text-white" : "text-[#051336]"}`,
                    children: partner.personName
                  }
                ),
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: `text-xs mb-5 ${isDark || isRevealed ? "text-slate-400" : "text-slate-500"}`,
                    children: partner.ownership
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("div", { className: "relative pt-4 border-t border-current/10", children: isRevealed ? /* @__PURE__ */ jsxs("div", { className: "qyn-page-enter space-y-3", children: [
                /* @__PURE__ */ jsx("ul", { className: "space-y-2 text-xs text-slate-200", children: partner.responsibilities.map((r) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsx("span", { children: r })
                ] }, r)) }),
                /* @__PURE__ */ jsx("p", { className: "text-[11px] text-[#7DD3FC] pt-1", children: partner.accountabilityNote })
              ] }) : /* @__PURE__ */ jsx(
                "p",
                {
                  className: `text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`,
                  children: partner.accountabilityNote
                }
              ) })
            ]
          },
          partner.personName
        );
      })
    }
  );
};
export {
  TeamRevealGrid
};
