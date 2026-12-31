import type { MeshBuilder, V3 } from '../core/mesh';
import { rng } from '../core/util';
import type { Pt } from '../osm/projection';
import type { Atlas } from '../core/atlas';
import type { Colliders } from './collide';
import type { HeightFn } from './terrain';

/** Wyposażenie ogrodów (założenie, stałe dla domu) i tablice z nazwami ulic z OSM. */
export type TypOgrodu = 'trampolina' | 'basen' | 'stolik' | 'hustawka' | 'suszarka' | 'drewno' | 'piaskownica' | 'rabata';
export interface Ogrod { p: Pt; kat: number; typ: TypOgrodu; ziarno: string }
export interface Tablica { p: Pt; kat: number; t: string }
/** Promień zajmowanego miejsca. */
export const ROZMIAR: Record<TypOgrodu, number> = { trampolina: 2, basen: 2, stolik: 1.5, hustawka: 1.8, suszarka: 1.3, drewno: 1.3, piaskownica: 1.1, rabata: 1.5 };
export const nazwaUlicy = (n: string) => (/^(al\.|aleja|plac|pl\.|os\.|rondo)/i.test(n) ? n : `ul. ${n}`);
export const tablicaStyl = { bg: '#1d3f8f', fg: '#ffffff', px: 26, pad: 13 };

export function buildOgrod(list: readonly Ogrod[], b: MeshBuilder, H: HeightFn, col: Colliders) {
  for (const o of list) {
    const R = rng(`${o.ziarno}|${o.typ}`), z = H(o.p[0], o.p[1]), C = Math.cos(o.kat), S = Math.sin(o.kat), P = (u: number, v: number, y: number): V3 => [o.p[0] + u * C - v * S, z + y, -(o.p[1] + u * S + v * C)], bx = (m: string, u: number, v: number, y: number, w: number, h: number, d: number, c: string, bot = false) => { const q = P(u, v, y); b.box(m, q[0], q[1], q[2], w, h, d, o.kat, c, bot); }, pick = <T,>(a: readonly T[]) => a[Math.floor(R() * a.length)]!, n = 16, ring = (r: number, y: number, i: number) => P(Math.cos((i / n) * 6.2832) * r, Math.sin((i / n) * 6.2832) * r, y);
    const dwustr = (m: string, A: V3, B: V3, D: V3, E: V3, c: string) => { b.quad(m, A, B, D, E, c); b.quad(m, B, A, E, D, c); };
    if (o.typ === 'trampolina') {
      const r = 1.35 + R() * 0.35, k = pick(['#2f6db0', '#3f8f4a', '#2b3f8c']); col.circle(o.p, r);
      for (let i = 0; i < n; i++) { const a = ring(r, 0.72, i), q = ring(r, 0.72, i + 1), c = ring(r - 0.25, 0.73, i), d = ring(r - 0.25, 0.73, i + 1), m = P(0, 0, 0.7); dwustr('plastik', a, q, d, c, k); b.tri('plastik', c, d, m, [0, 0], [1, 0], [0.5, 1], '#17191b'); b.tube('metal', a, q, 0.025, 0.025, 5, '#b9bec0', false); dwustr('siatka', ring(r - 0.05, 0.75, i), ring(r - 0.05, 0.75, i + 1), ring(r - 0.05, 2.35, i + 1), ring(r - 0.05, 2.35, i), '#23282b'); }
      for (let i = 0; i < n; i += 3) { b.tube('metal', ring(r, 0, i), ring(r, 2.4, i), 0.024, 0.024, 6, '#b9bec0'); b.tube('plastik', ring(r, 0.8, i), ring(r, 2.42, i), 0.04, 0.04, 6, k); }
    } else if (o.typ === 'basen') {
      const r = 1.45 + R() * 0.4, k = pick(['#3b83b8', '#8b9aa3', '#5fa3c9']); col.circle(o.p, r);
      for (let i = 0; i < n; i++) { const a = ring(r, 0, i), q = ring(r, 0, i + 1), c = ring(r, 0.78, i), d = ring(r, 0.78, i + 1); dwustr('plastik', a, q, d, c, k); b.tube('plastik', c, d, 0.05, 0.05, 6, '#e6eaec', false); b.tri('szyba', ring(r, 0.66, i), ring(r, 0.66, i + 1), P(0, 0, 0.66), [0, 0], [1, 0], [0.5, 1], '#7fc3d8'); }
    } else if (o.typ === 'stolik') {
      const k = pick(['#7a5a3c', '#e4e2dc', '#4a4e50']), m = k === '#7a5a3c' ? 'drewnoL' : 'plastik'; col.circle(o.p, 0.8); bx(m, 0, 0, 0.7, 1.5, 0.05, 0.85, k, true); for (const u of [-0.65, 0.65]) for (const v of [-0.34, 0.34]) bx(m, u, v, 0, 0.06, 0.7, 0.06, k);
      for (const [u, v, s] of [[-0.4, 0.75, 1], [0.4, 0.75, 1], [-0.4, -0.75, -1], [0.4, -0.75, -1]] as const) { bx(m, u, v, 0.42, 0.45, 0.04, 0.45, k, true); bx(m, u, v + s * 0.21, 0.46, 0.45, 0.45, 0.04, k); for (const a of [-0.19, 0.19]) for (const c of [-0.19, 0.19]) bx(m, u + a, v + c, 0, 0.04, 0.42, 0.04, k); }
      if (R() < 0.6) { const c = pick(['#b8433a', '#d9cfb4', '#3f6b52', '#c98a2e']), T = P(0, 0, 2.55); b.tube('metal', P(0, 0, 0), T, 0.022, 0.022, 6, '#cfd2d2'); for (let i = 0; i < 8; i++) { const a = ring(1.35, 2.12, i * 2), q = ring(1.35, 2.12, i * 2 + 2); b.tri('plastik', a, q, T, [0, 0], [1, 0], [0.5, 1], c); b.tri('plastik', q, a, T, [0, 0], [1, 0], [0.5, 1], c); } }
    } else if (o.typ === 'hustawka') {
      const k = pick(['#7a5a3c', '#a8342c', '#3f8f4a']), m = k === '#7a5a3c' ? 'drewnoL' : 'metal'; col.circle(o.p, 0.4); for (const u of [-1.5, 1.5]) for (const v of [-0.8, 0.8]) b.tube(m, P(u, v, 0), P(u * 0.93, 0, 2.15), 0.045, 0.045, 6, k); b.tube(m, P(-1.42, 0, 2.15), P(1.42, 0, 2.15), 0.05, 0.05, 6, k);
      for (const u of [-0.6, 0.6]) { bx('plastik', u, 0, 0.45, 0.45, 0.04, 0.18, pick(['#d23b2f', '#2f6db0', '#e0b52c']), true); for (const a of [-0.2, 0.2]) b.tube('kabel', P(u + a, 0, 0.48), P(u + a, 0, 2.13), 0.01, 0.01, 4, '#ddd', false); }
    } else if (o.typ === 'suszarka') {
      col.circle(o.p, 0.15); b.tube('metal', P(0, 0, 0), P(0, 0, 1.9), 0.025, 0.025, 6, '#c4c8c9'); for (const [u, v] of [[1, 1], [-1, 1], [1, -1], [-1, -1]] as const) b.tube('metal', P(0, 0, 1.45), P(u * 0.85, v * 0.85, 1.85), 0.014, 0.014, 4, '#c4c8c9'); for (const r of [0.5, 0.82]) for (const [a, c] of [[[-r, -r], [r, -r]], [[r, -r], [r, r]], [[r, r], [-r, r]], [[-r, r], [-r, -r]]] as const) b.tube('kabel', P(a[0]!, a[1]!, 1.45 + r * 0.47), P(c[0]!, c[1]!, 1.45 + r * 0.47), 0.006, 0.006, 3, '#e8e8e8', false);
      for (const v of [-0.82, 0.82]) { let u = -0.75; while (u < 0.5) { const w = 0.25 + R() * 0.3, h = 0.4 + R() * 0.4, k = pick(['#f2f2ee', '#5b7fae', '#c55a55', '#e8d9a8', '#3d444c']); dwustr('tynk', P(u, v, 1.83 - h), P(u + w, v, 1.83 - h), P(u + w, v, 1.83), P(u, v, 1.83), k); u += w + 0.08; } }
    } else if (o.typ === 'drewno') { // sąg drewna pod daszkiem
      col.circle(o.p, 1); for (const u of [-1.1, 1.1]) for (const v of [-0.3, 0.3]) bx('drewnoL', u, v, 0, 0.09, 1.5 + (v > 0 ? 0.2 : 0), 0.09, '#5f4630'); for (let y = 0; y < 8; y++) for (let i = 0; i < 12; i++) { if (y === 7 && R() < 0.4) continue; const u = -0.95 + i * 0.17 + (y % 2) * 0.05; b.tube('drewnoL', P(u, -0.27, 0.12 + y * 0.155), P(u, 0.27, 0.12 + y * 0.155), 0.075, 0.075, 6, pick(['#b08a5c', '#a07a50', '#c29c6c'])); } dwustr('blacha', P(-1.3, -0.5, 1.5), P(1.3, -0.5, 1.5), P(1.3, 0.5, 1.78), P(-1.3, 0.5, 1.78), '#6f7274');
    } else if (o.typ === 'piaskownica') {
      const k = pick(['#8a6844', '#3f7fb0', '#c4483c']); for (const [u, v, w, d] of [[0, -0.8, 1.7, 0.14], [0, 0.8, 1.7, 0.14], [-0.8, 0, 0.14, 1.5], [0.8, 0, 0.14, 1.5]] as const) bx('drewnoL', u, v, -0.05, w, 0.3, d, k); bx('tynk', 0, 0, -0.05, 1.5, 0.17, 1.5, '#d9c592'); bx('plastik', 0.3, 0.2, 0.12, 0.16, 0.16, 0.16, '#d23b2f');
    } else { // rabata w obrzeżu z kamieni
      const L = 1.1 + R() * 0.5; for (let i = 0; i < 14; i++) { const t = (i / 14) * 6.2832; bx('beton', Math.cos(t) * L, Math.sin(t) * 0.55, -0.05, 0.24, 0.16 + R() * 0.06, 0.18, pick(['#a9a49a', '#97928a', '#bcb7ab'])); }
      const kw = pick([['#c8324a', '#e6748c'], ['#e4b62e', '#f0d56a'], ['#7d4fa0', '#b58ed0'], ['#e9e6df', '#e39ab0']]); for (let i = 0; i < 22; i++) { const t = R() * 6.2832, r = Math.sqrt(R()) * 0.85, u = Math.cos(t) * L * r, v = Math.sin(t) * 0.5 * r, h = 0.22 + R() * 0.3; b.tube('plastik', P(u, v, 0), P(u, v, h), 0.05, 0.02, 4, '#4c7a35', false); b.tube('plastik', P(u, v, h), P(u, v, h + 0.05), 0.065, 0.045, 5, pick(kw)); }
    }
  }
}
export function buildTablice(list: readonly Tablica[], b: MeshBuilder, H: HeightFn, atlas: Atlas, col: Colliders) {
  for (const t of list) { const q = atlas.text(t.t, tablicaStyl), h = 0.24, w = h * q.ratio, z = H(t.p[0], t.p[1]), r: V3 = [Math.sin(t.kat), 0, -Math.cos(t.kat)], c: V3 = [t.p[0] + r[0] * (w / 2 + 0.04), z + 2.5, -t.p[1] + r[2] * (w / 2 + 0.04)], n: V3 = [-r[2], 0, r[0]]; col.circle(t.p, 0.08); b.tube('metal', [t.p[0], z - 0.1, -t.p[1]], [t.p[0], z + 2.7, -t.p[1]], 0.03, 0.03, 8, '#8f9496');
    for (const s of [1, -1]) atlas.panel(b, q.uv, [c[0] + n[0] * 0.008 * s, c[1], c[2] + n[2] * 0.008 * s], [r[0] * s, 0, r[2] * s], w, h); }
}
