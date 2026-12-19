import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { COMPANY_CONTACT } from "../../data/agencyContent";
import { FIELD_LIMITS } from "../../data/formLimits";
const ContactPage = ({
  initialService,
  initialMarket
}) => {
  const submissionInProgress = useRef(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [market, setMarket] = useState(initialMarket || "Pakistan");
  const [serviceArea, setServiceArea] = useState(
    initialService || "Web Development"
  );
  const [budgetRange, setBudgetRange] = useState(
    (initialMarket || "Pakistan") === "Pakistan" ? "PKR 30,000 \u2013 70,000" : "USD 500 \u2013 1,200"
  );
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [submittedId, setSubmittedId] = useState(null);
  const [confirmationEmailSent, setConfirmationEmailSent] = useState(false);
  useEffect(() => {
    if (initialService) setServiceArea(initialService);
    if (initialMarket) {
      setMarket(initialMarket);
      setBudgetRange(
        initialMarket === "Pakistan" ? "PKR 30,000 \u2013 70,000" : "USD 500 \u2013 1,200"
      );
    }
  }, [initialService, initialMarket]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submissionInProgress.current) return;
    setError(null);
    if (!e.currentTarget.checkValidity()) {
      setError("Please complete all required fields correctly.");
      e.currentTarget.querySelector(":invalid")?.focus();
      return;
    }
    const cleanName = name.trim().slice(0, FIELD_LIMITS.inquiryNameMax);
    const cleanEmail = email.trim().slice(0, FIELD_LIMITS.emailMax);
    const cleanCompany = company.trim().slice(0, FIELD_LIMITS.inquiryCompanyMax);
    const cleanBudget = budgetRange.trim().slice(0, FIELD_LIMITS.inquiryBudgetMax);
    const cleanMessage = message.trim().slice(0, FIELD_LIMITS.inquiryMessageMax);
    if (cleanName.length < FIELD_LIMITS.inquiryNameMin) {
      setError("Please complete all required fields correctly.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Please complete all required fields correctly.");
      return;
    }
    if (cleanMessage.length < FIELD_LIMITS.inquiryMessageMin) {
      setError("Please complete all required fields correctly.");
      return;
    }
    submissionInProgress.current = true;
    setSubmitting(true);
    try {
      const payload = {
        name: cleanName,
        email: cleanEmail,
        market,
        serviceArea,
        budgetRange: cleanBudget,
        message: cleanMessage,
        company: cleanCompany || void 0,
        website: String(new FormData(e.currentTarget).get("website") || "")
      };
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          response.status === 400
            ? "validation"
            : typeof result.error === "string"
              ? result.error
              : "request"
        );
      }
      if (typeof result.id !== "string" || result.id.length === 0) {
        throw new Error("request");
      }
      setSubmittedId(result.id);
      setConfirmationEmailSent(result.confirmationEmailSent === true);
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch (err) {
      if (err instanceof Error && err.message === "validation") {
        setError("Please complete all required fields correctly.");
      } else {
        const feedback = err instanceof TypeError
          ? "Network connection issue. Please check your internet connection and try again."
          : err instanceof Error && err.message !== "request"
            ? err.message
            : "Unable to submit your inquiry. Please try again.";
        setError(feedback);
      }
    } finally {
      submissionInProgress.current = false;
      setSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "qyn-page-enter", children: [
    /* @__PURE__ */ jsx("section", { className: "bg-[#03091E] text-white py-16 lg:py-24 qyn-grid-bg", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("p", { className: "qyn-stagger-1 text-xs font-semibold text-[#38BDF8] mb-3", children: "Qynvora Solutions \xB7 Book Consultation" }),
      /* @__PURE__ */ jsx(
        "h1",
        {
          className: "qyn-stagger-2 font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl mb-5 leading-[1.08]",
          style: { textWrap: "balance" },
          children: "Schedule a 30-minute discovery session."
        }
      ),
      /* @__PURE__ */ jsx("p", { className: "qyn-stagger-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed", children: "Your request goes straight into our founding partner pipeline so Business Development and our Technical Lead can prepare a written scope." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-12 items-start", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-5 space-y-6", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl font-bold text-[#051336]", children: "What happens after you submit" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-700", children: [
          /* @__PURE__ */ jsxs("div", { className: "sm-card p-6", children: [
            /* @__PURE__ */ jsx("div", { className: "font-mono-num text-xs font-bold text-[#0066FF] mb-1", children: "01" }),
            /* @__PURE__ */ jsx("div", { className: "font-semibold text-[#051336]", children: "Discovery Call" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 mt-1 leading-relaxed", children: "30 minutes to clarify business objectives, user roles, and integration constraints." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "sm-card p-6", children: [
            /* @__PURE__ */ jsx("div", { className: "font-mono-num text-xs font-bold text-[#0066FF] mb-1", children: "02" }),
            /* @__PURE__ */ jsx("div", { className: "font-semibold text-[#051336]", children: "Written Scope & Quotation" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 mt-1 leading-relaxed", children: "Clear deliverables, exclusions, and PKR or USD 50/30/20 milestone plan." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "sm-card p-6", children: [
            /* @__PURE__ */ jsx("div", { className: "font-mono-num text-xs font-bold text-[#0066FF] mb-1", children: "03" }),
            /* @__PURE__ */ jsx("div", { className: "font-semibold text-[#051336]", children: "Weekly Milestone Reviews" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 mt-1 leading-relaxed", children: "Live staging previews and Playwright checks before final code handover." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "sm-card p-6 space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#0066FF] mb-1", children: "Direct Email & Official Channels" }),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: `mailto:${COMPANY_CONTACT.email}`,
                className: "inline-flex items-center gap-2 text-sm font-bold text-[#051336] hover:text-[#0066FF] transition-colors break-all",
                children: [
                  /* @__PURE__ */ jsx(Mail, { className: "w-4 h-4 text-[#0066FF] shrink-0" }),
                  /* @__PURE__ */ jsx("span", { children: COMPANY_CONTACT.email })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5", children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: COMPANY_CONTACT.instagram,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-[#0066FF]/40 hover:bg-[#F4F7FB] text-xs font-semibold text-[#051336] transition-colors",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Instagram" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 text-[#0066FF]" })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: COMPANY_CONTACT.facebook,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-[#0066FF]/40 hover:bg-[#F4F7FB] text-xs font-semibold text-[#051336] transition-colors",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Facebook" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 text-[#0066FF]" })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: COMPANY_CONTACT.x,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-[#0066FF]/40 hover:bg-[#F4F7FB] text-xs font-semibold text-[#051336] transition-colors",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "X (Twitter)" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 text-[#0066FF]" })
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-9 shadow-sm", children: submittedId ? /* @__PURE__ */ jsxs("div", { className: "py-10 text-center max-w-md mx-auto", role: "status", "aria-live": "polite", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsx(CheckCircle2, { className: "w-6 h-6" }) }),
        /* @__PURE__ */ jsx("h3", { className: "font-display text-xl font-bold text-[#051336] mb-2", children: "Discovery request sent" }),
        /* @__PURE__ */ jsxs("p", { className: "text-sm text-slate-600 leading-relaxed mb-6", children: [
          "Reference",
          " ",
          /* @__PURE__ */ jsx("span", { className: "font-mono-num text-[#051336] font-semibold", children: submittedId }),
          " ",
          "was delivered to the Qynvora team. We will follow up within one business day.",
          /* @__PURE__ */ jsx("span", {
            className: "block mt-3",
            children: confirmationEmailSent
              ? "A confirmation email has been sent. Please check your inbox and spam folder."
              : "Your inquiry reached our team, but we could not send a confirmation email. Please check the email address or contact us directly."
          })
        ] }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            onClick: () => setSubmittedId(null),
            className: "px-5 py-2.5 text-xs font-semibold text-[#0066FF] border border-[#0066FF]/30 rounded-full hover:bg-[#0066FF]/5",
            children: "Submit another inquiry"
          }
        )
      ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            "aria-hidden": "true",
            autoComplete: "off",
            className: "absolute -left-[10000px]",
            name: "website",
            tabIndex: -1,
            type: "text"
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "c-name", className: "block text-xs font-semibold text-slate-700 mb-1.5", children: "Full Name *" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                id: "c-name",
                type: "text",
                required: true,
                maxLength: FIELD_LIMITS.inquiryNameMax,
                value: name,
                onChange: (e) => setName(e.target.value),
                placeholder: "Ali Raza / Sarah Jenkins",
                className: "w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "c-email", className: "block text-xs font-semibold text-slate-700 mb-1.5", children: "Work Email *" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                id: "c-email",
                type: "email",
                required: true,
                maxLength: FIELD_LIMITS.emailMax,
                value: email,
                onChange: (e) => setEmail(e.target.value),
                placeholder: "you@company.com",
                className: "w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "c-company", className: "block text-xs font-semibold text-slate-700 mb-1.5", children: "Company / Organization" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                id: "c-company",
                type: "text",
                maxLength: FIELD_LIMITS.inquiryCompanyMax,
                value: company,
                onChange: (e) => setCompany(e.target.value),
                placeholder: "Optional",
                className: "w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "c-market", className: "block text-xs font-semibold text-slate-700 mb-1.5", children: "Market Region *" }),
            /* @__PURE__ */ jsxs(
              "select",
              {
                id: "c-market",
                value: market,
                onChange: (e) => {
                  const r = e.target.value;
                  setMarket(r);
                  setBudgetRange(
                    r === "Pakistan" ? "PKR 30,000 \u2013 70,000" : "USD 500 \u2013 1,200"
                  );
                },
                className: "w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20",
                children: [
                  /* @__PURE__ */ jsx("option", { value: "Pakistan", children: "Pakistan (PKR)" }),
                  /* @__PURE__ */ jsx("option", { value: "International", children: "International (USD)" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "c-service", className: "block text-xs font-semibold text-slate-700 mb-1.5", children: "Service Division *" }),
            /* @__PURE__ */ jsxs(
              "select",
              {
                id: "c-service",
                value: serviceArea,
                onChange: (e) => setServiceArea(e.target.value),
                className: "w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20",
                children: [
                  /* @__PURE__ */ jsx("option", { value: "Web Development", children: "Web Development" }),
                  /* @__PURE__ */ jsx("option", { value: "Custom Software", children: "Custom Software" }),
                  /* @__PURE__ */ jsx("option", { value: "AI & Automation", children: "AI & Automation" }),
                  /* @__PURE__ */ jsx("option", { value: "Integration & Customization", children: "Integration & Customization" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "c-budget", className: "block text-xs font-semibold text-slate-700 mb-1.5", children: "Estimated Budget Range *" }),
            /* @__PURE__ */ jsx(
              "select",
              {
                id: "c-budget",
                value: budgetRange,
                onChange: (e) => setBudgetRange(e.target.value),
                className: "w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20",
                children: market === "Pakistan" ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("option", { value: "PKR 15,000 \u2013 30,000", children: "PKR 15,000 \u2013 30,000 (Landing Page)" }),
                  /* @__PURE__ */ jsx("option", { value: "PKR 30,000 \u2013 70,000", children: "PKR 30,000 \u2013 70,000 (Business Site)" }),
                  /* @__PURE__ */ jsx("option", { value: "PKR 60,000 \u2013 150,000", children: "PKR 60,000 \u2013 150,000 (E-Commerce)" }),
                  /* @__PURE__ */ jsx("option", { value: "PKR 100,000+", children: "PKR 100,000+ (Custom Software)" }),
                  /* @__PURE__ */ jsx("option", { value: "PKR 40,000+", children: "PKR 40,000+ (AI Automation)" })
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("option", { value: "USD 100 \u2013 250", children: "USD 100 \u2013 250 (Landing Page)" }),
                  /* @__PURE__ */ jsx("option", { value: "USD 250 \u2013 600", children: "USD 250 \u2013 600 (Business Site)" }),
                  /* @__PURE__ */ jsx("option", { value: "USD 500 \u2013 1,200", children: "USD 500 \u2013 1,200 (E-Commerce)" }),
                  /* @__PURE__ */ jsx("option", { value: "USD 1,000+", children: "USD 1,000+ (Custom Software)" }),
                  /* @__PURE__ */ jsx("option", { value: "USD 300+", children: "USD 300+ (AI Automation)" })
                ] })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { htmlFor: "c-msg", className: "block text-xs font-semibold text-slate-700 mb-1.5", children: "Project Summary & Goals *" }),
          /* @__PURE__ */ jsx(
            "textarea",
            {
              id: "c-msg",
              rows: 4,
              required: true,
              maxLength: FIELD_LIMITS.inquiryMessageMax,
              value: message,
              onChange: (e) => setMessage(e.target.value),
              placeholder: "Tell us about your project, required roles, or workflow automation goals...",
              className: "w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20"
            }
          )
        ] }),
        error && /* @__PURE__ */ jsx(
          "div",
          {
            role: "alert",
            className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium",
            children: error
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: "Your inquiry is sent securely to our team by the website backend." }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "submit",
              disabled: submitting,
              className: "group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#1D7BFF] disabled:opacity-60 rounded-full transition-colors whitespace-nowrap shrink-0",
              children: [
                /* @__PURE__ */ jsx("span", { children: submitting ? "Submitting..." : "Request 30-Min Session" }),
                submitting
                  ? /* @__PURE__ */ jsx(Loader2, { className: "w-4 h-4 qyn-toast-spinner", "aria-hidden": "true" })
                  : /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 qyn-arrow", "aria-hidden": "true" })
              ]
            }
          )
        ] })
      ] }) })
    ] }) })
  ] });
};
export {
  ContactPage
};
