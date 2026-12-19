import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Plus } from "lucide-react";
const FaqAccordion = ({ items }) => {
  const [openId, setOpenId] = useState(items[0]?.id || null);
  return /* @__PURE__ */ jsx("div", { className: "divide-y divide-slate-200 border-y border-slate-200", children: items.map((faq, idx) => {
    const isOpen = openId === faq.id;
    return /* @__PURE__ */ jsxs("div", { className: "py-5", children: [
      /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          "aria-expanded": isOpen,
          onClick: () => setOpenId(isOpen ? null : faq.id),
          className: "group w-full flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-baseline gap-4", children: [
              /* @__PURE__ */ jsxs("span", { className: "font-mono-num text-xs font-bold text-[#0066FF]", children: [
                "0",
                idx + 1,
                "."
              ] }),
              /* @__PURE__ */ jsx("span", { className: "font-display text-base sm:text-lg font-semibold text-[#051336] group-hover:text-[#0066FF] transition-colors", children: faq.question })
            ] }),
            /* @__PURE__ */ jsx(
              "span",
              {
                className: `w-8 h-8 rounded-full border inline-flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? "bg-[#0066FF] border-[#0066FF] text-white rotate-45" : "border-slate-300 text-[#051336] group-hover:border-[#0066FF]"}`,
                children: /* @__PURE__ */ jsx(Plus, { className: "w-4 h-4" })
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx("div", { className: `qyn-accordion-body ${isOpen ? "is-open" : ""}`, children: /* @__PURE__ */ jsx("div", { className: "qyn-accordion-inner", children: /* @__PURE__ */ jsx("p", { className: "pt-3.5 pl-8 sm:pl-10 pr-6 text-sm text-slate-600 leading-relaxed", children: faq.answer }) }) })
    ] }, faq.id);
  }) });
};
export {
  FaqAccordion
};
