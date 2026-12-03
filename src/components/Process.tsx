import ChapterHead from "./ChapterHead";
import { useState } from "react";
import { ClipboardCheck } from "lucide-react";
import { stages } from "../data/process";
import { Glyph, TechIcon, stageIcon } from "./icons";
import "./Process.css";

// Tools I actually use at each stage (all named elsewhere on this site).
const tools: Record<string, string[]> = {
  discover: [],
  design: ["Figma", "Wireframing"],
  build: ["Power Apps", "Zvolv", "React.js", "Angular", "Node.js", "Flutter"],
  integrate: ["REST APIs", "PostgreSQL", "MySQL"],
  automate: ["Power Automate", "n8n", "Python", "Claude AI"],
  deliver: ["RBAC", "Audit Trails", "Git", "Azure DevOps"],
};

// For stages with no named tooling, show what the stage produces instead.
const deliverables: Record<string, string[]> = {
  discover: ["Requirements", "User stories", "Definition of done"],
};

export default function Process() {
  const [i, setI] = useState(0);
  const s = stages[i];
  return (
    <section className="section" id="process" aria-labelledby="pr-h">
      <div className="wrap">
        <ChapterHead id="process" label="Beyond the code" headingId="pr-h">How I take an idea to a system people trust.</ChapterHead>
        <div className="pr">
          <div className="pr-track" role="tablist" aria-label="Process stages">
            {stages.map((x, k) => (
              <button
                key={x.id}
                role="tab"
                id={`pr-t-${x.id}`}
                aria-selected={i === k}
                aria-controls="pr-panel"
                tabIndex={i === k ? 0 : -1}
                className={`${i === k ? "on" : ""} ${k < i ? "past" : ""}`}
                onClick={() => setI(k)}
                onKeyDown={(e) => {
                  const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const n = (k + d + stages.length) % stages.length;
                  setI(n);
                  document.getElementById(`pr-t-${stages[n].id}`)?.focus();
                }}
              >
                <span className="pr-top"><Glyph icon={stageIcon[x.id]} size={18} className="pr-ic" /><span className="mono">{String(k + 1).padStart(2, "0")}</span></span>
                <span className="display">{x.name}</span>
              </button>
            ))}
          </div>
          <div id="pr-panel" role="tabpanel" aria-labelledby={`pr-t-${s.id}`} className="pr-panel">
            <div className="pr-main">
              <p className="mono muted">Stage {i + 1} of {stages.length}</p>
              <h3 className="display">{s.name}</h3>
              <p className="pr-text">{s.text}</p>
              <p className="pr-out"><span className="mono">Output</span>{s.output}</p>
              <div className="pr-nav">
                <button className="link" disabled={i === 0} onClick={() => setI(i - 1)}>← Previous</button>
                <button className="link" disabled={i === stages.length - 1} onClick={() => setI(i + 1)}>Next →</button>
              </div>
            </div>
            <aside className="pr-aside" aria-label={`${s.name} stage at a glance`}>
              <span className="pr-big"><Glyph icon={stageIcon[s.id]} size={44} /></span>
              <ol className="pr-dots" aria-hidden="true">{stages.map((x, k) => <li key={x.id} className={k === i ? "on" : k < i ? "past" : ""} />)}</ol>
              {deliverables[s.id] && (
                <>
                  <p className="mono muted">What this stage produces</p>
                  <ul className="pr-tools">{deliverables[s.id].map((t) => <li key={t}><Glyph icon={ClipboardCheck} size={16} />{t}</li>)}</ul>
                </>
              )}
              {tools[s.id].length > 0 && (
                <>
                  <p className="mono muted">Tools at this stage</p>
                  <ul className="pr-tools">{tools[s.id].map((t) => <li key={t}><TechIcon name={t} size={18} />{t}</li>)}</ul>
                </>
              )}
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
