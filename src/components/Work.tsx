import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, FolderKanban, Layers, Cpu } from "lucide-react";
import { projects } from "../data/projects";
import { categories, type CategoryId } from "../data/types";
import { useTransitionNavigate } from "../hooks/hooks";
import { Glyph, TechIcon, categoryIcon, hasIcon } from "./icons";
import Thumb from "./Thumbs";
import "./Work.css";

const MAX_LOGOS = 5;

export default function Work() {
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const go = useTransitionNavigate();
  const shown = useMemo(() => projects.filter((p) => cat === "all" || p.categories.includes(cat)), [cat]);
  const label = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? id;
  const techCount = new Set(projects.flatMap((p) => p.stack)).size;

  return (
    <section className="section work" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <p className="mono muted eyebrow">01 / Selected work</p>
        <div className="work-intro">
          <h2 id="work-h" className="display section-title">Ten projects, one habit: make the process run itself.</h2>
          <div className="work-side">
            <p className="lede">Open any entry for the problem, the solution, my contribution, the architecture and a conceptual mockup. No client data or screenshots are shown.</p>
            <ul className="work-facts">
              <li><Glyph icon={FolderKanban} size={18} /><strong>{projects.length}</strong> case studies</li>
              <li><Glyph icon={Layers} size={18} /><strong>{categories.length}</strong> disciplines</li>
              <li><Glyph icon={Cpu} size={18} /><strong>{techCount}</strong> technologies</li>
            </ul>
          </div>
        </div>

        <div className="filters" role="group" aria-label="Filter projects by category">
          <button className={cat === "all" ? "on" : ""} aria-pressed={cat === "all"} onClick={() => setCat("all")}>All <span className="mono">{projects.length}</span></button>
          {categories.map((c) => {
            const n = projects.filter((p) => p.categories.includes(c.id)).length;
            return (
              <button key={c.id} className={cat === c.id ? "on" : ""} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                <Glyph icon={categoryIcon[c.id]} size={16} />{c.label} <span className="mono">{n}</span>
              </button>
            );
          })}
        </div>

        <p className="visually-hidden" aria-live="polite">{shown.length} projects shown</p>
        <ol className="cards">
          {shown.map((p) => {
            const n = projects.indexOf(p) + 1;
            const logos = p.stack.filter(hasIcon);
            return (
              <li key={p.slug}>
                <Link
                  to={`/work/${p.slug}`}
                  className="card"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    go(`/work/${p.slug}`);
                  }}
                >
                  <span className="card-art">
                    <Thumb kind={p.mock} />
                    <span className="mono card-num">{String(n).padStart(2, "0")}</span>
                    {p.poc && <em className="poc">Proof of concept</em>}
                    {p.live && <em className="poc live-tag">Live on stores</em>}
                  </span>
                  <span className="card-body">
                    <span className="card-cats mono">
                      {p.categories.map((c) => <span key={c}><Glyph icon={categoryIcon[c]} size={14} />{label(c)}</span>)}
                    </span>
                    <span className="name display">{p.name}</span>
                    <span className="short">{p.short}</span>
                    <span className="card-foot">
                      <span className="logos" aria-label={`Technology: ${p.stack.join(", ")}`}>
                        {logos.slice(0, MAX_LOGOS).map((s) => <span key={s} className="logo" title={s}><TechIcon name={s} size={18} /></span>)}
                        {p.stack.length > MAX_LOGOS && <span className="mono logo-more">+{p.stack.length - MAX_LOGOS}</span>}
                      </span>
                      <span className="open" aria-hidden="true">Case study <ArrowUpRight size={16} strokeWidth={1.8} /></span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
