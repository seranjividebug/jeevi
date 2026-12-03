import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject, projects } from "../data/projects";
import { categories } from "../data/types";
import { groupsForProject, skillGroups } from "../data/skills";
import { useDocumentMeta, useTransitionNavigate } from "../hooks/hooks";
import ArchDiagram from "./ArchDiagram";
import Mock from "./Mocks";
import NotFound from "./NotFound";
import { Glyph, TechIcon, categoryIcon } from "./icons";
import "./ProjectPage.css";

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const p = getProject(slug);
  const go = useTransitionNavigate();
  useDocumentMeta(p ? `${p.name} · Seranjivi K` : "Not found · Seranjivi K", p?.short);
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!p) return <NotFound />;

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const groups = groupsForProject(p.slug).map((id) => skillGroups.find((g) => g.id === id)!);

  return (
    <article className="pp" aria-labelledby="pp-h">
      <div className="wrap">
        <Link to="/#work" className="link back">← All work</Link>
        <p className="mono muted eyebrow">Case study {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}{p.client ? ` · ${p.client}` : ""}</p>
        <h1 id="pp-h" className="display pp-title">{p.name}</h1>
        <p className="lede">{p.short}</p>
        {p.live && (
          <div className="live">
            <span className="live-badge"><i aria-hidden="true" />{p.live.label}</span>
            {(p.live.appStore || p.live.googlePlay) && (
              <span className="stores">
                {p.live.appStore && <a className="btn btn-ghost" href={p.live.appStore} target="_blank" rel="noopener noreferrer"><TechIcon name="app store" size={18} />App Store</a>}
                {p.live.googlePlay && <a className="btn btn-ghost" href={p.live.googlePlay} target="_blank" rel="noopener noreferrer"><TechIcon name="google play" size={18} />Google Play</a>}
              </span>
            )}
          </div>
        )}
        {p.poc && <p className="callout"><strong>Proof of concept.</strong> This is a design and prototype exercise. It is not presented as a production deployment.</p>}
        <p className="cats">
          {p.categories.map((c) => <span key={c} className="tag tag-ic"><Glyph icon={categoryIcon[c]} size={15} />{categories.find((x) => x.id === c)?.label}</span>)}
        </p>

        <div className="pp-grid">
          <section aria-labelledby="pb"><h2 id="pb" className="h">The problem</h2><p>{p.problem}</p></section>
          <section aria-labelledby="sl"><h2 id="sl" className="h">The solution</h2><p>{p.solution}</p></section>
          <section aria-labelledby="ct"><h2 id="ct" className="h">My contribution</h2><ul className="dash">{p.contribution.map((c) => <li key={c}>{c}</li>)}</ul></section>
          <section aria-labelledby="ft"><h2 id="ft" className="h">Key features</h2><ul className="dash">{p.features.map((c) => <li key={c}>{c}</li>)}</ul></section>
        </div>

        <section className="pp-block" aria-labelledby="tc">
          <h2 id="tc" className="h">Technology</h2>
          <p className="cats">{p.stack.map((s) => <span key={s} className="tag tag-ic"><TechIcon name={s} size={16} />{s}</span>)}</p>
          {groups.length > 0 && <p className="mono muted">Skill areas used: {groups.map((g) => g.label).join(" · ")}</p>}
        </section>

        <div className="pp-visuals">
          <section aria-labelledby="ar"><h2 id="ar" className="h">Architecture</h2><ArchDiagram arch={p.arch} name={p.name} /></section>
          <section aria-labelledby="mk"><h2 id="mk" className="h">Interface concept</h2><Mock kind={p.mock} slug={p.slug} /></section>
        </div>

        <section className="pp-block" aria-labelledby="im">
          <h2 id="im" className="h">Impact</h2>
          <ul className="dash">{p.impact.map((c) => <li key={c}>{c}</li>)}</ul>
          <p className="mono muted">Only outcomes I can stand behind are listed. No performance figures are claimed.</p>
        </section>

        <nav className="pp-next" aria-label="More case studies">
          <Link to={`/work/${prev.slug}`} onClick={(e) => { e.preventDefault(); go(`/work/${prev.slug}`); }}><span className="mono muted">Previous</span><span className="display">{prev.name}</span></Link>
          <Link to={`/work/${next.slug}`} onClick={(e) => { e.preventDefault(); go(`/work/${next.slug}`); }} className="r"><span className="mono muted">Next</span><span className="display">{next.name}</span></Link>
        </nav>
      </div>
    </article>
  );
}
