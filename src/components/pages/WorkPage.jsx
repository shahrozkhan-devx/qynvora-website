import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from "lucide-react";
import { CLIENT_PROJECTS, DEMO_PROJECTS } from "../../data/agencyContent";
const WorkPage = ({
  initialDemoId,
  onStartConsultation
}) => {
  const [filter, setFilter] = useState("All");
  const [selectedDemo, setSelectedDemo] = useState(null);
  const [imgErrors, setImgErrors] = useState({});
  useEffect(() => {
    if (initialDemoId) {
      const found = [...CLIENT_PROJECTS, ...DEMO_PROJECTS].find((d) => d.id === initialDemoId);
      if (found) setSelectedDemo(found);
    }
  }, [initialDemoId]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedDemo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const allProjects = [...CLIENT_PROJECTS, ...DEMO_PROJECTS];
  const filtered = filter === "All" ? allProjects : allProjects.filter((d) => d.category === filter);
  return /* @__PURE__ */ jsxs("div", { className: "qyn-page-enter", children: [
    /* @__PURE__ */ jsx("section", { className: "bg-[#03091E] text-white py-16 lg:py-24 qyn-grid-bg", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("p", { className: "qyn-stagger-1 text-xs font-semibold text-[#38BDF8] mb-3", children: "Qynvora Solutions \xB7 Selected Work" }),
      /* @__PURE__ */ jsx(
        "h1",
        {
          className: "qyn-stagger-2 font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl mb-5 leading-[1.08]",
          style: { textWrap: "balance" },
          children: "Client projects and carefully labelled concept work."
        }
      ),
      /* @__PURE__ */ jsx("p", { className: "qyn-stagger-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed", children: "Explore projects for Seastride Engineering, Delta Computers, and Al-Mubasher alongside concept demonstrations. Each project is clearly identified, with public repositories linked for verification." }),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "https://github.com/shahrozkhan-devx",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "qyn-stagger-4 mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#7DD3FC] transition-colors",
          children: [
            "View all repositories",
            /* @__PURE__ */ jsx(ExternalLink, { className: "w-4 h-4" })
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10", children: [
        /* @__PURE__ */ jsx("div", { className: "inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-full self-start", children: ["All", "Web Development", "Custom Software", "AI & Automation"].map(
          (cat) => /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              "aria-pressed": filter === cat,
              onClick: () => setFilter(cat),
              className: `px-4 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${filter === cat ? "bg-[#051336] text-white shadow-sm" : "text-slate-600 hover:text-[#051336]"}`,
              children: cat
            },
            cat
          )
        ) }),
        /* @__PURE__ */ jsxs("span", { className: "text-xs font-mono-num text-slate-500", children: [
          "Showing ",
          filtered.length,
          " of ",
          allProjects.length,
          " projects"
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-7", children: filtered.map((project, idx) => /* @__PURE__ */ jsxs(
        "article",
        {
          style: { animationDelay: `${idx * 70}ms` },
          className: `sm-media-card qyn-page-enter group h-[450px] flex flex-col cursor-pointer ${project.isClient ? "client-work-card" : "bg-[#051336]"}`,
          children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => setSelectedDemo(project),
                className: "portfolio-card-content group relative flex min-h-0 w-full flex-1 flex-col justify-between text-left",
                "aria-label": `View details for ${project.title}`,
                children: [
                  project.isClient ? /* @__PURE__ */ jsxs("div", { className: `client-project-art client-project-art-work client-project-art-${CLIENT_PROJECTS.findIndex((item) => item.id === project.id) + 1}`, children: [
                    /* @__PURE__ */ jsx("span", { className: "client-project-number", children: "Client project" }),
                    /* @__PURE__ */ jsx("span", { className: "client-project-art-label", children: project.industry }),
                    /* @__PURE__ */ jsx("span", { className: "client-logo-plaque", children: /* @__PURE__ */ jsx("img", { src: project.logoUrl, alt: `${project.title} logo`, loading: "lazy" }) }),
                    /* @__PURE__ */ jsx("span", { className: "client-project-orbit", "aria-hidden": "true" })
                  ] }) : !imgErrors[project.id] && /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: project.imageUrl,
                      alt: project.title,
                      referrerPolicy: "no-referrer",
                      onError: () => setImgErrors((prev) => ({ ...prev, [project.id]: true })),
                      className: "absolute inset-0 w-full h-full object-cover sm-media-card-img"
                    }
                  ),
                  /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#03091E] via-[#03091E]/55 to-[#03091E]/20" }),
                  /* @__PURE__ */ jsx("div", { className: "relative p-6 flex justify-end", children: /* @__PURE__ */ jsx("span", { className: "w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm group-hover:bg-[#0066FF] text-white inline-flex items-center justify-center transition-colors", children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 qyn-arrow-diag" }) }) }),
                  /* @__PURE__ */ jsxs("div", { className: "relative p-7 text-white", children: [
                    /* @__PURE__ */ jsxs("div", { className: "text-xs text-[#7DD3FC] font-medium mb-2", children: [
                      /* @__PURE__ */ jsx("span", { children: project.proofLabel }),
                      " \xB7 ",
                      /* @__PURE__ */ jsx("span", { children: project.industry })
                    ] }),
                    /* @__PURE__ */ jsx("h2", { className: "font-display text-xl font-bold leading-snug mb-2.5", children: project.title }),
                    /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-300 leading-relaxed line-clamp-2 mb-4", children: project.deliverable }),
                    /* @__PURE__ */ jsx("div", { className: "font-mono-num text-xs text-slate-300", children: project.isClient ? "Verified public project" : project.stack.slice(0, 3).join(" \xB7 ") })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "portfolio-card-actions", children: [
              project.repoUrl ? /* @__PURE__ */ jsxs(
                "a",
                {
                  href: project.repoUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  onClick: (event) => event.stopPropagation(),
                  className: "portfolio-repository-link",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "View repository" }),
                    /* @__PURE__ */ jsx(ExternalLink, { className: "w-3.5 h-3.5" })
                  ]
                }
              ) : /* @__PURE__ */ jsx("span", { className: "portfolio-demo-label", children: "Concept demo" }),
              project.websiteUrl && /* @__PURE__ */ jsxs(
                "a",
                {
                  href: project.websiteUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  onClick: (event) => event.stopPropagation(),
                  className: "portfolio-repository-link",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Live website" }),
                    /* @__PURE__ */ jsx(ExternalLink, { className: "w-3.5 h-3.5" })
                  ]
                }
              ),
              !project.isClient && /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setSelectedDemo(project),
                  className: "portfolio-details-link",
                  children: [
                    "Details",
                    /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" })
                  ]
                }
              )
            ] })
          ]
        },
        project.id
      )) })
    ] }),
    selectedDemo && /* @__PURE__ */ jsx(
      "div",
      {
        className: "fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4",
        onClick: () => setSelectedDemo(null),
        children: /* @__PURE__ */ jsxs(
          "div",
          {
            className: "bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 qyn-menu-reveal",
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-4 mb-4", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("div", { className: "text-xs text-slate-500 mb-1", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-semibold text-[#0066FF]", children: selectedDemo.proofLabel }),
                    " \xB7 ",
                    selectedDemo.category,
                    " \xB7 ",
                    selectedDemo.industry
                  ] }),
                  /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl font-bold text-[#051336]", children: selectedDemo.title })
                ] }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": "Close modal",
                    onClick: () => setSelectedDemo(null),
                    className: "p-2 rounded-full text-slate-500 hover:bg-slate-100",
                    children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5" })
                  }
                )
              ] }),
              selectedDemo.isClient ? /* @__PURE__ */ jsxs("div", { className: `client-project-art client-project-art-modal client-project-art-${CLIENT_PROJECTS.findIndex((item) => item.id === selectedDemo.id) + 1} rounded-2xl mb-6`, children: [
                /* @__PURE__ */ jsx("span", { className: "client-project-art-label", children: selectedDemo.industry }),
                /* @__PURE__ */ jsx("span", { className: "client-project-art-name", children: selectedDemo.title }),
                /* @__PURE__ */ jsx("span", { className: "client-project-orbit", "aria-hidden": "true" })
              ] }) : /* @__PURE__ */ jsx("div", { className: "aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 mb-6", children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: selectedDemo.imageUrl,
                  alt: selectedDemo.title,
                  referrerPolicy: "no-referrer",
                  className: "w-full h-full object-cover"
                }
              ) }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-4 text-sm text-slate-700", children: [
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { className: "text-[#051336]", children: selectedDemo.isClient ? "Overview:" : "Problem:" }),
                  " ",
                  selectedDemo.problem
                ] }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { className: "text-[#051336]", children: selectedDemo.isClient ? "Project:" : "Approach:" }),
                  " ",
                  selectedDemo.approach
                ] }),
                /* @__PURE__ */ jsxs("p", { children: [
                  /* @__PURE__ */ jsx("strong", { className: "text-[#051336]", children: "Deliverable:" }),
                  " ",
                  selectedDemo.deliverable
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "pt-2", children: [
                  /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold text-[#051336] mb-2", children: selectedDemo.isClient ? "Project details" : "Architecture & QA Highlights" }),
                  /* @__PURE__ */ jsx("ul", { className: "space-y-1.5 text-xs text-slate-600", children: selectedDemo.architectureHighlights.map((hl) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2", children: [
                    /* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-[#0066FF] shrink-0 mt-0.5" }),
                    /* @__PURE__ */ jsx("span", { children: hl })
                  ] }, hl)) })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
                    selectedDemo.repoUrl && /* @__PURE__ */ jsx(
                      "a",
                      {
                        href: selectedDemo.repoUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "text-xs font-semibold text-[#0066FF] hover:text-[#0052CC]",
                        children: "GitHub repository"
                      }
                    ),
                    selectedDemo.websiteUrl && /* @__PURE__ */ jsx(
                      "a",
                      {
                        href: selectedDemo.websiteUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "text-xs font-semibold text-[#0066FF] hover:text-[#0052CC]",
                        children: "Live website"
                      }
                    ),
                    selectedDemo.stack.length > 0 && /* @__PURE__ */ jsx("span", { className: "text-xs font-mono-num text-slate-500", children: selectedDemo.stack.join(" \xB7 ") })
                  ] }),
                  !selectedDemo.isClient && /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        const cat = selectedDemo.category;
                        setSelectedDemo(null);
                        onStartConsultation(cat);
                      },
                      className: "px-5 py-2.5 text-xs font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-full",
                      children: "Request similar build"
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    )
  ] });
};
export {
  WorkPage
};
