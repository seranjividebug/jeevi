import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { readTokens, rgba } from "./tokens";

/** Soft radial tangerine glow, used as an additive sprite behind glowing cores. */
export function useGlowTexture(): THREE.CanvasTexture {
  const tex = useMemo(() => {
    const accent = readTokens().accent;
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, rgba(accent, 0.95));
    grad.addColorStop(0.35, rgba(accent, 0.35));
    grad.addColorStop(1, rgba(accent, 0));
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}
