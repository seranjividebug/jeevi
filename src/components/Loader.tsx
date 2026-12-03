import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/hooks";
import { webglAvailable } from "../lib/webgl";
import "./Loader.css";

const MAX_MS = 2500;
const MIN_MS = 900;

/**
 * First-visit loader. The percentage follows real work: fonts, the page load event and, when a 3D hero
 * will render, the orb scene. It always finishes within 2.5 s and can be skipped (button or Escape).
 */
export default function Loader() {
  const reduced = useReducedMotion();
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    setPct(100);
    setLeaving(true);
    try { sessionStorage.setItem("loaded", "1"); } catch { /* storage unavailable */ }
    document.documentElement.removeAttribute("data-loading");
    window.dispatchEvent(new Event("app-ready"));
    window.setTimeout(() => setGone(true), reduced ? 250 : 1000);
  };

  useEffect(() => {
    const t0 = performance.now();
    const needOrb = !reduced && webglAvailable();
    const w = needOrb ? { fonts: 35, load: 25, orb: 40 } : { fonts: 50, load: 50, orb: 0 };
    const got = { fonts: false, load: document.readyState === "complete", orb: !needOrb || !!window.__orbReady };
    const calc = () => (got.fonts ? w.fonts : 0) + (got.load ? w.load : 0) + (got.orb ? w.orb : 0);

    const fonts = document.fonts;
    if (fonts) {
      Promise.all([
        fonts.load("800 1em \"Big Shoulders Display Variable\""),
        fonts.load("400 1em \"Hanken Grotesk Variable\""),
        fonts.ready,
      ])
        .catch(() => undefined)
        .then(() => { got.fonts = true; });
    } else got.fonts = true;
    const onLoad = () => { got.load = true; };
    const onOrb = () => { got.orb = true; };
    window.addEventListener("load", onLoad);
    window.addEventListener("orb-ready", onOrb);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    window.addEventListener("keydown", onKey);

    let raf = 0;
    let shown = 0;
    const tick = () => {
      const elapsed = performance.now() - t0;
      const sinceNav = performance.now(); // the 2.5 s cap counts from navigation start, not from mount
      const real = calc();
      // The shown value eases toward the real progress and never runs ahead of elapsed time.
      const target = sinceNav >= MAX_MS ? 100 : Math.min(real, (elapsed / MIN_MS) * 100);
      shown = Math.min(shown + (target - shown) * 0.12 + 0.3, target);
      setPct(Math.round(shown));
      if (shown >= 99.5 && elapsed >= MIN_MS) { finish(); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("orb-ready", onOrb);
      window.removeEventListener("keydown", onKey);
    };
    // finish is stable for the lifetime of the component (guarded by a ref)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  if (gone) return null;
  return (
    <div className={`loader ${leaving ? "leaving" : ""}`} role="progressbar" aria-label="Loading the portfolio" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
      <p className="loader-name mono">Seranjivi K · Portfolio</p>
      <p className="loader-pct display" aria-hidden="true"><span>{pct}</span><i>%</i></p>
      <span className="loader-line" aria-hidden="true"><b style={{ transform: `scaleX(${pct / 100})` }} /></span>
      <button type="button" className="loader-skip mono" onClick={finish}>Skip</button>
    </div>
  );
}
