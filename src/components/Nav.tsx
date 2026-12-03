import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { sections, site } from "../data/site";
import { useActiveSection, useScrollProgress, useTheme } from "../hooks/hooks";
import { Blocks, Briefcase, Cpu, FolderKanban, Mail, Network, TerminalSquare, Workflow } from "lucide-react";
import { Glyph, type LucideIcon } from "./icons";
import "./Nav.css";

const pad = (n: number) => String(n).padStart(2, "0");

const navIcon: Record<string, LucideIcon> = {
  work: FolderKanban, engine: Cpu, systems: Network, skills: Blocks, journey: Briefcase, process: Workflow, command: TerminalSquare, contact: Mail,
};

function ThemeButton({ className = "" }: { className?: string }) {
  const [theme, toggle] = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" className={`theme-btn ${className}`} onClick={toggle} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  );
}

export default function Nav() {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const active = useActiveSection(sections.map((s) => s.id));
  const progress = useScrollProgress();
  const current = sections.findIndex((s) => s.id === active) + 1;
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div className="progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>

      <nav className="rail" aria-label="Sections">
        <Link to="/" className="rail-mark" aria-label="Seranjivi K, home">SK</Link>
        <ul className="rail-list">
          {sections.map((s, i) => (
            <li key={s.id}>
              <Link to={`/#${s.id}`} className={active === s.id && home ? "on" : ""} aria-current={active === s.id && home ? "true" : undefined}>
                <Glyph icon={navIcon[s.id]} size={16} className="rail-ic" />
                <span><b className="rail-n">{pad(i + 1)}</b> {s.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="rail-foot">
          <p className="rail-count mono" aria-live="polite">
            <span className="visually-hidden">Chapter </span>{current > 0 && home ? pad(current) : "--"}<i>/{pad(sections.length)}</i>
          </p>
          <ThemeButton />
        </div>
      </nav>

      <header className="topbar">
        <Link to="/" className="topbar-name" aria-label="Seranjivi K, home">{site.name}</Link>
        {home && current > 0 && <p className="topbar-chapter mono" aria-hidden="true">{pad(current)} / {pad(sections.length)} · {sections[current - 1].label}</p>}
        <div className="topbar-actions">
          <ThemeButton />
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div id="mobile-menu" data-lenis-prevent className={`menu ${open ? "open" : ""}`} hidden={!open}>
        <ul>
          {sections.map((s) => (
            <li key={s.id}><Link to={`/#${s.id}`} onClick={() => setOpen(false)}><Glyph icon={navIcon[s.id]} size={26} className="menu-ic" />{s.label}</Link></li>
          ))}
          <li><a href={site.resume} download onClick={() => setOpen(false)}>Resume</a></li>
        </ul>
      </div>
    </>
  );
}
