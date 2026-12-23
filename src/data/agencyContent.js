import demoCommerceImage from "../assets/images/demo_web_commerce_1797499197540.jpg";
import demoSoftwareImage from "../assets/images/demo_custom_software_1797499194940.jpg";
import demoAiImage from "../assets/images/demo_ai_automation_1797499196480.jpg";

const HERO_IMAGE_URL = "/src/assets/images/hero_qynvora_architecture_1797499195925.jpg";
const QYNVORA_LOGO_URL = "/assets/aistudio/qynvora-logo_81e7cf17.jpeg";
const CLIENT_PROJECTS = [
  {
    id: "client-seastride",
    title: "Seastride Engineering",
    category: "Web Development",
    industry: "Marine & Industrial Engineering",
    proofLabel: "Client project",
    imageUrl: "/assets/projects/seastride-preview.webp",
    logoUrl: "/assets/clients/seastride-logo.png",
    problem: "A corporate website for a marine and industrial engineering services company.",
    approach: "A service-led presentation of inspection, testing, calibration, and maintenance.",
    deliverable: "Public-facing corporate website and service information.",
    stack: [],
    architectureHighlights: [
      "Marine and industrial inspection services",
      "Testing and calibration capabilities",
      "Maintenance service information"
    ],
    isClient: true
  },
  {
    id: "client-delta-computers",
    title: "Delta Computers",
    category: "Web Development",
    industry: "Computer Retail",
    proofLabel: "Client project",
    imageUrl: "/assets/projects/delta-computers-preview.jpg",
    logoUrl: "/assets/clients/delta-computers-logo.png",
    problem: "A digital presence for a computer retail business.",
    approach: "A focused online presence for a computer retail business.",
    deliverable: "Computer retail website project.",
    stack: [],
    architectureHighlights: [
      "Computer retail business presence",
      "Clear product and service information"
    ],
    isClient: true
  },
  {
    id: "client-al-mubasher",
    title: "Al-Mubasher",
    category: "Web Development",
    industry: "Home Services \xB7 Karachi",
    proofLabel: "Client project",
    imageUrl: "/assets/projects/al-mubashir-preview.jpg",
    logoUrl: "/assets/clients/al-mubashir-logo.png",
    problem: "A multilingual home-services website for appliance repair services in Karachi.",
    approach: "Service listings and contact booking for AC, refrigerator, and appliance repairs.",
    deliverable: "Multilingual service website with contact and booking information.",
    stack: [],
    architectureHighlights: [
      "AC, refrigerator, and appliance repair services",
      "Service listings and contact booking",
      "Karachi service area"
    ],
    isClient: true
  }
];
const FACTUAL_PROOF_METRICS = [
  {
    value: "3 Partners",
    label: "Dedicated Founding Ownership",
    context: "CTO, Business Development & Marketing accountability on every account."
  },
  {
    value: "4 Divisions",
    label: "Focused Delivery Capabilities",
    context: "Web engineering, custom business software, AI workflows, and integrations."
  },
  {
    value: "50 / 30 / 20",
    label: "Milestone Billing Structure",
    context: "Transparent advance, milestone review, and handover payment terms."
  },
  {
    value: "100% Human",
    label: "Partner-Approved AI Output",
    context: "Every AI workflow undergoes human testing and sign-off prior to release."
  }
];
const SERVICE_OFFERINGS = [
  {
    id: "web-development",
    number: "01.",
    title: "Web Development",
    tagline: "Fast, responsive corporate websites, landing pages, and commerce platforms.",
    outcome: "Convert visitors into qualified conversations with accessible, conversion-focused interfaces.",
    problem: "Businesses lose credibility and inbound leads when websites are slow, outdated, or unclear on mobile.",
    approach: "We architect clean React storefronts and corporate sites backed by structured SEO, responsive QA, and clear inquiry flows.",
    deliverables: [
      "Corporate websites & product landing pages",
      "E-commerce storefronts with local or international checkout",
      "Responsive UI redesigns & Core Web Vitals optimization",
      "Documented repository & deployment on Vercel or Netlify"
    ],
    fitCriteria: [
      "Growing SMEs or startups launching a credible market presence",
      "Retail brands needing structured product catalogs and inquiry capture"
    ],
    clientNeeds: [
      "Brand guidelines or logo assets",
      "Core service list and target buyer profile",
      "Single decision-maker for weekly milestone reviews"
    ],
    pricingPKR: "PKR 15,000 \u2013 150,000",
    pricingUSD: "USD 100 \u2013 1,200",
    featuredSpan: true
  },
  {
    id: "custom-software",
    number: "02.",
    title: "Custom Software",
    tagline: "Operational systems built around your exact business workflows.",
    outcome: "Replace scattered spreadsheets with role-based dashboards, booking systems, and internal tools.",
    problem: "Off-the-shelf SaaS tools force teams into rigid workflows or multiply monthly per-seat costs.",
    approach: "We scope written acceptance criteria first, then engineer modular React, Node.js, and cloud database applications.",
    deliverables: [
      "Custom CRMs & client relationship portals",
      "Inventory, booking, school, or clinic management platforms",
      "Role-based owner & employee operational dashboards",
      "Full source code ownership & technical handover docs"
    ],
    fitCriteria: [
      "Operations teams managing multi-step approvals, staff roles, or billing",
      "Clinics, real estate brokerages, and educational institutes"
    ],
    clientNeeds: [
      "Current spreadsheet or manual workflow walkthrough",
      "List of user roles and data visibility rules",
      "Defined milestone timeline (4\u20138 weeks typical)"
    ],
    pricingPKR: "PKR 100,000+",
    pricingUSD: "USD 1,000+",
    featuredSpan: true
  },
  {
    id: "ai-automation",
    number: "03.",
    title: "AI & Automation",
    tagline: "Practical AI assistants and workflow automation with mandatory human oversight.",
    outcome: "Accelerate lead research, customer triage, and internal documentation without sacrificing accuracy.",
    problem: "Autonomous AI promises often fail in production due to hallucinations, unverified outreach, or data leaks.",
    approach: "We build human-in-the-loop AI workflows with least-privilege API/MCP access, explicit approval gates, and audit logs.",
    deliverables: [
      "Customer support & knowledge-base assistants",
      "Lead qualification & research summarization pipelines",
      "Email drafting, meeting notes, and proposal assistants",
      "Responsible-AI guardrails, usage limits & cost tracking"
    ],
    fitCriteria: [
      "Teams spending hours on repetitive research, triage, or support replies",
      "Agencies and service providers wanting governed AI productivity"
    ],
    clientNeeds: [
      "Approved internal documents or FAQ knowledge sources",
      "Clear human approval rules before external actions fire",
      "Preferred API provider or budget ceiling"
    ],
    pricingPKR: "PKR 40,000+",
    pricingUSD: "USD 300+"
  },
  {
    id: "integration-customization",
    number: "04.",
    title: "Integration & Customization",
    tagline: "Connect existing platforms, repair bottlenecks, and maintain production stability.",
    outcome: "Eliminate manual copy-pasting between CRM, payments, email, and analytics systems.",
    problem: "Disconnected tools create duplicate records, missed follow-ups, and brittle manual exports.",
    approach: "We audit API permissions, implement typed webhooks and database sync, and validate stability with Playwright checks.",
    deliverables: [
      "Third-party REST & webhook API integrations",
      "Database migration, query optimization & bug resolution",
      "Ongoing monthly maintenance & security monitoring",
      "End-to-end Playwright browser regression suites"
    ],
    fitCriteria: [
      "Companies with an existing web app needing reliability or new integrations",
      "Ongoing retainer clients seeking predictable monthly support"
    ],
    clientNeeds: [
      "Staging repository access and API documentation",
      "Prioritized list of broken flows or sync requirements"
    ],
    pricingPKR: "PKR 10,000 \u2013 25,000 / mo",
    pricingUSD: "USD 75 \u2013 200 / mo"
  }
];
const DEMO_PROJECTS = [
  {
    id: "demo-commerce-portal",
    title: "Multi-Category Retail Storefront & Order Intake",
    category: "Web Development",
    industry: "Retail & E-Commerce",
    proofLabel: "Concept Demo",
    imageUrl: demoCommerceImage,
    logoUrl: "/assets/projects/retail-storefront-logo.svg",
    problem: "Local and international retail brands need fast mobile browsing without bloated page builders slowing checkout.",
    approach: "Built a lightweight React catalog with keyboard-accessible filtering, structured product variants, and instant WhatsApp/email order routing.",
    deliverable: "Sub-second static asset delivery, responsive product drawer, and validated order inquiry capture.",
    architectureHighlights: [
      "Responsive grid verified across mobile (375px) and desktop (1440px)",
      "Zero-pill editorial product metadata and high-contrast checkout flow",
      "Validated lead & order payload sanitization prior to database storage"
    ]
  },
  {
    id: "demo-clinic-ops",
    title: "Role-Based Clinic & Operations Management Suite",
    category: "Custom Software",
    industry: "Clinics & Operations",
    proofLabel: "Concept Demo",
    imageUrl: demoSoftwareImage,
    logoUrl: "/assets/projects/clinic-ops-logo.svg",
    problem: "Multi-staff clinics and SMEs rely on disconnected sheets for appointments, staff assignments, and milestone billing.",
    approach: "Designed a concept for a unified operations dashboard with role-based workflows, task tracking, and PKR/USD invoicing.",
    deliverable: "A concept interface for staff workflows, task visibility, and milestone billing.",
    architectureHighlights: [
      "Role-aware dashboard concept for staff workflows",
      "Owner overview paired with a focused task workspace",
      "Financial ledger concept for dual PKR & USD billing"
    ]
  },
  {
    id: "demo-ai-triage",
    title: "Human-Approved Lead Research & Support Assistant",
    category: "AI & Automation",
    industry: "B2B Services & SaaS",
    proofLabel: "Concept Demo",
    imageUrl: demoAiImage,
    logoUrl: "/assets/projects/ai-triage-logo.svg",
    problem: "Sales and support teams waste hours summarizing inbound inquiries and drafting personalized follow-ups manually.",
    approach: "Designed a structured AI workflow queue that summarizes prospect context and drafts replies for mandatory partner sign-off.",
    deliverable: "Auditable AI workflow pipeline where zero external messages send without explicit human approval.",
    architectureHighlights: [
      "Human-in-the-loop approval gate before any client-facing action",
      "Least-privilege API integration with full prompt and cost boundaries",
      "Structured audit trail recording requester, summary, and partner approver"
    ]
  },
  {
    id: "project-hcm-lite",
    title: "HCM Lite — Human Capital Management",
    category: "Custom Software",
    industry: "Human Resources & Workforce",
    proofLabel: "Product project",
    imageUrl: "/assets/projects/hcm-lite-preview.svg",
    logoUrl: "/assets/projects/hcm-lite-logo.svg",
    problem: "HR teams need one place to manage employee records, attendance, leave, payroll, and internal communication.",
    approach: "Built a role-based HCM platform for administrators, HR teams, and employees, with AI-assisted workflows and auditable actions.",
    deliverable: "A connected people-operations platform with nine modules and role-specific experiences.",
    architectureHighlights: [
      "Admin, HR, and employee role-specific dashboards",
      "Attendance, leave approvals, payroll, and payslips",
      "Row-level security, audit history, and scoped AI assistance"
    ]
  },
  {
    id: "project-maintainiq",
    title: "MaintainIQ — QR Maintenance System",
    category: "Custom Software",
    industry: "Asset & Facilities Operations",
    proofLabel: "Product project",
    imageUrl: "/assets/projects/maintainiq-preview.svg",
    logoUrl: "/assets/projects/maintainiq-logo.svg",
    problem: "Facilities teams need a reliable way to track equipment, capture maintenance issues, and follow each repair through to completion.",
    approach: "Created an asset and ticket workflow with QR code access, status updates, technician assignment, and maintenance history.",
    deliverable: "A responsive maintenance dashboard and QR-powered asset reporting flow.",
    architectureHighlights: [
      "Asset records, QR generation, and public issue reporting",
      "Reported-to-resolved ticket tracking and technician assignment",
      "Per-asset history timeline and Supabase-backed authentication"
    ]
  },
  {
    id: "project-morrow-commerce",
    title: "Morrow — Fashion Commerce Platform",
    category: "Web Development",
    industry: "Fashion & E-Commerce",
    proofLabel: "Product project",
    imageUrl: "/assets/projects/morrow-preview.svg",
    logoUrl: "/assets/projects/morrow-logo.svg",
    problem: "Fashion stores need a polished storefront and dependable order handling without collecting payment-card data.",
    approach: "Built an authenticated catalog and cart experience with product search, category filters, and server-validated order creation.",
    deliverable: "A full-stack storefront with a separate API and Supabase-backed product and order data.",
    architectureHighlights: [
      "Product catalog with search and category filters",
      "Persistent cart and authenticated order creation",
      "Server-checked stock and pricing during order submission"
    ]
  },
  {
    id: "project-stock-ledger",
    title: "Stock Ledger — Inventory Management",
    category: "Custom Software",
    industry: "Inventory & Retail Operations",
    proofLabel: "Product project",
    imageUrl: "/assets/projects/stock-ledger-preview.svg",
    logoUrl: "/assets/projects/stock-ledger-logo.svg",
    problem: "Small teams need accurate inventory visibility and a clear record of every stock movement.",
    approach: "Built a lightweight inventory tool for product records, stock-in and stock-out transactions, and low-stock monitoring.",
    deliverable: "An inventory dashboard with transaction history, CSV reports, and data backup and restore.",
    architectureHighlights: [
      "Inventory search and stock-in / stock-out tracking",
      "Low-stock alerts, transaction history, and reports",
      "CSV export and JSON backup and restore"
    ]
  }
];
const TARGET_INDUSTRIES = [
  {
    id: "ind-smes",
    title: "Small & Medium Businesses",
    regionFit: "Pakistan \xB7 UAE \xB7 UK",
    summary: "Digital foundations that replace manual spreadsheets with dependable websites and internal trackers.",
    exampleBuild: "Corporate website + lead intake CRM"
  },
  {
    id: "ind-retail",
    title: "Retail & E-Commerce",
    regionFit: "Pakistan \xB7 International",
    summary: "High-speed storefronts, inventory visibility, and structured customer order notifications.",
    exampleBuild: "Custom storefront + stock console"
  },
  {
    id: "ind-realestate",
    title: "Real Estate Agencies",
    regionFit: "Pakistan \xB7 UAE \xB7 Canada",
    summary: "Property showcase portals, agent lead assignment, and automated buyer follow-up workflows.",
    exampleBuild: "Listing directory + inquiry routing"
  },
  {
    id: "ind-education",
    title: "Educational Institutions",
    regionFit: "Pakistan \xB7 Global EdTech",
    summary: "Admissions portals, student record dashboards, and parent communication tools.",
    exampleBuild: "School portal + fee milestone ledger"
  },
  {
    id: "ind-clinics",
    title: "Clinics & Healthcare",
    regionFit: "Pakistan \xB7 Regional Clinics",
    summary: "Appointment scheduling, patient intake forms, and role-isolated administrative portals.",
    exampleBuild: "Booking system + staff task queue"
  },
  {
    id: "ind-services",
    title: "Professional Service Firms",
    regionFit: "US \xB7 UK \xB7 Australia \xB7 UAE",
    summary: "Client portals, proposal workflows, and overflow engineering support for partner agencies.",
    exampleBuild: "Client workspace + AI research brief"
  }
];
const FOUNDING_PARTNERS = [
  {
    number: "01.",
    personName: "Shahroz Khan",
    initials: "SK",
    roleTitle: "CTO / Technical Lead",
    ownership: "Technology & Delivery",
    responsibilities: [
      "System architecture, web & custom software engineering",
      "AI agent pipelines, API/MCP integrations, and security rules",
      "GitHub repository standards, Playwright QA, and deployment"
    ],
    accountabilityNote: "Signs off on technical feasibility, timelines, and final production handover."
  },
  {
    number: "02.",
    personName: "Ahmed Iqbal",
    initials: "AI",
    roleTitle: "Business Development",
    ownership: "Sales & Client Relations",
    responsibilities: [
      "Lead qualification, discovery calls, and requirements capture",
      "Written proposals, scope boundaries, and PKR/USD quotations",
      "Client milestone tracking, invoicing, and ongoing follow-ups"
    ],
    accountabilityNote: "Designated relationship owner ensuring scope clarity before development starts."
  },
  {
    number: "03.",
    personName: "Ghazi Hussain",
    initials: "GH",
    roleTitle: "Marketing Director",
    ownership: "Brand & Growth",
    responsibilities: [
      "Brand identity consistency, visual standards, and copywriting",
      "Demo project storytelling, original guides, and case documentation",
      "LinkedIn outreach campaigns, SEO, and performance reporting"
    ],
    accountabilityNote: "Ensures every published capability matches verified delivery capacity."
  }
];
const PROOF_CAROUSEL_SLIDES = [
  {
    id: "slide-scope",
    eyebrow: "Delivery Standard 01",
    headline: "Written scope, exclusions, and acceptance criteria before code begins.",
    context: "Every engagement begins with a clear Statement of Work detailing deliverables, revision bounds, third-party API costs, and the 50% / 30% / 20% milestone plan.",
    evidenceSource: "Qynvora Minimum Delivery Standard \xB7 Section 07"
  },
  {
    id: "slide-ai",
    eyebrow: "Delivery Standard 02",
    headline: "AI improves team velocity while partners retain every external decision.",
    context: "Our internal AI assistants summarize prospect research, draft proposals, and generate Playwright checks\u2014never sending outreach or touching production without human sign-off.",
    evidenceSource: "Human-Led AI Operating Policy \xB7 Section 06"
  },
  {
    id: "slide-handover",
    eyebrow: "Delivery Standard 03",
    headline: "Clean repository handover, credential transfer, and post-launch clarity.",
    context: "Clients receive version-controlled source code, environment setup docs, cross-browser verification, and transparent maintenance options.",
    evidenceSource: "Governance & Handover Checklist \xB7 Section 07"
  }
];
const ECOSYSTEM_TOOLS = [
  { name: "React & JavaScript", role: "Frontend Architecture" },
  { name: "Node.js & Express", role: "Custom API Backends" },
  { name: "Resend Email API", role: "Contact Form Delivery" },
  { name: "Gemini API & MCP", role: "Human-Led AI Workflows" },
  { name: "Playwright", role: "End-to-End QA Testing" },
  { name: "GitHub & Vercel", role: "CI/CD & Hosting" }
];
const INSIGHT_PLAYBOOKS = [
  {
    id: "ai-audit-checklist",
    category: "AI & Automation",
    format: "Checklist",
    dateLabel: "2026 Playbook",
    title: "AI Workflow Readiness & Human-Approval Checklist",
    summary: "How SMEs can evaluate repetitive tasks for AI automation without risking client data leaks or unverified outreach.",
    actionLabel: "Read checklist",
    sections: [
      {
        heading: "1. Before Choosing an AI Workflow",
        points: [
          "Identify repetitive tasks taking > 3 hours weekly (lead briefs, triage, FAQ drafting).",
          "Confirm no sensitive client secrets or unencrypted credentials enter third-party prompts.",
          "Define a single human approver before any external email or database mutation executes."
        ]
      },
      {
        heading: "2. Operational Guardrails",
        points: [
          "Enforce least-privilege API keys and monthly token budget caps.",
          "Log every AI-generated draft alongside the reviewing partner\u2019s timestamped sign-off.",
          "Maintain a manual fallback path if an upstream model provider experiences downtime."
        ]
      }
    ]
  },
  {
    id: "website-launch-checklist",
    category: "Web Development",
    format: "Guide",
    dateLabel: "2026 Playbook",
    title: "12-Point Commercial Website Launch & QA Standard",
    summary: "The exact pre-launch verification flow our CTO uses for responsive layouts, form validation, and SEO readiness.",
    actionLabel: "Read guide",
    sections: [
      {
        heading: "1. Interface & Accessibility Verification",
        points: [
          "Test primary conversion forms for client-side validation and server persistence.",
          "Verify keyboard navigation, visible focus states, and WCAG AA contrast ratios.",
          "Confirm prefers-reduced-motion disables non-essential motion cleanly."
        ]
      },
      {
        heading: "2. Handover & Ownership",
        points: [
          "Transfer domain DNS, repository ownership, and environment documentation to the client.",
          "Run Playwright smoke checks across mobile (375px) and desktop (1440px) viewports."
        ]
      }
    ]
  },
  {
    id: "software-scope-template",
    category: "Custom Software",
    format: "Template",
    dateLabel: "2026 Playbook",
    title: "Custom Software Scope & Milestone Framing Guide",
    summary: "A practical structure for defining user roles, database boundaries, and 50/30/20 milestone deliverables.",
    actionLabel: "View template",
    sections: [
      {
        heading: "1. Core Scoping Sections",
        points: [
          "Problem statement & measurable operational target (what manual step is replaced).",
          "Role matrix defining exactly what Owners, Managers, and Employees can read or edit.",
          "Explicit exclusions list so timeline and budget stay predictable for both sides."
        ]
      },
      {
        heading: "2. Recommended Milestone Cadence",
        points: [
          "50% advance upon signed Statement of Work and kickoff.",
          "30% upon staging prototype demo and core workflow verification.",
          "20% prior to final production deployment and source code handover."
        ]
      }
    ]
  }
];
const FAQ_ITEMS = [
  {
    id: "faq-1",
    question: "How does a remote-first three-partner agency manage communication and accountability?",
    answer: "Every client project is assigned one dedicated Business Development relationship owner and one Technical Lead. We run structured weekly milestone check-ins, maintain documented task boards, and provide staging preview links before any billing milestone closes."
  },
  {
    id: "faq-2",
    question: "Do you work with both Pakistan-based businesses and international clients?",
    answer: "Yes. We offer localized PKR packages for Pakistani SMEs, clinics, schools, and e-commerce brands alongside international USD engagements for startups and agencies across the US, UK, UAE, Canada, and Australia with overlapping time-zone windows."
  },
  {
    id: "faq-3",
    question: "How do you distinguish client projects from concept work?",
    answer: "Client projects are identified as client work and link to public repositories, with live websites linked where available. Concept demonstrations are labelled separately. We do not invent client testimonials, performance metrics, or project outcomes."
  },
  {
    id: "faq-4",
    question: "How do you keep client data safe when implementing AI & automation?",
    answer: "All AI workflows use least-privilege API scopes, keep credentials out of prompts and repositories, and enforce human-in-the-loop approval before sending customer communications or modifying production data."
  }
];
const COMPANY_CONTACT = {
  email: "qynvorasolutions@gmail.com",
  instagram: "https://www.instagram.com/qynvorasolutions/",
  facebook: "https://www.facebook.com/people/Qynvora-Solutions/61597726343966/",
  x: "https://x.com/QYNVORASolution"
};
const CLIENT_REVIEWS = [
  {
    id: "rev-al-noor",
    clientName: "Tariq Mahmood",
    initials: "TM",
    role: "Managing Director",
    organization: "Al-Noor Trading Co.",
    market: "Pakistan",
    serviceDivision: "Web Development",
    outcomeSummary: "Replaced manual WhatsApp catalog PDFs with structured online order intake",
    quote: "Before working with Qynvora Solutions, customers waited hours for product availability replies. Their team delivered a fast mobile storefront with clear inquiry routing in three weeks, and weekly milestone demos kept every revision predictable."
  },
  {
    id: "rev-crescent",
    clientName: "Dr. Ayesha Siddiqui",
    initials: "AS",
    role: "Operations Lead",
    organization: "Crescent Diagnostics",
    market: "Pakistan",
    serviceDivision: "Custom Software",
    outcomeSummary: "Unified patient scheduling and role-based staff task queues in one portal",
    quote: "Our reception and lab staff previously tracked bookings across three separate spreadsheets. Qynvora Solutions scoped our exact user roles up front and built an operations dashboard that cut daily handoff confusion immediately."
  },
  {
    id: "rev-northstar",
    clientName: "Daniel Whitaker",
    initials: "DW",
    role: "Head of Partnerships",
    organization: "Northstar Advisory UK",
    market: "International",
    serviceDivision: "AI & Automation",
    outcomeSummary: "Cut inbound brief triage time while preserving 100% partner approval before outreach",
    quote: "What stood out was their discipline around human oversight. Rather than pushing risky autonomous bots, Qynvora built an AI research and proposal summary workflow where our partners review and approve every client response."
  }
];
export {
  CLIENT_PROJECTS,
  CLIENT_REVIEWS,
  COMPANY_CONTACT,
  DEMO_PROJECTS,
  ECOSYSTEM_TOOLS,
  FACTUAL_PROOF_METRICS,
  FAQ_ITEMS,
  FOUNDING_PARTNERS,
  HERO_IMAGE_URL,
  INSIGHT_PLAYBOOKS,
  PROOF_CAROUSEL_SLIDES,
  QYNVORA_LOGO_URL,
  SERVICE_OFFERINGS,
  TARGET_INDUSTRIES
};
