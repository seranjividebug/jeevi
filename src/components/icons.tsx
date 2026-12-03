import type { ComponentType, SVGProps } from "react";
import {
  siAndroid, siAngular, siApple, siAppstore, siClaude, siFigma, siFlutter, siGit, siGithub, siGooglesheets, siGoogleplay, siHtml5, siJavascript, siMysql,
  siN8n, siNodedotjs, siOllama, siPostgresql, siPython, siQlik, siReact, siTypescript, siWebflow,
} from "simple-icons";
import {
  BrainCircuit, Blocks, Bot, ChartNoAxesCombined, ClipboardCheck, ClipboardList, Cloud, Code2, Database,
  FolderKanban, Hammer, Layers, MessageSquareText, Network, PanelsTopLeft, PenTool, Palette, Plug, Rocket,
  Search, ShieldCheck, Smartphone, Table2, Users, Workflow,
} from "lucide-react";
import powerApps from "../assets/brand/powerapps.png";
import azureDevops from "../assets/brand/azure-devops.svg";
import redshift from "../assets/brand/redshift.svg";
import aws from "../assets/brand/aws.svg";

type LucideIcon = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number | string }>;
type Brand = { path: string; hex: string; title: string };
type Entry = { brand: Brand } | { src: string; label: string } | { lucide: LucideIcon };

const b = (i: { path: string; hex: string; title: string }): Entry => ({ brand: i });
const l = (lucide: LucideIcon): Entry => ({ lucide });

// Official marks: simple-icons (brand SVGs) and the Microsoft / AWS files supplied in the icons folder.
// Tools without an official mark available here (Zvolv, Form.io, Mendix, AppSheet, Power Automate...) get a
// neutral Lucide glyph rather than an invented logo.
const registry: Record<string, Entry> = {
  "react.js": b(siReact), react: b(siReact), angular: b(siAngular), javascript: b(siJavascript), typescript: b(siTypescript),
  html: b(siHtml5), css: l(Palette),
  "node.js": b(siNodedotjs), python: b(siPython), postgresql: b(siPostgresql), mysql: b(siMysql), flutter: b(siFlutter),
  git: b(siGit), github: b(siGithub), figma: b(siFigma), "qlik sense": b(siQlik), n8n: b(siN8n),
  "google sheets": b(siGooglesheets), ios: b(siApple), android: b(siAndroid), "app store": b(siAppstore), "google play": b(siGoogleplay),
  "ai agents (claude api)": b(siClaude), "claude code": b(siClaude), "generative ai": l(BrainCircuit),
  "app store / play store deployment": b(siAppstore), ollama: b(siOllama), "claude ai": b(siClaude), webflow: b(siWebflow),
  "power apps": { src: powerApps, label: "Power Apps" },
  "azure devops": { src: azureDevops, label: "Azure DevOps" },
  "amazon redshift": { src: redshift, label: "Amazon Redshift" },
  aws: { src: aws, label: "AWS" },
  "power automate": l(Workflow), zvolv: l(Blocks), "form.io": l(ClipboardList), mendix: l(Layers), appsheet: l(Table2),
  flutterflow: l(Smartphone), "rest apis": l(Network), sql: l(Database), "ai chatbots": l(Bot), "ai chatbot": l(Bot),
  "llm integrations": l(BrainCircuit), llms: l(BrainCircuit), "ai automation": l(BrainCircuit),
  "intelligent approvals": l(ShieldCheck), "prompt engineering": l(MessageSquareText), "vibe coding": l(Code2),
  "mobile application development": l(Smartphone), azure: l(Cloud), "power bi": l(ChartNoAxesCombined),
  sharepoint: l(FolderKanban), "website design": l(PanelsTopLeft), wireframing: l(PenTool),
  "workflow automation": l(Workflow), automation: l(Workflow), rbac: l(ShieldCheck), "audit trails": l(ClipboardCheck),
  "data visualisation": l(ChartNoAxesCombined),
};

const dark = (hex: string) => {
  const n = parseInt(hex, 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) < 70;
};

export function hasIcon(name: string): boolean { return registry[name.toLowerCase()] !== undefined; }

export function TechIcon({ name, size = 18, className = "" }: { name: string; size?: number; className?: string }) {
  const e = registry[name.toLowerCase()] ?? l(Code2);
  if ("brand" in e) {
    return (
      <svg className={`ti ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false"
        fill={dark(e.brand.hex) ? "currentColor" : `#${e.brand.hex}`}>
        <path d={e.brand.path} />
      </svg>
    );
  }
  if ("src" in e) return <img className={`ti ${className}`} src={e.src} width={size} height={size} alt="" aria-hidden="true" />;
  const Icon = e.lucide;
  return <Icon className={`ti ti-line ${className}`} size={size} strokeWidth={1.6} aria-hidden="true" focusable="false" />;
}

/** Generic line icon, used for categories, stages and UI. */
export function Glyph({ icon: Icon, size = 18, className = "" }: { icon: LucideIcon; size?: number; className?: string }) {
  return <Icon className={`gl ${className}`} size={size} strokeWidth={1.6} aria-hidden="true" focusable="false" />;
}

export const groupIcon: Record<string, LucideIcon> = {
  lowcode: Blocks, frontend: PanelsTopLeft, backend: Network, database: Database, ai: BrainCircuit,
  mobile: Smartphone, cloud: Cloud, analytics: ChartNoAxesCombined, design: PenTool,
};
export const categoryIcon: Record<string, LucideIcon> = {
  ai: BrainCircuit, lowcode: Blocks, fullstack: Layers, mobile: Smartphone, integrations: Plug, analytics: ChartNoAxesCombined,
};
export const stageIcon: Record<string, LucideIcon> = {
  discover: Search, design: PenTool, build: Hammer, integrate: Network, automate: Workflow, deliver: Rocket,
};
export type { LucideIcon };
export { Workflow, Database, Network, ShieldCheck, Cloud };

// ---- Icons inside SVG diagrams -------------------------------------------------------------

const brandWords: [RegExp, string][] = [
  [/react/i, "react.js"], [/angular/i, "angular"], [/flutter/i, "flutter"], [/node\.js/i, "node.js"],
  [/redshift/i, "amazon redshift"], [/postgres/i, "postgresql"], [/mysql/i, "mysql"], [/qlik/i, "qlik sense"],
  [/google sheets/i, "google sheets"], [/figma/i, "figma"], [/form\.io/i, "form.io"], [/power apps/i, "power apps"],
  [/power automate/i, "power automate"], [/zvolv/i, "zvolv"], [/appsheet/i, "appsheet"], [/sharepoint/i, "sharepoint"],
  [/aws/i, "aws"],
];
const lineWords: [RegExp, LucideIcon][] = [
  [/rbac|role|audit|access/i, ShieldCheck], [/api|integration/i, Network], [/chat|conversation/i, Bot],
  [/ai |llm|decision|manual review|auto_/i, BrainCircuit], [/employee|requester|contractor|client|people/i, Users],
  [/dashboard|chart|visuali|kpi|report/i, ChartNoAxesCombined], [/sql|data|balance/i, Database],
  [/workflow|flow|automation|approval|routing|notification|sync/i, Workflow], [/wireframe|design|website/i, PanelsTopLeft],
  [/app|mobile/i, Smartphone],
];

export function archIconKey(label: string): { name?: string; line: LucideIcon } {
  const hit = brandWords.find(([re]) => re.test(label));
  const line = lineWords.find(([re]) => re.test(label))?.[1] ?? Blocks;
  return { name: hit?.[1], line };
}

/** Same icon as TechIcon but drawn with SVG-native elements so it can sit inside a diagram. */
export function SvgIcon({ label, x, y, size = 14 }: { label: string; x: number; y: number; size?: number }) {
  const { name, line: Line } = archIconKey(label);
  const e = name ? registry[name] : undefined;
  if (e && "brand" in e) {
    return (
      <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={dark(e.brand.hex) ? "currentColor" : `#${e.brand.hex}`} className="arch-ic-brand">
        <path d={e.brand.path} />
      </svg>
    );
  }
  if (e && "src" in e) return <image href={e.src} x={x} y={y} width={size} height={size} aria-hidden="true" />;
  const Ic = e && "lucide" in e ? e.lucide : Line;
  return <Ic className="arch-ic" x={x} y={y} width={size} height={size} strokeWidth={1.7} aria-hidden="true" />;
}
