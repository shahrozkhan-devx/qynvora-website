import { jsx, jsxs } from "react/jsx-runtime";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Cloud,
  ChevronRight,
  CircleCheck,
  Code2,
  Database,
  FileCheck2,
  Layers3,
  Lightbulb,
  LockKeyhole,
  GitBranch,
  Search,
  ShieldCheck,
  Smartphone,
  Workflow
} from "lucide-react";
import { useScrollReveal } from "../../lib/useScrollReveal";
import { FaqAccordion } from "../vengence/FaqAccordion";
import { BrandIcon } from "../BrandIcon";
import "../FeatureSections.css";
const VISUAL_LABELS = {
  website: "Website interface concept",
  mobile: "Mobile product interface concept",
  software: "Business software dashboard concept",
  mvp: "Product planning workspace concept",
  integration: "Connected business systems map"
};
const TECH_ICONS = {
  code: Code2,
  database: Database,
  analytics: BarChart3,
  cloud: Cloud,
  search: Search,
  mobile: Smartphone,
  layers: Layers3,
  shield: ShieldCheck,
  workflow: Workflow
};
const TECH_LABELS = {
  "REST APIs": "API",
  "Role-based access": "RBAC",
  "Cloud hosting": "CLOUD",
  "Workflow analytics": "DATA",
  "Product analytics": "DATA",
  "Responsive UI": "UI",
  Prototypes: "MVP",
  "Web applications": "WEB",
  "API integrations": "API",
  Webhooks: "HOOK",
  "OAuth 2.0": "OAUTH",
  JSON: "JSON",
  "Queue patterns": "QUEUE",
  "Structured logs": "LOG"
};
const getVisualIcon = (visual) => {
  if (visual === "mobile") return Smartphone;
  if (visual === "software") return Workflow;
  if (visual === "mvp") return Lightbulb;
  if (visual === "integration") return Database;
  return Layers3;
};
const SOFTWARE_ASSURANCE_AREAS = [
  {
    label: "01 / APPLICATION SECURITY",
    points: [
      "Role-based permissions for the work each person owns",
      "Agree data handling and integration boundaries before build",
      "Review sensitive flows and error states as part of delivery"
    ],
    icons: [LockKeyhole, ShieldCheck, Search]
  },
  {
    label: "02 / QUALITY & DELIVERY",
    points: [
      "Acceptance criteria for the critical workflows",
      "Review checkpoints and tested release candidates",
      "Deployment and recovery steps agreed for your stack"
    ],
    icons: [Check, CircleCheck, FileCheck2]
  },
  {
    label: "03 / CLIENT OWNERSHIP",
    points: [
      "Repository access and IP terms documented in the agreement",
      "Architecture and delivery decisions shared for review",
      "Handover notes and account responsibilities made explicit"
    ],
    icons: [Code2, GitBranch, Layers3]
  }
];
const SoftwareArchitectureVisual = () => /* @__PURE__ */ jsxs("div", { className: "service-architecture-visual", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsx("div", { className: "service-architecture-orbit service-architecture-orbit-one" }),
  /* @__PURE__ */ jsx("div", { className: "service-architecture-orbit service-architecture-orbit-two" }),
  /* @__PURE__ */ jsxs("div", { className: "service-architecture-node service-architecture-node-users", children: [
    /* @__PURE__ */ jsx(Layers3, { size: 15 }),
    /* @__PURE__ */ jsx("span", { children: "TEAM ROLES" })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "service-architecture-node service-architecture-node-data", children: [
    /* @__PURE__ */ jsx(Database, { size: 15 }),
    /* @__PURE__ */ jsx("span", { children: "SHARED DATA" })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "service-architecture-node service-architecture-node-flow", children: [
    /* @__PURE__ */ jsx(Workflow, { size: 15 }),
    /* @__PURE__ */ jsx("span", { children: "WORKFLOWS" })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "service-architecture-core", children: [
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx(LockKeyhole, { size: 15 }),
      " QYNVORA / SYSTEM MAP"
    ] }),
    /* @__PURE__ */ jsxs("strong", { children: [
      "One system.",
      /* @__PURE__ */ jsx("br", {}),
      "Clear boundaries."
    ] }),
    /* @__PURE__ */ jsxs("i", { children: [
      /* @__PURE__ */ jsx("b", {}),
      /* @__PURE__ */ jsx("b", {}),
      /* @__PURE__ */ jsx("b", {})
    ] })
  ] })
] });
const MvpRoadmapVisual = () => /* @__PURE__ */ jsxs("div", { className: "service-mvp-visual", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsxs("div", { className: "service-mvp-visual-top", children: [
    /* @__PURE__ */ jsx("span", { children: "PRODUCT WORKSPACE" }),
    /* @__PURE__ */ jsx("span", { children: "FIRST RELEASE / 01" })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "service-mvp-question", children: [
    /* @__PURE__ */ jsx("span", { children: "THE FIRST QUESTION" }),
    /* @__PURE__ */ jsx("strong", { children: "What does a user need to do first?" }),
    /* @__PURE__ */ jsxs("i", { children: [
      /* @__PURE__ */ jsx("b", {}),
      /* @__PURE__ */ jsx("b", {}),
      /* @__PURE__ */ jsx("b", {}),
      /* @__PURE__ */ jsx("b", {})
    ] })
  ] }),
  /* @__PURE__ */ jsx("div", { className: "service-mvp-roadmap", children: [
    ["01", "Validate"],
    ["02", "Prototype"],
    ["03", "Learn"]
  ].map(([number, label], index) => /* @__PURE__ */ jsxs("span", { className: index === 0 ? "is-active" : "", children: [
    /* @__PURE__ */ jsx("i", { children: number }),
    /* @__PURE__ */ jsx("b", { children: label })
  ] }, number)) }),
  /* @__PURE__ */ jsxs("div", { className: "service-mvp-footnote", children: [
    /* @__PURE__ */ jsx(CircleCheck, { size: 14 }),
    " Keep the scope small. Keep the next step visible."
  ] })
] });
const IntegrationFlowVisual = () => /* @__PURE__ */ jsxs("div", { className: "integration-flow-visual", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsxs("div", { className: "integration-flow-heading", children: [
    /* @__PURE__ */ jsx("span", { children: "CONNECTED SYSTEMS" }),
    /* @__PURE__ */ jsxs("i", { children: [
      /* @__PURE__ */ jsx("b", {}),
      " MAP / 01"
    ] })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "integration-flow-canvas", children: [
    /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 500 250", preserveAspectRatio: "none", children: [
      /* @__PURE__ */ jsx("path", { d: "M92 54 C153 54 164 112 210 120" }),
      /* @__PURE__ */ jsx("path", { d: "M408 54 C347 54 336 112 290 120" }),
      /* @__PURE__ */ jsx("path", { d: "M92 196 C153 196 164 138 210 130" }),
      /* @__PURE__ */ jsx("path", { d: "M408 196 C347 196 336 138 290 130" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "integration-flow-node integration-flow-node-crm", children: [
      /* @__PURE__ */ jsx(Code2, { size: 15 }),
      /* @__PURE__ */ jsx("span", { children: "CRM" }),
      /* @__PURE__ */ jsx("small", { children: "Customer records" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "integration-flow-node integration-flow-node-ops", children: [
      /* @__PURE__ */ jsx(Workflow, { size: 15 }),
      /* @__PURE__ */ jsx("span", { children: "OPERATIONS" }),
      /* @__PURE__ */ jsx("small", { children: "Team workflows" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "integration-flow-node integration-flow-node-store", children: [
      /* @__PURE__ */ jsx(Database, { size: 15 }),
      /* @__PURE__ */ jsx("span", { children: "DATA" }),
      /* @__PURE__ */ jsx("small", { children: "Reliable sync" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "integration-flow-node integration-flow-node-billing", children: [
      /* @__PURE__ */ jsx(Cloud, { size: 15 }),
      /* @__PURE__ */ jsx("span", { children: "PLATFORMS" }),
      /* @__PURE__ */ jsx("small", { children: "Existing tools" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "integration-flow-core", children: [
      /* @__PURE__ */ jsx(Workflow, { size: 17 }),
      /* @__PURE__ */ jsxs("strong", { children: [
        "One connected",
        /* @__PURE__ */ jsx("br", {}),
        "workflow"
      ] }),
      /* @__PURE__ */ jsx("span", { children: "Clear data. Fewer handoffs." })
    ] })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "integration-flow-footer", children: [
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("i", {}),
      " SYNC STATUS"
    ] }),
    /* @__PURE__ */ jsx("strong", { children: "Boundaries agreed before build" })
  ] })
] });
const ServiceVisual = ({ content }) => {
  const Icon = getVisualIcon(content.visual);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: `service-landing-visual service-landing-visual-${content.visual}`,
      role: "img",
      "aria-label": VISUAL_LABELS[content.visual],
      children: [
        /* @__PURE__ */ jsx("div", { className: "service-visual-orbit service-visual-orbit-one" }),
        /* @__PURE__ */ jsx("div", { className: "service-visual-orbit service-visual-orbit-two" }),
        content.visual === "mobile" ? /* @__PURE__ */ jsxs("div", { className: "service-mobile-devices", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxs("div", { className: "service-phone service-phone-back", children: [
            /* @__PURE__ */ jsx("span", { className: "service-phone-camera" }),
            /* @__PURE__ */ jsx("span", { className: "service-mobile-label", children: "Activity" }),
            /* @__PURE__ */ jsxs("span", { className: "service-mobile-chart", children: [
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {})
            ] }),
            /* @__PURE__ */ jsx("span", { className: "service-mobile-row" }),
            /* @__PURE__ */ jsx("span", { className: "service-mobile-row short" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "service-phone", children: [
            /* @__PURE__ */ jsx("span", { className: "service-phone-camera" }),
            /* @__PURE__ */ jsx("span", { className: "service-mobile-greeting", children: "Good morning" }),
            /* @__PURE__ */ jsx("span", { className: "service-mobile-title", children: "Your workspace" }),
            /* @__PURE__ */ jsxs("span", { className: "service-mobile-summary", children: [
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("b", { children: "3 tasks" }),
                /* @__PURE__ */ jsx("small", { children: "Ready for review" })
              ] }),
              /* @__PURE__ */ jsx(ChevronRight, { size: 13 })
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "service-mobile-summary", children: [
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("b", { children: "Project update" }),
                /* @__PURE__ */ jsx("small", { children: "Latest activity" })
              ] }),
              /* @__PURE__ */ jsx(ChevronRight, { size: 13 })
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "service-mobile-nav", children: [
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {})
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "service-platform-chip", children: [
            /* @__PURE__ */ jsx(Icon, { size: 14 }),
            " Designed for real use"
          ] })
        ] }) : content.visual === "software" ? /* @__PURE__ */ jsx(SoftwareArchitectureVisual, {}) : content.visual === "mvp" ? /* @__PURE__ */ jsx(MvpRoadmapVisual, {}) : content.visual === "integration" ? /* @__PURE__ */ jsx(IntegrationFlowVisual, {}) : /* @__PURE__ */ jsxs("div", { className: "service-browser-window", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxs("div", { className: "service-browser-top", children: [
            /* @__PURE__ */ jsxs("span", { children: [
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {})
            ] }),
            /* @__PURE__ */ jsx("b", { children: "QYNVORA / DIGITAL EXPERIENCE" }),
            /* @__PURE__ */ jsxs("span", { className: "service-browser-status", children: [
              /* @__PURE__ */ jsx("i", {}),
              " IN PROGRESS"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "service-browser-content", children: [
            /* @__PURE__ */ jsxs("div", { className: "service-browser-sidebar", children: [
              /* @__PURE__ */ jsx("span", { className: "service-browser-brand", children: /* @__PURE__ */ jsx(Icon, { size: 15 }) }),
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {}),
              /* @__PURE__ */ jsx("i", {})
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "service-browser-main", children: [
              /* @__PURE__ */ jsxs("div", { className: "service-browser-heading", children: [
                /* @__PURE__ */ jsx("span", { children: "A CLEARER WAY TO WORK" }),
                /* @__PURE__ */ jsx("b", { children: "Make room for what\u2019s next." }),
                /* @__PURE__ */ jsx("small", { children: "Simple systems. Thoughtful details. A plan you can follow." })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "service-browser-stats", children: [
                /* @__PURE__ */ jsxs("span", { children: [
                  /* @__PURE__ */ jsx("small", { children: "Page structure" }),
                  /* @__PURE__ */ jsx("b", { children: "Organized" }),
                  /* @__PURE__ */ jsx("i", {})
                ] }),
                /* @__PURE__ */ jsxs("span", { children: [
                  /* @__PURE__ */ jsx("small", { children: "Content" }),
                  /* @__PURE__ */ jsx("b", { children: "Easy to find" }),
                  /* @__PURE__ */ jsx("i", {})
                ] }),
                /* @__PURE__ */ jsxs("span", { children: [
                  /* @__PURE__ */ jsx("small", { children: "Experience" }),
                  /* @__PURE__ */ jsx("b", { children: "Responsive" }),
                  /* @__PURE__ */ jsx("i", {})
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "service-browser-lines", children: [
                /* @__PURE__ */ jsx("span", {}),
                /* @__PURE__ */ jsx("span", {}),
                /* @__PURE__ */ jsx("span", {})
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "service-browser-bottom", children: [
                /* @__PURE__ */ jsxs("span", { children: [
                  /* @__PURE__ */ jsx(CircleCheck, { size: 13 }),
                  " Clear next steps"
                ] }),
                /* @__PURE__ */ jsx(ArrowUpRight, { size: 14 })
              ] })
            ] })
          ] })
        ] }),
        content.visual !== "mvp" && content.visual !== "integration" && /* @__PURE__ */ jsxs("div", { className: "service-visual-caption", children: [
          /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Icon, { size: 14 }) }),
          /* @__PURE__ */ jsxs("span", { children: [
            "Thoughtful by design",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("b", { children: "Built around your needs" })
          ] })
        ] })
      ]
    }
  );
};
const ServiceLandingPage = ({
  content,
  onStartConsultation
}) => {
  const registerReveal = useScrollReveal(`service-detail-${content.id}`);
  return /* @__PURE__ */ jsxs("div", { className: `service-detail-page service-detail-${content.id} qyn-page-enter`, children: [
    /* @__PURE__ */ jsxs("section", { className: "service-detail-hero", children: [
      /* @__PURE__ */ jsx("div", { className: "service-detail-hero-glow" }),
      /* @__PURE__ */ jsxs("div", { className: "service-detail-shell service-detail-hero-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: "service-detail-hero-copy", children: [
          /* @__PURE__ */ jsxs("a", { className: "service-detail-back", href: "#/services", children: [
            /* @__PURE__ */ jsx(ArrowRight, { size: 13 }),
            " All services"
          ] }),
          /* @__PURE__ */ jsx("p", { className: "service-detail-eyebrow", children: content.eyebrow }),
          /* @__PURE__ */ jsx("h1", { children: content.title }),
          /* @__PURE__ */ jsx("p", { className: "service-detail-lede", children: content.description }),
          /* @__PURE__ */ jsxs("div", { className: "service-detail-hero-actions", children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => onStartConsultation(content.serviceDivision),
                children: [
                  "Start a conversation ",
                  /* @__PURE__ */ jsx(ArrowUpRight, { size: 15 })
                ]
              }
            ),
            /* @__PURE__ */ jsxs("a", { href: "#service-detail-work", children: [
              "Explore our approach ",
              /* @__PURE__ */ jsx(ArrowDown, { size: 15 })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx(ServiceVisual, { content })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "service-detail-shell service-detail-proof", children: content.heroPoints.map((point, index) => /* @__PURE__ */ jsxs("div", { className: "service-detail-proof-item", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "0",
          index + 1
        ] }),
        /* @__PURE__ */ jsx("strong", { children: point })
      ] }, point)) })
    ] }),
    /* @__PURE__ */ jsx("section", { id: "service-detail-work", className: "service-detail-intro", ref: registerReveal(0), children: /* @__PURE__ */ jsxs("div", { className: "service-detail-shell service-detail-intro-grid", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "What we do" }),
        /* @__PURE__ */ jsx("h2", { children: content.whatWeDoTitle })
      ] }),
      /* @__PURE__ */ jsx("p", { children: content.whatWeDoDescription })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "service-detail-fit-wrap", ref: registerReveal(1), children: /* @__PURE__ */ jsxs("div", { className: "service-detail-shell service-detail-panel", children: [
      /* @__PURE__ */ jsxs("div", { className: "service-detail-section-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "Where this fits" }),
        /* @__PURE__ */ jsx("h2", { children: content.fitTitle }),
        /* @__PURE__ */ jsx("p", { children: content.fitDescription })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "service-detail-fit-grid", children: content.fitCards.map((card, index) => /* @__PURE__ */ jsxs("article", { className: "service-detail-fit-card", children: [
        /* @__PURE__ */ jsx("span", { children: card.label || `OPTION 0${index + 1}` }),
        /* @__PURE__ */ jsx("h3", { children: card.title }),
        /* @__PURE__ */ jsx("p", { children: card.description }),
        /* @__PURE__ */ jsx("i", { className: "service-detail-card-dot" })
      ] }, card.title)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "service-detail-challenges-wrap", ref: registerReveal(2), children: /* @__PURE__ */ jsxs("div", { className: "service-detail-shell service-detail-panel", children: [
      /* @__PURE__ */ jsxs("div", { className: "service-detail-section-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "Key challenges" }),
        /* @__PURE__ */ jsx("h2", { children: content.challengeTitle })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "service-detail-challenges-grid", children: content.challenges.map((challenge, index) => /* @__PURE__ */ jsxs("article", { className: "service-detail-challenge-card", children: [
        /* @__PURE__ */ jsxs("span", { className: `service-detail-challenge-tag service-detail-challenge-tag-${index + 1}`, children: [
          "0",
          index + 1
        ] }),
        /* @__PURE__ */ jsx("h3", { children: challenge.title }),
        /* @__PURE__ */ jsx("p", { children: challenge.description })
      ] }, challenge.title)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "service-detail-principles-wrap", ref: registerReveal(3), children: /* @__PURE__ */ jsxs("div", { className: "service-detail-shell service-detail-principles", children: [
      /* @__PURE__ */ jsxs("div", { className: "service-detail-section-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "Why Qynvora" }),
        /* @__PURE__ */ jsx("h2", { children: content.principlesTitle })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "service-detail-principles-grid", children: content.principles.map((principle, index) => /* @__PURE__ */ jsxs("article", { className: "service-detail-principle-card", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "0",
          index + 1
        ] }),
        /* @__PURE__ */ jsx("h3", { children: principle.title }),
        /* @__PURE__ */ jsx("p", { children: principle.description })
      ] }, principle.title)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "service-detail-offerings", ref: registerReveal(4), children: /* @__PURE__ */ jsxs("div", { className: "service-detail-shell", children: [
      /* @__PURE__ */ jsxs("div", { className: "service-detail-section-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "What we build" }),
        /* @__PURE__ */ jsx("h2", { children: content.offeringsTitle })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "service-detail-offerings-grid", children: content.offerings.map((offering, index) => /* @__PURE__ */ jsxs("article", { className: "service-detail-offering-card", children: [
        /* @__PURE__ */ jsx("span", { className: "service-detail-offering-icon", children: index % 3 === 0 ? /* @__PURE__ */ jsx(Code2, { size: 16 }) : index % 3 === 1 ? /* @__PURE__ */ jsx(Layers3, { size: 16 }) : /* @__PURE__ */ jsx(Workflow, { size: 16 }) }),
        /* @__PURE__ */ jsxs("span", { className: "service-detail-offering-number", children: [
          "0",
          index + 1
        ] }),
        /* @__PURE__ */ jsx("h3", { children: offering.title }),
        /* @__PURE__ */ jsx("p", { children: offering.description })
      ] }, offering.title)) })
    ] }) }),
    content.id === "custom-software" && /* @__PURE__ */ jsx(
      SoftwareAssuranceSection,
      {
        onStartConsultation: () => onStartConsultation(content.serviceDivision)
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "service-detail-tech-integration-wrap", ref: registerReveal(5), children: /* @__PURE__ */ jsxs("div", { className: "service-detail-shell service-detail-tech-integration-panel", children: [
      /* @__PURE__ */ jsxs("div", { className: "service-detail-tech-column", children: [
        /* @__PURE__ */ jsxs("header", { className: "service-detail-section-heading", children: [
          /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "Technologies" }),
          /* @__PURE__ */ jsx("h2", { children: content.technologyTitle }),
          /* @__PURE__ */ jsx("p", { children: "Tools are selected to fit your product, existing systems, and team." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "service-detail-tech-groups", children: content.technologyGroups.map((group) => /* @__PURE__ */ jsxs("article", { className: "service-detail-tech-group", children: [
          /* @__PURE__ */ jsx("h3", { children: group.title }),
          /* @__PURE__ */ jsx("div", { className: "service-detail-tech-tools", children: group.tools.map((tool) => {
            return /* @__PURE__ */ jsxs("div", { className: "service-detail-tech-tool", children: [
              /* @__PURE__ */ jsx("span", { className: `service-detail-tech-icon${tool.brand ? " service-detail-tech-icon-brand" : " service-detail-tech-icon-concept"}`, "aria-hidden": "true", children: tool.brand ? /* @__PURE__ */ jsx(BrandIcon, { brand: tool.brand, className: "service-detail-tech-brand" }) : /* @__PURE__ */ jsx("span", { className: "service-detail-tech-concept-mark", children: TECH_LABELS[tool.name] || tool.name.slice(0, 4).toUpperCase() }) }),
              /* @__PURE__ */ jsx("span", { children: tool.name })
            ] }, tool.name);
          }) })
        ] }, group.title)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "service-detail-integration-column", children: [
        /* @__PURE__ */ jsxs("header", { className: "service-detail-section-heading", children: [
          /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "Integration" }),
          /* @__PURE__ */ jsx("h2", { children: content.integrationTitle }),
          /* @__PURE__ */ jsx("p", { children: content.integrationDescription })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "service-detail-integration-areas", children: content.integrationAreas.map((area) => {
          const Icon = TECH_ICONS[area.icon];
          return /* @__PURE__ */ jsxs("article", { className: "service-detail-integration-area", children: [
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: /* @__PURE__ */ jsx(Icon, { size: 15 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { children: area.title }),
              /* @__PURE__ */ jsx("p", { children: area.description })
            ] })
          ] }, area.title);
        }) }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            className: "service-detail-integration-cta",
            type: "button",
            onClick: () => onStartConsultation(content.serviceDivision),
            children: [
              "Discuss your integration requirements ",
              /* @__PURE__ */ jsx(ArrowUpRight, { size: 14 })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "service-detail-process", ref: registerReveal(6), children: /* @__PURE__ */ jsxs("div", { className: "service-detail-shell", children: [
      /* @__PURE__ */ jsxs("div", { className: "service-detail-section-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "Our process" }),
        /* @__PURE__ */ jsx("h2", { children: content.processTitle }),
        /* @__PURE__ */ jsx("p", { children: content.processDescription })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "service-detail-process-grid", children: content.process.map((step, index) => /* @__PURE__ */ jsxs("article", { className: "service-detail-process-card", children: [
        /* @__PURE__ */ jsxs("span", { className: "service-detail-process-index", children: [
          "0",
          index + 1
        ] }),
        /* @__PURE__ */ jsx("span", { className: "service-detail-process-rule" }),
        /* @__PURE__ */ jsx("h3", { children: step.title }),
        /* @__PURE__ */ jsx("p", { children: step.description }),
        /* @__PURE__ */ jsxs("span", { className: "service-detail-process-output", children: [
          /* @__PURE__ */ jsx(FileCheck2, { size: 13 }),
          " Review point included"
        ] })
      ] }, step.title)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "service-detail-engagement-wrap", ref: registerReveal(7), children: /* @__PURE__ */ jsxs("div", { className: "service-detail-shell service-detail-panel", children: [
      /* @__PURE__ */ jsxs("div", { className: "service-detail-section-heading service-detail-engagement-heading", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "Engagement models" }),
          /* @__PURE__ */ jsx("h2", { children: content.engagementTitle })
        ] }),
        /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onStartConsultation(content.serviceDivision), children: [
          "Find a starting point ",
          /* @__PURE__ */ jsx(ArrowUpRight, { size: 14 })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "service-detail-engagement-grid", children: content.engagements.map((engagement, index) => /* @__PURE__ */ jsxs("article", { className: "service-detail-engagement-card", children: [
        /* @__PURE__ */ jsx("span", { children: engagement.label || `MODEL 0${index + 1}` }),
        /* @__PURE__ */ jsx("h3", { children: engagement.title }),
        /* @__PURE__ */ jsx("p", { children: engagement.description }),
        /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onStartConsultation(content.serviceDivision), children: [
          "Discuss this option ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 13 })
        ] })
      ] }, engagement.title)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "service-detail-faq", ref: registerReveal(8), children: /* @__PURE__ */ jsxs("div", { className: "service-detail-shell service-detail-faq-grid", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "Frequently asked questions" }),
        /* @__PURE__ */ jsx("h2", { children: "Useful answers before you begin." }),
        /* @__PURE__ */ jsx("p", { children: "Every project is different. We\u2019ll confirm a practical scope, responsibilities, and next steps before work begins." }),
        /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onStartConsultation(content.serviceDivision), children: [
          "Ask our team ",
          /* @__PURE__ */ jsx(ArrowUpRight, { size: 14 })
        ] })
      ] }),
      /* @__PURE__ */ jsx(FaqAccordion, { items: content.faqs })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "service-detail-cta", children: /* @__PURE__ */ jsxs("div", { className: "service-detail-shell service-detail-cta-panel", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "service-detail-kicker", children: "Let\u2019s build with purpose" }),
        /* @__PURE__ */ jsx("h2", { children: "Have a clear outcome in mind?" }),
        /* @__PURE__ */ jsx("p", { children: "Tell us what you\u2019re trying to improve. We\u2019ll help shape a sensible first step and a scope your team can review." })
      ] }),
      /* @__PURE__ */ jsxs("button", { type: "button", onClick: () => onStartConsultation(content.serviceDivision), children: [
        "Talk to Qynvora ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 15 })
      ] })
    ] }) })
  ] });
};
const SoftwareAssuranceSection = ({
  onStartConsultation
}) => /* @__PURE__ */ jsx("section", { className: "custom-assurance-section", "aria-labelledby": "custom-assurance-title", children: /* @__PURE__ */ jsxs("div", { className: "custom-assurance-shell", children: [
  /* @__PURE__ */ jsxs("header", { className: "custom-assurance-heading", children: [
    /* @__PURE__ */ jsx("p", { children: "Assurance / custom software" }),
    /* @__PURE__ */ jsx("h2", { id: "custom-assurance-title", children: "Security, Compliance, and Governance." }),
    /* @__PURE__ */ jsx("span", { children: "We identify applicable requirements early and agree safeguards for your product, data, and operating environment. Delivery decisions are documented; we do not imply certifications that have not been verified." })
  ] }),
  /* @__PURE__ */ jsx("div", { className: "custom-assurance-flow", children: SOFTWARE_ASSURANCE_AREAS.map((area, index) => /* @__PURE__ */ jsxs("article", { className: `custom-assurance-row custom-assurance-row-${index + 1}`, children: [
    /* @__PURE__ */ jsxs("div", { className: "custom-assurance-copy", children: [
      /* @__PURE__ */ jsx("span", { className: "custom-assurance-label", children: area.label }),
      /* @__PURE__ */ jsx("ul", { children: area.points.map((point) => /* @__PURE__ */ jsx("li", { children: point }, point)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "custom-assurance-diagram", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("div", { className: "custom-assurance-plane" }),
      /* @__PURE__ */ jsx("div", { className: "custom-assurance-tiles", children: area.icons.map((Icon, iconIndex) => /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Icon, { size: 16 }) }, `${area.label}-${iconIndex}`)) }),
      /* @__PURE__ */ jsx("i", { className: "custom-assurance-node" })
    ] }),
    /* @__PURE__ */ jsx("span", { className: "custom-assurance-spacer", "aria-hidden": "true" })
  ] }, area.label)) }),
  /* @__PURE__ */ jsxs("div", { className: "custom-assurance-footer", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("span", { className: "custom-assurance-footer-icon", children: /* @__PURE__ */ jsx(FileCheck2, { size: 21 }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("strong", { children: "Client-owned delivery, clearly documented." }),
        /* @__PURE__ */ jsx("p", { children: "Scope, source access, agreed IP ownership, and handover responsibilities are recorded before delivery." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("aside", { children: [
      /* @__PURE__ */ jsx("h3", { children: "Need to discuss a security requirement?" }),
      /* @__PURE__ */ jsxs("button", { type: "button", onClick: onStartConsultation, children: [
        "Talk through your requirements ",
        /* @__PURE__ */ jsx(ArrowUpRight, { size: 14 })
      ] })
    ] })
  ] })
] }) });
export {
  ServiceLandingPage
};
