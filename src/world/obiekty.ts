import { DOM_LUDOWY } from '../osm/route';
import type { Atlas } from '../core/atlas';
import type { MeshBuilder, V3 } from '../core/mesh';
import type { Pt } from '../osm/projection';
import type { House } from './buildings';
import type { Colliders } from './collide';
import type { HeightFn } from './terrain';

/**
 * Detale budynków charakterystycznych dokładane do bryły z buildHouse. Obrys: OSM; wysokości: NMPT; wygląd dworu: opisy i fotografie archiwalne.
 * Co jest pomiarem, a co założeniem, opisuje ASSUMPTIONS.md.
 */
export const DWOR = 'way/367965805', KOSCIOL_CZ = 'way/214481181', KOSCIOL_ST = 'way/203696347', OSP_CZ = 'way/336153598', OSP_KO = 'way/328491487', CARREFOUR = 'way/328491772', KROPKA = 'way/777349532', KAPLICA_ZA = 'way/319262697', KAPLICA_ST = 'way/203696346';

export function buildObiekt(h: House, b: MeshBuilder, H: HeightFn, atlas: Atlas, col: Colliders, eave: number, ridge: number) {
  const n = h.ring.length, cx = h.ring.reduce((s, p) => s + p[0], 0) / n, cy = h.ring.reduce((s, p) => s + p[1], 0) / n, c = Math.cos(h.theta), s = Math.sin(h.theta), ground = Math.max(...h.ring.map((p) => H(p[0], p[1])));
  const W = (u: number, v: number, z: number): V3 => [cx + u * c - v * s, z, -(cy + u * s + v * c)], loc = h.ring.map(([x, y]): Pt => [(x - cx) * c + (y - cy) * s, -(x - cx) * s + (y - cy) * c]);
  const box = (m: string, u: number, v: number, z: number, du: number, dz: number, dv: number, k: string) => { const p = W(u, v, z); b.box(m, p[0], p[1], p[2], du, dz, dv, h.theta, k, true); };
  const two = (m: string, A: V3, B: V3, C: V3, D: V3, k: string) => { b.quad(m, A, B, C, D, k); b.quad(m, B, A, D, C, k); };
  const tri = (m: string, A: V3, B: V3, C: V3, k: string) => { const d = (p: V3, q: V3) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), w = d(A, B), a: [number, number] = [0, 0], e: [number, number] = [w, 0], t: [number, number] = [w / 2, d(A, C) * 0.8]; b.tri(m, A, B, C, a, e, t, k); b.tri(m, B, A, C, e, a, t, k); };
  // Układ ściany i: P(odległość od początku, wysokość, wysunięcie), r = w prawo dla patrzącego.
  const wall = (i: number) => { const p = loc[i]!, q = loc[(i + 1) % n]!, L = Math.hypot(q[0] - p[0], q[1] - p[1]), du = (q[0] - p[0]) / L, dv = (q[1] - p[1]) / L, P = (a: number, z: number, o = 0): V3 => W(p[0] + du * a + dv * o, p[1] + dv * a - du * o, z), A = P(0, 0), B = P(1, 0), r: V3 = [B[0] - A[0], 0, B[2] - A[2]]; return { L, P, r }; };
  const slab = (w: ReturnType<typeof wall>, m: string, a0: number, a1: number, z0: number, z1: number, o: number, k: string) => { const { P } = w; b.quad(m, P(a0, z0, o), P(a1, z0, o), P(a1, z1, o), P(a0, z1, o), k); b.quad(m, P(a0, z1, o), P(a1, z1, o), P(a1, z1, 0), P(a0, z1, 0), k); b.quad(m, P(a1, z0, o), P(a1, z0, 0), P(a1, z1, 0), P(a1, z1, o), k); b.quad(m, P(a0, z0, 0), P(a0, z0, o), P(a0, z1, o), P(a0, z1, 0), k); b.quad(m, P(a0, z0, 0), P(a1, z0, 0), P(a1, z0, o), P(a0, z0, o), k); };
  const door = (i: number, a: number, z: number, w: number, hh: number, k: string) => { const q = wall(i); slab(q, 'beton', a - w / 2 - 0.2, a + w / 2 + 0.2, z, z + hh + 0.2, 0.07, '#d8d2c4'); for (const sg of [-1, 1]) { const x0 = sg < 0 ? a - w / 2 : a + 0.015, x1 = sg < 0 ? a - 0.015 : a + w / 2; slab(q, 'drewnoL', x0, x1, z, z + hh, 0.1, k); for (const [f0, f1] of [[0.08, 0.42], [0.5, 0.92]] as const) slab(q, 'drewnoL', x0 + 0.12, x1 - 0.12, z + hh * f0, z + hh * f1, 0.125, k); } };

  if (h.id === DWOR) {
    const F = ground + 1.15, E = eave, C = '#f1eadb', v0 = -3.3, v1 = 3.1, uf = -11.3, vm = (v0 + v1) / 2;
    // Podium ganku i szerokie schody między murkami, na których stoją donice.
    box('tynk', (uf - 5.1) / 2, vm, ground - 0.5, -5.1 - uf, 1.63, v1 - v0 + 0.5, '#c9bfa9'); box('beton', (uf - 5.1) / 2, vm, F - 0.03, -5.1 - uf + 0.12, 0.05, v1 - v0 + 0.62, '#b9b2a4');
    for (let k = 0; k < 7; k++) box('beton', uf - 0.17 - k * 0.32, vm, ground - 0.5, 0.36, 0.5 + 1.15 * (1 - (k + 1) / 8), 4.4 + k * 0.12, k % 2 ? '#b4ad9f' : '#bab3a5');
    for (const sg of [-1, 1]) { box('tynk', uf - 1.15, vm + sg * 2.95, ground - 0.5, 2.3, 1.25, 0.42, '#cfc5af'); box('beton', uf - 2.45, vm + sg * 2.95, ground - 0.5, 0.8, 1.75, 0.8, '#c4bba8'); box('beton', uf - 2.45, vm + sg * 2.95, ground + 1.25, 0.95, 0.09, 0.95, '#b5ad9c'); b.tube('drewnoL', W(uf - 2.45, vm + sg * 2.95, ground + 1.34), W(uf - 2.45, vm + sg * 2.95, ground + 1.8), 0.24, 0.32, 14, '#6d5138'); for (let k = 0; k < 14; k++) { const t = k * 0.449, r = 0.55 + (k % 3) * 0.12, p = W(uf - 2.45, vm + sg * 2.95, ground + 1.75), q: V3 = [p[0] + Math.cos(t) * r * 0.55, p[1] + 0.62, p[2] + Math.sin(t) * r * 0.55], e: V3 = [p[0] + Math.cos(t) * r, p[1] + 0.35, p[2] + Math.sin(t) * r]; b.tube('mat', p, q, 0.035, 0.03, 4, '#4f7030', false); b.tube('mat', q, e, 0.03, 0.006, 4, '#5d8038', false); } }
    // Cztery kolumny toskańskie, belkowanie i trójkątny szczyt.
    for (const f of [0, 1, 2, 3]) { const v = v0 + 0.1 + ((v1 - v0 - 0.2) * f) / 3, u = uf + 0.45, z1 = E - 0.55; box('beton', u, v, F, 0.72, 0.12, 0.72, '#cfc8b8'); b.tube('tynk', W(u, v, F + 0.12), W(u, v, F + 0.24), 0.34, 0.31, 20, C); b.tube('tynk', W(u, v, F + 0.24), W(u, v, F + 0.24 + (z1 - F) * 0.35), 0.28, 0.275, 20, C); b.tube('tynk', W(u, v, F + 0.24 + (z1 - F) * 0.35), W(u, v, z1 - 0.2), 0.275, 0.232, 20, C); b.tube('tynk', W(u, v, z1 - 0.32), W(u, v, z1 - 0.28), 0.255, 0.255, 20, C); b.tube('tynk', W(u, v, z1 - 0.2), W(u, v, z1 - 0.1), 0.24, 0.33, 20, C); box('tynk', u, v, z1 - 0.1, 0.68, 0.1, 0.68, C); const q = W(u, v, 0); col.circle([q[0], -q[2]], 0.34); }
    box('tynk', uf + 0.45, vm, E - 0.55, 0.62, 0.55, v1 - v0 + 0.55, C); for (const v of [v0 - 0.05, v1 + 0.05]) box('tynk', (uf + 0.45 - 8.8) / 2, v, E - 0.55, -8.8 - uf - 0.45, 0.55, 0.5, C); box('beton', uf + 0.3, vm, E, 1.1, 0.13, v1 - v0 + 1.15, '#d9d1c0');
    { const hw = (v1 - v0) / 2 + 0.55, u0 = uf - 0.2, u1 = -4.6, Z = E + 0.13, T = Z + 2.35; tri('tynk', W(uf + 0.12, vm + hw - 0.25, Z), W(uf + 0.12, vm - hw + 0.25, Z), W(uf + 0.12, vm, T - 0.2), '#e9e0cb');
      for (const sg of [-1, 1]) { two('dachowka', W(u0, vm + sg * (hw + 0.1), Z - 0.02), W(u1, vm + sg * (hw + 0.1), Z - 0.02), W(u1, vm, T), W(u0, vm, T), '#a8523a'); const A = W(u0 + 0.05, vm + sg * hw, Z), B = W(u0 + 0.05, vm, T - 0.1); b.tube('tynk', A, B, 0.13, 0.13, 6, C, false); } b.tube('gasior', W(u0, vm, T + 0.02), W(u1, vm, T + 0.02), 0.1, 0.1, 8, '#a8523a');
      b.tube('tynk', W(uf + 0.12, vm, Z + 0.95), W(uf + 0.02, vm, Z + 0.95), 0.38, 0.38, 20, C); b.tube('szyba', W(uf + 0.03, vm, Z + 0.95), W(uf - 0.01, vm, Z + 0.95), 0.28, 0.28, 20, '#ffffff'); }
    const iw = loc.findIndex((p, i) => Math.abs(p[0] + 5.1) < 0.3 && Math.abs(loc[(i + 1) % n]![0] + 5.1) < 0.3); if (iw >= 0) { const q = wall(iw); door(iw, q.L / 2, F, 1.5, 2.7, '#4e3524'); b.quad('szyba', q.P(q.L / 2 - 0.7, F + 2.95, 0.04), q.P(q.L / 2 + 0.7, F + 2.95, 0.04), q.P(q.L / 2 + 0.7, F + 3.4, 0.04), q.P(q.L / 2 - 0.7, F + 3.4, 0.04)); }
    // Dymniki na połaciach frontowej i ogrodowej.
    const tan = Math.tan((38 * Math.PI) / 180); for (const v of [-7.2, 7]) for (const sg of [-1, 1]) { const u = sg < 0 ? -8.8 + 3 : 8.6 - 3, z = E + 3 * tan + 0.15, o = sg; box('tynk', u + o * 0.35, v, z - 0.55, 1.1, 0.95, 1.15, '#e3d9c4'); b.quad('szyba', ...(sg < 0 ? [W(u + o * 0.92, v + 0.38, z - 0.1), W(u + o * 0.92, v - 0.38, z - 0.1), W(u + o * 0.92, v - 0.38, z + 0.3), W(u + o * 0.92, v + 0.38, z + 0.3)] as const : [W(u + o * 0.92, v - 0.38, z - 0.1), W(u + o * 0.92, v + 0.38, z - 0.1), W(u + o * 0.92, v + 0.38, z + 0.3), W(u + o * 0.92, v - 0.38, z + 0.3)] as const)); two('dachowka', W(u + o * 1.15, v - 0.75, z + 0.38), W(u + o * 1.15, v + 0.75, z + 0.38), W(u - o * 0.75, v + 0.75, z + 0.95), W(u - o * 0.75, v - 0.75, z + 0.95), '#a8523a'); }
  } else if (h.id === DOM_LUDOWY) {
    // Długi dach nad wejściem między szczytami i „wole oko” w połaci (zdjęcia z ulicy, sierpień 2026).
    const G = (x: number, y: number, z: number): V3 => [x, ground + z, -y], X = (y: number) => -6.1 + (4 - y) * 0.086, y0 = 4.3, y1 = -7.9, o = 2.3, zt = 5.75, zb = 3.05, k = '#c9623c';
    const T0 = G(X(y0) + 0.1, y0, zt), T1 = G(X(y1) + 0.1, y1, zt), B0 = G(X(y0) - o, y0, zb), B1 = G(X(y1) - o, y1, zb), S0 = G(X(y0) + 0.1, y0, zb - 0.08), S1 = G(X(y1) + 0.1, y1, zb - 0.08), E0 = G(X(y0) - o, y0, zb - 0.16), E1 = G(X(y1) - o, y1, zb - 0.16);
    b.quad('dachowka', B0, B1, T1, T0, k); two('drewnoL', E0, E1, B1, B0, '#6d3a28'); two('drewnoL', S0, S1, E1, E0, '#8a5a3c'); tri('tynk', S0, E0, T0, '#ecd9a0'); tri('tynk', S1, E1, T1, '#ecd9a0');
    for (const y of [3.6, 0.2, -3.8, -7.2]) b.tube('drewnoL', G(X(y) - o + 0.25, y, -0.1), G(X(y) - o + 0.25, y, zb - 0.1), 0.09, 0.09, 8, '#6d3a28');
    const N = 12, yc = -1.8, a = 3, hh = 1.35, e = (t: number, r: number, d: number): V3 => G(X(yc) + d, yc + Math.cos(t) * a * r, 6.15 + Math.sin(t) * hh * r);
    for (let i = 0; i < N; i++) { const t0 = (i / N) * Math.PI, t1 = ((i + 1) / N) * Math.PI, m = G(X(yc) + 0.35, yc, 6.15); b.tri('szyba', m, e(t0, 0.82, 0.35), e(t1, 0.82, 0.35), [0, 0], [0.5, 0], [0.5, 0.5], '#ffffff'); two('drewnoL', e(t0, 0.82, 0.33), e(t0, 1, 0.33), e(t1, 1, 0.33), e(t1, 0.82, 0.33), '#6d3a28'); two('dachowka', e(t0, 1.03, 0.2), e(t1, 1.03, 0.2), e(t1, 1.03, 3), e(t0, 1.03, 3), k); }
    for (const y of [-0.9, 0.9]) b.tube('drewnoL', G(X(yc) + 0.32, yc + y, 6.15), G(X(yc) + 0.32, yc + y, 7.15), 0.05, 0.05, 5, '#6d3a28');
  } else if (h.id === 'dod/szkola-lacznik') {
    // Czerwony daszek nad drzwiami przedszkola, w narożniku z różowym budynkiem.
    const G = (x: number, y: number, z: number): V3 => [x, ground + z, -y], A = G(-20, 64.2, 3.6), B = G(-20.1, 61.4, 3.6), C = G(-22.6, 61.4, 2.75), D = G(-23.5, 64.2, 2.75); two('dachowka', D, C, B, A, '#a8403a'); two('drewnoL', G(-23.5, 64.2, 2.6), G(-22.6, 61.4, 2.6), C, D, '#7a3a30'); b.tube('metal', G(-22.5, 61.6, -0.1), G(-22.5, 61.6, 2.7), 0.045, 0.045, 8, '#c9c6bd');
  }
}
