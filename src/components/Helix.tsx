import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { useInView, useReducedMotion, useTransitionNavigate } from "../hooks/hooks";
import { buildArt, type Art } from "./helixArt";
import "./Helix.css";

const SLOTS = 12; // cards on the helix (projects repeat to fill them)
const PER_TURN = 7;
const SLICES = 5; // vertical slices per card
const GRID = 6; // projects that land in the grid
const TILT_Z = -17;
const TILT_X = -9;
const TURNS = 1.75;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const supports3d = () => typeof CSS !== "undefined" && CSS.supports("transform-style", "preserve-3d") && CSS.supports("perspective", "1px");

type Slice = { slot: number; j: number; angle: number };

/** Angle of every slice, in degrees, around the helix axis. */
function buildSlices(sw: number, R: number): Slice[] {
  const out: Slice[] = [];
  for (let slot = 0; slot < SLOTS; slot++) {
    for (let j = 0; j < SLICES; j++) {
      const offset = ((j - (SLICES - 1) / 2) * sw) / R; // radians
      out.push({ slot, j, angle: (slot * 360) / PER_TURN + (offset * 180) / Math.PI });
    }
  }
  return out;
}

export default function Helix() {
  const reduced = useReducedMotion();
  const go = useTransitionNavigate();
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const helix = useRef<HTMLDivElement>(null);
  const [art, setArt] = useState<Art | null>(null);
  const [near, setNear] = useState(false);
  const [mode3d] = useState(() => !reduced && supports3d());
  const flat = reduced || !mode3d;
  const seen = useInView(root, "0px 0px -15% 0px");

  // Build the card art once the ribbon is close to the viewport.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "900px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!near || art) return;
    let alive = true;
    buildArt().then((a) => { if (alive) setArt(a); }).catch(() => undefined);
    return () => { alive = false; };
  }, [near, art]);

  // Scroll-driven animation.
  useEffect(() => {
    if (flat || !art) return;
    const rootEl = root.current, stageEl = stage.current, helixEl = helix.current;
    if (!rootEl || !stageEl || !helixEl) return;

    const sliceEls = Array.from(helixEl.querySelectorAll<HTMLElement>(".hx-slice"));
    const frontDim = sliceEls.map((s) => s.querySelector<HTMLElement>(".f.front .dim"));
    const backDim = sliceEls.map((s) => s.querySelector<HTMLElement>(".f.back .dim"));
    const angles = sliceEls.map((s) => Number(s.dataset.a));
    const cards = Array.from(stageEl.querySelectorAll<HTMLElement>(".hx-g"));
    const caps = cards.map((c) => c.querySelector<HTMLElement>(".cap"));
    const hint = stageEl.querySelector<HTMLElement>(".hx-hint");

    let vw = 0, vh = 0, hh = 0;
    let cols = 3;
    let target = 0, cur = 0, raf = 0, visible = true, last = 0, hidden = false;

    const layout = () => {
      vw = stageEl.clientWidth; vh = stageEl.clientHeight;
      const cw = Math.round(Math.min(Math.max(vw * (vw < 700 ? 0.46 : 0.23), 190), 390));
      const ch = Math.round(cw / 1.5);
      const R = (PER_TURN * cw * 1.08) / (Math.PI * 2);
      const step = (1.3 * ch) / PER_TURN;
      hh = (SLOTS - 1) * step + ch;
      cols = vw < 700 ? 2 : 3;
      const s = helixEl.style;
      s.setProperty("--cw", cw + "px"); s.setProperty("--ch", ch + "px");
      s.setProperty("--sw", cw / SLICES + "px"); s.setProperty("--R", R + "px"); s.setProperty("--step", step + "px");
      // slice angles depend on the radius, so refresh them
      buildSlices(cw / SLICES, R).forEach((sl, k) => { sliceEls[k].style.setProperty("--a", sl.angle + "deg"); angles[k] = sl.angle; });
      stageEl.style.setProperty("--gcols", String(cols));
      draw(cur, true);
    };

    const draw = (p: number, force = false) => {
      const helixP = clamp(p / 0.78);
      const gridP = clamp((p - 0.68) / 0.32);
      const hide = helixP >= 1;
      if (hide !== hidden) { hidden = hide; helixEl.style.visibility = hide ? "hidden" : "visible"; }
      if (!hide || force) {
        const travel = vh / 2 + hh / 2 + 70;
        const ty = travel - helixP * 2 * travel; // from below the screen to above it
        const spin = helixP * 360 * TURNS;
        helixEl.style.transform = `rotateZ(${TILT_Z}deg) rotateX(${TILT_X}deg) translate3d(0, ${ty.toFixed(1)}px, 0) rotateY(${spin.toFixed(2)}deg)`;
        // Facing the camera: bright. Turning away: darker (brightness 0.66 to 1).
        for (let k = 0; k < sliceEls.length; k++) {
          const c = Math.cos(((angles[k] + spin) * Math.PI) / 180);
          const dark = 0.34 * (1 - (c + 1) / 2);
          const el = c >= 0 ? frontDim[k] : backDim[k];
          if (el) el.style.opacity = dark.toFixed(3);
        }
      }
      if (hint) hint.style.opacity = String(1 - clamp(p / 0.05));
      cards.forEach((card, i) => {
        const col = i % cols;
        const t = easeOut(clamp((gridP - i * 0.055) / 0.5));
        const side = cols === 3 ? (col === 0 ? -1 : col === 2 ? 1 : 0) : col === 0 ? -1 : 1;
        const dx = side * (1 - t) * vw * 0.55;
        const dy = side === 0 ? (1 - t) * vh * 0.7 : (1 - t) * 40;
        const rot = side * (1 - t) * 12;
        card.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        card.style.opacity = String(clamp(t * 1.6));
        card.style.filter = t < 0.999 ? `blur(${((1 - t) * 8).toFixed(1)}px)` : "none";
        card.style.pointerEvents = t > 0.9 ? "auto" : "none";
        const cap = caps[i];
        if (cap) cap.style.opacity = String(clamp((gridP - i * 0.055 - 0.5) / 0.14));
      });
    };

    const readTarget = () => {
      const r = rootEl.getBoundingClientRect();
      const span = r.height - vh;
      target = span > 0 ? clamp(-r.top / span) : 0;
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      readTarget();
      cur += (target - cur) * (1 - Math.exp(-dt * 7)); // eased progress: no jitter
      if (Math.abs(target - cur) < 0.0004) cur = target;
      draw(cur);
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }, { rootMargin: "200px" });
    io.observe(rootEl);
    const ro = new ResizeObserver(layout);
    ro.observe(stageEl);
    layout();
    readTarget(); cur = target; draw(cur, true);
    start();
    return () => { io.disconnect(); ro.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, [flat, art]);

  const grid = projects.slice(0, GRID);
  const slices = buildSlices(60, 400); // first pass only; real angles are set on layout

  return (
    <div ref={root} className={`hx ${flat ? "flat" : ""} ${seen ? "seen" : ""}`} data-tone="dark" aria-labelledby="hx-h">
      <div ref={stage} className="hx-stage">
        <h3 id="hx-h" className="visually-hidden">Featured projects</h3>

        {!flat && art && (
          <div className="hx-world" aria-hidden="true">
            <div ref={helix} className="hx-helix">
              {Array.from({ length: SLOTS }, (_, slot) => {
                const p = projects[slot % projects.length];
                return (
                  <div key={slot} className="hx-slot" style={{ "--i": slot } as React.CSSProperties}>
                    {slices.filter((s) => s.slot === slot).map((s) => (
                      <div key={s.j} className="hx-slice" data-a={s.angle} style={{ "--a": s.angle + "deg", "--j": s.j } as React.CSSProperties}>
                        <div className="f front" style={{ backgroundImage: `url(${art.named[p.slug]})`, backgroundPositionX: `calc(var(--sw) * ${-s.j})` }}><i className="dim" /></div>
                        <div className="f back" style={{ backgroundImage: `url(${art.named[p.slug]})`, backgroundPositionX: `calc(var(--sw) * ${-(SLICES - 1 - s.j)})` }}><i className="dim" /></div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <ul className="hx-grid">
          {grid.map((p, i) => (
            <li key={p.slug}>
              <Link
                to={`/work/${p.slug}`}
                className="hx-g"
                style={{ "--d": `${i * 0.07}s` } as React.CSSProperties}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  go(`/work/${p.slug}`);
                }}
              >
                <span className="pic" style={art ? { backgroundImage: `url(${art.plain[p.slug]})` } : undefined} />
                <span className="cap"><strong>{p.name}</strong><i className="mono">{i + 1}/{GRID}</i></span>
              </Link>
            </li>
          ))}
        </ul>

        {!flat && <p className="hx-hint mono" aria-hidden="true">Scroll to spin the ribbon</p>}
      </div>
    </div>
  );
}
