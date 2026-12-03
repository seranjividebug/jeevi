import ChapterHead from "./ChapterHead";
import { Award, Briefcase, Building2, CalendarClock, Crosshair, GraduationCap, MapPin, Rocket } from "lucide-react";
import { timeline } from "../data/timeline";
import { site } from "../data/site";
import { Glyph, TechIcon } from "./icons";
import portrait from "../assets/profile.jpg";
import "./Journey.css";

const roleIcons = [Rocket, Building2, Briefcase, GraduationCap];
const certs = [
  "Microsoft Certified: Power Platform Developer Associate (2023)",
  "Mendix Rapid Developer (2023)",
  "Zvolv Platform Developer (2023)",
  "Webflow 101 – Webflow University (2024)",
  "Claude Code in Action – Anthropic (2026)",
];
const now = new Date();
const today = now.getFullYear() + now.getMonth() / 12;
const START = 2021;
const END = Math.ceil(today);
const pct = (y: number) => `${((y - START) / (END - START)) * 100}%`;

export default function Journey() {
  return (
    <section className="section alt" id="journey" aria-labelledby="jr-h">
      <div className="wrap">
        <ChapterHead id="journey" label="About and journey" headingId="jr-h">From XML data to AI-assisted workflows.</ChapterHead>
        <div className="about">
          <div className="about-text">
            <p className="lede">I am a Senior Low-Code and Full-Stack Developer in {site.location}, with {site.years} years of experience turning business processes into reliable, secure digital workflows.</p>
            <div className="about-row">
              <div className="about-copy">
              <p>I started in data conversion, moved into workflow automation and low-code, delivered five enterprise applications for Tata Electronics, and now work on government case management, mobile and CRM products. I like the part where a messy approval chain becomes a clear, auditable flow.</p>
              <p>Day to day I mix low-code platforms with React, Angular, Node.js and Flutter, connect them with REST APIs, and use AI-assisted development to move faster without cutting corners.</p>
              </div>
            <figure className="portrait">
              <img src={portrait} width={1199} height={1312} alt="Portrait of Seranjivi K (Siran Jeevi) in a dark suit" loading="lazy" decoding="async" />
              <figcaption className="mono">{site.displayName}</figcaption>
            </figure>
            </div>
          </div>
          <div className="about-side">
            <dl className="facts">
              <div><Glyph icon={MapPin} size={18} className="f-ic" /><dt className="mono">Based in</dt><dd>{site.location}</dd></div>
              <div><Glyph icon={CalendarClock} size={18} className="f-ic" /><dt className="mono">Experience</dt><dd>{site.years} years</dd></div>
              <div><Glyph icon={Crosshair} size={18} className="f-ic" /><dt className="mono">Focus</dt><dd>Enterprise apps, automation, integrations</dd></div>
              <div><Glyph icon={GraduationCap} size={18} className="f-ic" /><dt className="mono">Education</dt><dd>B.Tech Information Technology, Manakula Vinayagar Institute of Technology, Puducherry (2016 – 2020)</dd></div>
            </dl>
            <div className="certs">
              <p className="mono muted">Certifications</p>
              <ul>
                {certs.map((c) => <li key={c}><Glyph icon={Award} size={16} className="c-ic" />{c}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <div className="strip" role="img" aria-label={`Career span from ${START} to present: ${timeline.map((r) => `${r.company}, ${r.years}`).reverse().join("; ")}.`}>
          <div className="strip-bar">
            {timeline.map((r, i) => {
              const [a, b] = r.span;
              const end = b ?? today;
              return (
                <span key={r.company} className={`strip-seg ${i === 0 ? "now" : ""}`} style={{ left: pct(a), width: `calc(${pct(end)} - ${pct(a)} - 3px)` }}>
                  <span>{r.company}</span>
                </span>
              );
            })}
          </div>
          <div className="strip-axis mono" aria-hidden="true">
            {Array.from({ length: END - START + 1 }, (_, k) => START + k).map((y) => <span key={y} style={{ left: pct(y) }}>{y}</span>)}
          </div>
        </div>

        <ol className="tl" aria-label="Career timeline">
          {timeline.map((r, i) => (
            <li key={r.company} className="tl-item">
              <div className="tl-when">
                <span className="display">{r.years}</span>
                <span className="mono muted">{r.dates}</span>
              </div>
              <span className="tl-mark" aria-hidden="true"><Glyph icon={roleIcons[i] ?? Briefcase} size={20} /></span>
              <div className="tl-what">
                <h3>{r.company}</h3>
                <p className="muted">{r.role}</p>
                <ul className="tl-points">{r.points.map((t) => <li key={t}>{t}</li>)}</ul>
                {r.tech.length > 0 && (
                  <ul className="tl-tech" aria-label={`Technology at ${r.company}`}>
                    {r.tech.map((t) => <li key={t} className="tag"><TechIcon name={t} size={15} />{t}</li>)}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
