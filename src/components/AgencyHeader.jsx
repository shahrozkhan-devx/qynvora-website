import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { TARGET_INDUSTRIES } from "../data/agencyContent";
import { SERVICE_NAV_ITEMS } from "../data/servicePageContent";
import { QynvoraIcon } from "./QynvoraIcon";
const AgencyHeader = ({
  currentPage,
  onNavigatePage,
  theme,
  onToggleTheme
}) => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const go = (page, param) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigatePage(page, param);
  };
  const isDarkSurface = !scrolled && !openMenu && !mobileOpen;
  const isHomeHeroSurface = currentPage === "home" && isDarkSurface;
  return /* @__PURE__ */ jsxs(
    "header",
    {
      ref: headerRef,
      className: `sticky top-0 z-40 transition-colors duration-300 ${currentPage === "home" ? "home-hero-header -mb-16" : ""} ${isHomeHeroSurface ? "bg-transparent border-b border-transparent text-white" : isDarkSurface ? "bg-[#03091E]/95 backdrop-blur-md border-b border-white/10 text-white" : "bg-white/95 backdrop-blur-xl border-b border-slate-200/80 text-[#051336] shadow-sm"}`,
      children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8", children: [
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "#/",
              onClick: (e) => {
                e.preventDefault();
                go("home");
              },
              className: "flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded-lg",
              children: [
                /* @__PURE__ */ jsx(
                  QynvoraIcon,
                  {
                    variant: isDarkSurface ? "light" : "default",
                    className: "w-8 h-8 shrink-0"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: `font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors ${isDarkSurface ? "text-white" : "text-[#051336]"}`,
                    children: "Qynvora Solutions"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "nav",
            {
              "aria-label": "Primary Navigation",
              className: `hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium transition-colors ${isDarkSurface ? "text-slate-300" : "text-slate-600"}`,
              children: [
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    "aria-expanded": openMenu === "services",
                    "aria-current": currentPage === "services" ? "page" : void 0,
                    onClick: () => setOpenMenu(openMenu === "services" ? null : "services"),
                    className: `sm-nav-link inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded ${currentPage === "services" || openMenu === "services" ? isDarkSurface ? "text-white font-semibold" : "text-[#051336] font-semibold" : isDarkSurface ? "hover:text-white" : "hover:text-[#051336]"}`,
                    children: [
                      /* @__PURE__ */ jsx("span", { children: "Services" }),
                      /* @__PURE__ */ jsx(
                        ChevronDown,
                        {
                          className: `w-3.5 h-3.5 transition-transform duration-200 ${openMenu === "services" ? "rotate-180 text-[#0066FF]" : ""}`
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    "aria-expanded": openMenu === "solutions",
                    "aria-current": currentPage === "solutions" || currentPage === "work" || currentPage === "industries" ? "page" : void 0,
                    onClick: () => setOpenMenu(openMenu === "solutions" ? null : "solutions"),
                    className: `sm-nav-link inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded ${currentPage === "solutions" || currentPage === "work" || currentPage === "industries" || openMenu === "solutions" ? isDarkSurface ? "text-white font-semibold" : "text-[#051336] font-semibold" : isDarkSurface ? "hover:text-white" : "hover:text-[#051336]"}`,
                    children: [
                      /* @__PURE__ */ jsx("span", { children: "Solutions" }),
                      /* @__PURE__ */ jsx(
                        ChevronDown,
                        {
                          className: `w-3.5 h-3.5 transition-transform duration-200 ${openMenu === "solutions" ? "rotate-180 text-[#0066FF]" : ""}`
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    "aria-expanded": openMenu === "products",
                    "aria-current": currentPage === "services" ? "page" : void 0,
                    onClick: () => setOpenMenu(openMenu === "products" ? null : "products"),
                    className: `sm-nav-link inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded ${currentPage === "services" || openMenu === "products" ? isDarkSurface ? "text-white font-semibold" : "text-[#051336] font-semibold" : isDarkSurface ? "hover:text-white" : "hover:text-[#051336]"}`,
                    children: [
                      /* @__PURE__ */ jsx("span", { children: "Products" }),
                      /* @__PURE__ */ jsx(
                        ChevronDown,
                        {
                          className: `w-3.5 h-3.5 transition-transform duration-200 ${openMenu === "products" ? "rotate-180 text-[#0066FF]" : ""}`
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    "aria-expanded": openMenu === "resources",
                    "aria-current": currentPage === "insights" ? "page" : void 0,
                    onClick: () => setOpenMenu(openMenu === "resources" ? null : "resources"),
                    className: `sm-nav-link inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded ${currentPage === "insights" || openMenu === "resources" ? isDarkSurface ? "text-white font-semibold" : "text-[#051336] font-semibold" : isDarkSurface ? "hover:text-white" : "hover:text-[#051336]"}`,
                    children: [
                      /* @__PURE__ */ jsx("span", { children: "Resources" }),
                      /* @__PURE__ */ jsx(
                        ChevronDown,
                        {
                          className: `w-3.5 h-3.5 transition-transform duration-200 ${openMenu === "resources" ? "rotate-180 text-[#0066FF]" : ""}`
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    "aria-expanded": openMenu === "company",
                    "aria-current": currentPage === "about" ? "page" : void 0,
                    onClick: () => setOpenMenu(openMenu === "company" ? null : "company"),
                    className: `sm-nav-link inline-flex items-center gap-1 py-2 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] rounded ${currentPage === "about" || openMenu === "company" ? isDarkSurface ? "text-white font-semibold" : "text-[#051336] font-semibold" : isDarkSurface ? "hover:text-white" : "hover:text-[#051336]"}`,
                    children: [
                      /* @__PURE__ */ jsx("span", { children: "Company" }),
                      /* @__PURE__ */ jsx(
                        ChevronDown,
                        {
                          className: `w-3.5 h-3.5 transition-transform duration-200 ${openMenu === "company" ? "rotate-180 text-[#0066FF]" : ""}`
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 shrink-0", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-label": `Switch to ${theme === "light" ? "dark" : "light"} mode`,
                "aria-pressed": theme === "dark",
                onClick: onToggleTheme,
                className: `inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${isDarkSurface ? "border-white/15 text-slate-200 hover:bg-white/10" : "border-slate-200 text-slate-600 hover:bg-slate-100"}`,
                children: theme === "light" ? /* @__PURE__ */ jsx(Moon, { className: "w-4 h-4" }) : /* @__PURE__ */ jsx(Sun, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("contact"),
                className: `group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-full transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0066FF] ${isDarkSurface ? "bg-white hover:bg-slate-100 text-[#051336] shadow-lg shadow-black/15" : "bg-[#051336] hover:bg-[#0066FF] text-white shadow-sm"}`,
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Contact Us" }),
                  /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 qyn-arrow-diag" })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-label": mobileOpen ? "Close menu" : "Open menu",
                "aria-expanded": mobileOpen,
                onClick: () => setMobileOpen(!mobileOpen),
                className: `lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] ${isDarkSurface ? "text-white hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"}`,
                children: mobileOpen ? /* @__PURE__ */ jsx(X, { className: "w-5 h-5" }) : /* @__PURE__ */ jsx(Menu, { className: "w-5 h-5" })
              }
            )
          ] })
        ] }),
        openMenu && /* @__PURE__ */ jsx("div", { className: "hidden lg:block absolute left-0 right-0 top-full bg-white text-[#051336] border-b border-slate-200 shadow-2xl z-40 qyn-menu-reveal", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-8 py-8", children: [
          openMenu === "services" && /* @__PURE__ */ jsxs("div", { className: "space-y-5", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between border-b border-slate-100 pb-3", children: [
              /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold text-slate-500", children: "Qynvora Solutions Service Divisions" }),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => go("services"),
                  className: "group inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066FF]",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Explore all engineering divisions" }),
                    /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 qyn-arrow-diag" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsx("div", { className: "grid grid-cols-3 gap-5", children: SERVICE_NAV_ITEMS.map((service, index) => /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("services", service.id),
                className: "sm-card group text-left p-5",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-mono-num text-xs font-semibold text-[#0066FF]", children: String(index + 1).padStart(2, "0") }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                  ] }),
                  /* @__PURE__ */ jsx("div", { className: "font-display font-bold text-[#051336] text-sm mb-1.5", children: service.title }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: service.description })
                ]
              },
              service.id
            )) })
          ] }),
          openMenu === "solutions" && /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 xl:grid-cols-4 gap-5", children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("solutions"),
                className: "sm-card group text-left p-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-[#051336] text-base", children: "All solutions" }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: "Browse the platforms and focused solution areas we support." })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("solutions", "salesforce"),
                className: "sm-card group text-left p-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-[#051336] text-base", children: "Salesforce solutions" }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: "CRM configuration, integrations, and custom workflows shaped around your business." })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("solutions", "microsoft-dynamics-365"),
                className: "sm-card group text-left p-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-[#051336] text-base", children: "Microsoft business platforms" }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: "Dynamics 365, ERP, CRM, and Power Platform services." })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("solutions", "shopify-ecommerce"),
                className: "sm-card group text-left p-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-[#051336] text-base", children: "Shopify commerce" }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: "Storefront development, support, and commerce automation." })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("work"),
                className: "sm-card group text-left p-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-[#051336] text-base", children: "Case Studies & Demos" }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: "Inspect concept builds and verified outcomes across commerce, operations software, and AI automation." })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("industries"),
                className: "sm-card group text-left p-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-[#051336] text-base", children: "Industry solutions" }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: "Explore practical software opportunities across the industries we serve." })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("about"),
                className: "sm-card group text-left p-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-[#051336] text-base", children: "Delivery Standards" }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: "How our three founding partners scope, test, and hand over production systems." })
                ]
              }
            )
          ] }),
          openMenu === "products" && /* @__PURE__ */ jsx("div", { className: "grid grid-cols-3 gap-5", children: SERVICE_NAV_ITEMS.filter(
            (item) => ["mobile-app-development", "custom-software", "mvp-development"].includes(item.id)
          ).map((item) => /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => go("services", item.id),
              className: "sm-card group text-left p-5",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                  /* @__PURE__ */ jsx("span", { className: "font-mono-num text-xs font-semibold text-[#078b84]", children: "PRODUCT ENGINEERING" }),
                  /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "font-display font-bold text-[#051336] text-sm mb-1.5", children: item.title }),
                /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: item.description })
              ]
            },
            item.id
          )) }),
          openMenu === "resources" && /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-5", children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("insights"),
                className: "sm-card group text-left p-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-[#051336] text-base", children: "Insights & playbooks" }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: "Practical engineering guides for product scoping, launch checks, and responsible AI." })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => go("work"),
                className: "sm-card group text-left p-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-[#051336] text-base", children: "Client work & demos" }),
                    /* @__PURE__ */ jsx("span", { className: "sm-corner-btn w-8 h-8", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" }) })
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-600 leading-relaxed", children: "Browse verified client projects and clearly labelled concept builds." })
                ]
              }
            )
          ] }),
          openMenu === "company" && /* @__PURE__ */ jsxs("div", { className: "space-y-5", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between border-b border-slate-100 pb-3", children: [
              /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold text-slate-500", children: "Meet the team and explore our focus" }),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => go("about"),
                  className: "group inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066FF]",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "About Qynvora" }),
                    /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 qyn-arrow-diag" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => go("about"),
                  className: "sm-card group text-left p-4",
                  children: [
                    /* @__PURE__ */ jsx("div", { className: "font-display font-bold text-[#051336] text-sm mb-1", children: "About us" }),
                    /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: "The people, principles, and delivery standards behind our work." })
                  ]
                }
              ),
              TARGET_INDUSTRIES.map((ind) => /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => go("industries"),
                  className: "sm-card group text-left p-4",
                  children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                      /* @__PURE__ */ jsx("span", { className: "font-display font-bold text-[#051336] text-sm", children: ind.title }),
                      /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 text-[#0066FF] qyn-arrow-diag" })
                    ] }),
                    /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: ind.regionFit })
                  ]
                },
                ind.id
              ))
            ] })
          ] })
        ] }) }),
        mobileOpen && /* @__PURE__ */ jsxs("div", { className: "lg:hidden bg-white text-[#051336] border-t border-slate-200 px-4 py-4 space-y-1.5 max-h-[80vh] overflow-y-auto", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => go("home"),
              className: "w-full min-h-[44px] text-left px-3 text-sm font-semibold text-[#051336]",
              children: "Home"
            }
          ),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => setMobileExpanded(mobileExpanded === "services" ? null : "services"),
                className: "w-full min-h-[44px] flex items-center justify-between px-3 text-sm font-semibold text-[#051336]",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Services" }),
                  /* @__PURE__ */ jsx(
                    ChevronDown,
                    {
                      className: `w-4 h-4 transition-transform ${mobileExpanded === "services" ? "rotate-180" : ""}`
                    }
                  )
                ]
              }
            ),
            mobileExpanded === "services" && /* @__PURE__ */ jsx("div", { className: "pl-4 pb-2 space-y-1", children: SERVICE_NAV_ITEMS.map((service) => /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: () => go("services", service.id),
                className: "w-full min-h-[44px] text-left px-3 text-sm text-slate-600 hover:text-[#0066FF]",
                children: service.title
              },
              service.id
            )) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => setMobileExpanded(mobileExpanded === "solutions" ? null : "solutions"),
                className: "w-full min-h-[44px] flex items-center justify-between px-3 text-sm font-semibold text-[#051336]",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Solutions" }),
                  /* @__PURE__ */ jsx(
                    ChevronDown,
                    {
                      className: `w-4 h-4 transition-transform ${mobileExpanded === "solutions" ? "rotate-180" : ""}`
                    }
                  )
                ]
              }
            ),
            mobileExpanded === "solutions" && /* @__PURE__ */ jsxs("div", { className: "pl-4 pb-2 space-y-1", children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => go("solutions"),
                  className: "w-full min-h-[44px] text-left px-3 text-sm text-slate-600 hover:text-[#0066FF]",
                  children: "All solutions"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => go("solutions", "salesforce"),
                  className: "w-full min-h-[44px] text-left px-3 text-sm text-slate-600 hover:text-[#0066FF]",
                  children: "Salesforce solutions"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => go("solutions", "microsoft-dynamics-365"),
                  className: "w-full min-h-[44px] text-left px-3 text-sm text-slate-600 hover:text-[#0066FF]",
                  children: "Microsoft business platforms"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => go("solutions", "shopify-ecommerce"),
                  className: "w-full min-h-[44px] text-left px-3 text-sm text-slate-600 hover:text-[#0066FF]",
                  children: "Shopify commerce"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => go("work"),
                  className: "w-full min-h-[44px] text-left px-3 text-sm text-slate-600 hover:text-[#0066FF]",
                  children: "Client work & case studies"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => go("industries"),
                  className: "w-full min-h-[44px] text-left px-3 text-sm text-slate-600 hover:text-[#0066FF]",
                  children: "Industries"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => setMobileExpanded(mobileExpanded === "products" ? null : "products"),
                className: "w-full min-h-[44px] flex items-center justify-between px-3 text-sm font-semibold text-[#051336]",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Products" }),
                  /* @__PURE__ */ jsx(
                    ChevronDown,
                    {
                      className: `w-4 h-4 transition-transform ${mobileExpanded === "products" ? "rotate-180" : ""}`
                    }
                  )
                ]
              }
            ),
            mobileExpanded === "products" && /* @__PURE__ */ jsx("div", { className: "pl-4 pb-2 space-y-1", children: SERVICE_NAV_ITEMS.filter(
              (item) => ["mobile-app-development", "custom-software", "mvp-development"].includes(item.id)
            ).map((item) => /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: () => go("services", item.id),
                className: "w-full min-h-[44px] text-left px-3 text-sm text-slate-600 hover:text-[#0066FF]",
                children: item.title
              },
              item.id
            )) })
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => go("insights"),
              className: "w-full min-h-[44px] text-left px-3 text-sm font-semibold text-[#051336]",
              children: "Resources"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => go("about"),
              className: "w-full min-h-[44px] text-left px-3 text-sm font-semibold text-[#051336]",
              children: "Company"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => go("contact"),
              className: "w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0066FF] rounded-full",
              children: [
                /* @__PURE__ */ jsx("span", { children: "Contact Us" }),
                /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" })
              ]
            }
          ) })
        ] })
      ]
    }
  );
};
export {
  AgencyHeader
};
