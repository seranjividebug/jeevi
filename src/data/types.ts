export type CategoryId = "ai" | "lowcode" | "fullstack" | "mobile" | "integrations" | "analytics";

export const categories: { id: CategoryId; label: string }[] = [
  { id: "ai", label: "AI & Automation" },
  { id: "lowcode", label: "Low-Code" },
  { id: "fullstack", label: "Full Stack" },
  { id: "mobile", label: "Mobile" },
  { id: "integrations", label: "Enterprise Integrations" },
  { id: "analytics", label: "Analytics" },
];

export type ArchNode = { id: string; label: string; layer: number };
export type Arch = { layers: string[]; nodes: ArchNode[]; edges: [string, string][] };

export type MockKind =
  | "apps" | "form" | "stats" | "crm" | "chat" | "pipeline" | "decision" | "analytics" | "index";

export type Project = {
  slug: string;
  name: string;
  client?: string;
  short: string;
  categories: CategoryId[];
  stack: string[];
  poc?: boolean;
  /** Set when the product is shipped. Store links render as buttons only when a URL is provided. */
  live?: { label: string; appStore?: string; googlePlay?: string };
  problem: string;
  solution: string;
  contribution: string[];
  features: string[];
  impact: string[];
  arch: Arch;
  mock: MockKind;
};
