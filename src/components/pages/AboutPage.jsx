import { jsx, jsxs } from "react/jsx-runtime";
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  Compass,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  UsersRound
} from "lucide-react";
import {
  CLIENT_PROJECTS,
  ECOSYSTEM_TOOLS,
  FACTUAL_PROOF_METRICS,
  FAQ_ITEMS,
  FOUNDING_PARTNERS
} from "../../data/agencyContent";
import aboutHeroImage from "../../assets/images/about-qynvora-building.png";
import { useScrollReveal } from "../../lib/useScrollReveal";
import { FaqAccordion } from "../vengence/FaqAccordion";
import { LogoSlider } from "../vengence/LogoSlider";
import { LiquidButton } from "../vengence/LiquidButton";
const VALUES = [
  {
    icon: HeartHandshake,
    title: "Client clarity",
    description: "We make scope, milestones, ownership, and next steps visible from the first conversation."
  },
  {
    icon: ShieldCheck,
    title: "Accountability",
    description: "Named partners own delivery decisions, quality checks, and the handover\u2014not just the pitch."
  },
  {
    icon: BadgeCheck,
    title: "Integrity",
    description: "We set honest expectations, protect client work, and do not claim capabilities we cannot support."
  },
  {
    icon: Lightbulb,
    title: "Useful innovation",
    description: "We choose modern tools when they solve a real problem, not simply because they are new."
  },
  {
    icon: UsersRound,
    title: "Human-led work",
    description: "Automation can assist the team; people remain responsible for important client-facing decisions."
  }
];
const DELIVERY_STANDARDS = [
  "Written scope, acceptance criteria, timeline, and exclusions before kickoff.",
  "Version-controlled source code with clear setup and handover documentation.",
  "Responsive checks across mobile and desktop before delivery.",
  "Role-based access and privacy controls appropriate to the data handled.",
  "Client staging review and documented sign-off before launch.",
  "Secure credential transfer and clear post-launch support options."
];
const JOURNEY_STEPS = [
  {
    number: "01",
    label: "Listen & define",
    description: "We understand the people, workflow, constraints, and outcome before recommending a build."
  },
  {
    number: "02",
    label: "Plan the work",
    description: "The scope, acceptance criteria, milestones, and responsibilities are written down together."
  },
  {
    number: "03",
    label: "Build & review",
    description: "We work in visible stages, share progress, and verify the experience across real devices."
  },
  {
    number: "04",
    label: "Hand over clearly",
    description: "You receive the source, setup notes, launch checks, and a clear path for ongoing support."
  }
];
const CLIENT_LOGOS = CLIENT_PROJECTS.map((project) => ({
  src: project.logoUrl,
  alt: project.title
}));
const AboutPage = ({ onStartConsultation }) => {
  const registerReveal = useScrollReveal("about");
  return /* @__PURE__ */ jsxs("div", { className: "about-page qyn-page-enter", children: [
    /* @__PURE__ */ jsxs("section", { className: "about-hero", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          className: "about-hero-image",
          src: aboutHeroImage,
          alt: "",
          "aria-hidden": "true",
          fetchPriority: "high"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "about-hero-shade" }),
      /* @__PURE__ */ jsxs("div", { className: "about-hero-content", children: [
        /* @__PURE__ */ jsxs("div", { className: "about-hero-copy", children: [
          /* @__PURE__ */ jsx("p", { className: "about-eyebrow about-eyebrow-light", children: "About Qynvora" }),
          /* @__PURE__ */ jsxs("h1", { children: [
            "Clear thinking.",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("span", { children: "Dependable software." })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "about-hero-description", children: "We turn business ideas into useful digital products through thoughtful planning, accountable engineering, and careful delivery." }),
          /* @__PURE__ */ jsxs("a", { className: "about-hero-link", href: "#about-purpose", children: [
            "Get to know how we work",
            /* @__PURE__ */ jsx(ArrowDownRight, { "aria-hidden": "true", size: 16 })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "about-proof-row", "aria-label": "Qynvora at a glance", children: FACTUAL_PROOF_METRICS.map((metric) => /* @__PURE__ */ jsxs("div", { className: "about-proof-item", children: [
            /* @__PURE__ */ jsx("strong", { children: metric.value }),
            /* @__PURE__ */ jsx("span", { children: metric.label })
          ] }, metric.label)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "about-hero-note", children: [
          /* @__PURE__ */ jsx("span", { className: "about-hero-note-mark", children: /* @__PURE__ */ jsx(Compass, { "aria-hidden": "true", size: 17 }) }),
          /* @__PURE__ */ jsx("p", { className: "about-eyebrow about-eyebrow-light", children: "Our point of view" }),
          /* @__PURE__ */ jsx("h2", { children: "Small teams can make a meaningful difference." }),
          /* @__PURE__ */ jsx("p", { children: "The best work comes from clear ownership, close collaboration, and software built around the people who use it." }),
          /* @__PURE__ */ jsx("span", { className: "about-hero-note-line" }),
          /* @__PURE__ */ jsx("span", { className: "about-hero-note-caption", children: "People first \xB7 Progress with purpose" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "about-client-trust", children: [
        /* @__PURE__ */ jsx("span", { className: "about-client-trust-label", children: "Selected client projects" }),
        /* @__PURE__ */ jsx(
          LogoSlider,
          {
            logos: CLIENT_LOGOS,
            variant: "dark",
            speed: 34,
            className: "about-client-logo-slider"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      "section",
      {
        id: "about-purpose",
        className: "about-purpose-section",
        ref: registerReveal(0),
        children: /* @__PURE__ */ jsxs("div", { className: "about-section-shell about-purpose-panel", children: [
          /* @__PURE__ */ jsxs("div", { className: "about-section-heading", children: [
            /* @__PURE__ */ jsx("p", { className: "about-eyebrow", children: "Who we are" }),
            /* @__PURE__ */ jsx("h2", { children: "Technology should move your work forward." }),
            /* @__PURE__ */ jsx("p", { children: "Qynvora Solutions is a partner-led software agency focused on practical digital experiences, custom business tools, and responsible automation." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "about-purpose-grid", children: [
            /* @__PURE__ */ jsxs("article", { className: "about-purpose-card", children: [
              /* @__PURE__ */ jsx("span", { children: "Our mission" }),
              /* @__PURE__ */ jsx("h3", { children: "Make good technology more useful." }),
              /* @__PURE__ */ jsx("p", { children: "Help ambitious teams solve real business problems with software that is clear to use, reliable to run, and straightforward to own." })
            ] }),
            /* @__PURE__ */ jsxs("article", { className: "about-purpose-card", children: [
              /* @__PURE__ */ jsx("span", { children: "Our vision" }),
              /* @__PURE__ */ jsx("h3", { children: "Build lasting digital confidence." }),
              /* @__PURE__ */ jsx("p", { children: "Give growing businesses a trusted engineering partner as they improve customer experiences and everyday operations." })
            ] }),
            /* @__PURE__ */ jsxs("article", { className: "about-purpose-card", children: [
              /* @__PURE__ */ jsx("span", { children: "Our philosophy" }),
              /* @__PURE__ */ jsx("h3", { children: "Thoughtful by design. Accountable by default." }),
              /* @__PURE__ */ jsx("p", { children: "Listen closely, communicate honestly, and take responsibility for the outcome from first scope through final handover." })
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsx("section", { className: "about-values-section", ref: registerReveal(1), children: /* @__PURE__ */ jsxs("div", { className: "about-section-shell about-values-panel", children: [
      /* @__PURE__ */ jsxs("div", { className: "about-section-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "about-eyebrow", children: "What guides us" }),
        /* @__PURE__ */ jsx("h2", { children: "The principles behind every decision." }),
        /* @__PURE__ */ jsx("p", { children: "A few standards we bring to every partnership, project, and interaction." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "about-values-grid", children: VALUES.map(({ icon: Icon, title, description }, index) => /* @__PURE__ */ jsxs("article", { className: "about-value-card", children: [
        /* @__PURE__ */ jsx("span", { className: "about-value-icon", children: /* @__PURE__ */ jsx(Icon, { "aria-hidden": "true", size: 17, strokeWidth: 1.7 }) }),
        /* @__PURE__ */ jsxs("span", { className: "about-value-index", children: [
          "0",
          index + 1
        ] }),
        /* @__PURE__ */ jsx("h3", { children: title }),
        /* @__PURE__ */ jsx("p", { children: description })
      ] }, title)) }),
      /* @__PURE__ */ jsxs("div", { className: "about-code-panel", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "about-eyebrow about-eyebrow-light", children: "How we do business" }),
          /* @__PURE__ */ jsx("h3", { children: "Clear commitments. Careful execution." }),
          /* @__PURE__ */ jsx("p", { children: "Our delivery standards make quality, security, and client ownership part of the work\u2014not a last-minute checklist." })
        ] }),
        /* @__PURE__ */ jsxs("button", { type: "button", onClick: onStartConsultation, children: [
          "Discuss your project",
          /* @__PURE__ */ jsx(ArrowUpRight, { "aria-hidden": "true", size: 16 })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "about-journey-section", ref: registerReveal(2), children: /* @__PURE__ */ jsxs("div", { className: "about-section-shell", children: [
      /* @__PURE__ */ jsxs("div", { className: "about-section-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "about-eyebrow", children: "Our approach" }),
        /* @__PURE__ */ jsx("h2", { children: "From the first conversation to a confident handover." }),
        /* @__PURE__ */ jsx("p", { children: "A simple, collaborative path keeps the project understandable at every stage." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "about-journey-grid", children: JOURNEY_STEPS.map((step) => /* @__PURE__ */ jsxs("article", { className: "about-journey-step", children: [
        /* @__PURE__ */ jsx("span", { className: "about-journey-number", children: step.number }),
        /* @__PURE__ */ jsx("span", { className: "about-journey-rule" }),
        /* @__PURE__ */ jsx("p", { children: step.label }),
        /* @__PURE__ */ jsx("h3", { children: step.description })
      ] }, step.number)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "about-team-section", ref: registerReveal(3), children: /* @__PURE__ */ jsxs("div", { className: "about-section-shell about-team-panel", children: [
      /* @__PURE__ */ jsxs("div", { className: "about-section-heading", children: [
        /* @__PURE__ */ jsx("p", { className: "about-eyebrow", children: "Founding leadership" }),
        /* @__PURE__ */ jsx("h2", { children: "Clear owners. One collaborative team." }),
        /* @__PURE__ */ jsx("p", { children: "Meet the partners accountable for technical delivery, client relationships, and brand growth." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "about-team-grid", children: FOUNDING_PARTNERS.map((partner, index) => /* @__PURE__ */ jsxs("article", { className: "about-team-card", children: [
        /* @__PURE__ */ jsxs("div", { className: `about-team-art about-team-art-${index + 1}`, children: [
          /* @__PURE__ */ jsx("span", { children: partner.initials }),
          /* @__PURE__ */ jsx("span", { className: "about-team-art-orbit" }),
          /* @__PURE__ */ jsx("span", { className: "about-team-number", children: partner.number })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "about-team-card-body", children: [
          /* @__PURE__ */ jsx("p", { children: partner.roleTitle }),
          /* @__PURE__ */ jsx("h3", { children: partner.personName }),
          /* @__PURE__ */ jsx("span", { children: partner.ownership }),
          /* @__PURE__ */ jsx("div", { className: "about-team-divider" }),
          /* @__PURE__ */ jsx("p", { className: "about-team-accountability", children: partner.accountabilityNote })
        ] })
      ] }, partner.personName)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "about-work-section", ref: registerReveal(4), children: /* @__PURE__ */ jsxs("div", { className: "about-section-shell", children: [
      /* @__PURE__ */ jsxs("div", { className: "about-section-heading about-work-heading", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "about-eyebrow", children: "Selected client work" }),
          /* @__PURE__ */ jsx("h2", { children: "Built with real businesses, for real needs." }),
          /* @__PURE__ */ jsx("p", { children: "A look at three client projects and the businesses they support." })
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "#/work", className: "about-text-link", children: [
          "Explore all work ",
          /* @__PURE__ */ jsx(ArrowUpRight, { "aria-hidden": "true", size: 15 })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "about-client-work-grid", children: CLIENT_PROJECTS.map((project, index) => /* @__PURE__ */ jsxs("article", { className: "about-client-work-card", children: [
        /* @__PURE__ */ jsxs("div", { className: `about-client-work-art about-client-work-art-${index + 1}`, children: [
          /* @__PURE__ */ jsxs("span", { className: "about-client-work-index", children: [
            "0",
            index + 1
          ] }),
          /* @__PURE__ */ jsx("span", { className: "about-client-logo-frame", children: /* @__PURE__ */ jsx("img", { src: project.logoUrl, alt: `${project.title} logo`, loading: "lazy" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "about-client-work-body", children: [
          /* @__PURE__ */ jsx("span", { className: "about-client-industry", children: project.industry }),
          /* @__PURE__ */ jsx("h3", { children: project.title }),
          /* @__PURE__ */ jsx("p", { children: project.problem }),
          /* @__PURE__ */ jsxs("div", { className: "about-client-work-actions", children: [
            /* @__PURE__ */ jsxs("a", { href: project.repoUrl, target: "_blank", rel: "noreferrer", children: [
              "View repository ",
              /* @__PURE__ */ jsx(ArrowUpRight, { "aria-hidden": "true", size: 14 })
            ] }),
            project.websiteUrl && /* @__PURE__ */ jsxs("a", { href: project.websiteUrl, target: "_blank", rel: "noreferrer", children: [
              "Live site ",
              /* @__PURE__ */ jsx(ArrowUpRight, { "aria-hidden": "true", size: 14 })
            ] })
          ] })
        ] })
      ] }, project.id)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "about-standards-section", ref: registerReveal(5), children: /* @__PURE__ */ jsxs("div", { className: "about-section-shell about-standards-grid", children: [
      /* @__PURE__ */ jsxs("div", { className: "about-standards-copy", children: [
        /* @__PURE__ */ jsx("p", { className: "about-eyebrow", children: "Our delivery standards" }),
        /* @__PURE__ */ jsx("h2", { children: "Good work should be easy to trust\u2014and own." }),
        /* @__PURE__ */ jsx("p", { children: "Every project is guided by practical checks that protect quality and make the next step clear." }),
        /* @__PURE__ */ jsx("div", { className: "about-tools-list", children: ECOSYSTEM_TOOLS.slice(0, 4).map((tool) => /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx("strong", { children: tool.name }),
          /* @__PURE__ */ jsx("small", { children: tool.role })
        ] }, tool.name)) })
      ] }),
      /* @__PURE__ */ jsx("ul", { className: "about-standards-list", children: DELIVERY_STANDARDS.map((standard) => /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx(BadgeCheck, { "aria-hidden": "true", size: 17 }),
        /* @__PURE__ */ jsx("span", { children: standard })
      ] }, standard)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "about-faq-section", ref: registerReveal(6), children: /* @__PURE__ */ jsxs("div", { className: "about-section-shell about-faq-grid", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "about-eyebrow", children: "Good to know" }),
        /* @__PURE__ */ jsx("h2", { children: "Questions before we get started?" }),
        /* @__PURE__ */ jsx("p", { children: "Straight answers about how we plan projects, protect client work, and use AI responsibly." }),
        /* @__PURE__ */ jsxs(LiquidButton, { variant: "primary", size: "sm", onClick: onStartConsultation, children: [
          /* @__PURE__ */ jsx("span", { children: "Talk to our team" }),
          /* @__PURE__ */ jsx(ArrowUpRight, { className: "qyn-arrow-diag", size: 15 })
        ] })
      ] }),
      /* @__PURE__ */ jsx(FaqAccordion, { items: FAQ_ITEMS })
    ] }) })
  ] });
};
export {
  AboutPage
};
