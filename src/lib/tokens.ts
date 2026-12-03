/**
 * Colours for places that cannot read CSS variables directly (three.js materials and canvas drawing).
 * They are read from the same CSS custom properties the stylesheets use, so there is one source of truth.
 */
export type Tokens = {
  accent: string;
  dark: string;
  onDark: string;
  glass: string;
  glassLight: string;
  cardFace: string;
  cardBox: string;
  shade: string;
};

export function readTokens(): Tokens {
  const cs = getComputedStyle(document.documentElement);
  const v = (name: string) => cs.getPropertyValue(name).trim();
  return {
    accent: v("--accent"),
    dark: v("--dark"),
    onDark: v("--on-dark"),
    glass: v("--glass"),
    glassLight: v("--glass-light"),
    cardFace: v("--card-face"),
    cardBox: v("--card-box"),
    shade: v("--shade"),
  };
}

/** "#rrggbb" and an alpha to an rgba() string. */
export function rgba(hex: string, alpha: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
