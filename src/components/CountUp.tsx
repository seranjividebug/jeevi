import { useEffect, useRef, useState } from "react";
import { useAppReady, useInView, useReducedMotion } from "../hooks/hooks";

/** Counts from 0 to `to` once, when scrolled into view. Shows the final value straight away for reduced motion. */
export default function CountUp({ to, suffix = "", duration = 1500 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, "0px");
  const ready = useAppReady();
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? to : 0);

  useEffect(() => {
    if (reduced) { setN(to); return; }
    if (!seen || !ready) return;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, ready, reduced, to, duration]);

  return <span ref={ref} aria-label={`${to}${suffix}`}><span aria-hidden="true">{n}{suffix}</span></span>;
}
