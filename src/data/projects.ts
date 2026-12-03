import type { Project } from "./types";

// Every statement here comes from the owner's own description of the work.
// No metrics, client quotes or deployment claims are invented. Items still to be confirmed
// by the owner are listed in CONTENT_TO_CONFIRM.md.

export const projects: Project[] = [
  {
    slug: "tata-electronics",
    name: "Tata Electronics",
    client: "Digital transformation",
    short: "Five enterprise applications that turn site, material, legal and device processes into connected approval workflows.",
    categories: ["lowcode", "integrations"],
    stack: ["Zvolv", "Workflow Automation", "REST APIs", "RBAC", "Audit Trails"],
    problem:
      "Access passes, contractor materials, NDAs, vehicles and smart devices each follow their own approval path. Each one needed to be a controlled, trackable workflow rather than a separate manual routine.",
    solution:
      "Five applications built on the Zvolv low-code platform. Each application models its own approval journey, validates input at the form, and connects to other systems through REST APIs.",
    contribution: [
      "Developed the applications on Zvolv as an Associate Software Engineer at ZestI Software.",
      "Built approval workflows and business automation for each process.",
      "Implemented REST API integrations, role-based access control, audit trails and validations.",
    ],
    features: [
      "Employee Access Management",
      "Contractor Material Management",
      "NDA Management",
      "Vehicle Access Pass Management",
      "Smart Device Management",
    ],
    impact: [
      "5+ enterprise applications delivered for one client.",
      "Every request carries a role-based approval path and an audit trail.",
    ],
    arch: {
      layers: ["Requesters", "Zvolv workflows", "Integrations"],
      nodes: [
        { id: "u", label: "Employees & contractors", layer: 0 },
        { id: "a1", label: "Access & Vehicle Pass", layer: 1 },
        { id: "a2", label: "Material & Device", layer: 1 },
        { id: "a3", label: "NDA", layer: 1 },
        { id: "r", label: "RBAC & audit trail", layer: 1 },
        { id: "api", label: "REST APIs", layer: 2 },
      ],
      edges: [["u", "a1"], ["u", "a2"], ["u", "a3"], ["a1", "r"], ["a2", "r"], ["a3", "r"], ["r", "api"]],
    },
    mock: "apps",
  },
  {
    slug: "cardinality-child-welfare",
    name: "Cardinality Child Welfare",
    client: "Hawaii · government case management",
    short: "Case management with dynamic forms, complex validations and role-based access for a child welfare programme.",
    categories: ["fullstack", "integrations", "lowcode"],
    stack: ["Form.io", "Angular", "Node.js", "PostgreSQL", "REST APIs", "RBAC"],
    problem:
      "Child welfare casework runs on long, rule-heavy forms where different roles may see and edit different parts. The forms and rules need to change without rebuilding the application each time.",
    solution:
      "A Form.io-driven application on Angular and Node.js. Forms, validations and workflow steps are configured as data, access is controlled by role, and PostgreSQL stores the cases.",
    contribution: [
      "Building dynamic forms, validations and workflow automation.",
      "Implementing role-based access control and API integrations.",
      "Working at SightSpectrum as Senior System Analyst; delivery is ongoing.",
    ],
    features: ["Dynamic forms", "Complex validations", "Role-based access", "Case management", "API integrations", "Enterprise workflow design"],
    impact: [
      "Form and rule changes are configuration, not new code.",
      "Access follows role, so each user sees what their job needs.",
    ],
    arch: {
      layers: ["Interface", "Application", "Data"],
      nodes: [
        { id: "ui", label: "Angular front end", layer: 0 },
        { id: "fio", label: "Form.io forms", layer: 1 },
        { id: "api", label: "Node.js API", layer: 1 },
        { id: "rbac", label: "Role-based access", layer: 1 },
        { id: "db", label: "PostgreSQL", layer: 2 },
        { id: "ext", label: "External APIs", layer: 2 },
      ],
      edges: [["ui", "fio"], ["fio", "api"], ["api", "rbac"], ["api", "db"], ["api", "ext"]],
    },
    mock: "form",
  },
  {
    slug: "fcsc-uae-statistics",
    name: "FCSC UAE Statistics",
    client: "Mobile analytics application",
    short: "A Flutter app, live on the App Store and Google Play, that brings UAE government statistics to the phone in English and Arabic with RTL support.",
    categories: ["mobile", "analytics", "integrations"],
    stack: ["Flutter", "iOS", "Android", "Node.js", "REST APIs", "Data Visualisation"],
    live: { label: "Live on App Store & Google Play", appStore: "https://apps.apple.com/us/app/uae-stats/id6790822920", googlePlay: "https://play.google.com/store/apps/details?id=gov.fcsc.uaestats" },
    problem:
      "Official statistics are most useful when anyone can open them quickly, in their own language, on the device they carry.",
    solution:
      "A mobile application that reads government statistical APIs and presents the data through interactive visualisations and dashboards, with English and Arabic support, including right-to-left (RTL) layout.",
    contribution: [
      "Built the Flutter application and its data presentation.",
      "Shipped the app to production on the Apple App Store and Google Play.",
      "Integrated the government statistical APIs.",
      "Worked at SightSpectrum as Senior System Analyst.",
    ],
    features: ["UAE government statistics integration", "Shipped to production on iOS and Android", "Interactive data visualisations", "English and Arabic with RTL layout", "Statistical dashboards"],
    impact: [
      "Official data reachable in two languages from one mobile app.",
      "Live in production on the Apple App Store and Google Play.",
    ],
    arch: {
      layers: ["Mobile", "Service", "Source"],
      nodes: [
        { id: "app", label: "Flutter app (EN / AR)", layer: 0 },
        { id: "viz", label: "Charts & dashboards", layer: 0 },
        { id: "api", label: "Node.js service", layer: 1 },
        { id: "gov", label: "Government statistical APIs", layer: 2 },
      ],
      edges: [["app", "api"], ["viz", "api"], ["api", "gov"]],
    },
    mock: "stats",
  },
  {
    slug: "enterprise-crm",
    name: "Enterprise CRM",
    client: "Sales workflow application",
    short: "An internal CRM that follows a deal from lead to forecast, in one application.",
    categories: ["fullstack"],
    stack: ["React.js", "Node.js", "PostgreSQL", "REST APIs"],
    problem:
      "Clients, partners, leads and opportunities usually sit in separate sheets, so the picture of the pipeline is always one step behind.",
    solution:
      "A single CRM that keeps accounts, partners, leads, opportunities, action items and activity together, with a dashboard and forecast view on top.",
    contribution: [
      "Developing the React front end, Node.js back end and PostgreSQL data layer.",
      "Working at SightSpectrum as Senior System Analyst.",
    ],
    features: ["Dashboard", "Clients", "Partners", "Leads", "Opportunities", "Action Items", "Sales Activity Tracker", "Forecast Tracker"],
    impact: [
      "Sales activity and forecast data live in one place.",
    ],
    arch: {
      layers: ["Interface", "Application", "Data"],
      nodes: [
        { id: "ui", label: "React workspace", layer: 0 },
        { id: "api", label: "Node.js REST API", layer: 1 },
        { id: "mod", label: "Clients · Leads · Opportunities", layer: 1 },
        { id: "db", label: "PostgreSQL", layer: 2 },
      ],
      edges: [["ui", "api"], ["api", "mod"], ["mod", "db"]],
    },
    mock: "crm",
  },
  {
    slug: "leave-chatbot",
    name: "AI Leave Management Chatbot",
    client: "Conversational workflow",
    short: "Apply for leave, check a balance and follow an approval by talking to a chatbot.",
    categories: ["ai", "lowcode"],
    stack: ["Zvolv", "AI Chatbot", "Workflow Automation", "REST APIs"],
    problem:
      "Leave requests involve forms, balances and chasing approvers. A conversation is a lighter way to do the same steps.",
    solution:
      "A chatbot on the Zvolv platform that takes leave requests in conversation, answers balance questions, and hands each request to the approval workflow.",
    contribution: [
      "Built the AI-powered chatbot as an Associate Software Engineer at ZestI Software.",
      "Connected it to approval routing, notifications and workflow integrations.",
    ],
    features: ["Conversational leave applications", "Leave balance enquiries", "Approval routing", "Real-time status tracking", "Notifications", "Workflow integrations"],
    impact: [
      "Employees can request and track leave without opening a separate form.",
    ],
    arch: {
      layers: ["Conversation", "Workflow", "Systems"],
      nodes: [
        { id: "emp", label: "Employee chat", layer: 0 },
        { id: "bot", label: "AI chatbot", layer: 1 },
        { id: "wf", label: "Approval routing", layer: 1 },
        { id: "bal", label: "Leave balance", layer: 2 },
        { id: "note", label: "Notifications", layer: 2 },
      ],
      edges: [["emp", "bot"], ["bot", "wf"], ["bot", "bal"], ["wf", "note"]],
    },
    mock: "chat",
  },
  {
    slug: "kerry-indev-cha",
    name: "Kerry Indev Logistics",
    client: "CHA automation",
    short: "Customs clearance workflows with validation and operational dashboards, built on Power Apps and Power Automate.",
    categories: ["lowcode", "integrations"],
    stack: ["Power Apps", "Power Automate", "SQL", "MySQL"],
    problem:
      "Customs clearance moves through many stages and documents. Each stage needs checked data and a clear status.",
    solution:
      "Power Apps screens and Power Automate flows that move a shipment through its clearance stages, validate the data on the way, and feed operational dashboards from SQL and MySQL.",
    contribution: [
      "Built the clearance workflows with Power Apps and Power Automate.",
      "Added data validation and the operational dashboards.",
    ],
    features: ["Customs clearance workflows", "Data validation", "Operational dashboards", "Business process automation"],
    impact: [
      "Clearance stages and their status are visible in one place.",
    ],
    arch: {
      layers: ["Power Apps", "Power Automate", "Data"],
      nodes: [
        { id: "app", label: "Clearance app", layer: 0 },
        { id: "dash", label: "Operational dashboard", layer: 0 },
        { id: "flow", label: "Automated flows", layer: 1 },
        { id: "val", label: "Data validation", layer: 1 },
        { id: "db", label: "SQL / MySQL", layer: 2 },
      ],
      edges: [["app", "flow"], ["flow", "val"], ["val", "db"], ["db", "dash"]],
    },
    mock: "pipeline",
  },
  {
    slug: "ai-approval-engine",
    name: "AI Approval & Rejection Engine",
    client: "Proof of concept",
    short: "A three-layer decision engine: rules first, a local LLM second, a person when it is unsure.",
    categories: ["ai"],
    stack: ["Python", "Ollama", "LLMs", "AI Automation"],
    poc: true,
    problem:
      "Approval queues are full of requests that rules can settle on their own. The few that cannot should reach a person, not be guessed.",
    solution:
      "A three-layer architecture. Rule-based validation decides what it can. AI decision analysis, using a local model through Ollama, handles the rest. Anything uncertain falls back to manual review. Every request ends in one of three outcomes.",
    contribution: [
      "Designed and prototyped the three-layer decision flow in Python.",
      "Defined the decision contract and the manual-review fallback.",
    ],
    features: ["Rule-Based Validation", "AI Decision Analysis", "Manual Review Fallback", "Decision contract: AUTO_APPROVED, AUTO_REJECTED, MANUAL_REVIEW"],
    impact: [
      "Proof of concept only; it is not a production deployment.",
      "Shows how AI can sit behind clear rules and a human fallback.",
    ],
    arch: {
      layers: ["Input", "Decision layers", "Outcome"],
      nodes: [
        { id: "req", label: "Request", layer: 0 },
        { id: "rules", label: "1 · Rule-based validation", layer: 1 },
        { id: "ai", label: "2 · AI decision analysis", layer: 1 },
        { id: "man", label: "3 · Manual review fallback", layer: 1 },
        { id: "ok", label: "AUTO_APPROVED", layer: 2 },
        { id: "no", label: "AUTO_REJECTED", layer: 2 },
        { id: "rev", label: "MANUAL_REVIEW", layer: 2 },
      ],
      edges: [["req", "rules"], ["rules", "ai"], ["ai", "man"], ["rules", "ok"], ["ai", "no"], ["man", "rev"]],
    },
    mock: "decision",
  },
  {
    slug: "us-staffing-tracker",
    name: "US Staffing Requirement Tracker",
    client: "Recruitment workflow",
    short: "Requirements, candidates and recruitment steps tracked across AppSheet, SharePoint and Google Sheets.",
    categories: ["lowcode", "analytics", "integrations"],
    stack: ["AppSheet", "SharePoint", "Google Sheets", "Automation"],
    problem:
      "Open requirements, candidate progress and recruiter activity were spread across sheets and lists that did not agree with each other.",
    solution:
      "An AppSheet application over SharePoint and Google Sheets that tracks requirements and candidates through the recruitment workflow, keeps the data in sync, and shows KPIs on dashboards.",
    contribution: [
      "Built the tracking application and its automations at SightSpectrum.",
      "Set up data synchronisation and the KPI dashboards.",
    ],
    features: ["Requirement tracking", "Candidate management", "Recruitment workflow", "Data synchronisation", "KPI dashboards", "Automated processes"],
    impact: [
      "Requirements and candidates are tracked in one workflow.",
    ],
    arch: {
      layers: ["App", "Automation", "Data"],
      nodes: [
        { id: "app", label: "AppSheet app", layer: 0 },
        { id: "kpi", label: "KPI dashboards", layer: 0 },
        { id: "auto", label: "Automations & sync", layer: 1 },
        { id: "sp", label: "SharePoint", layer: 2 },
        { id: "gs", label: "Google Sheets", layer: 2 },
      ],
      edges: [["app", "auto"], ["kpi", "auto"], ["auto", "sp"], ["auto", "gs"]],
    },
    mock: "pipeline",
  },
  {
    slug: "qlik-analytics-experience",
    name: "Qlik & Analytics Digital Experience",
    client: "Website design and analytics presentation",
    short: "Website design, analytics presentation and enterprise technology branding for Qlik-related work.",
    categories: ["analytics"],
    stack: ["Qlik Sense", "Website Design", "Figma", "Data Visualisation"],
    problem:
      "Analytics work is only persuasive if people can see and follow it. The site and the visuals have to carry the message.",
    solution:
      "Designed and built Qlik-related web pages that present analytics and data visualisation clearly, with consistent enterprise technology branding.",
    contribution: [
      "Website design and wireframing in Figma.",
      "Analytics and data visualisation presentation.",
      "Working at SightSpectrum as Senior System Analyst.",
    ],
    features: ["Qlik-related website design", "Data analytics presentation", "Enterprise technology branding"],
    impact: [
      "Analytics content presented in a consistent, branded way.",
    ],
    arch: {
      layers: ["Design", "Presentation", "Data"],
      nodes: [
        { id: "fig", label: "Wireframes in Figma", layer: 0 },
        { id: "web", label: "Website", layer: 1 },
        { id: "viz", label: "Data visualisation", layer: 1 },
        { id: "qlik", label: "Qlik Sense", layer: 2 },
      ],
      edges: [["fig", "web"], ["web", "viz"], ["viz", "qlik"]],
    },
    mock: "analytics",
  },
  {
    slug: "sapi",
    name: "SAPI · Sovereign AI Power Index",
    client: "Mobile and analytics",
    short: "A data-driven mobile experience over statistics and analytics services.",
    categories: ["mobile", "analytics", "fullstack"],
    stack: ["Flutter", "Node.js", "PostgreSQL", "Amazon Redshift", "AWS", "REST APIs"],
    problem:
      "A composite index only helps when people can explore the data behind it on the device they use every day.",
    solution:
      "A Flutter mobile experience backed by Node.js services and REST APIs, reading statistics and analytics data stored in PostgreSQL or Amazon Redshift on AWS.",
    contribution: [
      "Statistics and analytics integration work.",
      "Mobile experience and data-driven features.",
    ],
    features: ["Statistics and analytics integration", "Mobile experience", "Data-driven features"],
    impact: [
      "Index data reachable through a mobile application.",
    ],
    arch: {
      layers: ["Mobile", "Services", "Data on AWS"],
      nodes: [
        { id: "app", label: "Flutter app", layer: 0 },
        { id: "api", label: "Node.js REST API", layer: 1 },
        { id: "pg", label: "PostgreSQL", layer: 2 },
        { id: "rs", label: "Amazon Redshift", layer: 2 },
      ],
      edges: [["app", "api"], ["api", "pg"], ["api", "rs"]],
    },
    mock: "index",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
