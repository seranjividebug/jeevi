import { useRef, type ReactNode } from "react";
import { sections } from "../data/site";
import { useAppReady, useInView } from "../hooks/hooks";
import "./ChapterHead.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Numbered chapter opener: "03 / 08", a rule that draws, and a huge statement that rises into view. */
export default function ChapterHead({ id, label, headingId, children }: { id: string; label: string; headingId: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  const ready = useAppReady();
  const idx = sections.findIndex((s) => s.id === id) + 1;
  return (
    <div ref={ref} className={`chapter ${seen && ready ? "in" : ""}`}>
      <p className="mono muted eyebrow chapter-no"><strong>{pad(idx)}</strong> / {pad(sections.length)} · {label}</p>
      <span className="chapter-rule" aria-hidden="true" />
      <h2 id={headingId} className="display section-title chapter-title">
        <span className="ct-mask"><span className="ct-in">{children}</span></span>
      </h2>
    </div>
  );
}
