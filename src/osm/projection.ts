/** Lokalny układ metryczny: x = wschód, y = północ, 1 jednostka = 1 m. */
export type Pt = readonly [number, number];
export const ORIGIN = { lat: 50.00964, lon: 20.08478 };
const f = (ORIGIN.lat * Math.PI) / 180;
export const KY = 111132.92 - 559.82 * Math.cos(2 * f) + 1.175 * Math.cos(4 * f);
export const KX = 111412.84 * Math.cos(f) - 93.5 * Math.cos(3 * f);
export const project = (lon: number, lat: number): Pt => [(lon - ORIGIN.lon) * KX, (lat - ORIGIN.lat) * KY];
export const unproject = ([x, y]: Pt) => ({ lat: ORIGIN.lat + y / KY, lon: ORIGIN.lon + x / KX });
export const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

export function nearestOnSegment(p: Pt, a: Pt, b: Pt): Pt {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0;
  return [a[0] + t * dx, a[1] + t * dy];
}
export function distToLine(p: Pt, line: readonly Pt[]): number {
  let d = Infinity;
  for (let i = 1; i < line.length; i++) d = Math.min(d, dist(p, nearestOnSegment(p, line[i - 1]!, line[i]!)));
  return d;
}
export const lineLength = (l: readonly Pt[]) => l.reduce((s, p, i) => (i ? s + dist(l[i - 1]!, p) : 0), 0);
