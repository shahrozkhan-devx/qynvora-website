import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowUp, Mail, X } from "lucide-react";
import { COMPANY_CONTACT, SERVICE_OFFERINGS } from "../data/agencyContent";
import { QynvoraIcon } from "./QynvoraIcon";
const AgencyFooter = ({
  onNavigatePage,
  onCookieSettingsClick
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState("idle");
  const [newsletterFeedback, setNewsletterFeedback] = useState("");
  const [legalModal, setLegalModal] = useState(null);
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsletterStatus("error");
      setNewsletterFeedback("Enter a valid email address.");
      return;
    }
    if (!newsletterConsent) {
      setNewsletterStatus("error");
      setNewsletterFeedback("Please confirm privacy consent before subscribing.");
      return;
    }
    setNewsletterStatus("success");
    setNewsletterFeedback("Subscribed to Qynvora Solutions engineering & AI guides.");
    setNewsletterEmail("");
    setNewsletterConsent(false);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("footer", { className: "bg-[#03091E] text-slate-300 border-t border-white/10", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4 space-y-5", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsx(QynvoraIcon, { variant: "light", className: "w-8 h-8 shrink-0" }),
            /* @__PURE__ */ jsx("span", { className: "font-display text-lg font-bold text-white", children: "Qynvora Solutions" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-400 leading-relaxed max-w-xs", children: "Software engineering and human-led AI automation partner delivering custom products and scalable digital platforms globally." }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3.5 pt-1", children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: `mailto:${COMPANY_CONTACT.email}`,
                className: "inline-flex items-center gap-2 text-xs font-medium text-slate-200 hover:text-[#7DD3FC] transition-colors",
                children: [
                  /* @__PURE__ */ jsx(Mail, { className: "w-4 h-4 text-[#38BDF8] shrink-0" }),
                  /* @__PURE__ */ jsx("span", { children: COMPANY_CONTACT.email })
                ]
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsx(
                "a",
                {
                  href: COMPANY_CONTACT.instagram,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "aria-label": "Qynvora Solutions on Instagram",
                  className: "w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-[#0066FF] hover:border-[#0066FF] text-slate-200 hover:text-white inline-flex items-center justify-center transition-colors",
                  children: /* @__PURE__ */ jsxs("svg", { className: "w-4 h-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                    /* @__PURE__ */ jsx("rect", { x: "2", y: "2", width: "20", height: "20", rx: "5", ry: "5" }),
                    /* @__PURE__ */ jsx("path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" }),
                    /* @__PURE__ */ jsx("line", { x1: "17.5", y1: "6.5", x2: "17.51", y2: "6.5" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsx(
                "a",
                {
                  href: COMPANY_CONTACT.facebook,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "aria-label": "Qynvora Solutions on Facebook",
                  className: "w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-[#0066FF] hover:border-[#0066FF] text-slate-200 hover:text-white inline-flex items-center justify-center transition-colors",
                  children: /* @__PURE__ */ jsx("svg", { className: "w-4 h-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" }) })
                }
              ),
              /* @__PURE__ */ jsx(
                "a",
                {
                  href: COMPANY_CONTACT.x,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "aria-label": "Qynvora Solutions on X",
                  className: "w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-[#0066FF] hover:border-[#0066FF] text-slate-200 hover:text-white inline-flex items-center justify-center transition-colors",
                  children: /* @__PURE__ */ jsx("svg", { className: "w-3.5 h-3.5", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" }) })
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-3", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-white", children: "Services" }),
          /* @__PURE__ */ jsx("ul", { className: "space-y-2.5 text-xs text-slate-400", children: SERVICE_OFFERINGS.map((s) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => onNavigatePage("services", s.id),
              className: "hover:text-white transition-colors text-left",
              children: s.title
            }
          ) }, s.id)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-3", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-white", children: "Company" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-2.5 text-xs text-slate-400", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onNavigatePage("work"), className: "hover:text-white", children: "Work & Case Studies" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onNavigatePage("industries"), className: "hover:text-white", children: "Industries" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onNavigatePage("solutions", "salesforce"), className: "hover:text-white", children: "Salesforce solutions" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onNavigatePage("about"), className: "hover:text-white", children: "About Us" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onNavigatePage("insights"), className: "hover:text-white", children: "Insights & Playbooks" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onNavigatePage("contact"), className: "hover:text-white", children: "Contact Us" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4 space-y-3", children: [
          /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-white", children: "Insights & Engineering Updates" }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-400 leading-relaxed", children: "Receive practical engineering checklists, software scoping frameworks, and AI delivery guides." }),
          /* @__PURE__ */ jsxs("form", { onSubmit: handleNewsletterSubmit, className: "space-y-2.5", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "email",
                  value: newsletterEmail,
                  onChange: (e) => setNewsletterEmail(e.target.value),
                  placeholder: "Enter work email",
                  "aria-label": "Newsletter email",
                  className: "flex-1 min-w-0 px-3.5 py-2.5 text-xs rounded-full bg-white/5 border border-white/15 text-white placeholder:text-slate-500 focus:border-[#0066FF] focus:outline-none"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "submit",
                  className: "px-4 py-2.5 text-xs font-semibold bg-[#0066FF] hover:bg-[#1D7BFF] text-white rounded-full transition-colors whitespace-nowrap shrink-0",
                  children: "Subscribe"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "flex items-start gap-2 text-xs text-slate-400 cursor-pointer", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "checkbox",
                  checked: newsletterConsent,
                  onChange: (e) => setNewsletterConsent(e.target.checked),
                  className: "mt-0.5 rounded border-white/30"
                }
              ),
              /* @__PURE__ */ jsxs("span", { children: [
                "I consent to receive Qynvora Solutions guides under the",
                " ",
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setLegalModal("privacy"),
                    className: "underline hover:text-white",
                    children: "Privacy Policy"
                  }
                ),
                "."
              ] })
            ] }),
            newsletterStatus !== "idle" && /* @__PURE__ */ jsx(
              "p",
              {
                className: `text-xs ${newsletterStatus === "success" ? "text-emerald-400" : "text-amber-400"}`,
                children: newsletterFeedback
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-5", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            "\xA9 ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            " Qynvora Solutions."
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => setLegalModal("privacy"),
              className: "hover:text-white",
              children: "Privacy Notice"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: onCookieSettingsClick,
              className: "hover:text-white",
              children: "Cookie Settings"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => setLegalModal("terms"),
              className: "hover:text-white",
              children: "Terms & Delivery Standards"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
            className: "inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white",
            children: [
              /* @__PURE__ */ jsx("span", { children: "Back to top" }),
              /* @__PURE__ */ jsx(ArrowUp, { className: "w-3.5 h-3.5" })
            ]
          }
        )
      ] })
    ] }) }),
    legalModal && /* @__PURE__ */ jsx(
      "div",
      {
        className: "fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4",
        onClick: () => setLegalModal(null),
        children: /* @__PURE__ */ jsxs(
          "div",
          {
            className: "bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200",
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ jsx("h3", { className: "font-display text-lg font-bold text-[#051336]", children: legalModal === "privacy" ? "Qynvora Solutions Privacy & Data Handling" : "Delivery & Milestone Terms" }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setLegalModal(null),
                    className: "p-2 rounded-lg text-slate-500 hover:bg-slate-100",
                    children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-600 leading-relaxed", children: legalModal === "privacy" ? "Inquiry details submitted through Qynvora Solutions are stored strictly for project scoping and partner follow-up and are never sold or shared with external brokers." : "All software engagements require a written Statement of Work, explicit exclusions, and milestone sign-off (typically 50% advance, 30% staging milestone, 20% final handover). Source code and credentials transfer upon final milestone completion." })
            ]
          }
        )
      }
    )
  ] });
};
export {
  AgencyFooter
};
