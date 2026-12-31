import { clamp } from '../core/util';
export interface Nmt { x0: number; y0: number; step: number; nx: number; ny: number; z: number[] }
/** Wysokość terenu z NMT (0 = start trasy), po lekkim wygładzeniu. */
export function makeHeight(n?: Nmt) {
  if (!n) return () => 0;
  let z = Float32Array.from(n.z);
  for (let k = 0; k < 2; k++) {
    const o = new Float32Array(z.length);
    for (let j = 0; j < n.ny; j++) for (let i = 0; i < n.nx; i++) {
      let s = 0, w = 0;
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const I = clamp(i + a, 0, n.nx - 1), J = clamp(j + b, 0, n.ny - 1), q = (a ? 1 : 2) * (b ? 1 : 2);
        s += z[J * n.nx + I]! * q; w += q;
      }
      o[j * n.nx + i] = s / w;
    }
    z = o;
  }
  return (x: number, y: number) => {
    const u = clamp((x - n.x0) / n.step, 0, n.nx - 1.001), v = clamp((y - n.y0) / n.step, 0, n.ny - 1.001), i = Math.floor(u), j = Math.floor(v);
    let a = u - i, b = v - j; a = a * a * (3 - 2 * a) * 0.5 + a * 0.5; b = b * b * (3 - 2 * b) * 0.5 + b * 0.5;
    const G = (p: number, q: number) => z[q * n.nx + p]!;
    return (G(i, j) * (1 - a) + G(i + 1, j) * a) * (1 - b) + (G(i, j + 1) * (1 - a) + G(i + 1, j + 1) * a) * b;
  };
}
export interface TerenInfo { x0: number; y0: number; step: number; nx: number; ny: number; base: number }
export const nmtFrom = (i: TerenInfo, b: ArrayBuffer): Nmt => ({ ...i, z: Array.from(new Int16Array(b), (v) => v / 100) });
/** Wiadukty i mosty: NMT ma pod nimi wykop, więc jezdnia dostaje prostą między przyczółkami. */
export function withBridges(H: HeightFn, br: { pts: readonly (readonly [number, number])[]; w: number }[]): HeightFn {
  const B = br.map(({ pts, w }) => { const s = [0]; pts.forEach((p, i) => { if (i) s.push(s[i - 1]! + Math.hypot(p[0] - pts[i - 1]![0], p[1] - pts[i - 1]![1])); }); const a = pts[0]!, e = pts.at(-1)!, r = w / 2 + 1.2; return { pts, s, r, h0: H(a[0], a[1]), h1: H(e[0], e[1]), x0: Math.min(...pts.map((p) => p[0])) - r, x1: Math.max(...pts.map((p) => p[0])) + r, y0: Math.min(...pts.map((p) => p[1])) - r, y1: Math.max(...pts.map((p) => p[1])) + r }; });
  return (x, y) => {
    for (const b of B) { if (x < b.x0 || x > b.x1 || y < b.y0 || y > b.y1) continue; for (let i = 1; i < b.pts.length; i++) { const p = b.pts[i - 1]!, q = b.pts[i]!, dx = q[0] - p[0], dy = q[1] - p[1], L = dx * dx + dy * dy, t = ((x - p[0]) * dx + (y - p[1]) * dy) / L; if (t < 0 || t > 1 || Math.hypot(p[0] + t * dx - x, p[1] + t * dy - y) > b.r) continue; const k = (b.s[i - 1]! + t * Math.sqrt(L)) / b.s.at(-1)!; return Math.max(H(x, y), b.h0 + (b.h1 - b.h0) * k); } }
    return H(x, y);
  };
}
export type HeightFn = ReturnType<typeof makeHeight>;
