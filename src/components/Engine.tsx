import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import ChapterHead from "./ChapterHead";
import { Glyph, TechIcon } from "./icons";
import { stages } from "../data/process";
import { webglAvailable } from "../lib/webgl";
import { useReducedMotion } from "../hooks/hooks";
import "./Engine.css";

// three.js stays out of the main bundle; the scene loads when this chapter is near the viewport.
const EngineScene = lazy(() => import("./EngineScene"));

const labels = ["Power Apps", "Power Automate", "Zvolv", "Mendix", "n8n", "Flutter", "Claude AI", "REST APIs"];
const automate = stages.find((s) => s.id === "automate")!;

/** Flat illustration used without WebGL or before the scene has loaded. */
function EngineStatic() {
  return (
    <svg className="eng-static" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <circle cx="200" cy="200" r="150" className="es-ring" />
      <circle cx="200" cy="200" r="104" className="es-ring dash" />
      <circle cx="200" cy="200" r="64" className="es-shell" />
      <circle cx="200" cy="200" r="26" className="es-core" />
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <circle key={i} cx={200 + Math.cos(a) * 104} cy={200 + Math.sin(a) * 104} r="3.5" className="es-node" />;
      })}
      {labels.map((t, i) => {
        const a = (i / labels.length) * Math.PI * 2 - Math.PI / 2;
        const x = 200 + Math.cos(a) * 150, y = 200 + Math.sin(a) * 150;
        return (
          <g key={t}>
            <rect x={x - 38} y={y - 11} width="76" height="22" rx="11" className="es-pill" />
            <text x={x} y={y + 4} textAnchor="middle" className="es-text">{t}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Engine() {
  const reduced = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  const coarse = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

  useEffect(() => { setWebgl(webglAvailable()); }, []);
  useEffect(() => {
    const el = stage.current;
    if (!el || typeof IntersectionObserver === "undefined") { setNear(true); setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => { setVisible(e.isIntersecting); if (e.isIntersecting) setNear(true); }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section engine" id="engine" aria-labelledby="eng-h" data-tone="dark">
      <div className="wrap">
        <ChapterHead id="engine" label="Automation engine" headingId="eng-h">One engine behind every approval.</ChapterHead>
        <div className="eng">
          <div className="eng-copy">
            <p className="lede">{automate.text}</p>
            <p className="mono muted eng-legend-h">Tools orbiting the core</p>
            <ul className="eng-legend">
              {labels.map((t) => <li key={t}><TechIcon name={t} size={18} />{t}</li>)}
            </ul>
          </div>
          <div className="eng-stage" ref={stage} onPointerDown={() => setTouched(true)}>
            {!ready && <EngineStatic />}
            {webgl && near && (
              <Suspense fallback={null}>
                <div className={`eng-canvas ${ready ? "live" : ""}`} role="img" aria-label="Interactive 3D model of an automation engine: a glowing core inside a glass shell, with a ring of nodes and the names of my tools orbiting it. Drag to turn it.">
                  <EngineScene visible={visible} reduced={reduced} onInteract={() => setTouched(true)} onReady={() => setReady(true)} />
                </div>
              </Suspense>
            )}
            {ready && !touched && (
              <p className="eng-hint mono" aria-hidden="true"><Glyph icon={MoveHorizontal} size={16} />{coarse ? "Swipe to turn" : "Drag to turn"}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
