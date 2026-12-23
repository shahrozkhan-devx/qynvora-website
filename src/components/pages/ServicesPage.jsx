import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, CircleCheck, Code2, Database, Workflow } from "lucide-react";
import { CLIENT_PROJECTS, SERVICE_OFFERINGS } from "../../data/agencyContent";
import {
  SERVICE_LANDING_PAGES,
  SERVICE_NAV_ITEMS,
  SERVICE_PAGE_ALIASES
} from "../../data/servicePageContent";
import { useScrollReveal } from "../../lib/useScrollReveal";
import { LiquidButton } from "../vengence/LiquidButton";
import { LogoSlider } from "../vengence/LogoSlider";
import { ServiceLandingPage } from "./ServiceLandingPage";
const ServicesPage = ({
  initialServiceId,
  onStartConsultation,
  onNavigateToService
}) => {
  const [selectedId, setSelectedId] = useState(
    initialServiceId || SERVICE_OFFERINGS[0].id
  );
  const registerReveal = useScrollReveal(`services-${selectedId}`);
  useEffect(() => {
    if (initialServiceId && (SERVICE_OFFERINGS.some((s) => s.id === initialServiceId) || SERVICE_LANDING_PAGES[SERVICE_PAGE_ALIASES[initialServiceId] || initialServiceId])) {
      setSelectedId(initialServiceId);
    }
  }, [initialServiceId]);
  const detailId = initialServiceId ? SERVICE_PAGE_ALIASES[initialServiceId] || initialServiceId : "";
  const detailPage = SERVICE_LANDING_PAGES[detailId];
  if (detailPage) {
    return /* @__PURE__ */ jsx(
      ServiceLandingPage,
      {
        content: detailPage,
        onStartConsultation
      }
    );
  }
  const active = SERVICE_OFFERINGS.find((s) => s.id === selectedId) || SERVICE_OFFERINGS[0];
  const challengeCards = [
    {
      icon: /* @__PURE__ */ jsx(Workflow, { className: "w-4 h-4" }),
      title: "Workflows outgrow generic tools",
      description: "Rigid software can force teams to change processes that already work."
    },
    {
      icon: /* @__PURE__ */ jsx(Database, { className: "w-4 h-4" }),
      title: "Information gets fragmented",
      description: "Separate spreadsheets and systems make a clear operational picture harder to maintain."
    },
    {
      icon: /* @__PURE__ */ jsx(Code2, { className: "w-4 h-4" }),
      title: "Manual handoffs slow delivery",
      description: "Repeated entry and unclear ownership leave teams with more coordination work."
    },
    {
      icon: /* @__PURE__ */ jsx(CircleCheck, { className: "w-4 h-4" }),
      title: "Changes need safer paths",
      description: "Growing products need reviewable releases, testing, and maintainable foundations."
    }
  ];
  const deliverySteps = [
    {
      icon: /* @__PURE__ */ jsx(Workflow, { className: "w-4 h-4" }),
      title: "Map the real need",
      description: "Align on business goals, users, constraints, and what a successful result looks like."
    },
    {
      icon: /* @__PURE__ */ jsx(Database, { className: "w-4 h-4" }),
      title: "Plan the system",
      description: "Agree on the architecture, data boundaries, integrations, and delivery milestones."
    },
    {
      icon: /* @__PURE__ */ jsx(Code2, { className: "w-4 h-4" }),
      title: "Build and review",
      description: "Deliver in visible increments, verify key workflows, and incorporate feedback."
    },
    {
      icon: /* @__PURE__ */ jsx(CircleCheck, { className: "w-4 h-4" }),
      title: "Launch with confidence",
      description: "Prepare the release, share the source, and clarify ongoing support options."
    }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "services-page qyn-page-enter", children: [
    /* @__PURE__ */ jsx("section", { className: "services-hero bg-[#03091E] text-white qyn-grid-bg", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-6", children: [
        /* @__PURE__ */ jsx("p", { className: "qyn-stagger-1 text-xs font-semibold tracking-[0.15em] uppercase text-[#38BDF8] mb-4", children: "Software engineering \xB7 Qynvora Solutions" }),
        /* @__PURE__ */ jsx(
          "h1",
          {
            className: "qyn-stagger-2 font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight max-w-2xl mb-5 leading-[1.06]",
            style: { textWrap: "balance" },
            children: "Software that fits the way your business works."
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "qyn-stagger-3 text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed mb-7", children: "From customer-facing platforms to internal tools, we turn real operational needs into secure, maintainable software\u2014with a clear scope and a team accountable through launch." }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
          /* @__PURE__ */ jsxs(
            LiquidButton,
            {
              variant: "primary",
              size: "md",
              onClick: () => onStartConsultation(active.title),
              children: [
                /* @__PURE__ */ jsx("span", { children: "Book a consultation" }),
                /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "#service-catalog",
              onClick: (event) => {
                event.preventDefault();
                document.getElementById("service-catalog")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
                });
              },
              className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/10",
              children: [
                "Explore services",
                /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-6", children: /* @__PURE__ */ jsxs("div", { className: "services-hero-console", children: [
        /* @__PURE__ */ jsxs("div", { className: "services-console-topbar", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsx("span", {}),
            /* @__PURE__ */ jsx("span", {}),
            /* @__PURE__ */ jsx("span", {})
          ] }),
          /* @__PURE__ */ jsx("span", { children: "QYNVORA / DELIVERY OVERVIEW" }),
          /* @__PURE__ */ jsxs("span", { className: "services-console-live", children: [
            /* @__PURE__ */ jsx("i", {}),
            " Live scope"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "services-console-body", children: [
          /* @__PURE__ */ jsxs("div", { className: "services-console-sidebar", children: [
            /* @__PURE__ */ jsx("span", { className: "is-current", children: "Overview" }),
            /* @__PURE__ */ jsx("span", { children: "Architecture" }),
            /* @__PURE__ */ jsx("span", { children: "Integrations" }),
            /* @__PURE__ */ jsx("span", { children: "Quality checks" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "services-console-main", children: [
            /* @__PURE__ */ jsxs("div", { className: "services-console-heading", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("span", { children: "ACTIVE ENGAGEMENT" }),
                /* @__PURE__ */ jsx("h2", { children: active.title })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "services-console-index", children: active.number })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "services-console-flow", children: ["Understand", "Design", "Build", "Handover"].map((step, index) => /* @__PURE__ */ jsxs("div", { className: index === 0 ? "is-active" : "", children: [
              /* @__PURE__ */ jsx("span", { children: index < 2 ? /* @__PURE__ */ jsx(Check, { className: "w-3.5 h-3.5" }) : `0${index + 1}` }),
              /* @__PURE__ */ jsx("span", { children: step })
            ] }, step)) }),
            /* @__PURE__ */ jsxs("div", { className: "services-console-snippet", "aria-hidden": "true", children: [
              /* @__PURE__ */ jsx("span", { children: "01" }),
              " ",
              /* @__PURE__ */ jsx("b", { children: "scope" }),
              " = definedRequirements()",
              /* @__PURE__ */ jsx("br", {}),
              /* @__PURE__ */ jsx("span", { children: "02" }),
              " ",
              /* @__PURE__ */ jsx("b", { children: "build" }),
              " = reviewedMilestones()",
              /* @__PURE__ */ jsx("br", {}),
              /* @__PURE__ */ jsx("span", { children: "03" }),
              " ",
              /* @__PURE__ */ jsx("b", { children: "release" }),
              " = verifiedHandover()"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "services-console-footer", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("i", {}),
            " Scope documented"
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("i", {}),
            " Client review points"
          ] }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("i", {}),
            " Source handover"
          ] })
        ] })
      ] }) })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { className: "services-proof-strip", "aria-label": "Delivery commitments", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("strong", { children: "04" }),
        /* @__PURE__ */ jsx("span", { children: "Engineering service divisions" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("strong", { children: "50 / 30 / 20" }),
        /* @__PURE__ */ jsx("span", { children: "Milestone-based billing plan" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("strong", { children: "01:01" }),
        /* @__PURE__ */ jsx("span", { children: "Direct partner ownership" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "services-client-band", "aria-labelledby": "services-client-title", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-9 sm:pt-11", children: [
        /* @__PURE__ */ jsx("p", { className: "text-[10px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#078b84] mb-2", children: "Selected clients" }),
        /* @__PURE__ */ jsx("h2", { id: "services-client-title", className: "font-display text-xl sm:text-2xl font-bold text-[#051336]", children: "Work grounded in real businesses" })
      ] }),
      /* @__PURE__ */ jsx(
        LogoSlider,
        {
          variant: "light",
          speed: 48,
          logos: CLIENT_PROJECTS.map((project) => ({
            src: project.logoUrl,
            alt: project.title
          }))
        }
      )
    ] }),
    /* @__PURE__ */ jsx("section", { className: "services-challenges-section", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16", children: /* @__PURE__ */ jsxs("div", { className: "services-challenges-panel", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-3xl mb-7 sm:mb-9", children: [
        /* @__PURE__ */ jsx("p", { className: "services-section-kicker", children: "The engineering challenge" }),
        /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#051336] mb-3", children: "When your tools stop fitting the work." }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-600 leading-relaxed", children: "Growth brings new workflows, integrations, and expectations. The right software should reduce friction without adding unnecessary complexity." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: challengeCards.map((card, index) => /* @__PURE__ */ jsxs("article", { className: "services-challenge-card", children: [
        /* @__PURE__ */ jsx("div", { className: "services-challenge-icon", children: card.icon }),
        /* @__PURE__ */ jsxs("span", { className: "services-challenge-index", children: [
          "0",
          index + 1
        ] }),
        /* @__PURE__ */ jsx("h3", { children: card.title }),
        /* @__PURE__ */ jsx("p", { children: card.description })
      ] }, card.title)) })
    ] }) }) }),
    /* @__PURE__ */ jsxs("section", { id: "service-catalog", className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 scroll-mt-24", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-2xl mb-9 sm:mb-12", children: [
        /* @__PURE__ */ jsx("p", { className: "services-section-kicker", children: "What we build" }),
        /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#051336] mb-3", children: "Software services for your next stage." }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-600 leading-relaxed", children: "Choose a starting point. We\u2019ll shape the scope around your users, current systems, and delivery goals." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: SERVICE_NAV_ITEMS.map((service, index) => /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: () => onNavigateToService(service.id),
          className: "services-catalog-card text-left",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-8", children: [
              /* @__PURE__ */ jsx("span", { className: "services-card-number", children: String(index + 1).padStart(2, "0") }),
              /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" })
            ] }),
            /* @__PURE__ */ jsx("h3", { children: service.title }),
            /* @__PURE__ */ jsx("p", { children: service.description }),
            /* @__PURE__ */ jsx("span", { className: "services-card-link", children: "View service details" })
          ]
        },
        service.id
      )) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20", children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          role: "tablist",
          "aria-label": "Service divisions",
          className: "inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-full mb-12",
          children: SERVICE_OFFERINGS.map((service) => /* @__PURE__ */ jsxs(
            "button",
            {
              role: "tab",
              type: "button",
              "aria-selected": selectedId === service.id,
              onClick: () => setSelectedId(service.id),
              className: `px-4 py-2 text-xs font-semibold rounded-full transition-all whitespace-nowrap shrink-0 ${selectedId === service.id ? "bg-[#051336] text-white shadow-sm" : "text-slate-600 hover:text-[#051336]"}`,
              children: [
                service.number,
                " ",
                service.title
              ]
            },
            service.id
          ))
        }
      ),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: "qyn-page-enter grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7 space-y-6", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsxs("div", { className: "text-xs font-mono-num font-semibold text-[#0066FF] mb-1", children: [
                  active.number,
                  " Service Specification"
                ] }),
                /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl font-bold text-[#051336] mb-3", children: active.title }),
                /* @__PURE__ */ jsx("p", { className: "text-base text-slate-600 leading-relaxed", children: active.outcome })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxs("div", { className: "sm-card p-6", children: [
                  /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-slate-400 mb-2", children: "The Problem" }),
                  /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-700 leading-relaxed", children: active.problem })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "sm-card p-6", children: [
                  /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#0066FF] mb-2", children: "Our Approach" }),
                  /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-700 leading-relaxed", children: active.approach })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "sm-card p-7", children: [
                /* @__PURE__ */ jsx("h3", { className: "font-display text-base font-bold text-[#051336] mb-4", children: "Core Deliverables & Handover" }),
                /* @__PURE__ */ jsx("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: active.deliverables.map((item) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2 text-xs text-slate-700", children: [
                  /* @__PURE__ */ jsx(Check, { className: "w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsx("span", { children: item })
                ] }, item)) })
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "lg:col-span-5", children: /* @__PURE__ */ jsxs("div", { className: "rounded-3xl bg-[#03091E] text-white p-7 sm:p-8 space-y-5 border border-slate-800 qyn-grid-bg", children: [
              /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#38BDF8]", children: "Indicative Starting Ranges" }),
              /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4 pb-5 border-b border-white/10", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-400", children: "Pakistan (PKR)" }),
                  /* @__PURE__ */ jsx("div", { className: "font-mono-num text-base font-bold text-white mt-0.5", children: active.pricingPKR })
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("div", { className: "text-xs text-slate-400", children: "International (USD)" }),
                  /* @__PURE__ */ jsx("div", { className: "font-mono-num text-base font-bold text-white mt-0.5", children: active.pricingUSD })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#7DD3FC] mb-2", children: "When this is a fit" }),
                /* @__PURE__ */ jsx("ul", { className: "space-y-1.5 text-xs text-slate-300", children: active.fitCriteria.map((c) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ jsx(Check, { className: "w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsx("span", { children: c })
                ] }, c)) })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#7DD3FC] mb-2", children: "What we need from you" }),
                /* @__PURE__ */ jsx("ul", { className: "space-y-1.5 text-xs text-slate-300", children: active.clientNeeds.map((n) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ jsx(Check, { className: "w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsx("span", { children: n })
                ] }, n)) })
              ] }),
              /* @__PURE__ */ jsxs(
                LiquidButton,
                {
                  variant: "primary",
                  size: "md",
                  onClick: () => onStartConsultation(active.title),
                  className: "w-full",
                  children: [
                    /* @__PURE__ */ jsxs("span", { children: [
                      "Discuss ",
                      active.title
                    ] }),
                    /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 qyn-arrow" })
                  ]
                }
              )
            ] }) })
          ]
        },
        active.id
      ),
      /* @__PURE__ */ jsxs("section", { className: "services-projects-section mb-16", "aria-labelledby": "services-projects-title", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7", children: [
          /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
            /* @__PURE__ */ jsx("p", { className: "services-section-kicker", children: "Selected client projects" }),
            /* @__PURE__ */ jsx("h2", { id: "services-projects-title", className: "font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#051336]", children: "Software in practice." })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "text-xs text-slate-500", children: "Selected client work" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "services-project-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: CLIENT_PROJECTS.map((project, index) => /* @__PURE__ */ jsxs("article", { className: "services-project-card", children: [
          /* @__PURE__ */ jsxs("div", { className: `services-project-logo client-project-art-${index + 1}`, children: [
            project.imageUrl && /* @__PURE__ */ jsx("img", { src: project.imageUrl, alt: "", "aria-hidden": "true", loading: "lazy", className: "services-project-preview" }),
            /* @__PURE__ */ jsx("img", { src: project.logoUrl, alt: `${project.title} logo`, loading: "lazy", className: "services-project-logo-mark" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
            /* @__PURE__ */ jsx("span", { children: project.industry }),
            /* @__PURE__ */ jsx("h3", { children: project.title }),
            /* @__PURE__ */ jsx("p", { children: project.deliverable })
          ] })
        ] }, project.id)) })
      ] }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          ref: registerReveal(0),
          className: "qyn-reveal border border-slate-200 rounded-2xl overflow-hidden bg-white",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "p-6 border-b border-slate-200", children: [
              /* @__PURE__ */ jsx("h3", { className: "font-display text-lg font-bold text-[#051336]", children: "Indicative Starting Ranges Across All Divisions" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500 mt-1", children: "Final quotes depend on written Statement of Work, integrations, and timeline." })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-left border-collapse text-xs", children: [
              /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { className: "bg-slate-50 border-b border-slate-200 text-slate-500", children: [
                /* @__PURE__ */ jsx("th", { className: "py-3 px-5 font-semibold", children: "Service Division" }),
                /* @__PURE__ */ jsx("th", { className: "py-3 px-5 font-semibold", children: "Pakistan (PKR)" }),
                /* @__PURE__ */ jsx("th", { className: "py-3 px-5 font-semibold", children: "International (USD)" }),
                /* @__PURE__ */ jsx("th", { className: "py-3 px-5 font-semibold text-right", children: "Next Step" })
              ] }) }),
              /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-slate-100", children: SERVICE_OFFERINGS.map((s) => /* @__PURE__ */ jsxs("tr", { className: "hover:bg-slate-50/70", children: [
                /* @__PURE__ */ jsxs("td", { className: "py-3.5 px-5 font-semibold text-[#051336]", children: [
                  s.number,
                  " ",
                  s.title
                ] }),
                /* @__PURE__ */ jsx("td", { className: "py-3.5 px-5 font-mono-num", children: s.pricingPKR }),
                /* @__PURE__ */ jsx("td", { className: "py-3.5 px-5 font-mono-num", children: s.pricingUSD }),
                /* @__PURE__ */ jsx("td", { className: "py-3.5 px-5 text-right", children: /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => onStartConsultation(s.title),
                    className: "text-xs font-semibold text-[#0066FF] hover:underline",
                    children: "Request quote"
                  }
                ) })
              ] }, s.id)) })
            ] }) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx("section", { className: "services-process-section", "aria-labelledby": "services-process-title", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-3xl mb-10 sm:mb-14", children: [
        /* @__PURE__ */ jsx("p", { className: "services-section-kicker", children: "A clear delivery path" }),
        /* @__PURE__ */ jsx("h2", { id: "services-process-title", className: "font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#051336] mb-3", children: "Thoughtful from first brief to handover." }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-600 leading-relaxed", children: "A practical sequence keeps decisions visible, scope grounded, and progress easy to review." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "services-process-rail", children: [
        /* @__PURE__ */ jsx("svg", { viewBox: "0 0 1200 170", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M0 118 C120 118 160 32 300 34 S460 130 600 130 S760 34 900 38 S1060 100 1200 78" }) }),
        /* @__PURE__ */ jsx("div", { className: "services-process-grid", children: deliverySteps.map((step, index) => /* @__PURE__ */ jsxs("article", { className: `services-process-step services-process-step-${index + 1}`, children: [
          /* @__PURE__ */ jsx("span", { className: "services-process-node", children: step.icon }),
          /* @__PURE__ */ jsxs("span", { className: "services-process-index", children: [
            "0",
            index + 1
          ] }),
          /* @__PURE__ */ jsx("h3", { children: step.title }),
          /* @__PURE__ */ jsx("p", { children: step.description })
        ] }, step.title)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "services-final-cta", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16", children: /* @__PURE__ */ jsxs("div", { className: "services-final-cta-panel", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "services-section-kicker", children: "Start with a real workflow" }),
        /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl sm:text-3xl font-bold text-white mb-3", children: "Let\u2019s find the right next step for your software." }),
        /* @__PURE__ */ jsx("p", { className: "max-w-2xl text-sm text-slate-300 leading-relaxed", children: "Share the outcome you\u2019re working toward. We\u2019ll discuss the constraints, outline a sensible scope, and help you decide what to build first." })
      ] }),
      /* @__PURE__ */ jsxs(
        LiquidButton,
        {
          variant: "primary",
          size: "lg",
          onClick: () => onStartConsultation(active.title),
          children: [
            /* @__PURE__ */ jsx("span", { children: "Book a consultation" }),
            /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" })
          ]
        }
      )
    ] }) }) })
  ] });
};
export {
  ServicesPage
};
