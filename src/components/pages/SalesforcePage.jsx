import { jsx, jsxs } from "react/jsx-runtime";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Braces,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  CircleHelp,
  Database,
  GitBranch,
  Layers3,
  Link2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { BrandIcon } from "../BrandIcon";
import { SOLUTION_PLATFORMS } from "../../data/solutionsContent";
import { SalesforceExperienceSections } from "../SalesforceExperienceSections";
import { SalesforceLeadForm } from "../SalesforceLeadForm";
const DELIVERY_STEPS = [
  {
    number: "01",
    title: "Understand the work",
    description: "Map users, existing systems, data, and the business processes Salesforce needs to support."
  },
  {
    number: "02",
    title: "Shape the solution",
    description: "Agree on scope, platform configuration, integration boundaries, and a practical delivery plan."
  },
  {
    number: "03",
    title: "Build and validate",
    description: "Configure, extend, and test the experience with clear feedback loops for your team."
  },
  {
    number: "04",
    title: "Launch with care",
    description: "Prepare data and users, support release activities, and document what comes next."
  }
];
const FAQS = [
  {
    question: "Do you work with an existing Salesforce org?",
    answer: "Yes. We can begin with a review of your current setup, workflows, integrations, and data before recommending a focused next step."
  },
  {
    question: "Can Salesforce connect to our other business systems?",
    answer: "Integration options depend on the systems, APIs, data ownership, and security requirements involved. We map those constraints before proposing an approach."
  },
  {
    question: "Do we need to migrate all our data at once?",
    answer: "Not necessarily. We help define what data is needed, how it should be mapped and checked, and whether a phased migration better fits your operations."
  }
];
const SALESFORCE_SOLUTION_AREAS = SOLUTION_PLATFORMS.find(({ id }) => id === "salesforce").solutions;
const SalesforcePage = ({
  onStartConsultation,
  onNavigateSolution
}) => /* @__PURE__ */ jsxs("div", { className: "salesforce-page", children: [
  /* @__PURE__ */ jsx("section", { className: "salesforce-hero", children: /* @__PURE__ */ jsxs("div", { className: "salesforce-shell", children: [
    /* @__PURE__ */ jsxs("div", { className: "salesforce-hero-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "salesforce-hero-copy", children: [
        /* @__PURE__ */ jsxs("div", { className: "salesforce-eyebrow", children: [
          /* @__PURE__ */ jsx("span", { className: "salesforce-eyebrow-dot" }),
          "CRM SYSTEMS / SALESFORCE"
        ] }),
        /* @__PURE__ */ jsx("h1", { children: "Make Salesforce work around the way your business works." }),
        /* @__PURE__ */ jsx("p", { children: "Thoughtful Salesforce configuration, custom development, and integrations\u2014planned around your processes, people, and existing systems." }),
        /* @__PURE__ */ jsxs("div", { className: "salesforce-hero-actions", children: [
          /* @__PURE__ */ jsxs("button", { type: "button", onClick: onStartConsultation, children: [
            "Talk through your CRM goals ",
            /* @__PURE__ */ jsx(ArrowUpRight, { size: 16 })
          ] }),
          /* @__PURE__ */ jsxs("a", { href: "#salesforce-capabilities", children: [
            "Explore capabilities ",
            /* @__PURE__ */ jsx(ArrowDownRight, { size: 15 })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "salesforce-hero-note", children: [
          /* @__PURE__ */ jsx(ShieldCheck, { size: 16 }),
          /* @__PURE__ */ jsx("span", { children: "Clear scope. Practical delivery. Your team stays in control." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "salesforce-visual", "aria-label": "Illustration of connected CRM workflows", children: [
        /* @__PURE__ */ jsxs("div", { className: "salesforce-visual-topline", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("span", { className: "salesforce-window-dot" }),
            " CRM WORKSPACE"
          ] }),
          /* @__PURE__ */ jsx("span", { children: "PROCESS OVERVIEW" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "salesforce-visual-board", children: [
          /* @__PURE__ */ jsxs("div", { className: "salesforce-workflow-card salesforce-workflow-card-main", children: [
            /* @__PURE__ */ jsxs("div", { className: "salesforce-workflow-heading", children: [
              /* @__PURE__ */ jsx("span", { className: "salesforce-cloud-mark", children: /* @__PURE__ */ jsx(Blocks, { size: 17 }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("strong", { children: "Customer lifecycle" }),
                /* @__PURE__ */ jsx("small", { children: "Connected team workflows" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "salesforce-live-indicator", children: "FLOW" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "salesforce-stage-list", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("span", { className: "salesforce-stage-icon", children: /* @__PURE__ */ jsx(Braces, { size: 13 }) }),
                /* @__PURE__ */ jsx("span", { children: "Lead capture" }),
                /* @__PURE__ */ jsx(Check, { size: 14 })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("span", { className: "salesforce-stage-icon", children: /* @__PURE__ */ jsx(ChartNoAxesCombined, { size: 13 }) }),
                /* @__PURE__ */ jsx("span", { children: "Opportunity review" }),
                /* @__PURE__ */ jsx(ArrowRight, { size: 14 })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("span", { className: "salesforce-stage-icon", children: /* @__PURE__ */ jsx(GitBranch, { size: 13 }) }),
                /* @__PURE__ */ jsx("span", { children: "Team handoff" }),
                /* @__PURE__ */ jsx(ArrowRight, { size: 14 })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "salesforce-flow-footer", children: [
              /* @__PURE__ */ jsx("span", { children: "Rules remain visible and maintainable" }),
              /* @__PURE__ */ jsx("span", { className: "salesforce-flow-progress", children: /* @__PURE__ */ jsx("i", {}) })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "salesforce-float-card salesforce-float-card-a", children: [
            /* @__PURE__ */ jsx("span", { className: "salesforce-float-icon", children: /* @__PURE__ */ jsx(Link2, { size: 15 }) }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Connected tools" }),
              /* @__PURE__ */ jsx("small", { children: "Integration map" })
            ] }),
            /* @__PURE__ */ jsx(Check, { size: 14 })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "salesforce-float-card salesforce-float-card-b", children: [
            /* @__PURE__ */ jsx("span", { className: "salesforce-sync-icon", children: /* @__PURE__ */ jsx(RefreshCw, { size: 15 }) }),
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Data migration" }),
              /* @__PURE__ */ jsx("small", { children: "Mapped for review" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "salesforce-orbit salesforce-orbit-one" }),
          /* @__PURE__ */ jsx("span", { className: "salesforce-orbit salesforce-orbit-two" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "salesforce-visual-caption", children: [
          /* @__PURE__ */ jsx("span", { children: "Illustrative workflow" }),
          /* @__PURE__ */ jsx("span", { children: "Designed for your operating model" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "salesforce-hero-bottom", children: [
      /* @__PURE__ */ jsx("span", { children: "BUILT AROUND YOUR TEAM" }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("i", {}),
        " Process first ",
        /* @__PURE__ */ jsx("i", {}),
        " Connected by design ",
        /* @__PURE__ */ jsx("i", {}),
        " Ready to evolve"
      ] })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx(SalesforceExperienceSections, {}),
  /* @__PURE__ */ jsx("section", { className: "salesforce-products", children: /* @__PURE__ */ jsxs("div", { className: "salesforce-shell", children: [
    /* @__PURE__ */ jsxs("div", { className: "salesforce-products-heading", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "salesforce-section-label", children: "SALESFORCE SOLUTION AREAS" }),
        /* @__PURE__ */ jsx("h2", { children: "Explore the workflows that make up your customer platform." })
      ] }),
      /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onNavigateSolution(""), children: [
        "Browse all platforms ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 14 })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "salesforce-products-grid", children: SALESFORCE_SOLUTION_AREAS.map((solution, index) => /* @__PURE__ */ jsxs("button", {
      type: "button",
      className: "salesforce-product-card",
      onClick: () => onNavigateSolution(solution.id),
      children: [
        /* @__PURE__ */ jsxs("span", { className: "salesforce-product-card-top", children: [
          `0${index + 1} / SOLUTION AREA`,
          /* @__PURE__ */ jsx(ArrowUpRight, { size: 14 })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "salesforce-product-logo", children: /* @__PURE__ */ jsx(BrandIcon, { brand: "salesforce" }) }),
        /* @__PURE__ */ jsx("strong", { children: solution.title }),
        /* @__PURE__ */ jsx("small", { children: solution.description }),
        /* @__PURE__ */ jsx("span", { className: "salesforce-product-more", children: "Explore solution" })
      ]
    }, solution.id)) })
  ] }) }),
  /* @__PURE__ */ jsx("section", { className: "salesforce-integration", children: /* @__PURE__ */ jsxs("div", { className: "salesforce-shell salesforce-integration-grid", children: [
    /* @__PURE__ */ jsxs("div", { className: "salesforce-integration-copy", children: [
      /* @__PURE__ */ jsx("p", { className: "salesforce-section-label", children: "INTEGRATION & DATA" }),
      /* @__PURE__ */ jsx("h2", { children: "Connect customer context across your business." }),
      /* @__PURE__ */ jsx("p", { children: "A useful CRM is part of a wider system. We plan how records move, where truth lives, and how teams can understand each handoff." }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx(Check, { size: 15 }),
          " API and event-based integration planning"
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx(Check, { size: 15 }),
          " Data mapping, validation, and migration paths"
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx(Check, { size: 15 }),
          " Access boundaries and operational ownership"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("button", { type: "button", onClick: onStartConsultation, children: [
        "Map your systems with us ",
        /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "salesforce-architecture", children: [
      /* @__PURE__ */ jsxs("div", { className: "salesforce-architecture-title", children: [
        /* @__PURE__ */ jsx("span", { children: "CONNECTED SYSTEMS" }),
        /* @__PURE__ */ jsx("span", { children: "REFERENCE MODEL" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "salesforce-architecture-map", children: [
        /* @__PURE__ */ jsxs("div", { className: "salesforce-system-node salesforce-system-edge", children: [
          /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Blocks, { size: 17 }) }),
          /* @__PURE__ */ jsx("strong", { children: "Customer channels" }),
          /* @__PURE__ */ jsx("small", { children: "Web \xB7 Support \xB7 Sales" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "salesforce-connector", children: [
          /* @__PURE__ */ jsx("i", {}),
          /* @__PURE__ */ jsx("i", {}),
          /* @__PURE__ */ jsx("i", {})
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "salesforce-system-node salesforce-system-core", children: [
          /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Layers3, { size: 20 }) }),
          /* @__PURE__ */ jsx("strong", { children: "Salesforce" }),
          /* @__PURE__ */ jsx("small", { children: "Shared CRM context" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "salesforce-connector", children: [
          /* @__PURE__ */ jsx("i", {}),
          /* @__PURE__ */ jsx("i", {}),
          /* @__PURE__ */ jsx("i", {})
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "salesforce-system-node salesforce-system-edge", children: [
          /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Database, { size: 17 }) }),
          /* @__PURE__ */ jsx("strong", { children: "Business systems" }),
          /* @__PURE__ */ jsx("small", { children: "Finance \xB7 Data \xB7 Tools" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "salesforce-architecture-foot", children: [
        /* @__PURE__ */ jsx(CircleHelp, { size: 15 }),
        /* @__PURE__ */ jsx("span", { children: "Integration choices depend on your systems, data, and security needs." })
      ] })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx("section", { className: "salesforce-delivery", children: /* @__PURE__ */ jsxs("div", { className: "salesforce-shell", children: [
    /* @__PURE__ */ jsxs("div", { className: "salesforce-delivery-heading", children: [
      /* @__PURE__ */ jsxs("div", { className: "salesforce-section-heading", children: [
        /* @__PURE__ */ jsx("p", { children: "HOW WE DELIVER" }),
        /* @__PURE__ */ jsx("h2", { children: "A considered path from first conversation to confident handover." })
      ] }),
      /* @__PURE__ */ jsx("p", { children: "The right implementation starts with clear decisions\u2014not a long feature list." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "salesforce-delivery-grid", children: DELIVERY_STEPS.map((step) => /* @__PURE__ */ jsxs("article", { className: "salesforce-delivery-step", children: [
      /* @__PURE__ */ jsx("span", { className: "salesforce-step-number", children: step.number }),
      /* @__PURE__ */ jsx("span", { className: "salesforce-step-line" }),
      /* @__PURE__ */ jsx("h3", { children: step.title }),
      /* @__PURE__ */ jsx("p", { children: step.description })
    ] }, step.number)) })
  ] }) }),
  /* @__PURE__ */ jsx("section", { className: "salesforce-faq", children: /* @__PURE__ */ jsxs("div", { className: "salesforce-shell salesforce-faq-grid", children: [
    /* @__PURE__ */ jsxs("div", { className: "salesforce-faq-intro", children: [
      /* @__PURE__ */ jsx("p", { className: "salesforce-section-label", children: "GOOD TO KNOW" }),
      /* @__PURE__ */ jsx("h2", { children: "Questions teams ask before changing their CRM." }),
      /* @__PURE__ */ jsx("p", { children: "Have a different question? We\u2019re happy to start with your context." }),
      /* @__PURE__ */ jsxs("button", { type: "button", onClick: onStartConsultation, children: [
        "Ask our team ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 15 })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "salesforce-faq-list", children: FAQS.map((faq) => /* @__PURE__ */ jsxs("details", { children: [
      /* @__PURE__ */ jsxs("summary", { children: [
        faq.question,
        /* @__PURE__ */ jsx(ChevronDown, { size: 17 })
      ] }),
      /* @__PURE__ */ jsx("p", { children: faq.answer })
    ] }, faq.question)) })
  ] }) }),
  /* @__PURE__ */ jsx(SalesforceLeadForm, {})
] });
export {
  SalesforcePage
};
