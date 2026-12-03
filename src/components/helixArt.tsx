import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { projects } from "../data/projects";
import { categories } from "../data/types";
import type { Project } from "../data/types";
import Thumb from "./Thumbs";

/**
 * Card art for the helix and the grid. There are no project screenshots, so each card is drawn once to a
 * canvas from the same conceptual sketch used on the project cards. The helix then uses these as
 * background images, which keeps 120 slice layers cheap.
 */

const W = 900;
const H = 600; // 3:2

// The sketch's colours resolved to concrete values, because an SVG drawn into a canvas cannot read page CSS.
const SKETCH_CSS = ".bx{fill:#fff;stroke:#172c45;stroke-opacity:.55;stroke-width:1}.bx.on{fill:#172c45;stroke:#172c45;stroke-opacity:1}" +
  ".ln{fill:none;stroke:#172c45;stroke-opacity:.55;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}.ln.dash{stroke-dasharray:3 3}" +
  ".ln.sg-s{stroke:#ff693d;stroke-opacity:1;stroke-width:1.8}.ln.thick{stroke-width:6;stroke-linecap:butt}.ln.inv-s{stroke:#fff;stroke-opacity:1;stroke-width:1.8}" +
  ".mt{fill:#172c45;fill-opacity:.22}.mt.inv{fill:#e9f0f5;fill-opacity:.6}.sg{fill:#ff693d}.ink{fill:#172c45;fill-opacity:.75}" +
  ".tx{font:600 8px sans-serif;fill:#172c45}.tx.on{fill:#e9f0f5}";

function sketchSvg(kind: Project["mock"]): string {
  const host = document.createElement("div");
  const root = createRoot(host);
  flushSync(() => root.render(<Thumb kind={kind} />));
  const html = host.innerHTML;
  root.unmount();
  return html.replace("<svg", `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300"`).replace(/(<svg[^>]*>)/, `$1<style>${SKETCH_CSS}</style>`);
}

function load(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => rej(new Error("art failed"));
    img.src = src;
  });
}

async function draw(p: Project, n: number, withName: boolean, sketch: HTMLImageElement): Promise<string> {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  g.fillStyle = "#dce5ec";
  g.fillRect(0, 0, W, H);
  // faint diagonal band, echoing the hero
  g.fillStyle = "rgba(255,105,61,0.13)";
  g.beginPath(); g.moveTo(0, H * 0.62); g.lineTo(W, H * 0.34); g.lineTo(W, H * 0.52); g.lineTo(0, H * 0.8); g.fill();

  const bandH = withName ? 132 : 0;
  const aw = withName ? 560 : 740;
  const ah = aw / 1.6;
  const ay = withName ? 62 + (H - bandH - 62 - ah) / 2 : (H - ah) / 2 + 12;
  g.drawImage(sketch, (W - aw) / 2, ay, aw, ah);

  g.fillStyle = "#172c45";
  g.font = '600 24px "JetBrains Mono", ui-monospace, monospace';
  g.textBaseline = "top";
  g.fillText(String(n).padStart(2, "0") + "  " + (categories.find((x) => x.id === p.categories[0])?.label ?? "").toUpperCase(), 40, 34);

  if (withName) {
    g.fillStyle = "#172c45";
    g.fillRect(0, H - bandH, W, bandH);
    g.fillStyle = "#ff693d";
    g.fillRect(0, H - bandH, 14, bandH);
    const name = p.name.toUpperCase();
    let size = 64;
    g.fillStyle = "#e9f0f5";
    g.textBaseline = "middle";
    for (; size > 28; size -= 2) {
      g.font = `800 ${size}px "Big Shoulders Display Variable", Impact, "Arial Narrow", sans-serif`;
      if (g.measureText(name).width < W - 110) break;
    }
    g.fillText(name, 48, H - bandH / 2 + 4);
  }
  try {
    return c.toDataURL("image/webp", 0.86);
  } catch {
    return c.toDataURL("image/png");
  }
}

export type Art = { named: Record<string, string>; plain: Record<string, string> };

export async function buildArt(): Promise<Art> {
  await Promise.all([
    document.fonts.load('800 56px "Big Shoulders Display Variable"'),
    document.fonts.load('600 24px "JetBrains Mono"'),
  ]).catch(() => undefined);
  const named: Record<string, string> = {};
  const plain: Record<string, string> = {};
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    const svg = sketchSvg(p.mock);
    const sketch = await load("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg));
    named[p.slug] = await draw(p, i + 1, true, sketch);
    plain[p.slug] = await draw(p, i + 1, false, sketch);
    // yield between cards so the page stays responsive
    await new Promise((r) => setTimeout(r, 0));
  }
  return { named, plain };
}
