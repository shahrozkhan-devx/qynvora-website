import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import { INSIGHT_PLAYBOOKS } from "../../data/agencyContent";
import { TechnologyShowcase } from "../TechnologyShowcase";
const InsightsPage = ({
  initialPlaybookId,
  onStartConsultation
}) => {
  const [category, setCategory] = useState("All");
  const [selectedPlaybook, setSelectedPlaybook] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  useEffect(() => {
    if (initialPlaybookId) {
      const found = INSIGHT_PLAYBOOKS.find((p) => p.id === initialPlaybookId);
      if (found) setSelectedPlaybook(found);
    }
  }, [initialPlaybookId]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedPlaybook(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const filtered = category === "All" ? INSIGHT_PLAYBOOKS : INSIGHT_PLAYBOOKS.filter((p) => p.category === category);
  const handleCopyChecklist = async (guide) => {
    const text = [
      guide.title,
      guide.summary,
      ...guide.sections.flatMap((s) => [
        `
${s.heading}`,
        ...s.points.map((pt) => `- ${pt}`)
      ])
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(guide.id);
      window.setTimeout(() => setCopiedId(null), 2500);
    } catch {
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "qyn-page-enter", children: [
    /* @__PURE__ */ jsx("section", { className: "bg-[#03091E] text-white py-16 lg:py-24 qyn-grid-bg", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("p", { className: "qyn-stagger-1 text-xs font-semibold text-[#38BDF8] mb-3", children: "Qynvora Solutions \xB7 Insights & Playbooks" }),
      /* @__PURE__ */ jsx(
        "h1",
        {
          className: "qyn-stagger-2 font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl mb-5 leading-[1.08]",
          style: { textWrap: "balance" },
          children: "Original checklists for software scoping, launch QA, and safe AI."
        }
      ),
      /* @__PURE__ */ jsx("p", { className: "qyn-stagger-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed", children: "Practical frameworks our team uses on client deliveries\u2014openly shared for founders and operations leads." })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10", children: [
        /* @__PURE__ */ jsx("div", { className: "inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-full self-start", children: ["All", "AI & Automation", "Web Development", "Custom Software"].map((cat) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            "aria-pressed": category === cat,
            onClick: () => setCategory(cat),
            className: `px-4 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${category === cat ? "bg-[#051336] text-white shadow-sm" : "text-slate-600 hover:text-[#051336]"}`,
            children: cat
          },
          cat
        )) }),
        /* @__PURE__ */ jsxs("span", { className: "text-xs font-mono-num text-slate-500", children: [
          "Showing ",
          filtered.length,
          " resources"
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: filtered.map((guide, idx) => /* @__PURE__ */ jsxs(
        "article",
        {
          onClick: () => setSelectedPlaybook(guide),
          role: "button",
          tabIndex: 0,
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSelectedPlaybook(guide);
            }
          },
          style: { animationDelay: `${idx * 70}ms` },
          className: "sm-card qyn-page-enter group p-7 flex flex-col justify-between cursor-pointer",
          children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2 mb-5", children: [
                /* @__PURE__ */ jsxs("div", { className: "text-xs text-slate-500", children: [
                  /* @__PURE__ */ jsx("span", { className: "font-semibold text-[#0066FF]", children: guide.category }),
                  " \xB7 ",
                  /* @__PURE__ */ jsx("span", { children: guide.format })
                ] }),
                /* @__PURE__ */ jsx("span", { className: "sm-corner-btn", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" }) })
              ] }),
              /* @__PURE__ */ jsx("h2", { className: "font-display text-lg font-bold text-[#051336] mb-3", children: guide.title }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-600 leading-relaxed mb-6", children: guide.summary })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "pt-4 border-t border-slate-100 text-xs font-semibold text-[#051336] group-hover:text-[#0066FF]", children: guide.actionLabel })
          ]
        },
        guide.id
      )) })
    ] }),
    /* @__PURE__ */ jsx(TechnologyShowcase, { variant: "resources" }),
    selectedPlaybook && /* @__PURE__ */ jsx(
      "div",
      {
        className: "fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4",
        onClick: () => setSelectedPlaybook(null),
        children: /* @__PURE__ */ jsxs(
          "div",
          {
            className: "bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 qyn-menu-reveal",
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-4 mb-5", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("div", { className: "text-xs text-slate-500 mb-1", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-semibold text-[#0066FF]", children: selectedPlaybook.category }),
                    " \xB7 ",
                    selectedPlaybook.format
                  ] }),
                  /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl font-bold text-[#051336]", children: selectedPlaybook.title })
                ] }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Close playbook",
                    onClick: () => setSelectedPlaybook(null),
                    className: "p-2 rounded-full text-slate-500 hover:bg-slate-100",
                    children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-600 leading-relaxed mb-6", children: selectedPlaybook.summary }),
              /* @__PURE__ */ jsx("div", { className: "space-y-5 mb-6", children: selectedPlaybook.sections.map((sec) => /* @__PURE__ */ jsxs("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200", children: [
                /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-[#051336] mb-2.5", children: sec.heading }),
                /* @__PURE__ */ jsx("ul", { className: "space-y-2 text-xs text-slate-700 leading-relaxed", children: sec.points.map((pt) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ jsx(Check, { className: "w-3.5 h-3.5 text-[#0066FF] shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsx("span", { children: pt })
                ] }, pt)) })
              ] }, sec.heading)) }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200", children: [
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => void handleCopyChecklist(selectedPlaybook),
                    className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-300 rounded-full hover:bg-slate-50",
                    children: [
                      /* @__PURE__ */ jsx(Copy, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ jsx("span", { children: copiedId === selectedPlaybook.id ? "Copied to clipboard" : "Copy checklist" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setSelectedPlaybook(null);
                      onStartConsultation();
                    },
                    className: "px-5 py-2.5 text-xs font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-full",
                    children: "Book 30-Min Session"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
};
export {
  InsightsPage
};
