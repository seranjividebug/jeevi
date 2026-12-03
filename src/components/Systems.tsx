import ChapterHead from "./ChapterHead";
import { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import ArchDiagram from "./ArchDiagram";
import { ArrowRight } from "lucide-react";
import { Glyph, TechIcon } from "./icons";
import "./Systems.css";

export default function Systems() {
  const [i, setI] = useState(0);
  const p = projects[i];
  return (
    <section className="section" id="systems" aria-labelledby="sys-h" data-tone="dark">
      <div className="wrap">
        <ChapterHead id="systems" label="Architecture showcase" headingId="sys-h">How the systems fit together.</ChapterHead>
        <p className="lede">Pick a project to see its layers, from the people using it to the data underneath. Diagrams are simplified and conceptual.</p>
        <div className="sys">
          <div className="sys-tabs" role="tablist" aria-label="Project architecture" aria-orientation="vertical">
            {projects.map((x, k) => (
              <button
                key={x.slug}
                role="tab"
                id={`sys-t-${k}`}
                aria-selected={i === k}
                aria-controls="sys-panel"
                tabIndex={i === k ? 0 : -1}
                className={i === k ? "on" : ""}
                onClick={() => setI(k)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); const n = (k + 1) % projects.length; setI(n); document.getElementById(`sys-t-${n}`)?.focus(); }
                  if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); const n = (k - 1 + projects.length) % projects.length; setI(n); document.getElementById(`sys-t-${n}`)?.focus(); }
                }}
              >
                <span className="mono">{String(k + 1).padStart(2, "0")}</span>{x.name}
              </button>
            ))}
          </div>
          <div id="sys-panel" role="tabpanel" aria-labelledby={`sys-t-${i}`} className="sys-panel">
            <h3 className="display sys-name">{p.name}</h3>
            <p className="muted">{p.short}</p>
            <div className="sys-body">
              <ArchDiagram arch={p.arch} name={p.name} />
              <aside className="sys-info" aria-label={`${p.name} at a glance`}>
                <p className="mono muted">Layers</p>
                <ol className="sys-layers">{p.arch.layers.map((l, k) => <li key={l}><span className="mono">{String(k + 1).padStart(2, "0")}</span>{l}</li>)}</ol>
                <p className="mono muted">Technology</p>
                <ul className="sys-tech">{p.stack.map((s) => <li key={s}><TechIcon name={s} size={17} />{s}</li>)}</ul>
                <Link to={`/work/${p.slug}`} className="link">Read the case study <Glyph icon={ArrowRight} size={16} /></Link>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
