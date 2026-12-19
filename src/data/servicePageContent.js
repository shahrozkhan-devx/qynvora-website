const SERVICE_LANDING_PAGES = {
  "web-development": {
    id: "web-development",
    navTitle: "Website Development",
    navDescription: "Fast, discoverable websites and storefronts.",
    serviceDivision: "Web Development",
    eyebrow: "Web development \xB7 Design, build & migration",
    title: "Websites built for people, search, and what comes next.",
    description: "We design and build responsive business websites, web applications, and storefronts with clear content, maintainable code, and a launch plan you can understand.",
    visual: "website",
    heroPoints: ["Responsive foundations", "Search-ready structure", "Clear content ownership", "Documented handover"],
    whatWeDoTitle: "Website design, development, and migration.",
    whatWeDoDescription: "From discovery and information architecture to implementation and launch, we shape the experience around your audience and your team. We choose the stack to fit the brief\u2014not the other way around.",
    fitTitle: "Websites, applications, and storefronts solve different problems.",
    fitDescription: "We help you identify the right starting point before scope turns into a proposal.",
    fitCards: [
      { title: "Business websites", description: "Clear service pages, strong content structure, and focused inquiry paths.", label: "Marketing & information" },
      { title: "Web applications", description: "Authenticated products, dashboards, portals, and workflow tools.", label: "Interactive products" },
      { title: "E-commerce", description: "Product discovery, catalog structure, checkout, and order flows.", label: "Online selling" }
    ],
    challengeTitle: "What quietly costs a website speed, visibility, and trust.",
    challenges: [
      { title: "Slow pages", description: "Large assets and unnecessary scripts make key pages harder to use." },
      { title: "Hard-to-change content", description: "Teams depend on developers for every small update or campaign." },
      { title: "Search basics missed", description: "Weak structure and metadata make useful content harder to discover." },
      { title: "Accessibility left late", description: "Contrast, keyboard use, and semantics are easier to get right from the start." }
    ],
    principlesTitle: "Build to a standard your team can keep.",
    principles: [
      { title: "Performance by design", description: "Keep assets, scripts, and page structure aligned with a practical performance budget." },
      { title: "Accessible foundations", description: "Use semantic markup, keyboard-friendly interactions, and clear contrast." },
      { title: "Search-ready structure", description: "Organize headings, metadata, internal links, and structured content with intent." },
      { title: "Editors stay in control", description: "Choose a content workflow your team can maintain with confidence." },
      { title: "Migration with a plan", description: "Map routes, preserve important URLs, and review redirects before a relaunch." },
      { title: "One team through launch", description: "Keep design, implementation, quality checks, and handover connected." }
    ],
    offeringsTitle: "The website work clients ask us for most.",
    offerings: [
      { title: "Website design", description: "Information architecture, page structure, responsive layouts, and design systems." },
      { title: "Website development", description: "Production builds using React, Astro, WordPress, or a stack suited to the brief." },
      { title: "Headless CMS builds", description: "Structured content models and editorial workflows connected to your site." },
      { title: "Replatform & migration", description: "Move from a legacy stack with route mapping and a reviewed launch plan." },
      { title: "Technical SEO setup", description: "Metadata, canonical URLs, sitemaps, and crawl-friendly page structure." },
      { title: "Accessibility review", description: "Identify and address practical accessibility issues in the interface." },
      { title: "Performance improvements", description: "Measure current behavior, prioritize bottlenecks, and improve the right pages." },
      { title: "Ongoing support", description: "Planned updates, maintenance, and steady improvements after launch." }
    ],
    technologyTitle: "Choose the stack that best fits your website.",
    technologyGroups: [
      {
        title: "Build & front end",
        tools: [
          { name: "Astro", icon: "code", brand: "astro" },
          { name: "React", icon: "layers", brand: "react" },
          { name: "Next.js", icon: "code", brand: "nextjs" },
          { name: "JavaScript", icon: "code", brand: "javascript" },
          { name: "Tailwind CSS", icon: "layers", brand: "tailwindcss" },
          { name: "Vercel", icon: "cloud", brand: "vercel" }
        ]
      },
      {
        title: "CMS & measurement",
        tools: [
          { name: "Sanity", icon: "database", brand: "sanity" },
          { name: "WordPress", icon: "layers", brand: "wordpress" },
          { name: "Contentful", icon: "database", brand: "contentful" },
          { name: "Storyblok", icon: "database", brand: "storyblok" },
          { name: "Search Console", icon: "search", brand: "googlesearchconsole" },
          { name: "Google Analytics", icon: "analytics", brand: "googleanalytics" }
        ]
      }
    ],
    integrationTitle: "Bring content, commerce, and measurement together.",
    integrationDescription: "Connect publishing, payments, customer records, and analytics around one clear website workflow.",
    integrationAreas: [
      { title: "Content platforms", description: "Connect CMS publishing and existing content sources.", icon: "database" },
      { title: "Commerce & payments", description: "Plan catalog, checkout, and order handoffs.", icon: "workflow" },
      { title: "Marketing & analytics", description: "Coordinate forms, CRM routing, and measurement.", icon: "analytics" },
      { title: "Existing APIs", description: "Integrate current services through documented interfaces.", icon: "cloud" }
    ],
    processTitle: "Design and engineering share one delivery plan.",
    processDescription: "A visible process turns requirements into reviewable decisions, with clear checkpoints before launch.",
    process: [
      { title: "Discovery & content", description: "Review goals, current content, audiences, and existing site behavior." },
      { title: "Information architecture", description: "Agree on routes, page hierarchy, and content models before detailed design." },
      { title: "Design & build", description: "Develop page templates and components with staged client reviews." },
      { title: "Quality & launch", description: "Check responsive behavior, accessibility basics, redirects, and handover." }
    ],
    engagementTitle: "Three practical ways to get started.",
    engagements: [
      { title: "Audit & roadmap", description: "Understand the current site and prioritize the next improvements.", label: "Fixed scope" },
      { title: "Design & build", description: "Plan and deliver a new website, storefront, or replatform.", label: "Project based" },
      { title: "Ongoing improvements", description: "Support planned iterations, maintenance, and content updates.", label: "Ongoing" }
    ],
    faqs: [
      { id: "web-cost", question: "How much does a website project cost?", answer: "Cost depends on the number of page types, content workflow, integrations, and launch requirements. We confirm a written scope and quote after discovery." },
      { id: "web-platform", question: "How do you choose between Astro, React, and WordPress?", answer: "We compare the content workflow, interaction needs, hosting, and long-term ownership before recommending a stack." },
      { id: "web-seo", question: "Can you help protect search visibility during a migration?", answer: "We can map existing routes, identify important pages, plan redirects, and review metadata and sitemap behavior before launch." },
      { id: "web-edit", question: "Will our team be able to update the website?", answer: "Yes, when the project needs an editor workflow. We select and configure a CMS around how your team publishes content." }
    ]
  },
  "mobile-app-development": {
    id: "mobile-app-development",
    navTitle: "Mobile App Development",
    navDescription: "Mobile experiences shaped around real user journeys.",
    serviceDivision: "Custom Software",
    eyebrow: "Mobile app development \xB7 iOS, Android & cross-platform",
    title: "Mobile apps shaped around the way people actually use them.",
    description: "We help plan and build mobile experiences with clear user journeys, thoughtful platform choices, reliable integrations, and a practical release path.",
    visual: "mobile",
    heroPoints: ["iOS & Android planning", "Native or cross-platform", "API & data integration", "Release readiness"],
    whatWeDoTitle: "Mobile product thinking, from first flow to release.",
    whatWeDoDescription: "Start with the users and moments that matter. We map the core journeys, choose an implementation approach with you, and build toward an app your team can support.",
    fitTitle: "A mobile app should fit the product\u2014not just the screen.",
    fitDescription: "The platform decision depends on user needs, device capabilities, integrations, and the way your team plans to maintain the app.",
    fitCards: [
      { title: "iOS applications", description: "iPhone-focused experiences with platform-appropriate interaction patterns.", label: "Apple devices" },
      { title: "Android applications", description: "Experiences planned around Android devices, versions, and distribution.", label: "Android devices" },
      { title: "Cross-platform apps", description: "Shared product experiences where a multi-platform codebase suits the requirements.", label: "Shared foundations" }
    ],
    challengeTitle: "Mobile experiences fail when the details are left until later.",
    challenges: [
      { title: "Unclear first-use journey", description: "Confusing onboarding can stop users before they reach the app\u2019s useful moments." },
      { title: "Unreliable connectivity", description: "Apps need thoughtful loading, retry, and recovery behavior around network changes." },
      { title: "Integration gaps", description: "Mobile screens depend on dependable APIs, identity, and data contracts." },
      { title: "Release details missed", description: "Testing, privacy disclosures, and store materials all need time in the plan." }
    ],
    principlesTitle: "A mobile build should be ready for real conditions.",
    principles: [
      { title: "Start with user journeys", description: "Prioritize the tasks people need to complete, not a long list of screens." },
      { title: "Choose platforms deliberately", description: "Compare native and cross-platform options against product requirements." },
      { title: "Plan integrations early", description: "Define authentication, API behavior, and error states before implementation." },
      { title: "Design for devices", description: "Consider screen sizes, accessibility, and device-level interactions." },
      { title: "Test beyond the happy path", description: "Review permissions, connectivity, loading states, and common recovery flows." },
      { title: "Prepare for ownership", description: "Document release steps, app configuration, and the post-launch support plan." }
    ],
    offeringsTitle: "Mobile app development, end to end.",
    offerings: [
      { title: "Product discovery", description: "Clarify users, core journeys, integrations, constraints, and release priorities." },
      { title: "iOS app development", description: "Plan and build iPhone experiences around agreed product requirements." },
      { title: "Android app development", description: "Build Android experiences with device and version considerations in scope." },
      { title: "Cross-platform development", description: "Evaluate shared code approaches when they fit the product and team." },
      { title: "Mobile API integration", description: "Connect apps to business systems through documented API contracts." },
      { title: "App quality assurance", description: "Review key journeys, device behavior, error states, and release readiness." },
      { title: "Store launch preparation", description: "Coordinate technical build details and submission materials with your team." },
      { title: "Post-launch support", description: "Plan maintenance and improvements around the agreed product roadmap." }
    ],
    technologyTitle: "Technology choices follow the product requirements.",
    technologyGroups: [
      {
        title: "Build & mobile platforms",
        tools: [
          { name: "Swift", icon: "code", brand: "swift" },
          { name: "SwiftUI", icon: "layers", brand: "swift" },
          { name: "Kotlin", icon: "code", brand: "kotlin" },
          { name: "React Native", icon: "mobile", brand: "react" },
          { name: "Flutter", icon: "mobile", brand: "flutter" },
          { name: "JavaScript", icon: "code", brand: "javascript" }
        ]
      },
      {
        title: "APIs & release",
        tools: [
          { name: "REST APIs", icon: "workflow" },
          { name: "Node.js APIs", icon: "workflow", brand: "nodejs" },
          { name: "PostgreSQL", icon: "database", brand: "postgresql" },
          { name: "App Store Connect", icon: "mobile", brand: "appstore" },
          { name: "Play Console", icon: "mobile", brand: "googleplay" },
          { name: "Product analytics", icon: "analytics" }
        ]
      }
    ],
    integrationTitle: "Connect mobile journeys to the services behind them.",
    integrationDescription: "Plan identity, notifications, payments, maps, and analytics around the app\u2019s actual user flows.",
    integrationAreas: [
      { title: "Identity & access", description: "Review sign-in and account recovery requirements.", icon: "shield" },
      { title: "Payments & maps", description: "Connect payment and location services where needed.", icon: "workflow" },
      { title: "Messaging & alerts", description: "Plan notifications and deep links with user consent.", icon: "mobile" },
      { title: "Analytics & support", description: "Connect product signals and support handoffs.", icon: "analytics" }
    ],
    processTitle: "From product requirements to a release plan.",
    processDescription: "Keep design, engineering, testing, and release preparation connected throughout the project.",
    process: [
      { title: "Requirements & journeys", description: "Define users, platforms, core flows, integrations, and acceptance criteria." },
      { title: "Architecture & prototype", description: "Review technical options and validate key interactions before the full build." },
      { title: "Build & device QA", description: "Implement in reviewable increments and test agreed device and integration paths." },
      { title: "Release & support", description: "Prepare distribution, documentation, ownership, and next-step support." }
    ],
    engagementTitle: "Choose a way to move the app forward.",
    engagements: [
      { title: "Discovery & roadmap", description: "Clarify product requirements and compare platform approaches.", label: "Fixed scope" },
      { title: "App design & build", description: "Deliver an agreed mobile product with defined review points.", label: "Project based" },
      { title: "Product support", description: "Plan ongoing improvements, fixes, and release assistance.", label: "Ongoing" }
    ],
    faqs: [
      { id: "mobile-cost", question: "How much does a mobile app cost?", answer: "The estimate depends on supported platforms, user journeys, integrations, design requirements, and release scope. We provide a written estimate after discovery." },
      { id: "mobile-platform", question: "Should we build native or cross-platform?", answer: "We compare user needs, device-specific features, performance expectations, timeline, and long-term ownership before recommending an approach." },
      { id: "mobile-api", question: "Can the app connect to our existing systems?", answer: "Yes, where the systems expose suitable APIs or integration options. We review access, authentication, and data behavior during discovery." },
      { id: "mobile-source", question: "Who owns the code and app accounts?", answer: "Project ownership, repository access, and app-store account responsibilities are clarified in the scope and handover plan." }
    ]
  },
  "custom-software": {
    id: "custom-software",
    navTitle: "Custom Software Development",
    navDescription: "Purpose-built systems for your business workflows.",
    serviceDivision: "Custom Software",
    eyebrow: "Custom software \xB7 Systems & workflow engineering",
    title: "Custom software designed around the work your team does.",
    description: "Replace disconnected tools and repeated manual steps with maintainable applications, clear roles, and integrations shaped around your real operations.",
    visual: "software",
    heroPoints: ["Workflow-first scope", "Role-aware access", "Connected systems", "Clear source handover"],
    whatWeDoTitle: "Digital systems made for your business needs.",
    whatWeDoDescription: "We work with your team to understand the processes, users, and data behind the request. Then we plan a solution that fits the workflow instead of forcing the workflow into a generic tool.",
    fitTitle: "When standard tools no longer fit the work.",
    fitDescription: "Custom software can connect the people, steps, and information that keep your operations moving.",
    fitCards: [
      { title: "Internal business tools", description: "Role-based dashboards, approval flows, and operational workspaces.", label: "Operations" },
      { title: "Customer & partner portals", description: "Secure experiences for customers, vendors, or distributed teams.", label: "Self-service" },
      { title: "System integrations", description: "Connect APIs and databases to reduce duplicate work and fragmented records.", label: "Connected systems" }
    ],
    challengeTitle: "When existing systems no longer fit the work.",
    challenges: [
      { title: "Manual processes multiply", description: "Repeated handoffs and data entry make work slower and more error-prone." },
      { title: "Information gets fragmented", description: "Important context lives across spreadsheets, inboxes, and separate tools." },
      { title: "Access is hard to manage", description: "Different roles need clear, appropriate access to information and actions." },
      { title: "Legacy changes feel risky", description: "Unclear dependencies make it difficult to improve systems without disruption." }
    ],
    principlesTitle: "A development partner from planning through delivery.",
    principles: [
      { title: "One accountable team", description: "Keep discovery, implementation, testing, and handover coordinated." },
      { title: "Designed around workflows", description: "Start from real tasks, decisions, and role boundaries." },
      { title: "Integration-aware architecture", description: "Plan data ownership and system connections before implementation." },
      { title: "Security in the scope", description: "Include access control, data handling, and audit needs from the beginning." },
      { title: "Reviewable releases", description: "Use agreed milestones and review points to make progress visible." },
      { title: "Support after launch", description: "Document what is delivered and how future maintenance can work." }
    ],
    offeringsTitle: "Custom software for day-to-day operations.",
    offerings: [
      { title: "Custom business applications", description: "Purpose-built software for processes that off-the-shelf tools do not handle." },
      { title: "CRM & client portals", description: "Manage relationships, service requests, and shared client information." },
      { title: "Operations dashboards", description: "Give teams a clear view of work, approvals, and operational status." },
      { title: "Workflow automation", description: "Reduce repeated steps while keeping people in control of important decisions." },
      { title: "API & system integration", description: "Connect existing tools with reviewed data flows and access boundaries." },
      { title: "Legacy modernization", description: "Improve or replace aging systems through a carefully planned transition." },
      { title: "Quality & testing", description: "Verify the agreed critical paths and roles before a release." },
      { title: "Maintenance & support", description: "Plan fixes, updates, and future changes with clear ownership." }
    ],
    technologyTitle: "A maintainable stack, selected for the requirements.",
    technologyGroups: [
      {
        title: "Application & APIs",
        tools: [
          { name: "React", icon: "layers", brand: "react" },
          { name: "JavaScript", icon: "code", brand: "javascript" },
          { name: "Node.js", icon: "code", brand: "nodejs" },
          { name: "Express", icon: "workflow", brand: "express" },
          { name: "REST APIs", icon: "workflow" },
          { name: "Role-based access", icon: "shield" }
        ]
      },
      {
        title: "Data & delivery",
        tools: [
          { name: "Node.js APIs", icon: "workflow", brand: "nodejs" },
          { name: "PostgreSQL", icon: "database", brand: "postgresql" },
          { name: "Cloud hosting", icon: "cloud" },
          { name: "GitHub", icon: "code", brand: "github" },
          { name: "Playwright", icon: "shield", brand: "playwright" },
          { name: "Workflow analytics", icon: "analytics" }
        ]
      }
    ],
    integrationTitle: "Connect the systems that keep operations moving.",
    integrationDescription: "Map system ownership, permissions, and failure paths before connecting critical business records.",
    integrationAreas: [
      { title: "CRM & ERP platforms", description: "Coordinate customer and operational records.", icon: "database" },
      { title: "Finance & people systems", description: "Review approval, billing, and staff data flows.", icon: "shield" },
      { title: "Legacy tools & APIs", description: "Build practical connections around existing constraints.", icon: "workflow" },
      { title: "Reporting & exports", description: "Make important operational information easier to review.", icon: "analytics" }
    ],
    processTitle: "From requirements to release, with clear review points.",
    processDescription: "Break a complex system into decisions the team can review, test, and improve step by step.",
    process: [
      { title: "Discovery & definition", description: "Map workflows, user roles, constraints, data, and success criteria." },
      { title: "Architecture & design", description: "Agree on system boundaries, integrations, and the experience before building." },
      { title: "Build & validate", description: "Implement in increments and verify workflows against agreed acceptance criteria." },
      { title: "Deploy & hand over", description: "Prepare launch, documentation, repository access, and ongoing support options." }
    ],
    engagementTitle: "Engagement models that fit the work.",
    engagements: [
      { title: "Technical discovery", description: "Assess workflows and shape a clear, prioritized implementation plan.", label: "Fixed scope" },
      { title: "Project delivery", description: "Design, build, test, and hand over a defined custom software solution.", label: "Project based" },
      { title: "Ongoing engineering", description: "Continue product improvements, integrations, and maintenance.", label: "Ongoing" }
    ],
    faqs: [
      { id: "custom-cost", question: "How much does custom software cost?", answer: "Cost depends on workflows, integrations, user roles, data requirements, and launch scope. We estimate after documenting the requirements and acceptance criteria." },
      { id: "custom-time", question: "How long does a custom software project take?", answer: "Timing depends on the feature set, integrations, and review cadence. We agree on milestones after discovery rather than promising a timeline before understanding the work." },
      { id: "custom-ip", question: "Who owns the source code and intellectual property?", answer: "Ownership, repository access, third-party services, and handover responsibilities are documented in the project agreement." },
      { id: "custom-integrations", question: "Can you integrate with our existing tools?", answer: "We can assess APIs and integration options during discovery, including permissions, data flows, and failure handling." }
    ]
  },
  "mvp-development": {
    id: "mvp-development",
    navTitle: "MVP Development",
    navDescription: "Validate the core idea before expanding the product.",
    serviceDivision: "Custom Software",
    eyebrow: "MVP development \xB7 Product discovery & delivery",
    title: "Turn a promising idea into a product people can try.",
    description: "We help founders and teams focus the first release, test the riskiest assumptions, and build a usable product foundation without overbuilding.",
    visual: "mvp",
    heroPoints: ["Problem validation", "Focused first release", "Reviewable milestones", "Room to learn"],
    whatWeDoTitle: "A product studio approach for your first release.",
    whatWeDoDescription: "Bring the idea, audience, and constraints. We work with you to clarify what needs to be learned, define the smallest useful product, and plan an achievable path to a first release.",
    fitTitle: "Build the right next step\u2014not the whole roadmap.",
    fitDescription: "A first product should focus on a clear user problem and the smallest useful way to test it.",
    fitCards: [
      { title: "Idea validation", description: "Explore the audience, alternatives, and riskiest assumptions before a full build.", label: "Before building" },
      { title: "First usable release", description: "Ship the core user journey with a foundation that can be reviewed and improved.", label: "Early product" },
      { title: "Product extension", description: "Add a focused feature or workflow to an existing product with clear scope.", label: "Next release" }
    ],
    challengeTitle: "Where early product ideas lose focus.",
    challenges: [
      { title: "Building before learning", description: "Teams commit to a large build before testing the problem with real users." },
      { title: "Feature scope keeps growing", description: "Nice-to-haves obscure the small set of capabilities that matter first." },
      { title: "The first release is hard to test", description: "Unclear user journeys make it difficult to collect useful feedback." },
      { title: "Shortcuts block the next step", description: "A rushed foundation can make future changes expensive or fragile." }
    ],
    principlesTitle: "A product studio, focused on useful progress.",
    principles: [
      { title: "Learn before scaling", description: "Identify assumptions that matter and decide how to test them." },
      { title: "Prioritize the core path", description: "Define the essential user journey and hold the line on scope." },
      { title: "Design for feedback", description: "Make it possible to observe where users succeed or get stuck." },
      { title: "Keep decisions visible", description: "Agree on milestones, open questions, and trade-offs together." },
      { title: "Build with care", description: "Choose a foundation that supports the next iteration without overengineering." },
      { title: "Transfer ownership", description: "Document the product and hand over the repository and operating context." }
    ],
    offeringsTitle: "From idea to a learning-ready release.",
    offerings: [
      { title: "Product discovery", description: "Clarify the user, problem, constraints, and outcome to test." },
      { title: "MVP scope & roadmap", description: "Prioritize the essential journey and agree on the first release boundary." },
      { title: "Prototype & UX design", description: "Make the core experience reviewable before committing to a full build." },
      { title: "MVP engineering", description: "Build the agreed first version with clear milestones and review points." },
      { title: "Analytics planning", description: "Decide what signals will help the team learn after launch." },
      { title: "Launch preparation", description: "Prepare environments, access, release checks, and support responsibilities." },
      { title: "Iteration planning", description: "Use observed feedback to shape the next product improvements." },
      { title: "Product handover", description: "Transfer source code, setup notes, and technical decisions to your team." }
    ],
    technologyTitle: "Choose a foundation that matches the first product.",
    technologyGroups: [
      {
        title: "Product & interface",
        tools: [
          { name: "React", icon: "layers", brand: "react" },
          { name: "JavaScript", icon: "code", brand: "javascript" },
          { name: "Responsive UI", icon: "mobile" },
          { name: "Prototypes", icon: "workflow" },
          { name: "Web applications", icon: "code" },
          { name: "API integrations", icon: "workflow" }
        ]
      },
      {
        title: "Data & learning",
        tools: [
          { name: "REST APIs", icon: "workflow" },
          { name: "PostgreSQL", icon: "database", brand: "postgresql" },
          { name: "Product analytics", icon: "analytics" },
          { name: "Vercel", icon: "cloud", brand: "vercel" },
          { name: "Playwright", icon: "shield", brand: "playwright" },
          { name: "GitHub", icon: "code", brand: "github" }
        ]
      }
    ],
    integrationTitle: "Add only the connections your first release needs.",
    integrationDescription: "Keep the first product focused while leaving clear paths for payments, analytics, and future systems.",
    integrationAreas: [
      { title: "Authentication", description: "Choose an account flow that fits the first audience.", icon: "shield" },
      { title: "Payments & messaging", description: "Connect essential transaction and communication steps.", icon: "workflow" },
      { title: "Product analytics", description: "Measure the questions your MVP is meant to answer.", icon: "analytics" },
      { title: "Future APIs", description: "Keep expansion options visible without overbuilding.", icon: "cloud" }
    ],
    processTitle: "From idea to market, one learning step at a time.",
    processDescription: "Keep the first product focused and make the decisions behind it visible to the whole team.",
    process: [
      { title: "Discover & validate", description: "Explore the problem, users, alternatives, and assumptions that need testing." },
      { title: "Design & prioritize", description: "Map the core journey and agree on what belongs in the first version." },
      { title: "Build & review", description: "Develop in visible increments and test the experience with stakeholders." },
      { title: "Launch & learn", description: "Release with clear ownership and use feedback to guide the next iteration." }
    ],
    engagementTitle: "Engagements that match your product stage.",
    engagements: [
      { title: "Idea validation", description: "Explore the problem and recommend the next evidence-gathering step.", label: "Discovery" },
      { title: "MVP build", description: "Design and deliver an agreed first version with clear ownership.", label: "Project based" },
      { title: "Product partner", description: "Support planned iterations as the team learns from the first release.", label: "Ongoing" }
    ],
    faqs: [
      { id: "mvp-scope", question: "What should be included in an MVP?", answer: "The MVP should include the smallest set of capabilities needed to test the product\u2019s main user problem. We define that boundary together during discovery." },
      { id: "mvp-time", question: "How long does MVP development take?", answer: "It depends on the user journey, integrations, and how quickly decisions and feedback are available. We set milestones after agreeing on a focused scope." },
      { id: "mvp-ideas", question: "Can you help validate an idea before building?", answer: "Yes. Discovery can include user and workflow research, assumption mapping, and a recommendation on whether to prototype, build, or gather more evidence." },
      { id: "mvp-ownership", question: "Will our team own the product after launch?", answer: "We plan repository access, technical notes, and operational handover so your team understands the delivered product and next steps." }
    ]
  },
  "integration-customization": {
    id: "integration-customization",
    navTitle: "Integration & Customization",
    navDescription: "Connect existing tools and adapt systems to your workflows.",
    serviceDivision: "Integration & Customization",
    eyebrow: "Integration & customization \xB7 APIs, data & workflows",
    title: "Make your systems work together\u2014not around each other.",
    description: "Connect business tools and improve existing software with considered data flows, clear access boundaries, and a maintenance plan your team can own.",
    visual: "integration",
    heroPoints: ["API-first planning", "Data mapped explicitly", "Workflows tailored to your team", "Documented handover"],
    whatWeDoTitle: "Connect the tools your business already depends on.",
    whatWeDoDescription: "We review how information moves today, identify the handoffs creating friction, and design integrations around your existing systems\u2014not a forced platform replacement.",
    fitTitle: "Keep good systems. Fix the gaps between them.",
    fitDescription: "Integration work is most useful when every system has a clear role and the data moving between them is understood.",
    fitCards: [
      { title: "Connect business platforms", description: "Link CRM, billing, email, commerce, and internal tools through documented APIs.", label: "Systems" },
      { title: "Customize existing software", description: "Extend current products with focused workflows, interfaces, or data views.", label: "Enhancements" },
      { title: "Reduce repeated handoffs", description: "Automate routine steps while keeping important decisions visible to people.", label: "Operations" }
    ],
    challengeTitle: "Small gaps between tools create costly workarounds.",
    challenges: [
      { title: "Records drift apart", description: "The same customer or order is updated separately in multiple places." },
      { title: "Manual exports become routine", description: "Teams spend time moving files instead of acting on the information." },
      { title: "One failed sync is hard to spot", description: "Silent errors leave people unsure which system has the correct record." },
      { title: "Useful tools stay disconnected", description: "A new platform adds complexity when it does not fit the existing workflow." }
    ],
    principlesTitle: "Integrations should be understandable when something changes.",
    principles: [
      { title: "Map ownership first", description: "Decide which system is authoritative for each important field." },
      { title: "Limit access deliberately", description: "Request only the permissions needed for the agreed data flow." },
      { title: "Make failures visible", description: "Plan for retries, useful error states, and a clear way to investigate issues." },
      { title: "Respect existing workflows", description: "Improve the process without hiding decisions from the people responsible." },
      { title: "Test real scenarios", description: "Review duplicates, missing fields, delayed events, and recovery paths." },
      { title: "Document the handover", description: "Share integration maps, credentials ownership, and support responsibilities." }
    ],
    offeringsTitle: "Integration work, scoped around your current stack.",
    offerings: [
      { title: "API integrations", description: "Connect services through documented REST APIs and agreed access scopes." },
      { title: "Webhook workflows", description: "Handle event-driven updates with visible outcomes and recovery paths." },
      { title: "Data synchronization", description: "Map records and ownership rules before syncing information across systems." },
      { title: "Platform customization", description: "Adapt existing products to better match the way your team works." },
      { title: "Workflow automation", description: "Reduce repeated steps while keeping human review where it matters." },
      { title: "Legacy system connections", description: "Plan practical interfaces around older tools and existing constraints." },
      { title: "Integration troubleshooting", description: "Trace failed or inconsistent flows and agree the right corrective changes." },
      { title: "Monitoring & maintenance", description: "Document how to review integrations and handle future changes." }
    ],
    technologyTitle: "Choose tools that fit the systems you already have.",
    technologyGroups: [
      {
        title: "Integration patterns",
        tools: [
          { name: "REST APIs", icon: "workflow" },
          { name: "Webhooks", icon: "workflow" },
          { name: "OAuth 2.0", icon: "shield" },
          { name: "JSON", icon: "code" },
          { name: "Node.js", icon: "code", brand: "nodejs" },
          { name: "PostgreSQL", icon: "database", brand: "postgresql" }
        ]
      },
      {
        title: "Workflow & reliability",
        tools: [
          { name: "n8n", icon: "workflow", brand: "n8n" },
          { name: "Zapier", icon: "workflow", brand: "zapier" },
          { name: "Make", icon: "workflow", brand: "make" },
          { name: "Queue patterns", icon: "layers" },
          { name: "Structured logs", icon: "analytics" },
          { name: "Playwright", icon: "shield", brand: "playwright" }
        ]
      }
    ],
    integrationTitle: "Connect existing platforms without losing sight of the data.",
    integrationDescription: "Plan integrations around real system capabilities, explicit access, and recovery when a connection fails.",
    integrationAreas: [
      { title: "CRM, ERP & commerce", description: "Coordinate records across business platforms.", icon: "database" },
      { title: "APIs & webhooks", description: "Connect services through documented event flows.", icon: "workflow" },
      { title: "Automation tools", description: "Use automation platforms when they suit the workflow.", icon: "cloud" },
      { title: "Data quality & recovery", description: "Review duplicates, retries, and error visibility.", icon: "shield" }
    ],
    processTitle: "From system map to a maintainable connection.",
    processDescription: "Make data ownership, permissions, and recovery behavior explicit before automating a business-critical workflow.",
    process: [
      { title: "Map systems & data", description: "Identify the tools involved, important records, and current handoffs." },
      { title: "Agree boundaries", description: "Define access, data ownership, sync direction, and expected failure behavior." },
      { title: "Build & test flows", description: "Implement in reviewable steps and validate realistic edge cases." },
      { title: "Monitor & hand over", description: "Document the connection, ownership, and a practical support path." }
    ],
    engagementTitle: "Start with the size of the integration problem.",
    engagements: [
      { title: "Integration assessment", description: "Map current systems and prioritize the most useful connection.", label: "Fixed scope" },
      { title: "Build & customize", description: "Deliver an agreed workflow or platform improvement with review points.", label: "Project based" },
      { title: "Ongoing integration support", description: "Help maintain connections as APIs, platforms, and processes change.", label: "Ongoing" }
    ],
    faqs: [
      { id: "integration-existing", question: "Can you connect the tools we already use?", answer: "We can assess the available APIs, permissions, and data behavior during discovery, then recommend a practical scope." },
      { id: "integration-automation", question: "Should we use an automation platform or custom code?", answer: "We compare workflow complexity, reliability needs, access controls, and ownership before recommending an approach." },
      { id: "integration-data", question: "How do you avoid duplicate or conflicting data?", answer: "We define which system owns each record or field, then test duplicate, delayed, and failed updates as part of the agreed flow." },
      { id: "integration-support", question: "Who looks after the integration after launch?", answer: "We document access ownership, monitoring expectations, and support responsibilities during handover." }
    ]
  }
};
const SERVICE_PAGE_MENU_ITEMS = Object.values(SERVICE_LANDING_PAGES);
const SERVICE_PAGE_ALIASES = {
  "website-development": "web-development",
  "custom-software-development": "custom-software"
};
const SERVICE_NAV_ITEMS = [
  ...SERVICE_PAGE_MENU_ITEMS.map(({ id, navTitle, navDescription }) => ({
    id,
    title: navTitle,
    description: navDescription
  })),
  {
    id: "ai-automation",
    title: "AI & Automation",
    description: "Human-led AI workflows and practical automation."
  }
];
export {
  SERVICE_LANDING_PAGES,
  SERVICE_NAV_ITEMS,
  SERVICE_PAGE_ALIASES,
  SERVICE_PAGE_MENU_ITEMS
};
