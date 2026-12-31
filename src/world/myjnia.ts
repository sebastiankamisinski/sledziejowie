import type { MeshBuilder, V3 } from '../core/mesh';
import type { Atlas } from '../core/atlas';
import type { Pt } from '../osm/projection';
import type { Colliders } from './collide';

/** Myjnia bezdotykowa: dach na słupach nad otwartymi stanowiskami. Wymiary z ortofotomapy 2025, wygląd według oglądu z ulicy. */
export interface Myjnia { c: Pt; /** wzdłuż osi y, w poprzek */ L: number; W: number; n: number; mury: [Pt, Pt][]; tuje: [Pt, Pt][] }
export const MYJNIE: Myjnia[] = [{ c: [-266.5, 258], L: 18, W: 6.8, n: 4, mury: [[[-277.3, 273.6], [-277.3, 242]], [[-255.8, 273.6], [-255.8, 242]]], tuje: [[[-276.2, 272.5], [-276.2, 243.5]], [[-257, 272.5], [-257, 243.5]]] }];
export const wMyjni = (p: Pt) => MYJNIE.some((m) => Math.abs(p[0] - m.c[0]) < m.W / 2 + 1.5 && Math.abs(p[1] - m.c[1]) < m.L / 2 + 1.5);
export const MYJNIA_NAPISY = ['MYJNIA', '24h', 'WJAZD'];
export const myjniaStyl = { bg: '#1f5fae', fg: '#ffffff', px: 44, pad: 16 };

export function buildMyjnia(m: Myjnia, b: MeshBuilder, H: (x: number, y: number) => number, atlas: Atlas, col: Colliders) {
  const [cx, cy] = m.c, z0 = H(cx, cy), P = (x: number, y: number, h: number): V3 => [cx + x, z0 + h, -(cy + y)], bx = (k: string, x: number, y: number, h: number, w: number, hh: number, d: number, c: string) => { const q = P(x, y, h); b.box(k, q[0], q[1], q[2], w, hh, d, 0, c, true); };
  const BL = '#1f5fae', ST = '#b9c0c4', X = m.W / 2, Y = m.L / 2, E = 3.15, R = 4.55, krok = m.L / m.n;
  bx('beton', 0, 0, -0.35, m.W, 0.38, m.L, '#b4b3ad'); // płyta
  for (let i = 0; i <= m.n; i++) {
    const y = -Y + 0.12 + (i * (m.L - 0.24)) / m.n;
    for (const x of [-X + 0.12, X - 0.12]) { bx('metal', x, y, 0, 0.14, E, 0.14, ST); col.circle([cx + x, cy + y], 0.15); }
    // Ścianki działowe między stanowiskami: niebieski cokół, biała plandeka, stalowa rama.
    bx('plastik', 0, y, 0.12, m.W - 1.5, 0.55, 0.07, BL); bx('plastik', 0, y, 0.67, m.W - 1.5, 1.75, 0.05, '#e9edf0'); bx('metal', 0, y, 2.42, m.W - 0.3, 0.07, 0.09, ST);
    col.line([[cx - X + 0.75, cy + y], [cx + X - 0.75, cy + y]], 0.08);
    if (i === m.n) continue; const s = y + krok / 2;
    // Kratka odpływu, wysięgnik z lancą, szafka programatora i świetlówka w każdym stanowisku.
    bx('zeliwo', 0, s, 0.02, m.W - 2.2, 0.02, 0.35, '#3c3f40'); b.tube('metal', P(0, s, E + 0.2), P(0, s, 2.75), 0.03, 0.03, 8, ST); b.tube('metal', P(0, s, 2.75), P(1.5, s + 0.7, 2.7), 0.022, 0.022, 8, ST); b.tube('plastik', P(1.5, s + 0.7, 2.7), P(1.9, y + krok - 0.25, 1.0), 0.014, 0.014, 6, '#1b1c1d');
    bx('plastik', -1.5, y + 0.2, 0.75, 0.5, 1.15, 0.3, '#2b5fa3'); bx('plastik', -1.5, y + 0.37, 1.45, 0.34, 0.24, 0.03, '#10161c'); for (const k of [-0.1, 0, 0.1]) bx('plastik', -1.5 + k, y + 0.37, 1.15, 0.06, 0.06, 0.04, '#d9482c');
    bx('swiatlo', 0, s, E - 0.03, 1.4, 0.05, 0.12, '#f2f6f8');
  }
  // Konstrukcja dachu: belka okapowa z niebieską attyką, kratownice, dwie połacie blachy.
  for (const x of [-X, X]) { bx('metal', x * 0.965, 0, E - 0.02, 0.14, 0.16, m.L, ST); bx('blacha', x * 1.03, 0, E, 0.08, 0.42, m.L + 0.5, BL); }
  for (const y of [-Y - 0.22, Y + 0.22]) bx('blacha', 0, y, E, m.W + 0.42, 0.42, 0.08, BL);
  const O = X + 0.2, Q = Y + 0.25; for (const s of [-1, 1]) { const A = P(s * O, -Q, E + 0.4), B = P(s * O, Q, E + 0.4), C = P(0, Q, R), D = P(0, -Q, R); if (s > 0) { b.quad('blacha', A, B, C, D, BL); b.quad('blacha', B, A, D, C, '#8fa3b5'); } else { b.quad('blacha', B, A, D, C, BL); b.quad('blacha', A, B, C, D, '#8fa3b5'); } }
  for (let i = 0; i <= m.n; i++) { const y = -Y + 0.12 + (i * (m.L - 0.24)) / m.n; for (const s of [-1, 1]) { b.tube('metal', P(s * X, y, E + 0.36), P(0, y, R - 0.06), 0.045, 0.045, 6, ST); b.tube('metal', P(s * X * 0.5, y, E + 0.1), P(s * X * 0.5, y, (E + 0.4 + R) / 2 - 0.05), 0.03, 0.03, 6, ST); } b.tube('metal', P(0, y, E + 0.1), P(0, y, R - 0.05), 0.03, 0.03, 6, ST); }
  // Od ulicy (północ): pełna ściana pierwszego stanowiska i napisy.
  bx('plastik', 0, Y - 0.02, 0.1, m.W - 0.3, 2.6, 0.06, '#24476f');
  const n = P(0, Y + 0.28, E + 0.21), t = atlas.text('MYJNIA', myjniaStyl), u = atlas.text('24h', myjniaStyl); atlas.panel(b, t.uv, [n[0] + 1.2, n[1], n[2] - 0.02], [-1, 0, 0], 0.38 * t.ratio, 0.38); atlas.panel(b, u.uv, [n[0] - 1.6, n[1], n[2] - 0.02], [-1, 0, 0], 0.38 * u.ratio, 0.38);
  const w = P(0, Y + 0.03, 1.5), v = atlas.text('WJAZD', myjniaStyl); atlas.panel(b, v.uv, [w[0], w[1], w[2] - 0.02], [-1, 0, 0], 0.75 * v.ratio, 0.75);
  // Odkurzacze przy południowym murku i białe mury z paneli po bokach działki.
  for (const x of [-4.4, 3.8]) { bx('plastik', x, -Y - 6.1, 0, 0.7, 1.55, 0.55, BL); bx('metal', x, -Y - 6.1, 1.55, 0.6, 0.35, 0.45, ST); b.tube('plastik', P(x + 0.3, -Y - 5.85, 1.5), P(x + 0.75, -Y - 5.7, 0.35), 0.03, 0.03, 6, '#17191a'); col.circle([cx + x, cy - Y - 6.1], 0.5); }
  for (const [a, e] of m.mury) { const L = Math.abs(e[1] - a[1]), k = Math.round(L / 2.5); for (let i = 0; i < k; i++) { const y = Math.min(a[1], e[1]) + ((i + 0.5) * L) / k, g = H(a[0], y); b.box('beton', a[0], g - 0.2, -y, 0.12, 2.3, L / k - 0.14, 0, '#e4e3de'); b.box('beton', a[0], g - 0.2, -(y - L / k / 2), 0.2, 2.42, 0.18, 0, '#d2d1cb'); } col.line([a, e], 0.12); }
}
