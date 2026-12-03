import { projects } from "./projects";

export type SkillGroup = { id: string; label: string; blurb: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { id: "lowcode", label: "Low-Code Development", blurb: "Platforms I use to turn business processes into working applications.", items: ["Power Apps", "Power Automate", "Zvolv", "Form.io", "Mendix", "AppSheet", "FlutterFlow"] },
  { id: "frontend", label: "Frontend", blurb: "Interfaces for enterprise tools and public-facing sites.", items: ["React.js", "Angular", "JavaScript", "TypeScript", "HTML", "CSS"] },
  { id: "backend", label: "Backend", blurb: "Services and integrations behind the interface.", items: ["Node.js", "Python", "REST APIs"] },
  { id: "database", label: "Database", blurb: "Relational data for applications and reporting.", items: ["PostgreSQL", "MySQL", "SQL", "Azure SQL"] },
  { id: "ai", label: "AI & Automation", blurb: "Workflow automation and AI used where it helps a decision or a task.", items: ["AI Chatbots", "LLM Integrations", "n8n", "Intelligent Approvals", "Claude AI", "AI Agents (Claude API)", "Claude Code", "Generative AI", "Prompt Engineering", "Vibe Coding"] },
  { id: "mobile", label: "Mobile", blurb: "Cross-platform mobile applications.", items: ["Flutter", "iOS", "Android", "App Store / Play Store deployment", "Mobile Application Development"] },
  { id: "cloud", label: "Cloud & DevOps", blurb: "Hosting, source control and delivery pipelines.", items: ["Azure", "Azure DevOps", "Git"] },
  { id: "analytics", label: "Analytics", blurb: "Reporting and data visualisation.", items: ["Power BI", "Qlik Sense"] },
  { id: "design", label: "Design & Collaboration", blurb: "Designing, wireframing and working with the business.", items: ["Figma", "Website Design", "Wireframing", "SharePoint"] },
];

// Skill name -> words that count as a match inside a project's stack, features or contribution.
const aliases: Record<string, string[]> = {
  "Power Apps": ["power apps"],
  "Power Automate": ["power automate"],
  "Zvolv": ["zvolv"],
  "Form.io": ["form.io"],
  "AppSheet": ["appsheet"],
  "React.js": ["react"],
  "Angular": ["angular"],
  "Node.js": ["node.js"],
  "Python": ["python"],
  "REST APIs": ["rest api"],
  "PostgreSQL": ["postgresql"],
  "MySQL": ["mysql"],
  "SQL": ["sql"],
  "AI Chatbots": ["chatbot"],
  "LLM Integrations": ["llm"],
  "Intelligent Approvals": ["ai decision", "approval engine"],
  "Flutter": ["flutter"],
  "Mobile Application Development": ["flutter"],
  "iOS": ["ios"],
  "Android": ["android"],
  "App Store / Play Store deployment": ["app store", "google play"],
  "Generative AI": ["llm"],
  "Azure": [],
  "Qlik Sense": ["qlik"],
  "Figma": ["figma"],
  "Website Design": ["website design"],
  "Wireframing": ["figma"],
  "SharePoint": ["sharepoint"],
  "n8n": [],
};

export function projectsForSkill(skill: string): string[] {
  const keys = aliases[skill];
  if (!keys || keys.length === 0) return [];
  return projects
    .filter((p) => {
      const hay = [...p.stack, ...p.features, p.name].join(" | ").toLowerCase();
      return keys.some((k) => hay.includes(k));
    })
    .map((p) => p.slug);
}

export function projectsForGroup(groupId: string): string[] {
  const g = skillGroups.find((x) => x.id === groupId);
  if (!g) return [];
  const set = new Set<string>();
  g.items.forEach((i) => projectsForSkill(i).forEach((s) => set.add(s)));
  return projects.filter((p) => set.has(p.slug)).map((p) => p.slug);
}

export function groupsForProject(slug: string): string[] {
  return skillGroups.filter((g) => projectsForGroup(g.id).includes(slug)).map((g) => g.id);
}
