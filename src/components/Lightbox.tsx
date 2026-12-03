import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Project } from "../data/types";
import ArchDiagram from "./ArchDiagram";
import Mock from "./Mocks";
import { Glyph } from "./icons";
import "./Lightbox.css";

type Props = { project: Project | null; index: number; total: number; onClose: () => void; onStep: (dir: -1 | 1) => void };

/** Modal gallery for a project: the interface concept and the architecture. Native <dialog> gives focus trapping and Escape. */
export default function Lightbox({ project, index, total, onClose, onStep }: Props) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<"mock" | "arch">("mock");

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      window.__lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else if (!project && d.open) {
      d.close();
    }
  }, [project]);

  useEffect(() => { setTab("mock"); }, [project?.slug]);

  const release = () => {
    window.__lenis?.start();
    document.documentElement.style.overflow = "";
    onClose();
  };

  return (
    <dialog
      ref={dlg}
      className="lb"
      data-lenis-prevent
      aria-label={project ? `${project.name} preview` : "Project preview"}
      onClose={release}
      onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onStep(1);
        if (e.key === "ArrowLeft") onStep(-1);
      }}
    >
      {project && (
        <div className="lb-in">
          <header className="lb-head">
            <div>
              <p className="mono muted">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</p>
              <h3 className="display">{project.name}</h3>
            </div>
            <button type="button" className="lb-x" onClick={() => dlg.current?.close()} aria-label="Close preview"><Glyph icon={X} size={22} /></button>
          </header>
          <div className="lb-tabs" role="tablist" aria-label="Preview">
            <button role="tab" aria-selected={tab === "mock"} className={tab === "mock" ? "on" : ""} onClick={() => setTab("mock")}>Interface concept</button>
            <button role="tab" aria-selected={tab === "arch"} className={tab === "arch" ? "on" : ""} onClick={() => setTab("arch")}>Architecture</button>
          </div>
          <div className="lb-body" role="tabpanel">
            {tab === "mock" ? <Mock kind={project.mock} slug={project.slug} /> : <ArchDiagram arch={project.arch} name={project.name} />}
          </div>
          <footer className="lb-foot">
            <button type="button" className="lb-step" onClick={() => onStep(-1)}><Glyph icon={ArrowLeft} size={16} />Previous</button>
            <Link to={`/work/${project.slug}`} className="btn" onClick={() => dlg.current?.close()}>Open the case study</Link>
            <button type="button" className="lb-step" onClick={() => onStep(1)}>Next<Glyph icon={ArrowRight} size={16} /></button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
