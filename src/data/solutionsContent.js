export const SOLUTION_PLATFORMS = [
  {
    id: 'salesforce',
    brand: 'salesforce',
    title: 'Salesforce',
    label: 'Customer relationships',
    description:
      'Bring sales, service, marketing, and customer data into a setup shaped around your team.',
    pageDescription:
      'Plan Salesforce around customer journeys, operating rules, and the systems your team already relies on.',
    solutions: [
      { id: 'sales-cloud', title: 'Sales Cloud', description: 'Lead-to-opportunity workflows and pipeline visibility.' },
      { id: 'service-cloud', title: 'Service Cloud', description: 'Case handling, support queues, and service knowledge.' },
      { id: 'marketing-cloud', title: 'Marketing Cloud', description: 'Audience journeys, consent, and campaign operations.' },
      { id: 'experience-cloud', title: 'Experience Cloud', description: 'Useful customer, partner, and member portals.' },
      { id: 'agentforce', title: 'Agentforce', description: 'Task-focused AI assistance with human review.' },
      { id: 'data-cloud', title: 'Data Cloud', description: 'Customer data modeling and activation planning.' },
      { id: 'order-management', title: 'Order Management', description: 'Order status and fulfillment handoffs.' },
      { id: 'nonprofit-cloud', title: 'Nonprofit Cloud', description: 'Program, constituent, and fundraising workflows.' },
    ],
  },
  {
    id: 'microsoft-dynamics-365',
    brand: 'microsoft',
    title: 'Microsoft business platforms',
    label: 'Operations & productivity',
    description:
      'Connect finance, customer operations, and low-code tools with clearer ownership and data flows.',
    pageDescription:
      'Make Dynamics 365 and Power Platform easier to navigate by aligning system configuration with real work.',
    solutions: [
      { id: 'dynamics-365-erp', title: 'Dynamics 365 ERP', description: 'Finance and operational process design.' },
      { id: 'dynamics-365-crm', title: 'Dynamics 365 CRM', description: 'Customer records, sales, and service workflows.' },
      { id: 'microsoft-power-platform', title: 'Power Platform', description: 'Small business apps and governed automation.' },
    ],
  },
  {
    id: 'shopify-ecommerce',
    brand: 'shopify',
    title: 'Shopify commerce',
    label: 'Digital commerce',
    description:
      'Build and improve commerce experiences with practical attention to catalog, checkout, and operations.',
    pageDescription:
      'Shape Shopify storefronts and supporting workflows around the products, customers, and team behind them.',
    solutions: [
      { id: 'shopify-design-development', title: 'Design & development', description: 'Storefront experiences built around customer tasks.' },
      { id: 'shopify-maintenance-support', title: 'Maintenance & support', description: 'Steady improvements and dependable release support.' },
      { id: 'shopify-automation-apps', title: 'Automation & apps', description: 'Purpose-built extensions and connected operations.' },
    ],
  },
];

export const SOLUTION_DETAILS = [
  {
    id: 'sales-cloud',
    platformId: 'salesforce',
    eyebrow: 'SALESFORCE / SALES OPERATIONS',
    title: 'Give every opportunity a clearer path forward.',
    description:
      'Shape Salesforce sales workflows around your lead sources, qualification rules, account model, and review cadence.',
    overview: 'A practical sales workspace makes ownership and next actions easier to see without forcing every team into the same process.',
    capabilities: [
      ['Lead and account structure', 'Define useful record fields, ownership rules, and qualification signals.'],
      ['Opportunity flow', 'Map stages, required information, and handoffs to match the way deals progress.'],
      ['Forecasting views', 'Bring agreed pipeline dimensions into reviews with context your team can trust.'],
      ['Sales activity', 'Connect tasks, notes, and follow-up patterns to the records they support.'],
    ],
    delivery: ['Review the sales motion', 'Model records and stages', 'Configure and validate', 'Prepare users and handover'],
    faq: [['Can this fit our existing sales process?', 'Yes. We start by mapping the process and keep configuration decisions visible so your team can review them.']],
  },
  {
    id: 'service-cloud',
    platformId: 'salesforce',
    eyebrow: 'SALESFORCE / CUSTOMER SUPPORT',
    title: 'Bring service requests into a more manageable flow.',
    description:
      'Organize cases, queues, customer context, and knowledge access around how your support team receives and resolves work.',
    overview: 'Support teams need a useful view of the request, its history, and who owns the next step.',
    capabilities: [
      ['Case intake', 'Map channels, request details, and routing rules to a consistent starting point.'],
      ['Queue ownership', 'Clarify team queues, priority signals, and escalation paths.'],
      ['Knowledge workflows', 'Connect useful answers and review responsibilities to common case types.'],
      ['Service reporting', 'Agree on operational measures that help teams improve their process.'],
    ],
    delivery: ['Trace support journeys', 'Define case and queue rules', 'Test representative scenarios', 'Train and document'],
    faq: [['Can our support team keep its current channels?', 'We first review the channels and available integration options, then define which should be connected and how.']],
  },
  {
    id: 'marketing-cloud',
    platformId: 'salesforce',
    eyebrow: 'SALESFORCE / CUSTOMER COMMUNICATION',
    title: 'Coordinate customer journeys with consent in view.',
    description:
      'Plan audience data, campaign operations, and communication journeys with clear preferences and review points.',
    overview: 'Marketing automation works best when audience definitions, consent, and content ownership are understood before journeys are built.',
    capabilities: [
      ['Audience modeling', 'Document segments and the data signals they depend on.'],
      ['Journey mapping', 'Lay out entry conditions, messages, timing, and exit rules.'],
      ['Preference handling', 'Keep subscription choices and consent behavior visible to teams.'],
      ['Campaign operations', 'Create repeatable review and launch steps for campaign owners.'],
    ],
    delivery: ['Map audiences and consent', 'Design journey logic', 'Test entry and exit paths', 'Document operations'],
    faq: [['Can we migrate existing journeys?', 'We can assess current journeys and data dependencies, then recommend a safe, reviewable migration scope.']],
  },
  {
    id: 'experience-cloud',
    platformId: 'salesforce',
    eyebrow: 'SALESFORCE / DIGITAL EXPERIENCES',
    title: 'Give customers and partners a useful place to get things done.',
    description:
      'Plan secure portal experiences that expose the right records, resources, and tasks for each audience.',
    overview: 'A portal should make self-service straightforward while respecting permissions, content ownership, and support boundaries.',
    capabilities: [
      ['Audience journeys', 'Prioritize the tasks customers, members, or partners need to complete.'],
      ['Access design', 'Define record visibility and permissions for each audience type.'],
      ['Content structure', 'Organize help, updates, and resources for easy maintenance.'],
      ['Connected actions', 'Link portal activity with the operational teams that follow up.'],
    ],
    delivery: ['Identify audiences and tasks', 'Model access boundaries', 'Build and test key journeys', 'Plan publishing and support'],
    faq: [['Can separate audiences use the same portal?', 'We can review whether a shared or separated experience best fits your access rules and content needs.']],
  },
  {
    id: 'agentforce',
    platformId: 'salesforce',
    eyebrow: 'SALESFORCE / AI WORKFLOWS',
    title: 'Start AI assistance with one well-defined task.',
    description:
      'Evaluate a focused Agentforce use case with explicit data boundaries, escalation behavior, and human oversight.',
    overview: 'AI experiences need a bounded job, reliable context, and a clear way to hand work back to a person.',
    capabilities: [
      ['Use-case selection', 'Choose a repeatable task with measurable inputs and a human fallback.'],
      ['Knowledge boundaries', 'Identify the sources the workflow may use and how they are maintained.'],
      ['Action permissions', 'Limit what the agent can change and which steps need approval.'],
      ['Evaluation plan', 'Create representative cases for quality, safety, and handoff review.'],
    ],
    delivery: ['Choose a bounded task', 'Map context and permissions', 'Prototype and evaluate', 'Review before expansion'],
    faq: [['Does an AI agent run without human review?', 'Not by default. Review and approval boundaries are agreed for the specific use case before any automation is enabled.']],
  },
  {
    id: 'data-cloud',
    platformId: 'salesforce',
    eyebrow: 'SALESFORCE / CUSTOMER DATA',
    title: 'Make customer data easier to reason about and use.',
    description:
      'Plan source mapping, identity rules, data quality checks, and activation around the customer questions your teams need to answer.',
    overview: 'A dependable customer view begins with clear source ownership and a practical plan for matching and resolving records.',
    capabilities: [
      ['Source inventory', 'Document systems, fields, refresh patterns, and data owners.'],
      ['Identity strategy', 'Agree on match rules and how uncertain records are reviewed.'],
      ['Quality controls', 'Define checks for incomplete, stale, or conflicting data.'],
      ['Activation paths', 'Connect approved segments and insights to defined workflows.'],
    ],
    delivery: ['Inventory sources', 'Define matching and governance', 'Validate data behavior', 'Activate in small steps'],
    faq: [['Do we need to connect every source at once?', 'No. We can prioritize a smaller, well-understood source set and expand after validating the data behavior.']],
  },
  {
    id: 'order-management',
    platformId: 'salesforce',
    eyebrow: 'SALESFORCE / COMMERCE OPERATIONS',
    title: 'Keep order status and fulfillment handoffs understandable.',
    description:
      'Map the order lifecycle across channels, inventory, fulfillment, and service teams before shaping an order-management workflow.',
    overview: 'Order operations span several systems. Clear status ownership helps teams find delays and respond with the right context.',
    capabilities: [
      ['Order lifecycle mapping', 'Clarify order states, transitions, and exception paths.'],
      ['Fulfillment coordination', 'Document inventory, shipment, and return handoffs.'],
      ['Service context', 'Make order information available where support teams need it.'],
      ['Exception workflows', 'Define ownership for delays, cancellations, and split shipments.'],
    ],
    delivery: ['Map order states', 'Review system boundaries', 'Test normal and exception flows', 'Prepare operations teams'],
    faq: [['Can this work with our current commerce platform?', 'We review the platform APIs, data ownership, and operational constraints before recommending an integration approach.']],
  },
  {
    id: 'nonprofit-cloud',
    platformId: 'salesforce',
    eyebrow: 'SALESFORCE / NONPROFIT OPERATIONS',
    title: 'Organize constituent and program work around your mission.',
    description:
      'Plan constituent records, fundraising processes, and program workflows with attention to the data your teams need to maintain.',
    overview: 'Nonprofit systems should support relationship continuity and program delivery without adding unnecessary administration.',
    capabilities: [
      ['Constituent records', 'Shape relationships, communication preferences, and stewardship context.'],
      ['Fundraising operations', 'Map donation, campaign, and acknowledgement workflows.'],
      ['Program tracking', 'Structure services, participation, and outcome data for review.'],
      ['Data stewardship', 'Clarify access, consent, retention, and ownership responsibilities.'],
    ],
    delivery: ['Understand mission workflows', 'Model records and access', 'Configure a focused scope', 'Prepare team guidance'],
    faq: [['Can we start with one program or team?', 'Yes. A focused rollout can help validate the data model and working practices before broader adoption.']],
  },
  {
    id: 'dynamics-365-erp',
    platformId: 'microsoft-dynamics-365',
    eyebrow: 'MICROSOFT / FINANCE & OPERATIONS',
    title: 'Make finance and operations processes easier to follow.',
    description:
      'Review operational requirements, data ownership, and reporting needs before configuring a Dynamics 365 ERP workflow.',
    overview: 'ERP changes affect connected teams. A careful process map helps clarify where records begin, who approves them, and how exceptions are handled.',
    capabilities: [
      ['Process mapping', 'Document core finance and operational flows before changing configuration.'],
      ['Data migration planning', 'Map reference data, opening balances, and validation responsibilities.'],
      ['Role and approval design', 'Align access and approval paths with accountable roles.'],
      ['Operational reporting', 'Identify useful views for close, inventory, and day-to-day decisions.'],
    ],
    delivery: ['Map current processes', 'Agree target data and roles', 'Configure and validate', 'Plan transition and training'],
    faq: [['Can we phase an ERP rollout?', 'A phased approach can be considered after reviewing process dependencies, data boundaries, and operational risk.']],
  },
  {
    id: 'dynamics-365-crm',
    platformId: 'microsoft-dynamics-365',
    eyebrow: 'MICROSOFT / CUSTOMER RELATIONSHIPS',
    title: 'Bring customer-facing work into a clearer operating model.',
    description:
      'Connect sales and service records, activities, and team ownership in Dynamics 365 around your customer lifecycle.',
    overview: 'A CRM should make customer context easier to share while keeping the responsibilities of each team clear.',
    capabilities: [
      ['Customer data model', 'Agree on account, contact, and activity structures.'],
      ['Sales workflows', 'Define stages, follow-ups, approvals, and review views.'],
      ['Service operations', 'Map queues, case assignment, and escalation rules.'],
      ['Microsoft ecosystem links', 'Review identity, productivity, and reporting connections.'],
    ],
    delivery: ['Map customer journeys', 'Shape records and permissions', 'Test team workflows', 'Prepare adoption and support'],
    faq: [['Can this connect to existing Microsoft tools?', 'We assess tenant configuration, available connectors, APIs, and ownership before proposing specific connections.']],
  },
  {
    id: 'microsoft-power-platform',
    platformId: 'microsoft-dynamics-365',
    eyebrow: 'MICROSOFT / LOW-CODE WORKFLOWS',
    title: 'Use low-code tools where they simplify a real process.',
    description:
      'Design small Power Platform apps and automations with clear environments, data boundaries, and ownership.',
    overview: 'Low-code delivery still needs product thinking: useful scope, controlled access, and a plan for what happens when the original maker moves on.',
    capabilities: [
      ['Power Apps', 'Prototype role-specific forms and task flows.'],
      ['Power Automate', 'Connect repeatable approvals and notifications.'],
      ['Environment governance', 'Clarify development, test, and production boundaries.'],
      ['Support planning', 'Document owners, connectors, and change responsibilities.'],
    ],
    delivery: ['Select a contained workflow', 'Review data and connectors', 'Build and test with users', 'Document ownership and release'],
    faq: [['How do you prevent uncontrolled app growth?', 'We define an owner, purpose, data boundaries, and review path for each app or automation in scope.']],
  },
  {
    id: 'shopify-design-development',
    platformId: 'shopify-ecommerce',
    eyebrow: 'SHOPIFY / STOREFRONT ENGINEERING',
    title: 'Build a storefront around how customers choose and buy.',
    description:
      'Plan product discovery, content, checkout, and responsive details as one connected shopping journey.',
    overview: 'Storefront work should support clear product decisions and a manageable content workflow, not just a launch-day visual refresh.',
    capabilities: [
      ['Storefront structure', 'Organize collections, navigation, and product information.'],
      ['Theme development', 'Build responsive sections that editors can maintain.'],
      ['Checkout considerations', 'Review payment, shipping, and market-specific requirements.'],
      ['Accessibility and speed', 'Check key journeys across devices and common network conditions.'],
    ],
    delivery: ['Audit catalog and journeys', 'Design page and content system', 'Build and test checkout paths', 'Launch with a review plan'],
    faq: [['Can we improve our current Shopify store rather than rebuild?', 'Yes. We can audit the storefront and prioritize changes that fit your current theme, apps, and operating model.']],
  },
  {
    id: 'shopify-maintenance-support',
    platformId: 'shopify-ecommerce',
    eyebrow: 'SHOPIFY / STORE OPERATIONS',
    title: 'Keep store changes steady, reviewed, and supportable.',
    description:
      'Plan maintenance and incremental storefront improvements with clear release checks and ownership.',
    overview: 'Commerce teams benefit from a predictable way to review app changes, theme updates, and the customer paths they affect.',
    capabilities: [
      ['Theme upkeep', 'Review updates and changes against important storefront behavior.'],
      ['App review', 'Understand app purpose, data access, overlap, and renewal needs.'],
      ['Release checks', 'Test navigation, product pages, cart, and checkout after changes.'],
      ['Improvement backlog', 'Turn observations into prioritized, reviewable work.'],
    ],
    delivery: ['Review current setup', 'Agree support priorities', 'Ship measured changes', 'Summarize updates and next steps'],
    faq: [['Can support be arranged around campaigns?', 'Support planning can account for known campaign windows, release dependencies, and the team’s approval process.']],
  },
  {
    id: 'shopify-automation-apps',
    platformId: 'shopify-ecommerce',
    eyebrow: 'SHOPIFY / COMMERCE INTEGRATIONS',
    title: 'Connect commerce operations without losing visibility.',
    description:
      'Assess the tools around your store and design integrations or extensions around reliable data handoffs.',
    overview: 'Automation is most useful when the source of truth, error path, and person responsible for exceptions are all clear.',
    capabilities: [
      ['System integration', 'Map catalog, order, inventory, and customer data boundaries.'],
      ['Custom app scope', 'Build focused extensions for requirements existing tools do not cover.'],
      ['Workflow automation', 'Reduce repeat entry while keeping exceptions visible.'],
      ['Monitoring and handover', 'Document credentials, failure alerts, and operational ownership.'],
    ],
    delivery: ['Inventory tools and APIs', 'Design the handoff contract', 'Implement and test exceptions', 'Document operations'],
    faq: [['Should we use an app or custom integration?', 'We compare fit, access, long-term maintenance, and failure handling before recommending either option.']],
  },
];

export const getSolutionPlatform = (platformId) =>
  SOLUTION_PLATFORMS.find((platform) => platform.id === platformId);

export const getSolutionDetail = (solutionId) =>
  SOLUTION_DETAILS.find((solution) => solution.id === solutionId);
