import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Pause,
  Play
} from "lucide-react";
import {
  CLIENT_PROJECTS,
  DEMO_PROJECTS,
  FAQ_ITEMS,
  FOUNDING_PARTNERS,
  INSIGHT_PLAYBOOKS,
  PROOF_CAROUSEL_SLIDES,
  SERVICE_OFFERINGS,
  TARGET_INDUSTRIES
} from "../../data/agencyContent";
import { useScrollReveal } from "../../lib/useScrollReveal";
import { AnimatedTooltip } from "../vengence/AnimatedTooltip";
import { FaqAccordion } from "../vengence/FaqAccordion";
import { FlipText } from "../vengence/FlipText";
import { LiquidButton } from "../vengence/LiquidButton";
import { MorphText } from "../vengence/MorphText";
import { PerspectiveCarousel } from "../vengence/PerspectiveCarousel";
import { StatsCounter } from "../vengence/StatsCounter";
import { TeamRevealGrid } from "../vengence/TeamRevealGrid";
import { WhyUsBento } from "../vengence/WhyUsBento";
import { TechnologyShowcase } from "../TechnologyShowcase";
import homeHeroStudio from "../../assets/images/hero_qynvora_architecture_1797499195925.jpg";
import homeHeroSystems from "../../assets/images/demo_ai_automation_1797499196480.jpg";
const HOME_HERO_SLIDES = [homeHeroSystems, homeHeroStudio];
const HomePage = ({
  onNavigatePage,
  onStartConsultation
}) => {
  const registerReveal = useScrollReveal("home");
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [spotlightServiceIdx, setSpotlightServiceIdx] = useState(0);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % PROOF_CAROUSEL_SLIDES.length);
    }, 6e3);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);
  const spotlightService = SERVICE_OFFERINGS[spotlightServiceIdx] || SERVICE_OFFERINGS[0];
  const leadershipTooltips = FOUNDING_PARTNERS.map((p) => ({
    id: p.personName,
    name: p.personName,
    role: p.roleTitle,
    initials: p.initials
  }));
  return /* @__PURE__ */ jsxs("div", { className: "home-page qyn-page-enter", children: [
    /* @__PURE__ */ jsxs("section", { className: "home-hero-section relative bg-[#03091E] text-white overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "home-hero-backdrop absolute inset-0 pointer-events-none", children: [
        HOME_HERO_SLIDES.map((image, index) => /* @__PURE__ */ jsx(
          "img",
          {
            src: image,
            alt: "",
            "aria-hidden": "true",
            className: `home-hero-background ${heroSlideIndex === index ? "is-active" : ""}`
          },
          image
        )),
        /* @__PURE__ */ jsx("div", { className: "home-hero-overlay" }),
        /* @__PURE__ */ jsx("div", { className: "home-hero-glow" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "home-hero-content relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "home-hero-copy", children: [
        /* @__PURE__ */ jsx("p", { className: "qyn-stagger-1 text-xs font-semibold tracking-wide text-[#7DD3FC] mb-5", children: /* @__PURE__ */ jsx(FlipText, { text: "Qynvora Solutions \xB7 Software Engineering & AI Partner" }) }),
        /* @__PURE__ */ jsxs(
          "h1",
          {
            className: "qyn-stagger-2 font-display font-bold tracking-tight text-white leading-[1.04] mb-6",
            style: {
              fontSize: "clamp(2.3rem, 3.8vw, 3.25rem)",
              textWrap: "balance"
            },
            children: [
              "Engineered for scalable",
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-[#38BDF8] inline-block", children: /* @__PURE__ */ jsx(
                MorphText,
                {
                  words: [
                    "Web Platforms",
                    "Custom Software",
                    "AI Workflows",
                    "Cloud Systems"
                  ]
                }
              ) }),
              "."
            ]
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "qyn-stagger-3 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8", children: "We architect high-conversion websites, role-based operational software, and partner-reviewed AI automation for organizations in Pakistan and global markets." }),
        /* @__PURE__ */ jsxs("div", { className: "qyn-stagger-4 flex flex-wrap items-center gap-6", children: [
          /* @__PURE__ */ jsxs(
            LiquidButton,
            {
              variant: "primary",
              size: "lg",
              onClick: () => onStartConsultation(),
              children: [
                /* @__PURE__ */ jsx("span", { children: "Schedule 30-Min Session" }),
                /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => onNavigatePage("work"),
              className: "group inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-[#7DD3FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer",
              children: [
                /* @__PURE__ */ jsx("span", { children: "Explore case studies" }),
                /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 qyn-arrow" })
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "home-hero-bottom", children: [
        /* @__PURE__ */ jsxs("div", { className: "home-hero-client-proof", children: [
          /* @__PURE__ */ jsx("span", { className: "home-hero-client-label", children: "Selected clients" }),
          /* @__PURE__ */ jsx("div", { className: "home-hero-client-logos", children: CLIENT_PROJECTS.slice(0, 3).map((project) => /* @__PURE__ */ jsx("span", { className: "home-hero-client-logo", title: project.title, children: /* @__PURE__ */ jsx("img", { src: project.logoUrl, alt: project.title }) }, project.id)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "home-hero-controls", role: "group", "aria-label": "Hero background controls", children: [
          /* @__PURE__ */ jsxs("span", { className: "home-hero-slide-count", "aria-hidden": "true", children: [
            "0",
            heroSlideIndex + 1,
            /* @__PURE__ */ jsx("i", {}),
            "0",
            HOME_HERO_SLIDES.length
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              "aria-label": "Show previous hero background",
              onClick: () => setHeroSlideIndex((index) => (index - 1 + HOME_HERO_SLIDES.length) % HOME_HERO_SLIDES.length),
              children: /* @__PURE__ */ jsx(ArrowLeft, { size: 17 })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              "aria-label": "Show next hero background",
              onClick: () => setHeroSlideIndex((index) => (index + 1) % HOME_HERO_SLIDES.length),
              children: /* @__PURE__ */ jsx(ArrowRight, { size: 17 })
            }
          ),
          /* @__PURE__ */ jsxs("span", { className: "sr-only", children: [
            "Background ",
            heroSlideIndex + 1,
            " of ",
            HOME_HERO_SLIDES.length
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "home-trust-stats", "aria-label": "Qynvora delivery at a glance", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10", children: [
      /* @__PURE__ */ jsxs("div", { className: "home-trust-stat", children: [
        /* @__PURE__ */ jsx("span", { children: "03" }),
        /* @__PURE__ */ jsx("p", { children: "Client brands with public project links" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "home-trust-stat", children: [
        /* @__PURE__ */ jsx("span", { children: "04" }),
        /* @__PURE__ */ jsx("p", { children: "Focused engineering divisions" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "home-trust-stat", children: [
        /* @__PURE__ */ jsx("span", { children: "50 / 30 / 20" }),
        /* @__PURE__ */ jsx("p", { children: "Clear, milestone-based payments" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(TechnologyShowcase, {}),
    /* @__PURE__ */ jsx(
      "section",
      {
        ref: registerReveal(5),
        className: "qyn-reveal bg-[#F5F7FB] border-b border-slate-200 py-16 sm:py-20 lg:py-24",
        children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12", children: [
            /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold tracking-[0.16em] uppercase text-[#0066FF] mb-3", children: "Selected client work" }),
              /* @__PURE__ */ jsx(
                "h2",
                {
                  className: "font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#051336]",
                  style: { textWrap: "balance" },
                  children: "Real businesses. Thoughtful digital experiences."
                }
              )
            ] }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => onNavigatePage("work"),
                className: "group inline-flex items-center gap-2 text-sm font-semibold text-[#051336] hover:text-[#0066FF] whitespace-nowrap",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Explore all projects" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6", children: CLIENT_PROJECTS.map((project, idx) => /* @__PURE__ */ jsxs(
            "article",
            {
              className: "sm-card client-project-card overflow-hidden",
              style: { animationDelay: `${idx * 90}ms` },
              children: [
                /* @__PURE__ */ jsxs("div", { className: `client-project-art client-project-art-${idx + 1}`, children: [
                  /* @__PURE__ */ jsxs("span", { className: "client-project-number", children: [
                    "0",
                    idx + 1
                  ] }),
                  /* @__PURE__ */ jsx("span", { className: "client-project-art-label", children: project.industry }),
                  /* @__PURE__ */ jsx("span", { className: "client-logo-plaque", children: /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: project.logoUrl,
                      alt: `${project.title} logo`,
                      loading: "lazy"
                    }
                  ) }),
                  /* @__PURE__ */ jsx("span", { className: "client-project-orbit", "aria-hidden": "true" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "p-5 sm:p-6", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 mb-2", children: [
                    /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold tracking-wide uppercase text-[#0066FF]", children: "Client project" }),
                    /* @__PURE__ */ jsx("span", { className: "text-xs text-slate-500", children: project.category })
                  ] }),
                  /* @__PURE__ */ jsx("h3", { className: "font-display text-xl font-bold text-[#051336] mb-2", children: project.title }),
                  /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-600 leading-relaxed min-h-[3rem]", children: project.deliverable }),
                  /* @__PURE__ */ jsxs("div", { className: "mt-5 flex flex-wrap gap-3", children: [
                    /* @__PURE__ */ jsxs(
                      "a",
                      {
                        href: project.repoUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#051336] hover:text-[#0066FF]",
                        children: [
                          /* @__PURE__ */ jsx("span", { children: "View repository" }),
                          /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 qyn-arrow-diag" })
                        ]
                      }
                    ),
                    project.websiteUrl && /* @__PURE__ */ jsxs(
                      "a",
                      {
                        href: project.websiteUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#051336] hover:text-[#0066FF]",
                        children: [
                          /* @__PURE__ */ jsx("span", { children: "Visit website" }),
                          /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 qyn-arrow-diag" })
                        ]
                      }
                    )
                  ] })
                ] })
              ]
            },
            project.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxs(
      "section",
      {
        ref: registerReveal(0),
        className: "qyn-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14", children: [
            /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-[#0066FF] mb-2", children: "01. Services & Capabilities" }),
              /* @__PURE__ */ jsx(
                "h2",
                {
                  className: "font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#051336]",
                  style: { textWrap: "balance" },
                  children: /* @__PURE__ */ jsx(FlipText, { text: "End-to-end engineering built around measurable outcomes." })
                }
              )
            ] }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => onNavigatePage("services"),
                className: "group inline-flex items-center gap-2 text-xs font-semibold text-[#051336] hover:text-[#0066FF] whitespace-nowrap shrink-0 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Explore full service matrix" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch", children: [
            /* @__PURE__ */ jsx("div", { className: "lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200 flex flex-col justify-between", children: SERVICE_OFFERINGS.map((service, idx) => {
              const isSelected = spotlightServiceIdx === idx;
              return /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setSpotlightServiceIdx(idx),
                  onMouseEnter: () => setSpotlightServiceIdx(idx),
                  className: `group w-full text-left py-6 px-4 transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer ${isSelected ? "bg-[#F5F7FB]" : "bg-white hover:bg-[#F8FAFC]"}`,
                  children: [
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 mb-1", children: [
                        /* @__PURE__ */ jsx(
                          "span",
                          {
                            className: `font-mono-num text-xs font-bold ${isSelected ? "text-[#0066FF]" : "text-slate-400"}`,
                            children: service.number
                          }
                        ),
                        /* @__PURE__ */ jsx("span", { className: "font-display text-lg font-bold text-[#051336]", children: service.title })
                      ] }),
                      /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed max-w-md", children: service.tagline })
                    ] }),
                    /* @__PURE__ */ jsx(
                      "span",
                      {
                        className: `w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 transition-all duration-200 ${isSelected ? "bg-[#0066FF] text-white scale-105" : "border border-slate-300 text-[#051336] group-hover:border-[#0066FF] group-hover:text-[#0066FF]"}`,
                        children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
                      }
                    )
                  ]
                },
                service.id
              );
            }) }),
            /* @__PURE__ */ jsx("div", { className: "lg:col-span-7", children: /* @__PURE__ */ jsxs(
              "div",
              {
                className: "h-full rounded-2xl bg-[#03091E] text-white p-8 sm:p-10 flex flex-col justify-between qyn-page-enter qyn-grid-bg",
                children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 mb-7", children: [
                      /* @__PURE__ */ jsxs("div", { children: [
                        /* @__PURE__ */ jsxs("div", { className: "text-xs font-mono-num text-[#38BDF8] mb-1", children: [
                          spotlightService.number,
                          " Engineering Division"
                        ] }),
                        /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl sm:text-3xl font-bold text-white", children: spotlightService.title })
                      ] }),
                      /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
                        /* @__PURE__ */ jsx("div", { className: "font-mono-num text-base font-bold text-white", children: spotlightService.pricingUSD }),
                        /* @__PURE__ */ jsx("div", { className: "font-mono-num text-xs text-slate-400", children: spotlightService.pricingPKR })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsx("p", { className: "text-base text-slate-200 leading-relaxed mb-8", children: spotlightService.outcome }),
                    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-white/10 mb-8", children: [
                      /* @__PURE__ */ jsxs("div", { children: [
                        /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#7DD3FC] mb-2", children: "Challenge Solved" }),
                        /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-300 leading-relaxed", children: spotlightService.problem })
                      ] }),
                      /* @__PURE__ */ jsxs("div", { className: "sm:border-l border-white/10 sm:pl-6", children: [
                        /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#7DD3FC] mb-2", children: "Our Architecture" }),
                        /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-300 leading-relaxed", children: spotlightService.approach })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8", children: spotlightService.deliverables.map((item) => /* @__PURE__ */ jsxs(
                      "div",
                      {
                        className: "flex items-start gap-2.5 text-xs text-slate-200",
                        children: [
                          /* @__PURE__ */ jsx(Check, { className: "w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" }),
                          /* @__PURE__ */ jsx("span", { children: item })
                        ]
                      },
                      item
                    )) })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10", children: [
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => onNavigatePage("services", spotlightService.id),
                        className: "text-xs font-semibold text-[#7DD3FC] hover:text-white transition-colors cursor-pointer",
                        children: "View fit criteria & rate comparison"
                      }
                    ),
                    /* @__PURE__ */ jsxs(
                      LiquidButton,
                      {
                        variant: "primary",
                        size: "sm",
                        onClick: () => onStartConsultation(spotlightService.title),
                        children: [
                          /* @__PURE__ */ jsxs("span", { children: [
                            "Discuss ",
                            spotlightService.title
                          ] }),
                          /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 qyn-arrow-diag" })
                        ]
                      }
                    )
                  ] })
                ]
              },
              spotlightService.id
            ) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-2xl mb-10", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-[#0066FF] mb-2", children: "02. Why Qynvora Solutions" }),
        /* @__PURE__ */ jsx(
          "h2",
          {
            className: "font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#051336]",
            style: { textWrap: "balance" },
            children: "Built for accountability, predictable billing, and verified delivery."
          }
        )
      ] }),
      /* @__PURE__ */ jsx(WhyUsBento, { onStartConsultation: () => onStartConsultation() })
    ] }),
    /* @__PURE__ */ jsx(
      "section",
      {
        ref: registerReveal(1),
        className: "qyn-reveal bg-[#03091E] text-white py-20 lg:py-28 qyn-grid-bg",
        children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/10 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/10 mb-14 bg-white/[0.02]", children: [
            /* @__PURE__ */ jsxs("div", { className: "p-7 sm:p-8", children: [
              /* @__PURE__ */ jsx("div", { className: "font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#38BDF8]", children: /* @__PURE__ */ jsx(StatsCounter, { target: 3, suffix: " Partners" }) }),
              /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-white mt-2", children: "Dedicated Founding Ownership" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-400 mt-1.5 leading-relaxed", children: "CTO, Business Development & Marketing accountability on every account." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "p-7 sm:p-8", children: [
              /* @__PURE__ */ jsx("div", { className: "font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#38BDF8]", children: /* @__PURE__ */ jsx(StatsCounter, { target: 4, suffix: " Divisions" }) }),
              /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-white mt-2", children: "Focused Delivery Capabilities" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-400 mt-1.5 leading-relaxed", children: "Web engineering, custom business software, AI workflows, and integrations." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "p-7 sm:p-8", children: [
              /* @__PURE__ */ jsxs("div", { className: "font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#38BDF8] font-mono-num", children: [
                /* @__PURE__ */ jsx(StatsCounter, { target: 50 }),
                " / ",
                /* @__PURE__ */ jsx(StatsCounter, { target: 30 }),
                " / ",
                /* @__PURE__ */ jsx(StatsCounter, { target: 20 })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-white mt-2", children: "Milestone Billing Structure" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-400 mt-1.5 leading-relaxed", children: "Transparent advance, staging review, and handover payment terms." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "p-7 sm:p-8", children: [
              /* @__PURE__ */ jsx("div", { className: "font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#38BDF8]", children: /* @__PURE__ */ jsx(StatsCounter, { target: 100, suffix: "% Human" }) }),
              /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-white mt-2", children: "Partner-Approved AI Output" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-400 mt-1.5 leading-relaxed", children: "Every AI workflow undergoes human testing and sign-off prior to release." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs(
            "div",
            {
              onMouseEnter: () => setCarouselPaused(true),
              onMouseLeave: () => setCarouselPaused(false),
              tabIndex: 0,
              className: "p-8 sm:p-10 rounded-2xl border border-white/10 bg-white/[0.03]",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6", children: [
                  /* @__PURE__ */ jsxs("div", { className: "text-xs font-medium text-[#7DD3FC]", children: [
                    PROOF_CAROUSEL_SLIDES[carouselIdx].eyebrow,
                    " \xB7",
                    " ",
                    /* @__PURE__ */ jsxs("span", { className: "font-mono-num text-slate-300", children: [
                      carouselIdx + 1,
                      " / ",
                      PROOF_CAROUSEL_SLIDES.length
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        "aria-label": carouselPaused ? "Resume slideshow" : "Pause slideshow",
                        onClick: () => setCarouselPaused(!carouselPaused),
                        className: "inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-slate-200 hover:bg-white/10 cursor-pointer",
                        children: carouselPaused ? /* @__PURE__ */ jsx(Play, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsx(Pause, { className: "w-3.5 h-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        "aria-label": "Previous slide",
                        onClick: () => setCarouselIdx(
                          (prev) => (prev - 1 + PROOF_CAROUSEL_SLIDES.length) % PROOF_CAROUSEL_SLIDES.length
                        ),
                        className: "inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-slate-200 hover:bg-white/10 cursor-pointer",
                        children: /* @__PURE__ */ jsx(ArrowLeft, { className: "w-4 h-4" })
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        "aria-label": "Next slide",
                        onClick: () => setCarouselIdx((prev) => (prev + 1) % PROOF_CAROUSEL_SLIDES.length),
                        className: "inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-slate-200 hover:bg-white/10 cursor-pointer",
                        children: /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsx(
                  "h3",
                  {
                    className: "font-display text-2xl sm:text-3xl font-bold text-white mb-4 max-w-3xl",
                    style: { textWrap: "balance" },
                    children: PROOF_CAROUSEL_SLIDES[carouselIdx].headline
                  }
                ),
                /* @__PURE__ */ jsx("p", { className: "text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mb-4", children: PROOF_CAROUSEL_SLIDES[carouselIdx].context }),
                /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-400", children: PROOF_CAROUSEL_SLIDES[carouselIdx].evidenceSource })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsx(
      "section",
      {
        ref: registerReveal(2),
        className: "qyn-reveal bg-[#F5F7FB] border-b border-slate-200 py-20 lg:py-28 overflow-hidden",
        children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12", children: [
            /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-[#0066FF] mb-2", children: "03. Demonstration Blueprints" }),
              /* @__PURE__ */ jsx(
                "h2",
                {
                  className: "font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#051336]",
                  style: { textWrap: "balance" },
                  children: "Explore our storefronts, operations platforms, and AI workflows in 3D perspective."
                }
              )
            ] }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => onNavigatePage("work"),
                className: "group inline-flex items-center gap-2 text-xs font-semibold text-[#051336] hover:text-[#0066FF] whitespace-nowrap shrink-0 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Filter all concept demos" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx(
            PerspectiveCarousel,
            {
              items: DEMO_PROJECTS,
              onSelectProject: (id) => onNavigatePage("work", id)
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxs(
      "section",
      {
        ref: registerReveal(3),
        className: "qyn-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 border-t border-slate-200",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12", children: [
            /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-[#0066FF] mb-2", children: "05. Industries & Regional Reach" }),
              /* @__PURE__ */ jsx(
                "h2",
                {
                  className: "font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#051336]",
                  style: { textWrap: "balance" },
                  children: "Specialized engineering across high-growth regional and global sectors."
                }
              )
            ] }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => onNavigatePage("industries"),
                className: "group inline-flex items-center gap-2 text-xs font-semibold text-[#051336] hover:text-[#0066FF] whitespace-nowrap shrink-0 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Explore regional pricing & sectors" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden", children: TARGET_INDUSTRIES.map((ind, idx) => /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => onNavigatePage("industries"),
              role: "button",
              tabIndex: 0,
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onNavigatePage("industries");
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
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "bg-[#03091E] text-white py-20 lg:py-28 qyn-grid-bg", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-[#38BDF8] mb-2", children: "06. Founding Leadership Team" }),
          /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-white", children: "Direct partner accountability from scope to launch." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx(
            AnimatedTooltip,
            {
              items: leadershipTooltips,
              onSelectItem: () => onNavigatePage("about")
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => onNavigatePage("about"),
              className: "group inline-flex items-center gap-2 text-xs font-semibold text-[#7DD3FC] hover:text-white whitespace-nowrap shrink-0 cursor-pointer",
              children: [
                /* @__PURE__ */ jsx("span", { children: "About leadership" }),
                /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx(TeamRevealGrid, { variant: "dark" })
    ] }) }),
    /* @__PURE__ */ jsxs(
      "section",
      {
        ref: registerReveal(4),
        className: "qyn-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-[#0066FF] mb-2", children: "07. Insights & Playbooks" }),
              /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-[#051336]", children: "Practical engineering & AI governance frameworks." })
            ] }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => onNavigatePage("insights"),
                className: "group inline-flex items-center gap-2 text-xs font-semibold text-[#051336] hover:text-[#0066FF] cursor-pointer",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Open insights hub" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-20", children: INSIGHT_PLAYBOOKS.map((guide) => /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => onNavigatePage("insights", guide.id),
              role: "button",
              tabIndex: 0,
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onNavigatePage("insights", guide.id);
                }
              },
              className: "sm-card group p-7 flex flex-col justify-between cursor-pointer",
              children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-5", children: [
                    /* @__PURE__ */ jsxs("div", { className: "text-xs text-slate-500", children: [
                      /* @__PURE__ */ jsx("span", { className: "font-semibold text-[#0066FF]", children: guide.category }),
                      " \xB7 ",
                      guide.format
                    ] }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" }) })
                  ] }),
                  /* @__PURE__ */ jsx("h3", { className: "font-display text-lg font-bold text-[#051336] mb-2.5", children: guide.title }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed mb-4", children: guide.summary })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "pt-3 border-t border-slate-100 text-xs font-semibold text-[#051336] group-hover:text-[#0066FF]", children: guide.actionLabel })
              ]
            },
            guide.id
          )) }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20 pt-14 border-t border-slate-200", children: [
            /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4 space-y-3", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-[#0066FF]", children: "08. Frequently Asked Questions" }),
              /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl sm:text-3xl font-bold text-[#051336]", children: "Clear answers on scope, IP ownership, and AI safety." }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-600 leading-relaxed", children: "Every project is structured with clear milestones and transparent communication." })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "lg:col-span-8", children: /* @__PURE__ */ jsx(FaqAccordion, { items: FAQ_ITEMS }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden rounded-2xl bg-[#03091E] text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 qyn-grid-bg", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute -right-24 -bottom-24 w-[420px] h-[420px] rounded-full bg-[#0066FF]/35 blur-[100px] pointer-events-none" }),
            /* @__PURE__ */ jsxs("div", { className: "relative max-w-2xl", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-[#38BDF8] mb-2", children: "Start a conversation" }),
              /* @__PURE__ */ jsx(
                "h3",
                {
                  className: "font-display text-2xl sm:text-4xl font-bold mb-3 leading-tight",
                  style: { textWrap: "balance" },
                  children: "Let\u2019s scope your website, custom software, or AI workflow."
                }
              ),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-300 leading-relaxed", children: "Book a 30-minute discovery session with Qynvora Solutions for a written scope, clear timeline, and milestone pricing." })
            ] }),
            /* @__PURE__ */ jsxs(
              LiquidButton,
              {
                variant: "primary",
                size: "lg",
                onClick: () => onStartConsultation(),
                className: "relative",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Book 30-Min Session" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" })
                ]
              }
            )
          ] })
        ]
      }
    )
  ] });
};
export {
  HomePage
};
