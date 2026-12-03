/** An sRGB colour as 0–255 channels. */
export type Rgb = readonly [number, number, number];

/** WCAG 2.x minimums: 4.5:1 for normal text, 3:1 for UI parts such as borders and focus rings. */
export const WCAG_AA = { text: 4.5, ui: 3 } as const;

export type ContrastKind = keyof typeof WCAG_AA;

/** Parses a computed colour such as `rgb(11, 101, 94)` or `rgb(11 101 94)`. */
export function parseRgb(value: string): Rgb | null {
  const channels = value.match(/\d+(\.\d+)?/g);
  if (!channels || channels.length < 3) return null;
  const [r, g, b] = channels.map(Number);
  return [r, g, b];
}

export function toHex([r, g, b]: Rgb): string {
  return `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;
}

function channelToLinear(channel: number): number {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance([r, g, b]: Rgb): number {
  return (
    0.2126 * channelToLinear(r) +
    0.7152 * channelToLinear(g) +
    0.0722 * channelToLinear(b)
  );
}

/** WCAG contrast ratio between two colours, from 1 (identical) to 21 (black on white). */
export function contrastRatio(a: Rgb, b: Rgb): number {
  const [lighter, darker] = [relativeLuminance(a), relativeLuminance(b)].sort(
    (x, y) => y - x,
  );
  return (lighter + 0.05) / (darker + 0.05);
}

export function meetsAA(ratio: number, kind: ContrastKind): boolean {
  return ratio >= WCAG_AA[kind];
}
