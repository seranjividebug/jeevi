export const stages = [
  {
    id: "discover",
    name: "Discover",
    text: "I start with the business problem, not the platform. I gather requirements, write them as user stories and agree what done looks like before anything is built.",
    output: "Requirements and user stories",
  },
  {
    id: "design",
    name: "Design",
    text: "Wireframes in Figma, a data model, and a plan for who can see and do what. Roles and approval paths are decided here, so access control is part of the design.",
    output: "Wireframes, data model, roles",
  },
  {
    id: "build",
    name: "Build",
    text: "I pick the tool that fits: a low-code platform when speed and change matter, React, Angular, Node.js or Flutter when the product needs custom behaviour.",
    output: "Working application",
  },
  {
    id: "integrate",
    name: "Integrate",
    text: "Applications rarely stand alone. I connect them through REST APIs to the databases, services and other systems the process already depends on.",
    output: "Connected systems",
  },
  {
    id: "automate",
    name: "Automate",
    text: "Approvals, notifications and repeated steps move into workflows with Power Automate, n8n or the platform's own engine. AI is used where it helps a decision, with a clear fallback to a person.",
    output: "Workflows and AI assistance",
  },
  {
    id: "deliver",
    name: "Deliver",
    text: "Validation, audit trails and user acceptance testing before release, so the people who run the process can trust what they receive.",
    output: "Tested, auditable release",
  },
] as const;
