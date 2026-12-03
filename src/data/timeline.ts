export type Role = {
  years: string;
  dates: string;
  company: string;
  role: string;
  points: string[];
  /** Start and end as year fractions (2025.5 = July 2025). `null` end means present. */
  span: [number, number | null];
  tech: string[];
};

export const timeline: Role[] = [
  {
    years: "2025 – Present",
    dates: "July 2025 – Present",
    company: "SightSpectrum",
    role: "Senior System Analyst",
    span: [2025.5, null],
    tech: ["Form.io", "Angular", "Node.js", "PostgreSQL", "n8n", "React.js", "Flutter", "AppSheet", "Claude AI"],
    points: [
      "Develops enterprise applications with Form.io, Angular, Node.js and API integrations, including the Cardinality Child Welfare project for Hawaii.",
      "Builds dynamic forms, validations, workflow automation and role-based access control.",
      "Implements n8n automation with PostgreSQL and REST APIs.",
      "Develops an internal CRM in React.js, Node.js and PostgreSQL, and the UAE Stats mobile application in Flutter.",
      "Built and shipped UAE Stats, the official FCSC statistics app, in Flutter (English and Arabic) to production on the Apple App Store and Google Play.",
      "Building AI agents with the Claude API.",
      "Works with AppSheet, SharePoint, Qlik-related website design and analytics, and AI-assisted development with Claude.",
    ],
  },
  {
    years: "2024 – 2025",
    dates: "March 2024 – July 2025",
    company: "ZestI Software",
    role: "Associate Software Engineer, Low-Code & AI Automation",
    span: [2024.17, 2025.5],
    tech: ["Zvolv", "REST APIs", "AI Chatbots", "RBAC", "Audit Trails"],
    points: [
      "Developed enterprise applications on the Zvolv platform.",
      "Delivered 5+ enterprise applications for Tata Electronics.",
      "Built an AI-powered Employee Leave Management chatbot.",
      "Developed approval workflows, REST API integrations, role-based access, audit trails and validations.",
    ],
  },
  {
    years: "2022 – 2024",
    dates: "March 2022 – March 2024",
    company: "Hakuna Matata Solutions",
    role: "Associate Software Engineer",
    span: [2022.17, 2024.17],
    tech: ["Zvolv", "Python", "Workflow Automation", "Power Apps", "Power Automate", "Mendix"],
    points: [
      "Developed workflow automation solutions and Python automation.",
      "Built low-code applications on Zvolv, Microsoft Power Platform (Power Apps, Power Automate) and Mendix, and earned the Power Platform Developer and Mendix certifications.",
      "Gathered business requirements.",
      "Worked on process optimisation and data validation.",
    ],
  },
  {
    years: "2021 – 2022",
    dates: "February 2021 – February 2022",
    company: "TNQ Technologies",
    role: "Data Conversion Trainee",
    span: [2021.08, 2022.08],
    tech: [],
    points: ["XML data processing.", "Data validation.", "Production workflow support."],
  },
];
