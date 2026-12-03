import ChapterHead from "./ChapterHead";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { skillGroups, projectsForGroup, projectsForSkill } from "../data/skills";
import { projects } from "../data/projects";
import { Glyph, TechIcon, groupIcon } from "./icons";
import "./Skills.css";

export default function Skills() {
  const [gid, setGid] = useState(skillGroups[0].id);
  const [skill, setSkill] = useState<string | null>(null);
  const [hoverRow, setHoverRow] = useState<string | null>(null);
  const [hoverCol, setHoverCol] = useState<string | null>(null);
  const g = skillGroups.find((x) => x.id === gid)!;

  const related = useMemo(() => (skill ? projectsForSkill(skill) : projectsForGroup(gid)), [skill, gid]);
  const relatedProjects = projects.filter((p) => related.includes(p.slug));

  return (
    <section className="section" id="skills" aria-labelledby="sk-h">
      <div className="wrap">
        <ChapterHead id="skills" label="Skills ecosystem" headingId="sk-h">Skills, tied to the work that used them.</ChapterHead>
        <p className="lede">Choose a category, then a skill, to see where it was applied. I list tools and where I used them, not self-scored levels.</p>

        <div className="sk">
          <div className="sk-groups" role="tablist" aria-label="Skill categories" aria-orientation="vertical">
            {skillGroups.map((x, k) => (
              <button
                key={x.id}
                role="tab"
                id={`sk-t-${x.id}`}
                aria-selected={gid === x.id}
                aria-controls="sk-panel"
                tabIndex={gid === x.id ? 0 : -1}
                className={gid === x.id ? "on" : ""}
                onClick={() => { setGid(x.id); setSkill(null); }}
                onKeyDown={(e) => {
                  const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const n = skillGroups[(k + d + skillGroups.length) % skillGroups.length];
                  setGid(n.id); setSkill(null);
                  document.getElementById(`sk-t-${n.id}`)?.focus();
                }}
              >
                <Glyph icon={groupIcon[x.id]} size={17} className="sk-ic" />{x.label}<span className="mono">{projectsForGroup(x.id).length || ""}</span>
              </button>
            ))}
          </div>

          <div id="sk-panel" role="tabpanel" aria-labelledby={`sk-t-${gid}`} className="sk-panel">
            <div className="sk-head">
              <span className="sk-badge"><Glyph icon={groupIcon[g.id]} size={26} /></span>
              <div><h3 className="display sk-name">{g.label}</h3><p className="muted">{g.blurb}</p></div>
            </div>
            <ul className="chips" aria-label={`${g.label} skills`}>
              {g.items.map((it) => (
                <li key={it}>
                  <button className={skill === it ? "on" : ""} aria-pressed={skill === it} onClick={() => setSkill(skill === it ? null : it)}><TechIcon name={it} size={18} />{it}</button>
                </li>
              ))}
            </ul>
            <div className="used" aria-live="polite">
              <p className="mono muted">{skill ? `Where I used ${skill}` : `Projects touching ${g.label}`}</p>
              {relatedProjects.length ? (
                <ul>
                  {relatedProjects.map((p) => (
                    <li key={p.slug}><Link to={`/work/${p.slug}`} className="link">{p.name}</Link></li>
                  ))}
                </ul>
              ) : (
                <p className="muted">{skill ? "Used across my work, but not tied to a single listed case study." : "No listed case study maps to this category yet."}</p>
              )}
            </div>
          </div>
        </div>

        <h3 className="display map-title" id="map-h">Capability map</h3>
        <p className="muted map-note">Each dot is a skill category used in a case study. It is generated from the project data, so it updates when the projects do.</p>
        <div className="map-scroll" data-lenis-prevent role="region" aria-labelledby="map-h" tabIndex={0}>
          <table className="map">
            <thead>
              <tr>
                <th scope="col"><span className="visually-hidden">Category</span></th>
                {projects.map((p, k) => (
                  <th key={p.slug} scope="col" className={hoverCol === p.slug ? "hot" : ""}>
                    <Link to={`/work/${p.slug}`} title={p.name} aria-label={p.name} onMouseEnter={() => setHoverCol(p.slug)} onMouseLeave={() => setHoverCol(null)} onFocus={() => setHoverCol(p.slug)} onBlur={() => setHoverCol(null)}>{String(k + 1).padStart(2, "0")}</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {skillGroups.map((x) => {
                const used = projectsForGroup(x.id);
                return (
                  <tr key={x.id} className={hoverRow === x.id ? "hot" : ""} onMouseEnter={() => setHoverRow(x.id)} onMouseLeave={() => setHoverRow(null)}>
                    <th scope="row"><Glyph icon={groupIcon[x.id]} size={15} className="map-ic" />{x.label}</th>
                    {projects.map((p) => {
                      const on = used.includes(p.slug);
                      return (
                        <td key={p.slug} className={hoverCol === p.slug ? "hot" : ""}>
                          {on ? <i className="dot" role="img" aria-label={`${x.label} used in ${p.name}`} /> : <span className="visually-hidden">Not used</span>}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <ol className="map-key mono muted">
          {projects.map((p, k) => <li key={p.slug}>{String(k + 1).padStart(2, "0")} {p.name}</li>)}
        </ol>
      </div>
    </section>
  );
}
