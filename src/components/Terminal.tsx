import ChapterHead from "./ChapterHead";
import { useEffect, useRef, useState } from "react";
import { projects, getProject } from "../data/projects";
import { skillGroups } from "../data/skills";
import { timeline } from "../data/timeline";
import { sections, site } from "../data/site";
import { useTheme, useTransitionNavigate } from "../hooks/hooks";
import { Briefcase, Blocks, CircleHelp, FolderKanban, Mail, TerminalSquare } from "lucide-react";
import { Glyph } from "./icons";
import "./Terminal.css";

type Line = { kind: "in" | "out" | "err"; text: string };

const HELP = [
  "help                 list commands",
  "about                who I am",
  "projects            list the ten case studies",
  "open <name>        open a case study (for example: open sapi)",
  "skills              skill categories",
  "experience         career timeline",
  "goto <section>    jump to: " + sections.map((s) => s.id).join(", "),
  "resume              download my resume",
  "contact             how to reach me",
  "theme [light|dark] switch theme",
  "clear               clear the screen",
];

const quick = [
  { cmd: "help", icon: CircleHelp, what: "List every command" },
  { cmd: "projects", icon: FolderKanban, what: "The ten case studies" },
  { cmd: "skills", icon: Blocks, what: "Skill categories and tools" },
  { cmd: "experience", icon: Briefcase, what: "Career timeline" },
  { cmd: "contact", icon: Mail, what: "How to reach me" },
];

export default function Terminal() {
  const go = useTransitionNavigate();
  const [, , setTheme] = useTheme();
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: "Seranjivi K · portfolio shell. Type help, or tap a command below." },
  ]);
  const [val, setVal] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const out = (text: string[]): Line[] => text.map((t) => ({ kind: "out", text: t }));

  function run(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;
    setHist((h) => [cmd, ...h]);
    setHi(-1);
    const [name, ...rest] = cmd.split(/\s+/);
    const arg = rest.join(" ").toLowerCase();
    const next: Line[] = [{ kind: "in", text: cmd }];

    switch (name.toLowerCase()) {
      case "help": next.push(...out(HELP)); break;
      case "about":
        next.push(...out([`${site.name}, ${site.title}.`, `${site.years} years building enterprise apps, automation and integrations. Based in ${site.location}.`]));
        break;
      case "projects": case "ls":
        next.push(...out(projects.map((p, i) => `${String(i + 1).padStart(2, "0")}  ${p.slug}${p.poc ? "  (proof of concept)" : ""}`)));
        next.push({ kind: "out", text: "Use: open <name>" });
        break;
      case "open": {
        const hit = projects.find((p) => p.slug === arg || p.slug.includes(arg) || p.name.toLowerCase().includes(arg));
        if (!arg) next.push({ kind: "err", text: "Usage: open <name>. Run projects to see the list." });
        else if (!hit) next.push({ kind: "err", text: `No project matches "${arg}".` });
        else { next.push({ kind: "out", text: `Opening ${getProject(hit.slug)!.name}…` }); setTimeout(() => go(`/work/${hit.slug}`), 250); }
        break;
      }
      case "skills": next.push(...out(skillGroups.map((g) => `${g.label}: ${g.items.join(", ")}`))); break;
      case "experience": case "exp":
        next.push(...out(timeline.map((r) => `${r.dates}  ${r.company} · ${r.role}`)));
        break;
      case "goto": {
        const s = sections.find((x) => x.id === arg || x.label.toLowerCase() === arg);
        if (!s) next.push({ kind: "err", text: `Unknown section. Try: ${sections.map((x) => x.id).join(", ")}.` });
        else { next.push({ kind: "out", text: `Going to ${s.label}…` }); setTimeout(() => go(`/#${s.id}`), 200); }
        break;
      }
      case "resume": {
        const a = document.createElement("a");
        a.href = site.resume; a.download = "Seranjivi_K_Resume.pdf";
        document.body.appendChild(a); a.click(); a.remove();
        next.push({ kind: "out", text: "Downloading Seranjivi_K_Resume.pdf" });
        break;
      }
      case "contact": next.push(...out([`email     ${site.email}`, `phone     ${site.phone}`, `linkedin  ${site.linkedin}`, "form      run: goto contact"])); break;
      case "theme":
        if (arg === "dark" || arg === "light") { setTheme(arg); next.push({ kind: "out", text: `Theme set to ${arg}.` }); }
        else next.push({ kind: "err", text: "Usage: theme light | theme dark" });
        break;
      case "clear": setLines([]); return;
      default: next.push({ kind: "err", text: `Command not found: ${name}. Type help.` });
    }
    setLines((l) => [...l, ...next]);
  }

  return (
    <section className="section alt" id="command" aria-labelledby="tm-h">
      <div className="wrap">
        <ChapterHead id="command" label="Command centre" headingId="tm-h">Prefer a keyboard? Navigate from here.</ChapterHead>
        <p className="lede">A working shell for this portfolio. Every command does something real: open a case study, jump to a section, download the resume or switch theme.</p>

        <div className="term-layout">
        <div className="term" onClick={() => inputRef.current?.focus()}>
          <div className="term-bar mono"><span className="term-title"><Glyph icon={TerminalSquare} size={15} />portfolio — shell</span><span>{lines.length} lines</span></div>
          <div className="term-log" data-lenis-prevent ref={logRef} role="log" aria-live="polite" aria-label="Terminal output" tabIndex={0}>
            {lines.map((l, i) => (
              <p key={i} className={`t-${l.kind}`}>{l.kind === "in" ? <><span aria-hidden="true">$ </span>{l.text}</> : l.text}</p>
            ))}
          </div>
          <form
            className="term-in"
            onSubmit={(e) => { e.preventDefault(); run(val); setVal(""); }}
          >
            <label htmlFor="term-input" className="mono" aria-hidden="true">$</label>
            <input
              id="term-input"
              ref={inputRef}
              value={val}
              onChange={(e) => setVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp" && hist.length) { e.preventDefault(); const n = Math.min(hi + 1, hist.length - 1); setHi(n); setVal(hist[n]); }
                if (e.key === "ArrowDown") { e.preventDefault(); const n = hi - 1; setHi(n); setVal(n < 0 ? "" : hist[n]); }
              }}
              aria-label="Type a command"
              placeholder="type help"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="go"
            />
          </form>
        </div>
        <aside className="term-side" aria-label="Command reference">
          <p className="mono muted">Try these</p>
          <ul>
            {quick.map((q) => (
              <li key={q.cmd}>
                <button onClick={() => run(q.cmd)}><Glyph icon={q.icon} size={18} /><span><strong className="mono">{q.cmd}</strong>{q.what}</span></button>
              </li>
            ))}
          </ul>
          <p className="mono muted">Also: open &lt;name&gt;, goto &lt;section&gt;, theme dark, resume</p>
        </aside>
        </div>
        <div className="quick-cmds" role="group" aria-label="Quick commands">
          {quick.map((q) => <button key={q.cmd} className="mini-cmd mono" onClick={() => run(q.cmd)}><Glyph icon={q.icon} size={15} />{q.cmd}</button>)}
        </div>
      </div>
    </section>
  );
}
