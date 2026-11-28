export interface RouteMeta {
  title: string;
  description: string;
}

export const BRAND = {
  name: 'HaTu Labs',
  tagline: 'Technology that moves businesses forward.',
  phone: '+91 8148272436',
  phoneHref: 'tel:+918148272436',
  email: 'hari@hatulabs.com',
  emailHref: 'mailto:hari@hatulabs.com',
  linkedin: 'https://www.linkedin.com/company/hatu-labs/home/',
  locations: [
    {
      city: 'Madurai',
      region: 'Tamil Nadu, India',
      label: 'Madurai, Tamil Nadu, India',
    },
    {
      city: 'Hyderabad',
      region: 'Telangana, India',
      label: 'Hyderabad, Telangana, India',
    },
  ],
};

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'HaTu Labs — Technology That Moves Businesses Forward',
    description:
      'HaTu Labs builds focused SaaS software products and GTM automation solutions that simplify operations, automate workflows, and unlock predictable growth.',
  },
  '/products/food-waste-tracker': {
    title: 'Food Waste Tracker & Food Cost Intelligence | HaTu Labs',
    description:
      'Turn food waste into actionable business intelligence. Track opening inventory, purchases, production, waste reasons, recipe costing, and demand forecasts.',
  },
  '/products/stitch-manager': {
    title: 'Stitch Manager — Tailoring & Boutique Operations Software | HaTu Labs',
    description:
      'Bring every stitch, order, and delivery under control. Manage customer measurements, tailor allocation, production progress, and delivery schedules.',
  },
  '/services/gtm-as-a-service': {
    title: 'GTM as a Service — Predictable Go-To-Market Engine | HaTu Labs',
    description:
      'Build a predictable go-to-market engine with ICP research, data enrichment, outbound and inbound automation, and CRM operations from HaTu Labs.',
  },
  '/industries': {
    title: 'Industries We Serve | HaTu Labs',
    description:
      'Focused SaaS software and GTM solutions built for Restaurant & Hospitality, Fashion & Tailoring, and B2B SaaS & Technology businesses.',
  },
  '/about': {
    title: 'About HaTu Labs — Independent SaaS Product Company',
    description:
      'Learn about HaTu Labs, our product-led engineering philosophy, vision, mission, and teams in Madurai and Hyderabad, India.',
  },
  '/contact': {
    title: 'Contact HaTu Labs — Request a Product Demo or GTM Consultation',
    description:
      'Connect with HaTu Labs in Madurai or Hyderabad. Reach out at hari@hatulabs.com or +91 8148272436 to discuss our SaaS products or GTM as a Service.',
  },
};

export const PRODUCT_NAV_ITEMS = [
  {
    name: 'Food Waste Tracker',
    subtitle: 'Food Cost Intelligence for Hospitality',
    path: '/products/food-waste-tracker',
  },
  {
    name: 'Stitch Manager',
    subtitle: 'Tailoring & Boutique Operations Platform',
    path: '/products/stitch-manager',
  },
];

export const SERVICE_NAV_ITEMS = [
  {
    name: 'GTM as a Service',
    subtitle: 'Strategy, RevOps & Workflow Automation',
    path: '/services/gtm-as-a-service',
  },
];

export const HOME_WHAT_WE_DO = [
  {
    index: '01',
    title: 'Focused Vertical SaaS',
    summary:
      'Purpose-built software products engineered for operational industries where generic spreadsheets and bloated ERP suites fail.',
    detail:
      'Every product is shaped around daily floor realities—kitchen prep lines, tailoring workbenches, inventory rooms, and dispatch desks.',
  },
  {
    index: '02',
    title: 'Go-To-Market Systems',
    summary:
      'Structured GTM strategy, revenue operations, and multi-platform workflow execution for growing B2B technology companies.',
    detail:
      'From ICP definition and account intelligence to CRM hygiene and automated outreach sequences, built as repeatable operating systems.',
  },
  {
    index: '03',
    title: 'Thoughtful Automation',
    summary:
      'Pragmatic AI and workflow automation applied where it removes manual reconciliation, duplicate data entry, and blind spots.',
    detail:
      'Technology serves the operator—surfacing clear decisions on purchasing, capacity, and pipeline without unnecessary complexity.',
  },
];

export const FOOD_WORKFLOWS = [
  {
    step: '01',
    title: 'Daily Opening Inventory',
    description: 'Log shift-start stock balances across dry store, cold room, and line prep stations with standardized units.',
  },
  {
    step: '02',
    title: 'Purchases & Receiving',
    description: 'Record vendor deliveries, unit price fluctuations, and partial receipts directly against ingredient catalogs.',
  },
  {
    step: '03',
    title: 'Ingredient Tracking',
    description: 'Follow raw ingredients from storage into prep batches with shelf-life visibility and unit conversion.',
  },
  {
    step: '04',
    title: 'Production & Preparation',
    description: 'Capture prep batch yields, sub-recipes, and portion counts before service begins.',
  },
  {
    step: '05',
    title: 'Food Waste Recording with Reasons',
    description: 'Categorize every discard by cause—prep trim, spoilage, over-production, kitchen error, or plate return.',
  },
  {
    step: '06',
    title: 'Closing Inventory',
    description: 'Reconcile end-of-day physical counts against theoretical usage to highlight unexplained variance.',
  },
  {
    step: '07',
    title: 'Recipe & Dish Costing',
    description: 'Calculate live dish plate costs automatically as supplier ingredient prices move.',
  },
  {
    step: '08',
    title: 'Demand Forecasting',
    description: 'Combine historical cover patterns and day-of-week trends to anticipate upcoming prep volumes.',
  },
  {
    step: '09',
    title: 'Production Recommendations',
    description: 'Receive practical batch prep quantities designed to align kitchen output with projected demand.',
  },
  {
    step: '10',
    title: 'Operational Analytics',
    description: 'Review waste drivers, ingredient cost curves, and variance patterns across outlets in one workspace.',
  },
];

export const FOOD_JOURNEY = [
  {
    stage: 'Track',
    headline: 'Capture every movement without slowing kitchen prep',
    copy: 'Replace clipboards and end-of-month spreadsheets with structured opening counts, purchase logs, and rapid reason-coded waste entries.',
  },
  {
    stage: 'Identify',
    headline: 'Pinpoint where margin leaks across ingredients and shifts',
    copy: 'Separate unavoidable trim from preventable spoilage, over-batching, or unrecorded portion variance across specific menu items.',
  },
  {
    stage: 'Prevent',
    headline: 'Align purchasing and daily prep to real demand',
    copy: 'Adjust par levels, order quantities, and batch sizes using demand signals and recipe consumption trends before excess stock spoils.',
  },
  {
    stage: 'Improve Margins',
    headline: 'Make confident pricing and menu engineering decisions',
    copy: 'Give culinary leads and hospitality operators clear visibility into true food costs so every menu decision rests on reliable operational data.',
  },
];

export const FOOD_BENEFITS = [
  'Reduce avoidable waste across prep, storage, and service',
  'Improve real-time stock visibility across kitchens and outlets',
  'Make smarter vendor purchasing and par-level decisions',
  'Plan daily kitchen production with clearer demand context',
  'Understand true recipe and dish-level food costs',
];

export const STITCH_FEATURES = [
  {
    title: 'Customer Profiles',
    description: 'Centralize client contact details, preferences, order history, and family/household links in one searchable directory.',
  },
  {
    title: 'Measurement Records & History',
    description: 'Store structured body measurements per garment type with revision timestamps and posture or fit notes.',
  },
  {
    title: 'Order Management',
    description: 'Create single or multi-garment orders with clear line items, fabric codes, priority flags, and alteration tracking.',
  },
  {
    title: 'Garment & Stitching Details',
    description: 'Capture collar styles, lining specifications, pleat counts, embroidery instructions, and custom construction notes.',
  },
  {
    title: 'Design References',
    description: 'Attach style sketches, swatch notes, and reference specifications directly to each garment ticket.',
  },
  {
    title: 'Order Status Tracking',
    description: 'Follow every piece in real time from measurement intake through cutting, stitching, finishing, and trial.',
  },
  {
    title: 'Staff & Tailor Allocation',
    description: 'Assign cutting masters, stitching tailors, and finishers based on specialty and current bench workload.',
  },
  {
    title: 'Production Progress',
    description: 'Spot bottlenecks early across workbenches before trial dates or customer delivery commitments slip.',
  },
  {
    title: 'Delivery Scheduling',
    description: 'Manage trial appointments, final pickup calendars, and urgent rush dates in a single dispatch schedule.',
  },
  {
    title: 'Payment Tracking',
    description: 'Record advance deposits, partial installments, alteration charges, and pending balances on every order.',
  },
  {
    title: 'Customer Communication',
    description: 'Keep structured status updates ready for trial reminders, fitting confirmations, and delivery notifications.',
  },
  {
    title: 'Business Reporting',
    description: 'Review order volume, turnaround cycles, garment mix, pending receivables, and workshop throughput.',
  },
];

export const STITCH_LIFECYCLE = [
  {
    stage: 'Customer',
    detail: 'Capture profile, communication preference, and past style history.',
    record: 'Client ID #ST-408 · Repeat Bespoke Patron',
  },
  {
    stage: 'Measurements',
    detail: 'Load verified baseline dimensions or log updated fitting specs.',
    record: 'Jacket Chest 40.5" · Shoulder 17.8" · Sleeve 24.5"',
  },
  {
    stage: 'Order',
    detail: 'Confirm garment specifications, fabric reference, and promised trial date.',
    record: '2-Piece Linen Suit + Alterations · Due in 9 days',
  },
  {
    stage: 'Production',
    detail: 'Allocate master cutter and stitching tailor with task-level visibility.',
    record: 'Assigned: Master Cutter & Tailoring Bench B',
  },
  {
    stage: 'Quality Check',
    detail: 'Verify seam tension, lining alignment, pressing, and measurement match.',
    record: '14-point garment inspection checklist logged',
  },
  {
    stage: 'Delivery',
    detail: 'Coordinate final fitting trial or doorstep dispatch on schedule.',
    record: 'Trial confirmed · Ready for customer pickup',
  },
  {
    stage: 'Payment',
    detail: 'Close remaining balance against advance deposit and issue summary.',
    record: 'Advance reconciled · Final balance cleared',
  },
];

export const GTM_PILLARS = [
  {
    index: '01',
    name: 'GTM Strategy',
    headline: 'Define who to reach and why they care',
    description:
      'Turn broad market assumptions into disciplined targeting architecture built on buyer triggers, segment economics, and account prioritization.',
    capabilities: [
      'ICP & TAM research and tiering',
      'Market segmentation and territory design',
      'Account intelligence & buying-signal mapping',
      'Outbound campaign strategy & value messaging',
    ],
  },
  {
    index: '02',
    name: 'GTM Operations',
    headline: 'Clean data, reliable CRM, clear attribution',
    description:
      'Eliminate fragmented spreadsheets and stale CRM fields with structured data governance, multi-source enrichment, and actionable pipeline reporting.',
    capabilities: [
      'Multi-source data enrichment & contact discovery',
      'CRM & marketing technology operations',
      'Lead lifecycle, routing, and SLA governance',
      'Funnel reporting & pipeline visibility',
    ],
  },
  {
    index: '03',
    name: 'GTM Automation',
    headline: 'Execute repeatable outreach and demand workflows',
    description:
      'Connect research, enrichment, sequencing, and inbound capture into automated workflows that free your revenue team for high-value conversations.',
    capabilities: [
      'Email outreach operations & deliverability hygiene',
      'Inbound demand generation & nurture sequences',
      'Marketing automation & trigger workflows',
      'Cross-tool GTM workflow orchestration',
    ],
  },
];

export const GTM_PLATFORMS = [
  { name: 'Salesforce', role: 'CRM architecture, lead routing & reporting' },
  { name: 'HubSpot', role: 'Lifecycle automation, sequences & RevOps' },
  { name: 'Marketo', role: 'Enterprise nurture programs & scoring' },
  { name: 'ZoomInfo', role: 'Account intelligence & buyer contact discovery' },
  { name: 'Apollo', role: 'Prospecting lists & outbound sequencing' },
  { name: 'Clay', role: 'Waterfall enrichment & AI research workflows' },
];

export const GTM_ENGAGEMENTS = [
  {
    tier: 'Sprint Engagement',
    title: 'GTM Diagnostic & Architecture Blueprint',
    idealFor: 'Teams clarifying ICP, fixing CRM fragmentation, or preparing a new product launch',
    scope: [
      'ICP, TAM & segment prioritization audit',
      'CRM & marketing stack workflow review',
      'Enrichment and outbound operating blueprint',
      'Prioritized 90-day implementation roadmap',
    ],
  },
  {
    tier: 'Build Engagement',
    title: 'Core GTM Engine Implementation',
    idealFor: 'B2B companies standing up a repeatable outbound and inbound pipeline system',
    scope: [
      'End-to-end CRM, enrichment & sequencing setup',
      'Automated Clay / Apollo / HubSpot or Salesforce flows',
      'Lead scoring, routing rules & reporting dashboards',
      'Playbook documentation and team handover',
    ],
  },
  {
    tier: 'Ongoing Partnership',
    title: 'Managed GTM Operations & Iteration',
    idealFor: 'Growth teams needing continuous campaign execution, enrichment & RevOps governance',
    scope: [
      'Continuous list building, enrichment & account research',
      'Campaign execution across outbound & inbound channels',
      'Ongoing workflow automation and data hygiene',
      'Regular pipeline performance reviews & tuning',
    ],
  },
];

export const INDUSTRIES_DATA = [
  {
    id: 'hospitality',
    name: 'Restaurant & Hospitality',
    sublabel: 'Restaurants · Hotels · Cafés · Bakeries · Central Kitchens',
    solutionName: 'Food Waste Tracker / Food Cost Intelligence',
    solutionPath: '/products/food-waste-tracker',
    ctaLabel: 'Explore Food Cost Intelligence',
    problems: [
      'Daily inventory and kitchen prep tracked on disconnected paper sheets or end-of-month spreadsheets.',
      'No structured visibility into why food is discarded—whether prep trim, spoilage, or over-production.',
      'Supplier ingredient price changes erode dish margins weeks before operators notice.',
      'Production quantities rely on guesswork rather than demand patterns and closing stock.',
    ],
    approach:
      'Food Cost Intelligence connects opening stock, receiving, prep, reason-coded waste logs, recipe costing, and demand recommendations into a single daily operational loop.',
  },
  {
    id: 'tailoring',
    name: 'Fashion & Tailoring',
    sublabel: 'Bespoke Tailors · Boutiques · Bridal Studios · Apparel Workshops',
    solutionName: 'Stitch Manager',
    solutionPath: '/products/stitch-manager',
    ctaLabel: 'Explore Stitch Manager',
    problems: [
      'Customer measurements scattered across physical registers, making repeat orders and alterations error-prone.',
      'Missed delivery promises because cutting, stitching, and quality check stages lack shared visibility.',
      'Design references and fabric instructions lost across disconnected chat threads.',
      'Uneven workload across master tailors with no clear view of advance deposits and pending balances.',
    ],
    approach:
      'Stitch Manager centralizes profiles, measurement history, garment specs, tailor allocation, quality checks, delivery calendars, and payment tracking—with an upcoming Stitch Network vision for verified freelance capacity.',
  },
  {
    id: 'b2b-saas',
    name: 'B2B SaaS & Technology',
    sublabel: 'SaaS Startups · Enterprise Tech · B2B Platforms',
    solutionName: 'GTM as a Service',
    solutionPath: '/services/gtm-as-a-service',
    ctaLabel: 'Build Your GTM Engine',
    problems: [
      'Outbound outreach targeting overly broad lists without sharp ICP segmentation or account signals.',
      'Incomplete CRM records and manual CSV imports slowing down sales and marketing handoffs.',
      'Disconnected tooling across enrichment platforms, email sequencers, and marketing automation.',
      'Unclear funnel visibility making it difficult to understand which channels produce qualified pipeline.',
    ],
    approach:
      'HaTu Labs designs and operates unified GTM systems combining ICP/TAM intelligence, multi-tool data enrichment, automated outreach, inbound workflows, and clean CRM governance.',
  },
];

export const ILLUSTRATIVE_SCENARIOS = [
  {
    sector: 'Restaurant & Hospitality',
    label: 'Illustrative Workflow Scenario',
    title: 'Structuring daily waste & recipe costing across a multi-shift kitchen',
    challenge:
      'A mid-sized dining group experiences inconsistent food cost percentages across shifts, with high-value perishables frequently written off at week-end without clear cause.',
    workflow: [
      'Morning and evening kitchen leads log opening counts, vendor receipts, and closing stock in one shared sheet.',
      'Discards at prep and pass are logged in under 15 seconds with standardized reason codes (spoilage, trim, over-prep).',
      'Recipe costing updates automatically when supplier dairy and produce rates fluctuate.',
      'Weekly review highlights over-prep on two slow-moving prep items, guiding smaller batch recommendations.',
    ],
    outcome:
      'The kitchen replaces guesswork with structured operational visibility across purchasing, prep volume, and ingredient margins.',
  },
  {
    sector: 'Fashion & Tailoring',
    label: 'Illustrative Workflow Scenario',
    title: 'Managing festive peak orders from measurement intake to final fitting',
    challenge:
      'A bespoke boutique handling 80+ concurrent garment orders struggles with lost paper measurement slips, uneven tailor assignments, and last-minute delivery rushes.',
    workflow: [
      'Stylists record measurements, fabric swatches, and garment details directly into Stitch Manager at intake.',
      'Orders automatically enter the production board and are balanced across master cutters and stitching tailors.',
      'Managers monitor stage transitions—Cutting → Stitching → Quality Check—against promised trial dates.',
      'Advance deposits and remaining balances stay tied to each order ticket through final customer pickup.',
    ],
    outcome:
      'Every garment order follows a traceable, predictable lifecycle with fewer fitting surprises and clearer team accountability.',
  },
  {
    sector: 'B2B SaaS & Technology',
    label: 'Illustrative Workflow Scenario',
    title: 'Unifying ICP discovery, enrichment, and outbound execution in one GTM engine',
    challenge:
      'A B2B software team spends hours weekly manually researching accounts, exporting spreadsheets, and chasing inconsistent contact data before campaigns can launch.',
    workflow: [
      'HaTu Labs defines tiered ICP rules and builds an account-scoring framework around buyer triggers.',
      'Automated enrichment pipelines verify decision-maker contacts and sync clean properties into the CRM.',
      'Segmented outbound sequences and inbound nurture workflows launch with disciplined lead routing rules.',
      'Unified CRM dashboards track stage progression from first touch to qualified sales conversation.',
    ],
    outcome:
      'The revenue team moves from ad-hoc manual prospecting to a documented, repeatable go-to-market operating system.',
  },
];

export const HOW_WE_WORK_STEPS = [
  {
    step: '01',
    title: 'Operational Discovery',
    description:
      'We map your actual workflows, team handoffs, spreadsheets, and tools to isolate where friction and blind spots occur.',
  },
  {
    step: '02',
    title: 'System & Product Fit',
    description:
      'We configure the right HaTu Labs product or GTM workflow blueprint tailored to your operating cadence—not generic templates.',
  },
  {
    step: '03',
    title: 'Focused Implementation',
    description:
      'We onboard your team with clean data structures, intuitive interfaces, and practical automation that integrates smoothly.',
  },
  {
    step: '04',
    title: 'Continuous Refinement',
    description:
      'As your order volume, kitchen outlets, or pipeline complexity grows, we refine workflows and reporting alongside your operators.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is HaTu Labs a software product company or an agency?',
    answer:
      'HaTu Labs is an independent SaaS product and technology company. We build and maintain our own vertical software products—Food Cost Intelligence and Stitch Manager—alongside offering specialized GTM as a Service for B2B technology companies.',
  },
  {
    question: 'Are the dashboards and scenarios shown on this website real customer data?',
    answer:
      'No. All dashboards, metrics, and business scenarios displayed across this website are clearly labelled illustrative demo data created to demonstrate product workflows and interface structure. We never fabricate customer logos, testimonials, or unverified ROI claims.',
  },
  {
    question: 'Is Stitch Network currently live inside Stitch Manager?',
    answer:
      'Stitch Network—our concept to connect boutiques and tailoring businesses with verified freelance tailors for overflow capacity—is an upcoming product vision currently in development, not a live feature today. All core tailoring management workflows are the primary focus of Stitch Manager.',
  },
  {
    question: 'How are GTM as a Service engagements structured and priced?',
    answer:
      'Every GTM engagement is scoped around your current stack, target market complexity, and internal team capacity—whether as a focused GTM diagnostic sprint, a full engine build, or ongoing operations. We provide tailored proposals rather than arbitrary fixed pricing tiers.',
  },
  {
    question: 'Are you officially partnered with Salesforce, HubSpot, Clay, or Apollo?',
    answer:
      'No. Mentioned platforms such as Salesforce, HubSpot, Marketo, ZoomInfo, Apollo, and Clay represent practical operational capabilities and workflows our team implements for clients, without implying official vendor partnerships or endorsements.',
  },
  {
    question: 'How can we request a product demo or start a conversation?',
    answer:
      'You can reach us directly via our Contact page, by email at hari@hatulabs.com, or by telephone at +91 8148272436. Our teams operate from Madurai, Tamil Nadu and Hyderabad, Telangana, working with businesses across India and internationally.',
  },
];
