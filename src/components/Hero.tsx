import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, CalendarClock, FileDown, FolderKanban, Layers } from "lucide-react";
import SystemGraph from "./SystemGraph";
import FlowStrip from "./FlowStrip";
import TechTicker from "./TechTicker";
import CountUp from "./CountUp";
import { Glyph } from "./icons";
import { site } from "../data/site";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";
import { useReducedMotion } from "../hooks/hooks";
import "./Hero.css";

const lines = ["I build", "intelligent", "digital", "experiences."];

// Every figure comes from the site's own data or from the owner's description of the work.
const toolCount = skillGroups.reduce((n, g) => n + g.items.length, 0);
const stats = [
  { icon: CalendarClock, to: parseInt(site.years, 10), suffix: site.years.includes("+") ? "+" : "", label: "Years building" },
  { icon: FolderKanban, to: projects.length, suffix: "", label: "Case studies" },
  { icon: Briefcase, to: 5, suffix: "+", label: "Apps for Tata Electronics" },
  { icon: Layers, to: toolCount, suffix: "", label: "Tools and skills" },
];

export default function Hero() {
  const reduced = useReducedMotion();
  const h1 = useRef<HTMLHeadingElement>(null);
  const top = useRef<HTMLDivElement>(null);

  // Letters near the pointer turn to the signal colour. Colour only, so the layout never shifts.
  useEffect(() => {
    const el = h1.current;
    if (!el || reduced) return;
    const chars = Array.from(el.querySelectorAll<HTMLElement>("[data-c]"));
    let raf = 0;
    let px = -999, py = -999;
    const paint = () => {
      raf = 0;
      chars.forEach((c) => {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        c.classList.toggle("near", d < 70);
      });
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      px = e.clientX; py = e.clientY;
      top.current?.style.setProperty("--px", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
      top.current?.style.setProperty("--py", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const leave = () => { px = py = -999; if (!raf) raf = requestAnimationFrame(paint); };
    const hero = el.closest("section")!;
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => { hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); if (raf) cancelAnimationFrame(raf); };
  }, [reduced]);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" data-tone="dark">
      <div className="hero-top" ref={top}>
      <div className="hero-bands" aria-hidden="true"><span /><span /><span /></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-id"><strong>SERANJIVI K</strong><span>{site.title}</span><span className="hero-tag mono">{site.tagline}</span></p>
          <h1 id="hero-title" className="display hero-h1" ref={h1} aria-label="I build intelligent digital experiences.">
            {lines.map((line, li) => (
              <span className="mask" key={line} aria-hidden="true">
                <span className="mask-in" style={{ animationDelay: `${0.1 + li * 0.12}s` }}>
                  {line.split("").map((ch, ci) => (ch === " " ? " " : <span data-c key={ci}>{ch}</span>))}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-sub">
            From enterprise applications and AI-powered automation to scalable digital products, I turn complex business challenges into meaningful technology solutions.
          </p>
          <div className="hero-cta">
            <Link to="/#work" className="btn">View my work <Glyph icon={ArrowRight} size={18} /></Link>
            <a href={site.resume} download className="btn btn-ghost"><Glyph icon={FileDown} size={18} />Resume</a>
            <Link to="/#contact" className="link">Contact me</Link>
          </div>
          <a href="/#work" className="explore mono" onClick={(e) => { e.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span className="explore-line" aria-hidden="true" />Scroll to explore
          </a>
        </div>
        <figure className="hero-me">
          <img
            src={`${import.meta.env.BASE_URL}me-cutout.webp`}
            srcSet={`${import.meta.env.BASE_URL}me-cutout.webp 1x, ${import.meta.env.BASE_URL}me-cutout@2x.webp 2x`}
            width={1097}
            height={1200}
            alt="Seranjivi K, smiling slightly, in a dark suit and tie"
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      </div>
      </div>
      <div className="wrap hero-eco">
        <div className="eco-copy">
          <p className="mono eco-k">How it connects</p>
          <p className="eco-t">Applications, APIs, data, AI and automation, joined around one business process. Hover or tap a node to trace its connections.</p>
          <FlowStrip />
        </div>
        <div className="hero-visual"><SystemGraph /></div>
      </div>
      <div className="wrap">
        <ul className="hero-stats">
          {stats.map((st) => (
            <li key={st.label}>
              <Glyph icon={st.icon} size={20} className="stat-ic" />
              <span className="display stat-v"><CountUp to={st.to} suffix={st.suffix} /></span>
              <span className="stat-l">{st.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <TechTicker />
    </section>
  );
}
