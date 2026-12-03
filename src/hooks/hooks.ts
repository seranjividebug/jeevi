import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import Lenis from "lenis";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

export type Theme = "light" | "dark";

export function useTheme(): [Theme, () => void, (t: Theme) => void] {
  const [theme, setThemeState] = useState<Theme>(
    () => (document.documentElement.getAttribute("data-theme") as Theme) || "light",
  );
  const setTheme = useCallback((t: Theme) => {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch { /* storage unavailable */ }
    setThemeState(t);
  }, []);
  const toggle = useCallback(() => setTheme(theme === "dark" ? "light" : "dark"), [theme, setTheme]);
  return [theme, toggle, setTheme];
}

export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
  }, [title, description]);
}

export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const hero = document.getElementById("top");
    const onScroll = () => { if (hero && window.scrollY < hero.offsetHeight * 0.6) setActive(""); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [ids]);
  return active;
}

export function useScrollProgress(): number {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return p;
}

type VT = Document & { startViewTransition?: (cb: () => void) => unknown };

/** Navigate with the View Transitions API when available (skipped for reduced motion). */
export function useTransitionNavigate() {
  const navigate = useNavigate();
  return useCallback(
    (to: string) => {
      const doc = document as VT;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (doc.startViewTransition && !reduced) {
        doc.startViewTransition(() => { flushSync(() => navigate(to)); });
      } else {
        navigate(to);
      }
    },
    [navigate],
  );
}

declare global {
  interface Window { __lenis?: Lenis; __orbReady?: boolean }
}

/** True once the element has entered the viewport (and stays true). */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = "0px 0px -10% 0px"): boolean {
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === "undefined");
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin, threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, seen]);
  return seen;
}

/** False while the first-visit loader is still on screen. Animations that should be seen wait for this. */
export function useAppReady(): boolean {
  const [ready, setReady] = useState(() => !document.documentElement.hasAttribute("data-loading"));
  useEffect(() => {
    if (ready) return;
    const on = () => setReady(true);
    window.addEventListener("app-ready", on);
    return () => window.removeEventListener("app-ready", on);
  }, [ready]);
  return ready;
}

/** Smooth scrolling with Lenis. Off for reduced motion. Paused while the loader is up. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
    window.__lenis = lenis;
    if (document.documentElement.hasAttribute("data-loading")) lenis.stop();
    const go = () => lenis.start();
    window.addEventListener("app-ready", go);
    let raf = requestAnimationFrame(function loop(t) { lenis.raf(t); raf = requestAnimationFrame(loop); });
    return () => {
      window.removeEventListener("app-ready", go);
      cancelAnimationFrame(raf);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
}

export function useLatest<T>(value: T): RefObject<T> {
  const r = useRef(value);
  r.current = value;
  return r;
}
