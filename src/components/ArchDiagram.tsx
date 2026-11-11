import { useId, useState } from "react";
import type { Arch } from "../data/types";
import { useReducedMotion } from "../hooks/hooks";
import { SvgIcon } from "./icons";
import "./ArchDiagram.css";

const W = 360;
const ROW = 104; // vertical distance between layers
const NH = 56;

function wrap(label: string, max: number): string[] {
  const words = label.split(" ");
  const out: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max && cur) { out.push(cur); cur = w; }
    else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  return out.slice(0, 3);
}

export default function ArchDiagram({ arch, name }: { arch: Arch; name: string }) {
  const reduced = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const [hot, setHot] = useState<string | null>(null);
  const rows = arch.layers.length;
  const H = rows * ROW + 6;

  const pos: Record<string, { x: number; y: number; w: number }> = {};
  arch.layers.forEach((_, li) => {
    const ns = arch.nodes.filter((n) => n.layer === li);
    const gap = 10;
    const w = (W - 24 - gap * (ns.length - 1)) / ns.length;
    ns.forEach((n, i) => { pos[n.id] = { x: 12 + i * (w + gap), y: li * ROW + 28, w }; });
  });

  const connected = (id: string) =>
    arch.edges.some(([a, b]) => (a === hot && b === id) || (b === hot && a === id));

  return (
    <figure className="arch">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Architecture of ${name}: ${arch.layers.join(", then ")}.`}>
        {arch.layers.map((l, i) => (
          <g key={l}>
            <line x1="0" x2={W} y1={i * ROW + 14} y2={i * ROW + 14} className="arch-rule" />
            <text x="0" y={i * ROW + 10} className="arch-layer">{`0${i + 1} ${l}`.toUpperCase()}</text>
          </g>
        ))}
        {arch.edges.map(([a, b], i) => {
          const A = pos[a], B = pos[b];
          if (!A || !B) return null;
          const x1 = A.x + A.w / 2, y1 = A.y + NH, x2 = B.x + B.w / 2, y2 = B.y;
          const my = (y1 + y2) / 2;
          const d = `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
          const on = hot && (a === hot || b === hot);
          return (
            <g key={i}>
              <path id={`${uid}-e${i}`} d={d} className={`arch-edge ${on ? "on" : ""}`} />
              {!reduced && (
                <circle r="2.6" className="arch-pulse" opacity="0">
                  <set attributeName="opacity" to="1" begin={`${i * 0.3}s`} />
                  <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.3}s`}>
                    <mpath href={`#${uid}-e${i}`} />
                  </animateMotion>
                </circle>
              )}
            </g>
          );
        })}
        {arch.nodes.map((n) => {
          const p = pos[n.id];
          const lines = wrap(n.label, Math.max(9, Math.floor(p.w / 6.6)));
          const on = hot === n.id || (hot && connected(n.id));
          return (
            <g
              key={n.id}
              className={`arch-node ${on ? "on" : ""} ${hot && !on ? "dim" : ""}`}
              tabIndex={0}
              onMouseEnter={() => setHot(n.id)}
              onMouseLeave={() => setHot(null)}
              onFocus={() => setHot(n.id)}
              onBlur={() => setHot(null)}
            >
              <rect x={p.x} y={p.y} width={p.w} height={NH} rx="2" />
              <SvgIcon label={n.label} x={p.x + p.w / 2 - 7} y={p.y + 6} size={14} />
              {lines.map((t, i) => (
                <text key={i} x={p.x + p.w / 2} y={p.y + 41 + (i - (lines.length - 1) / 2) * 11} textAnchor="middle">{t}</text>
              ))}
            </g>
          );
        })}
      </svg>
      <figcaption className="mono muted">Conceptual architecture diagram. Hover or focus a block to trace its connections.</figcaption>
    </figure>
  );
}
