import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useReducedMotion } from "../hooks/hooks";
import { TechIcon } from "./icons";
import OrbLayer from "./OrbLayer";

const hub = { x: 250, y: 230 };

type NodeId = "apps" | "apis" | "data" | "ai" | "auto";
type GNode = { id: NodeId; label: string; note: string; x: number; y: number; tech: string[] };

const nodes: GNode[] = [
  { id: "apps", label: "Applications", note: "Enterprise apps in low-code and code", x: 250, y: 46, tech: ["Power Apps", "React.js", "Angular", "Flutter"] },
  { id: "apis", label: "APIs", note: "REST integrations between systems", x: 440, y: 170, tech: ["Node.js", "REST APIs"] },
  { id: "data", label: "Data", note: "PostgreSQL, MySQL and SQL models", x: 372, y: 392, tech: ["PostgreSQL", "MySQL", "SQL"] },
  { id: "ai", label: "AI", note: "Chatbots and LLM-assisted decisions", x: 128, y: 392, tech: ["AI Chatbots", "Claude AI", "Ollama"] },
  { id: "auto", label: "Automation", note: "Workflows, approvals and n8n", x: 60, y: 170, tech: ["n8n", "Power Automate", "Zvolv"] },
];
const ring: [NodeId, NodeId][] = [["apps", "apis"], ["apis", "data"], ["data", "ai"], ["ai", "auto"], ["auto", "apps"]];

const byId = (id: NodeId) => nodes.find((n) => n.id === id)!;
const neighbours = (id: NodeId): GNode[] =>
  ring.filter(([a, b]) => a === id || b === id).map(([a, b]) => byId(a === id ? b : a));

/* One drawing language for all five icons: 24-unit grid, 1.5 stroke, round caps. */
const icons: Record<NodeId, ReactNode> = {
  apps: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
  apis: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><path d="M10 6.5h4a3 3 0 0 1 3 3V14" /></>,
  auto: <><path d="M20 11a8 8 0 0 0-14.5-4.2L3 9.5M3 4v5.5h5.5M4 13a8 8 0 0 0 14.5 4.2l2.5-2.7M21 20v-5.5h-5.5" /><circle cx="12" cy="12" r="1.6" /></>,
  ai: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /><circle cx="12" cy="12" r="1.8" /></>,
  data: <><ellipse cx="12" cy="5.5" rx="8" ry="2.8" /><path d="M4 5.5v6.5c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8V5.5M4 12v6.5c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8V12" /></>,
};

const EASE = { calcMode: "spline" as const, keyTimes: "0;1", keySplines: "0.45 0 0.2 1" };

/** A particle travelling along a straight path. Eased, fades in and out, loops. */
function Particle({ d, dur, begin, hot, cls }: { d: string; dur: number; begin: number; hot: boolean; cls: string }) {
  return (
    <circle r={hot ? 3.6 : 2.6} className={`p ${cls} ${hot ? "hot" : ""}`} opacity="0">
      <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={d} {...EASE} />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
    </circle>
  );
}

export default function SystemGraph() {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<NodeId | null>(null);
  const [pinned, setPinned] = useState<NodeId | null>(null);
  const active = hover ?? pinned;
  const linked = active ? neighbours(active).map((n) => n.id) : [];
  const node = active ? byId(active) : null;

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType === "touch" || !box.current) return;
    const r = box.current.getBoundingClientRect();
    box.current.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    box.current.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
  };
  const onLeave = () => {
    box.current?.style.setProperty("--mx", "0");
    box.current?.style.setProperty("--my", "0");
    setHover(null);
  };
  const edgeOn = (a: string, b: string) => active !== null && (a === active || b === active);
  const toggle = (id: NodeId) => setPinned((p) => (p === id ? null : id));
  const onKey = (e: KeyboardEvent, id: NodeId) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(id); }
    if (e.key === "Escape") setPinned(null);
  };

  return (
    <div className={`graph ${active ? "has-active" : ""}`} ref={box} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="graph-stage">
      <OrbLayer />
      <svg viewBox="0 0 500 450" role="group" aria-label="Diagram of connected applications, APIs, data, AI and automation" onClick={() => setPinned(null)}>
        <g className="g-all">
          <g className="g-edges">
            {nodes.map((n) => (
              <line key={`h-${n.id}`} x1={hub.x} y1={hub.y} x2={n.x} y2={n.y} className={edgeOn("hub", n.id) ? "on" : ""} />
            ))}
            {ring.map(([a, b]) => (
              <line key={`${a}-${b}`} x1={byId(a).x} y1={byId(a).y} x2={byId(b).x} y2={byId(b).y} className={`ring ${edgeOn(a, b) ? "on" : ""}`} />
            ))}
          </g>

          {!reduced && (
            <g className="g-pulses" aria-hidden="true">
              {nodes.map((n, i) => {
                const hot = edgeOn("hub", n.id);
                return (
                  <g key={n.id}>
                    <Particle d={`M${hub.x},${hub.y} L${n.x},${n.y}`} dur={hot ? 2.2 : 3.6 + i * 0.35} begin={i * 0.55} hot={hot} cls="out" />
                    <Particle d={`M${n.x},${n.y} L${hub.x},${hub.y}`} dur={hot ? 2.6 : 4.4 + i * 0.3} begin={1.4 + i * 0.7} hot={hot} cls="in" />
                  </g>
                );
              })}
              {ring.map(([a, b], i) => (
                <Particle key={`${a}-${b}`} d={`M${byId(a).x},${byId(a).y} L${byId(b).x},${byId(b).y}`} dur={5.5 + i * 0.4} begin={i * 0.9} hot={edgeOn(a, b)} cls="rp" />
              ))}
            </g>
          )}

          <g className="g-hub">
            <rect className="pulse" x={hub.x - 70} y={hub.y - 28} width="140" height="56" />
            <rect className="body" x={hub.x - 70} y={hub.y - 28} width="140" height="56" />
            <circle className="hub-dot" cx={hub.x - 58} cy={hub.y - 16} r="2.6" />
            <text x={hub.x} y={hub.y - 2} textAnchor="middle">Business</text>
            <text x={hub.x} y={hub.y + 14} textAnchor="middle">process</text>
          </g>

          {nodes.map((n) => {
            const on = active === n.id;
            return (
              <g
                key={n.id}
                className={`g-node ${on ? "on" : ""} ${linked.includes(n.id) ? "linked" : ""}`}
                tabIndex={0}
                role="button"
                aria-pressed={pinned === n.id}
                aria-label={`${n.label}: ${n.note}`}
                onPointerEnter={() => setHover(n.id)}
                onFocus={() => setHover(n.id)}
                onBlur={() => setHover(null)}
                onClick={(e) => { e.stopPropagation(); toggle(n.id); }}
                onKeyDown={(e) => onKey(e, n.id)}
              >
                <circle className="hit" cx={n.x} cy={n.y} r="38" />
                <g className="badge">
                  <circle className="orbit" cx={n.x} cy={n.y} r="28" />
                  <circle className="disc" cx={n.x} cy={n.y} r="21" />
                  <g className="gn-ic" transform={`translate(${n.x - 11} ${n.y - 11}) scale(${22 / 24})`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {icons[n.id]}
                  </g>
                </g>
                <text x={n.x} y={n.y + (n.y < 100 ? -36 : 48)} textAnchor="middle">{n.label}</text>
              </g>
            );
          })}
        </g>
      </svg>
      </div>

      <div className="graph-info" aria-live="polite">
        {node ? (
          <>
            <p className="gi-title"><strong className="display">{node.label}</strong><span>{node.note}</span></p>
            <ul className="gi-links" aria-label={`${node.label} connects to`}>
              <li className="mono">Connects to</li>
              <li>Business process</li>
              {neighbours(node.id).map((n) => <li key={n.id}>{n.label}</li>)}
            </ul>
            <ul className="gi-tech" aria-label={`${node.label} technology`}>
              {node.tech.map((t) => <li key={t}><TechIcon name={t} size={15} />{t}</li>)}
            </ul>
          </>
        ) : (
          <p className="gi-idle">Applications, APIs, data, AI and automation, connected around one business process. <span className="mono">Hover or tap a node.</span></p>
        )}
      </div>
    </div>
  );
}
