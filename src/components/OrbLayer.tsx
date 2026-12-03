import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/hooks";

// three.js is large, so the scene is its own chunk, loaded after first paint.
const HeroOrb = lazy(() => import("./HeroOrb"));

function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Decorative 3D orb behind the ecosystem diagram. Falls back to a flat CSS orb when motion is reduced,
 * WebGL is unavailable, or the scene has not loaded yet. Rendering pauses while it is off screen.
 */
export default function OrbLayer() {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduced || !webglAvailable()) return;
    const id = window.setTimeout(() => setMount(true), 350);
    return () => window.clearTimeout(id);
  }, [reduced]);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className={`orb ${ready ? "live" : ""}`} aria-hidden="true">
      <div className="orb-fallback" />
      {mount && (
        <Suspense fallback={null}>
          <HeroOrb visible={visible} onReady={() => setReady(true)} />
        </Suspense>
      )}
    </div>
  );
}
