import type { MeshBuilder, V3 } from '../core/mesh';
import type { Pt } from '../osm/projection';
import { belka, lico, type Lico } from './automaty';
import type { House } from './buildings';
import type { Colliders } from './collide';
import { mur, type Otw } from './miejsca';
import { KOSCIOL_CZ, KOSCIOL_ST } from './obiekty';
import type { HeightFn } from './terrain';

/**
 * Oba kościoły złożone od zera. Obrys: OSM; bryła, podziały i kolory: oglądane z ulicy (2022–2026) i z góry, przeliczone na metry.
 * Strony niewidoczne z ulicy są założeniem (ASSUMPTIONS.md).
 */
export const KOSCIOLY = new Set([KOSCIOL_ST, KOSCIOL_CZ]);

export function buildKosciol(h: House, b: MeshBuilder, H: HeightFn, col: Colliders) {
  const R = h.ring, n = R.length, cx = R.reduce((s, p) => s + p[0], 0) / n, cy = R.reduce((s, p) => s + p[1], 0) / n, c = Math.cos(h.theta), s = Math.sin(h.theta), hh = R.map((p) => H(p[0], p[1])), low = Math.min(...hh) - 0.6;
  const G = (u: number, v: number): Pt => [cx + u * c - v * s, cy + u * s + v * c], sub = (a: V3, e: V3): V3 => [a[0] - e[0], a[1] - e[1], a[2] - e[2]];
  let Z = Math.max(...hh);
  const W = (u: number, v: number, z: number): V3 => { const p = G(u, v); return [p[0], Z + z, -p[1]]; };
  /** Czworokąt i trójkąt zwrócone w stronę „ku” (kierunek u, v, z). */
  const strona = (A: V3, B: V3, C: V3, ku: V3) => { const e = sub(B, A), f = sub(C, A), N = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], d = [ku[0] * c - ku[1] * s, ku[2], -(ku[0] * s + ku[1] * c)]; return N[0]! * d[0]! + N[1]! * d[1]! + N[2]! * d[2]! > 0; };
  const cz = (m: string, A: V3, B: V3, C: V3, D: V3, k: string, ku: V3) => { if (strona(A, B, C, ku)) b.quad(m, A, B, C, D, k); else b.quad(m, B, A, D, C, k); };
  const tr = (m: string, A: V3, B: V3, C: V3, k: string, ku: V3) => { const L = Math.hypot(...sub(B, A)), e = sub(C, A), f = sub(B, A), t = (e[0] * f[0] + e[1] * f[1] + e[2] * f[2]) / L, y = Math.sqrt(Math.max(0, e[0] ** 2 + e[1] ** 2 + e[2] ** 2 - t * t)); if (strona(A, B, C, ku)) b.tri(m, A, B, C, [0, 0], [L, 0], [t, y], k); else b.tri(m, B, A, C, [L, 0], [0, 0], [t, y], k); };
  const box = (m: string, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, k: string) => { const p = W((u0 + u1) / 2, (v0 + v1) / 2, z0); b.box(m, p[0], p[1], p[2], u1 - u0, z1 - z0, v1 - v0, h.theta, k, true); };
  /** Belka o przekroju w × g biegnąca po płaszczyźnie prostopadłej do osi u (o = zwrot lica: −1 zachód, 1 wschód). */
  const zebro = (m: string, u: number, o: number, a: Pt, e: Pt, w: number, g: number, k: string) => {
    const L = Math.hypot(e[0] - a[0], e[1] - a[1]), x = (-(e[1] - a[1]) / L) * (w / 2), y = ((e[0] - a[0]) / L) * (w / 2), q = [[a[0] + x, a[1] + y], [e[0] + x, e[1] + y], [e[0] - x, e[1] - y], [a[0] - x, a[1] - y]].map((p) => [W(u, p[0]!, p[1]!), W(u + o * g, p[0]!, p[1]!)] as const);
    cz(m, q[0]![1], q[1]![1], q[2]![1], q[3]![1], k, [o, 0, 0]); cz(m, q[0]![0], q[1]![0], q[1]![1], q[0]![1], k, [0, x, y]); cz(m, q[3]![0], q[2]![0], q[2]![1], q[3]![1], k, [0, -x, -y]);
  };
  const sc = (u0: number, v0: number, u1: number, v1: number) => lico(G(u0, v0), G(u1, v1));
  const krzyz = (u: number, v: number, z: number, r: number, g: number, m: string, k: string, wzdluzU = false) => { box(m, u - g, u + g, v - g, v + g, z, z + r, k); if (wzdluzU) box(m, u - r * 0.3, u + r * 0.3, v - g, v + g, z + r * 0.6, z + r * 0.6 + g * 2, k); else box(m, u - g, u + g, v - r * 0.3, v + r * 0.3, z + r * 0.6, z + r * 0.6 + g * 2, k); };
  const porecz = (l: V3[], k: string) => { for (let i = 0; i < l.length; i++) { const p = l[i]!; b.tube('metal', p, [p[0], p[1] + 0.95, p[2]], 0.022, 0.022, 6, k); const e = l[i + 1]; if (e) for (const y of [0.5, 0.95]) b.tube('metal', [p[0], p[1] + y, p[2]], [e[0], e[1] + y, e[2]], 0.02, 0.02, 6, k); } };

  if (h.id === KOSCIOL_ST) {
    const SZ = '#a3a5a4', SC = '#8f9291', B = '#dcdcd6', CO = '#6e6b69', DA = '#b9c2c7', g0 = 6.25, g1 = 6.9, C0 = 1.15;
    Z = Math.max(...hh) - 0.1; const dol = low - Z;
    // Parter: cokół, szare pola, białe filary; w bocznych skrzydłach wąskie niebieskawe okna.
    const boki: [number, number, number, number, number, number][] = [[-5.9, 10, -21.3, 10, 8, 1], [2, 8.7, -5.9, 8.7, 0, 0], [10, 9.6, 2, 9.6, 3, 1], [-21.3, -9.8, -5.9, -9.8, 8, 1], [-5.9, -8.5, 2, -8.5, 0, 0], [2, -9.8, 10, -9.8, 3, 1]];
    for (const [u0, v0, u1, v1, ok, rog] of boki) {
      const S = sc(u0, v0, u1, v1), m = Math.round(S.L / 1.42), r = S.L / m, otw: Otw[] = []; if (ok) for (let i = 0; i < ok; i++) { const j = u1 < u0 ? (ok === 3 ? i + 1 : i + m - ok - 1) : ok === 3 ? m - 2 - i : m - ok - i; otw.push({ x: (Math.max(0, Math.min(m - 1, j)) + 0.5) * r, w: 0.86, z: 2.6, h: 3.3, rama: '#e6e8ea', n: 1, m: 3, d: 0.16, szklo: '#9fc3ea' }); }
      mur(b, S, Z, 0, S.L, C0, g0, 'tynk', SZ, otw); belka(b, S, 'cokol', -0.1, S.L + 0.1, low, Z + C0, 0, 0.12, CO);
      for (let i = rog ? 0 : 1; i <= m - (rog ? 0 : 1); i++) { const x = Math.max(0.18, Math.min(S.L - 0.18, i * r)); belka(b, S, 'tynk', x - 0.18, x + 0.18, Z + C0, Z + g0, 0, 0.34, B); }
    }
    for (const [u0, v0, u1, v1] of [[-5.9, 8.7, -5.9, 10], [2, 9.6, 2, 8.7], [-5.9, -9.8, -5.9, -8.5], [2, -8.5, 2, -9.8]] as const) { const S = sc(u0, v0, u1, v1); mur(b, S, Z, 0, S.L, dol, g0, 'tynk', SZ); }
    for (const v of [[-9.8, -3.7], [3.6, 9.5]] as const) { const S = sc(10, v[0], 10, v[1]); mur(b, S, Z, 0, S.L, C0, g0, 'tynk', SZ); belka(b, S, 'cokol', 0, S.L, low, Z + C0, 0, 0.12, CO); for (let i = 0; i <= 4; i++) { const x = Math.max(0.18, Math.min(S.L - 0.18, (i * S.L) / 4)); belka(b, S, 'tynk', x - 0.18, x + 0.18, Z + C0, Z + g0, 0, 0.34, B); } }
    { const S = sc(8.7, -3.7, 8.7, 3.6); mur(b, S, Z, 0, S.L, dol, g0, 'tynk', SZ); for (const v of [-3.7, 3.6]) { const T = v < 0 ? sc(10, v, 8.7, v) : sc(8.7, v, 10, v); mur(b, T, Z, 0, T.L, dol, g0, 'tynk', SZ); } }
    // Front: filary po bokach i głęboka wnęka z drewnianymi drzwiami.
    const F = sc(-21.3, 10, -21.3, -9.8), w0 = 7.05, w1 = 12.75, gl = 1.7;
    mur(b, F, Z, 0, w0, C0, g0, 'tynk', SZ); mur(b, F, Z, w1, F.L, C0, g0, 'tynk', SZ); belka(b, F, 'cokol', -0.1, w0, low, Z + C0, 0, 0.12, CO); belka(b, F, 'cokol', w1, F.L + 0.1, low, Z + C0, 0, 0.12, CO);
    for (const [a, e] of [[0.18, w0 - 0.18], [w1 + 0.18, F.L - 0.18]] as const) for (let i = 0; i < 5; i++) { const x = a + ((e - a) * i) / 4; belka(b, F, 'tynk', x - 0.18, x + 0.18, Z + C0, Z + g0, 0, 0.34, B); }
    const p = (a: number, z: number, o: number) => F.P(a, Z + z, o); b.quad('tynk', p(w0, C0, 0), p(w0, C0, -gl), p(w0, g0, -gl), p(w0, g0, 0), SC); b.quad('tynk', p(w1, C0, -gl), p(w1, C0, 0), p(w1, g0, 0), p(w1, g0, -gl), SC); b.quad('beton', p(w0, C0, 0), p(w1, C0, 0), p(w1, C0, -gl), p(w0, C0, -gl), '#a9a69f'); b.quad('tynk', p(w0, g0 - 0.02, -gl), p(w1, g0 - 0.02, -gl), p(w1, g0 - 0.02, 0), p(w0, g0 - 0.02, 0), '#c6c6c1');
    mur(b, F, Z, w0, w1, C0, g0, 'tynk', SC, [], -gl);
    for (let i = 0; i < 4; i++) { const x = w0 + 0.45 + i * 1.2, y = Z + C0 + 0.02; belka(b, F, 'drewnoL', x + 0.015, x + 1.185, y, Z + 5.1, -gl, -gl + 0.08, '#8a4f28'); for (let j = 0; j < 4; j++) belka(b, F, 'drewnoL', x + 0.14, x + 1.06, y + 0.16 + j * 0.96, y + 0.98 + j * 0.96, -gl + 0.08, -gl + 0.115, j % 2 ? '#9a5a2e' : '#93542b'); b.tube('metal', p(x + (i % 2 ? 0.12 : 1.06), 2.1, -gl + 0.17), p(x + (i % 2 ? 0.12 : 1.06), 2.6, -gl + 0.17), 0.02, 0.02, 6, '#d5d2c8'); }
    // Gzyms łączący parter z górnymi bryłami.
    box('tynk', -22.75, -5.7, -10.55, 10.6, g0, g1, B); box('tynk', -5.9, 2, -9, 9.2, g0, g1, B); box('tynk', 1.8, 10.9, -10.4, 10.4, g0, g1, B);
    // Stromy dach nawy: połacie od gzymsu do kalenicy.
    const hw = 7.6, top = 23, tan = (top - g1) / hw, uz = -22.65, uw = 10.6;
    for (const o of [-1, 1]) { cz('blacha', W(uz - 0.25, o * (hw + 0.12), g1 - 0.1), W(uw + 0.25, o * (hw + 0.12), g1 - 0.1), W(uw + 0.25, 0, top + 0.15), W(uz - 0.25, 0, top + 0.15), DA, [0, o * tan, 1]); }
    b.tube('blacha', W(uz - 0.25, 0, top + 0.14), W(uw + 0.25, 0, top + 0.14), 0.12, 0.12, 8, DA);
    // Szczyty: gruba biała rama i krata z rombów równoległych do połaci; w środku trzy szklone romby.
    for (const o of [-1, 1]) {
      const u = o < 0 ? uz : uw, zb = 7.95, k = (top - zb) / tan - 1.75, m = 6, d = (2 * k) / m; tr('tynk', W(u, -hw, g1), W(u, hw, g1), W(u, 0, top), SC, [o, 0, 0]);
      for (const q of [-1, 1]) zebro('tynk', u, o, [q * (hw - 0.55), g1], [0, top - 0.55 * tan], 1.15, 0.4, B); zebro('tynk', u, o, [-hw + 0.35, g1 + 0.42], [hw - 0.35, g1 + 0.42], 0.84, 0.42, B);
      for (const q of [-1, 1]) for (let i = 0; i < m; i++) { const v0 = q * (-k + i * d), t = (k * 2 - i * d) / 2; zebro('tynk', u, o, [v0, zb], [v0 + q * t, zb + t * tan], 0.34, 0.26, B); }
      if (o < 0) for (let i = -1; i <= 1; i++) { const z = zb + 1.5 * d * tan, r = d / 2 - 0.08; cz('szyba', W(u - 0.03, i * d - r, z), W(u - 0.03, i * d, z - r * tan), W(u - 0.03, i * d + r, z), W(u - 0.03, i * d, z + r * tan), '#3f78b8', [-1, 0, 0]); }
      krzyz(u, 0, top - 0.1, 1.55, 0.13, 'beton', '#b5b3ac');
    }
    // Cztery boczne bryły: ściany lekko odchylone, korona opada od narożników ku nawie; białe obramienie.
    for (const o of [1, -1]) for (const [ua, ub, ud, zn, zw] of [[-21.55, -5.9, -22.5, 16.1, 15], [10.1, 2, 10.7, 16.1, 14.7]] as const) {
      const vz = o > 0 ? 10.35 : -10.25, sg = Math.sign(ua - ub), vr = o * (top - zw + 0.1) / tan, vd = o * hw, A = W(ua, vz, zn), D = W(ud, vz, g1), E = W(ub, vz, zw), J = W(ub, vz, g1), A2 = W(ua, vr, zn - 0.75), E2 = W(ub, vr, zw - 0.35), D2 = W(ud, vd, g1), J2 = W(ub, vd, g1);
      cz('tynk', J, D, A, E, SZ, [0, o, 0]); cz('tynk', D, D2, A2, A, SZ, [sg, 0, 0]); cz('tynk', J2, J, E, E2, SZ, [-sg, 0, 0]); cz('blacha', A, E, E2, A2, '#8d9497', [0, 0, 1]);
      const pas = (P0: V3, P1: V3, Q0: V3, Q1: V3, ku: V3, w = 0.42, g = 0.24) => { const L = (x: V3, y: V3, t: number): V3 => [x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t], dl = Math.hypot(...sub(Q0, P0)), dn = Math.hypot(...sub(Q1, P1)), N = W(ku[0], ku[1], 0), O = W(0, 0, 0), wy = (x: V3): V3 => [x[0] + (N[0] - O[0]) * g, x[1], x[2] + (N[2] - O[2]) * g], a1 = L(P0, Q0, w / dl), b1 = L(P1, Q1, w / dn); cz('tynk', wy(P0), wy(P1), wy(b1), wy(a1), B, ku); const kr = sub(P0, a1); cz('tynk', P0, P1, wy(P1), wy(P0), B, [kr[0] * c - kr[2] * s, -kr[0] * s - kr[2] * c, kr[1]]); cz('tynk', a1, b1, wy(b1), wy(a1), B, [-kr[0] * c + kr[2] * s, kr[0] * s + kr[2] * c, -kr[1]]); };
      pas(D, A, J, E, [0, o, 0], 0.5); pas(J, E, D, A, [0, o, 0], 0.6); pas(A, E, D, J, [0, o, 0], 0.38); pas(D, A, D2, A2, [sg, 0, 0], 0.5); pas(A, A2, D, D2, [sg, 0, 0], 0.38);
    }
    // Środkowa, cofnięta ściana z wielką betonową kratą okienną (północ i południe).
    for (const o of [1, -1]) {
      const v = o > 0 ? 8.75 : -8.55, S = o > 0 ? sc(2, v, -5.9, v) : sc(-5.9, v, 2, v), a0 = 1.35, a1 = 6.55, z0 = 7.1, z1 = 12.9, dx = (a1 - a0) / 4, dz = (z1 - z0) / 4;
      mur(b, S, Z, 0, S.L, g1, 15.6, 'tynk', SC, [{ x: (a0 + a1) / 2, w: a1 - a0, z: z0, h: z1 - z0, rama: '#e8e9e6', n: 4, m: 4, d: 0.32, szklo: '#8fb2dc' }]); belka(b, S, 'tynk', 0, S.L, Z + 14.05, Z + 14.12, 0, 0.05, SZ); belka(b, S, 'tynk', -0.02, S.L + 0.02, Z + 15.5, Z + 15.72, -0.05, 0.12, B);
      const bl = (x0: number, y0: number, x1: number, y1: number) => { const L = Math.hypot(x1 - x0, y1 - y0), nx = (-(y1 - y0) / L) * 0.09, ny = ((x1 - x0) / L) * 0.09, q = (x: number, y: number, e: number) => S.P(x, Z + y, e), O0 = -0.27, O1 = -0.12; b.quad('tynk', q(x0 - nx, y0 - ny, O1), q(x1 - nx, y1 - ny, O1), q(x1 + nx, y1 + ny, O1), q(x0 + nx, y0 + ny, O1), '#eceeec'); b.quad('tynk', q(x0 + nx, y0 + ny, O1), q(x1 + nx, y1 + ny, O1), q(x1 + nx, y1 + ny, O0), q(x0 + nx, y0 + ny, O0), '#eceeec'); b.quad('tynk', q(x0 - nx, y0 - ny, O0), q(x1 - nx, y1 - ny, O0), q(x1 - nx, y1 - ny, O1), q(x0 - nx, y0 - ny, O1), '#eceeec'); };
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = a0 + i * dx, y = z0 + j * dz; bl(x + 0.08, y + (j % 2 ? 0 : dz), x + dx / 2, y + (j % 2 ? dz : 0)); bl(x + dx / 2, y + (j % 2 ? dz : 0), x + dx - 0.08, y + (j % 2 ? 0 : dz)); }
      const vr = o * (top - 15.6) / tan; cz('blacha', W(-5.9, v, 15.6), W(2, v, 15.6), W(2, vr, 15.6), W(-5.9, vr, 15.6), '#8d9497', [0, 0, 1]);
    }
    // Zielona wieżyczka na kalenicy: trzon, rozchylona głowica z galerią i antenami, iglica, krzyż.
    const T = '#6d9183', TC = '#44605a', ut = -2, w = (z0: number, z1: number, r0: number, r1: number, k: string, seg = 8) => b.tube('blacha', W(ut, 0, z0), W(ut, 0, z1), r0, r1, seg, k);
    w(20.4, 26, 1.5, 1.05, T); w(26, 27.7, 1.05, 2.35, TC); w(27.7, 28, 2.45, 2.45, T); w(28, 30.1, 1.75, 1.75, '#33443f'); w(30.1, 30.35, 2.3, 2.3, T); w(30.35, 31.3, 2.1, 0.75, T); w(31.3, 37.6, 0.7, 0.05, T); krzyz(ut, 0, 37.4, 2.5, 0.05, 'metal', '#3c4a45');
    for (let i = 0; i < 8; i++) { const t = ((i + 0.5) * Math.PI) / 4, x = Math.cos(t), y = Math.sin(t), P = (r: number, z: number) => W(ut + x * r, y * r, z); b.tube('blacha', P(2.2, 28), P(2.2, 30.1), 0.13, 0.13, 6, T); if (i % 2 === 0) { const q = P(2.62, 28.2); b.box('plastik', q[0], q[1], q[2], 0.16, 1.9, 0.34, h.theta + t, '#aeb6b3', true); b.tube('metal', P(2.35, 28.6), P(2.62, 28.6), 0.03, 0.03, 5, '#6e7a76'); } }
    // Schody na całą szerokość wejścia, poręcze i pochylnia od południa.
    const ps = 9.9, N = 7, zg = Math.min(...[2, 9.9, 17].map((a) => { const q = F.P(a, 0, 4.6); return H(q[0], -q[2]); })) - Z, st = (C0 - zg) / N, kam = '#b3b0a8'; belka(b, F, 'beton', ps - 4.6, ps + 4.6, low, Z + C0, 0, 1.75, kam); for (let i = 1; i < N; i++) belka(b, F, 'beton', ps - 4.6 - i * 0.12, ps + 4.6 + i * 0.12, low, Z + C0 - i * st, 0, 1.75 + i * 0.36, i % 2 ? '#aaa79f' : kam);
    for (const a of [ps - 2.7, ps + 2.7]) porecz([0, 3, 6].map((i) => p(a, C0 - i * st, 1.6 + i * 0.36)), '#c3c6c7');
    { const a0 = ps + 4.6, a1 = F.L + 0.4, q = (a: number, o: number, z: number) => p(a, z, o), zk = zg + 0.05; b.quad('beton', q(a0, 1.7, C0), q(a1, 1.7, zk + 0.35), q(a1, 0.3, zk + 0.35), q(a0, 0.3, C0), '#a9a69f'); b.quad('cokol', q(a0, 1.7, dol), q(a1, 1.7, dol), q(a1, 1.7, zk + 0.35), q(a0, 1.7, C0), CO); b.quad('cokol', q(a1, 1.7, dol), q(a1, 0.3, dol), q(a1, 0.3, zk + 0.35), q(a1, 1.7, zk + 0.35), CO); porecz([0, 0.5, 1].map((t) => q(a0 + (a1 - a0) * t, 1.6, C0 + (zk + 0.35 - C0) * t)), '#c3c6c7'); }
    // Gablota przy bramie: mały domek ze stromym brązowym dachem.
    gablota(b, H, col); dzwonnica(b, H, col); return;
  }

  // Czarnochowice: kremowa nawa, niższa kruchta, wieża w narożniku od skrzyżowania.
  const K = '#ece0c4', RO = '#c99a92', DC = '#b5423a', SZA = '#c9c3b4', okap = 6.4, tan = 0.57, A = R[6]!, Bk = R[7]!, D = R[8]!, S = lico(A, Bk), E = lico(Bk, D), hS = 5.45, top = okap + hS * tan;
  Z = (H(A[0], A[1]) + H(Bk[0], Bk[1])) / 2 + 0.12; const dol = low - Z, P = (a: number, z: number, g: number) => S.P(a, Z + z, -g), LE = E.L, kn = okap + hS * tan - (LE - hS) * tan;
  const pion = (m: string, X: V3, Y: V3, V: V3, Q: V3, k: string, ref: V3) => { const e = sub(Y, X), f = sub(V, X), N = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], d = sub(X, ref); if (N[0]! * d[0] + N[1]! * d[1] + N[2]! * d[2] > 0) b.quad(m, X, Y, V, Q, k); else b.quad(m, Y, X, Q, V, k); };
  const srodek = P(14, 3, 6);
  /** Łuk odcinkowy: różowa opaska nad otworem i wypełnienie naroży. */
  const luk = (L: Lico, x: number, w: number, z: number, f: number, gr: number, k: string, o = 0.05) => { const n = 10, y = (t: number) => z + f * (1 - (2 * t - 1) ** 2); for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, a0 = x - w / 2 + w * t0, a1 = x - w / 2 + w * t1; b.quad('tynk', L.P(a0, Z + y(t0), o), L.P(a1, Z + y(t1), o), L.P(a1, Z + y(t1) + gr, o), L.P(a0, Z + y(t0) + gr, o), k); b.quad('tynk', L.P(a0, Z + y(t0) + gr, o), L.P(a1, Z + y(t1) + gr, o), L.P(a1, Z + y(t1) + gr, 0), L.P(a0, Z + y(t0) + gr, 0), k); b.quad('tynk', L.P(a0, Z + y(t0), -0.1), L.P(a1, Z + y(t1), -0.1), L.P(a1, Z + y(t1), o), L.P(a0, Z + y(t0), o), k); } };
  const witraz = (L: Lico, x: number, w: number, z: number, wys: number) => { luk(L, x, w, z + wys - 0.32, 0.3, 0.2, RO); for (let i = 0; i < 10; i++) { const y = (t: number) => z + wys - 0.32 + 0.3 * (1 - (2 * t - 1) ** 2), q = (t: number, v: number) => L.P(x - w / 2 + w * t, Z + v, -0.1); b.quad('tynk', q(i / 10, y(i / 10)), q((i + 1) / 10, y((i + 1) / 10)), q((i + 1) / 10, z + wys), q(i / 10, z + wys), RO); } for (const q of [-1, 1]) belka(b, L, 'tynk', x + (q * w) / 2 - (q < 0 ? 0.2 : 0), x + (q * w) / 2 + (q < 0 ? 0 : 0.2), Z + z, Z + z + wys - 0.32, 0, 0.05, RO); belka(b, L, 'tynk', x - w / 2 - 0.25, x + w / 2 + 0.25, Z + z - 0.14, Z + z, 0, 0.09, RO); };
  const oculus = (L: Lico, x: number, z: number, r: number) => { const n = 24, e = (t: number, q: number, o: number) => L.P(x + Math.cos(t) * q, Z + z + Math.sin(t) * q, o); for (let i = 0; i < n; i++) { const t0 = (i * 2 * Math.PI) / n, t1 = ((i + 1) * 2 * Math.PI) / n; b.tri('szyba', L.P(x, Z + z, 0.02), e(t0, r, 0.02), e(t1, r, 0.02), [0, 0], [0.5, 0], [0.5, 0.5], '#9db3b8'); b.quad('tynk', e(t0, r, 0.07), e(t0, r + 0.12, 0.07), e(t1, r + 0.12, 0.07), e(t1, r, 0.07), SZA); b.quad('tynk', e(t0, r + 0.12, 0.07), e(t0, r + 0.12, 0), e(t1, r + 0.12, 0), e(t1, r + 0.12, 0.07), SZA); } for (const t of [0, Math.PI / 2]) b.tube('metal', e(t, r, 0.05), e(t + Math.PI, r, 0.05), 0.018, 0.018, 5, '#6b6a62'); };
  // Południe: dwie pary okien, lunety, okrągłe okienka, gzyms z ceglanym ząbkowaniem i boczny ganek.
  const okna = [8.2, 11.9, 18.9, 22.6], pas = (L: Lico, a0: number, a1: number, z: number) => { belka(b, L, 'tynk', a0, a1, Z + z - 0.62, Z + z - 0.5, 0, 0.07, SZA); belka(b, L, 'tynk', a0, a1, Z + z - 0.5, Z + z - 0.34, 0, 0.13, '#c2b18c'); if (b.fine) for (let x = a0 + 0.1; x < a1 - 0.15; x += 0.28) belka(b, L, 'tynk', x, x + 0.13, Z + z - 0.34, Z + z - 0.2, 0, 0.17, '#b3a27e'); belka(b, L, 'tynk', a0, a1, Z + z - 0.2, Z + z, 0, 0.24, SZA); };
  mur(b, S, Z, 0, S.L, dol, okap, 'tynk', K, [...okna.map((x): Otw => ({ x, w: 1.7, z: 1.15, h: 2.75, rama: '#5b4426', n: 3, m: 4, d: 0.18, szklo: '#d8a94c' })), { x: 15.4, w: 1.4, z: 0.3, h: 2.35, pelne: '#a8733c', n: 2, d: 0.2 }]);
  for (const x of okna) { witraz(S, x, 1.7, 1.15, 2.75); luk(S, x, 2.2, 4.32, 0, 0.1, RO, 0.06); luk(S, x, 2.2, 4.4, 0.62, 0.14, RO, 0.06); const m = 10; for (let i = 0; i < m; i++) { const y = (t: number) => 4.4 + 0.64 * (1 - (2 * t - 1) ** 2), t0 = i / m, t1 = (i + 1) / m; b.quad('tynk', S.P(x - 1.1 + 2.2 * t0, Z + 4.4, 0.03), S.P(x - 1.1 + 2.2 * t1, Z + 4.4, 0.03), S.P(x - 1.1 + 2.2 * t1, Z + y(t1), 0.03), S.P(x - 1.1 + 2.2 * t0, Z + y(t0), 0.03), '#dbb5ab'); } }
  for (const x of [4.6, 15.4, 26.2]) oculus(S, x, 4.95, 0.42); belka(b, S, 'tynk', 3.5, S.L, Z + 4.14, Z + 4.24, 0, 0.07, SZA); belka(b, S, 'cokol', 0, S.L, low, Z + 0.42, 0, 0.06, '#b9837a'); pas(S, 3.4, S.L + 0.05, okap); for (const x of [3.65, 13.4, 27.45]) b.tube('metal', P(x, 0, -0.2), P(x, okap - 0.1, -0.2), 0.05, 0.05, 8, '#6d4a40');
  { const x0 = 14.3, x1 = 16.5, g = 1.5, z0 = 2.95, zt = 3.75; for (const x of [x0, x1]) { b.tube('tynk', P(x, dol, -g + 0.12), P(x, z0, -g + 0.12), 0.11, 0.11, 10, '#efe6d2'); } for (const o of [-1, 1]) { const u = 15.4 + o * 1.4, a = P(u, z0 - 0.12, -g - 0.15), e = P(15.4, zt, -g - 0.15), f = P(15.4, zt, 0), k = P(u, z0 - 0.12, 0); b.quad('dachowka', ...(o < 0 ? [a, e, f, k] as const : [e, a, k, f] as const), DC); b.quad('drewnoL', ...(o < 0 ? [e, a, k, f] as const : [a, e, f, k] as const).map((q): V3 => [q[0], q[1] - 0.07, q[2]]) as [V3, V3, V3, V3], '#8a5a34'); } b.tri('tynk', P(x0, z0, -g), P(x1, z0, -g), P(15.4, zt - 0.1, -g), [0, 0], [2.2, 0], [1.1, 0.7], '#efe6d2'); belka(b, S, 'beton', x0 - 0.3, x1 + 0.3, low, Z + 0.3, 0, g + 0.1, '#b7b1a5'); belka(b, S, 'beton', x0 - 0.3, x1 + 0.3, low, Z + 0.15, 0, g + 0.45, '#aca699'); }
  // Wschód: niesymetryczny szczyt (północna połać schodzi niżej) i niska przybudówka z daszkiem.
  const zg = (g: number) => top - Math.abs(g - hS) * tan, sciana = (a: number, g0: number, g1: number, ku: number) => { for (const [x, y] of g0 < hS && g1 > hS ? [[g0, hS], [hS, g1]] : [[g0, g1]]) pion('tynk', P(a, dol, x!), P(a, dol, y!), P(a, zg(y!), y!), P(a, zg(x!), x!), K, P(a - ku, 3, 6)); };
  sciana(S.L, 0, LE, 1);
  { const g0 = 0.75, g1 = LE - 0.6, w = 2.5, z0 = 3.6, z1 = 4.75, X = (a: number, z: number, g: number) => P(S.L + a, z, g), q = lico(G2(X(0, 0, g0)), G2(X(w, 0, g0))), e = lico(G2(X(w, 0, g0)), G2(X(w, 0, g1))); mur(b, q, Z, 0, w, dol, z0 - 0.1, 'tynk', K, [{ x: 1.2, w: 1.1, z: 0.25, h: 2.3, pelne: '#6d4a30', n: 1 }]); b.tri('tynk', X(0, z0 - 0.1, g0), X(w, z0 - 0.1, g0), X(0, z1, g0), [0, 0], [w, 0], [0, 1.1], K); mur(b, e, Z, 0, e.L, dol, z0, 'tynk', K, [2.4, 6.4, 10.4].map((x): Otw => ({ x, w: 1, z: 1.3, h: 1.2, rama: '#6d4a30', n: 2 }))); pion('tynk', X(0, dol, g1), X(w, dol, g1), X(w, z0, g1), X(0, z1, g1), K, srodek); pion('dachowka', X(0, z1, g0 - 0.3), X(0, z1, g1 + 0.3), X(w + 0.4, z0 - 0.15, g1 + 0.3), X(w + 0.4, z0 - 0.15, g0 - 0.3), DC, X(0, -40, 6)); b.tube('metal', X(w + 0.45, z0 - 0.2, g0 - 0.3), X(w + 0.45, z0 - 0.2, g1 + 0.3), 0.06, 0.06, 7, '#6d4a40'); col.line([G2(X(w / 2, 0, g0 + w / 2)), G2(X(w / 2, 0, g1 - w / 2))], w / 2); }
  function G2(q: V3): Pt { return [q[0], -q[2]]; }
  // Północ i zachód; kruchta ma niższy dach, nad nim widać szczyt nawy.
  const ak = 3.1, Lz = Math.hypot(R[2]![0] - A[0], R[2]![1] - A[1]), F = lico(R[2]!, A), Nn = lico(P2(S.L, LE), P2(ak, LE)); function P2(a: number, g: number): Pt { return G2(P(a, 0, g)); }
  mur(b, Nn, Z, 0, Nn.L, dol, kn, 'tynk', K, [3, 7, 11, 15, 19].map((x): Otw => ({ x, w: 1.5, z: 1.15, h: 2.1, rama: '#5b4426', n: 3, m: 3, d: 0.18, szklo: '#d8a94c' }))); belka(b, Nn, 'cokol', 0, Nn.L, low, Z + 0.42, 0, 0.06, '#b9837a'); sciana(ak, 0, LE, -1);
  const ob = 0.75, zk = (g: number) => zg(g) - ob;
  { const N = lico(P2(ak, Lz), P2(0, Lz)); mur(b, N, Z, 0, N.L, dol, zk(Lz), 'tynk', K); }
  // Front kruchty: szeroki portal pod daszkiem, nad nim okno chóru, szczyt z różowym gzymsem.
  const f = (a: number, z: number, o = 0) => F.P(a, Z + z, o), xf = Lz - hS, wt = 3.3, zn = zk(Lz) - 0.02;
  mur(b, F, Z, 0, Lz, dol, zn, 'tynk', K, [{ x: xf - 0.2, w: 2.9, z: 0.85, h: 2.95, d: 0.9 as number, pelne: '#6a3f26', n: 4, m: 2 }]); { const L = zn, x = [0, xf, Lz], o1 = 2.3, o2 = 1, zp = 5.2, w = 2.1; const y = (a: number) => zk(Lz - a); const kol = [x[0]!, xf - 0.2 - w / 2, xf - 0.2 + w / 2, Lz]; const pole = (a0: number, a1: number, z0: (a: number) => number) => { for (const [u, v] of a0 < xf && a1 > xf ? [[a0, xf], [xf, a1]] : [[a0, a1]]) b.quad('tynk', f(u!, z0(u!)), f(v!, z0(v!)), f(v!, y(v!)), f(u!, y(u!)), K); }; void o1; void o2; pole(kol[0]!, kol[1]!, () => L); pole(kol[2]!, kol[3]!, () => L); const z2 = zp + 1.65; mur(b, F, Z, kol[1]!, kol[2]!, L, z2, 'tynk', K, [{ x: xf - 0.2, w, z: zp, h: 1.65, rama: '#7a3d2a', n: 3, m: 2, d: 0.2, szklo: '#8a5f45' }]); pole(kol[1]!, kol[2]!, () => z2); luk(F, xf - 0.2, w + 0.2, z2 - 0.05, 0.3, 0.14, RO); }
  for (const q of [-1, 1]) belka(b, F, 'tynk', xf - 0.2 + q * 1.75 - 0.22, xf - 0.2 + q * 1.75 + 0.22, Z + 0.85, Z + 4, 0, 0.6, '#efe6d2'); belka(b, F, 'tynk', xf - 2.35, xf + 1.95, Z + 4, Z + 4.35, 0, 0.75, RO); b.quad('dachowka', f(xf - 2.5, 4.35, 0.95), f(xf + 2.1, 4.35, 0.95), f(xf + 2.1, 4.85, 0), f(xf - 2.5, 4.85, 0), DC); belka(b, F, 'cokol', 0, Lz, low, Z + 0.42, 0, 0.06, '#b9837a');
  for (let i = 0; i < 6; i++) belka(b, F, 'beton', xf - 3 - i * 0.1, xf + 2.5 + i * 0.1, low, Z + 0.85 - i * 0.15, 0, 1.5 + i * 0.34, i % 2 ? '#b0aa9e' : '#bab4a8'); for (const a of [xf - 2.9, xf + 2.4]) porecz([0, 2.5, 5].map((i) => f(a, 0.85 - i * 0.15, 1.35 + i * 0.34)), '#4a4d4e');
  // Połacie: nawa i kruchta z tej samej czerwonej blachodachówki.
  const polac = (a0: number, a1: number, gN: number, d: number, e0: number) => { for (const [g, o] of [[-e0, 1], [gN + 0.4, -1]] as const) { const y = zg(g) - d + 0.12, t = top - d + 0.12; pion('dachowka', P(a0, y, g), P(a1, y, g), P(a1, t, hS), P(a0, t, hS), DC, P(a0, -60, hS)); pion('drewnoL', P(a0, y - 0.12, g), P(a1, y - 0.12, g), P(a1, t - 0.12, hS), P(a0, t - 0.12, hS), '#8a7560', P(a0, 90, hS)); pion('plastik', P(a0, y - 0.14, g), P(a1, y - 0.14, g), P(a1, y, g), P(a0, y, g), '#7a3a32', P(a0, y, hS)); for (const [a, q] of [[a0, 1], [a1, -1]] as const) pion('plastik', P(a, y - 0.16, g), P(a, t - 0.16, hS), P(a, t + 0.03, hS), P(a, y + 0.03, g), '#8f2f2a', P(a + q, y, g)); b.tube('metal', P(a0, y - 0.05, g - 0.06 * o), P(a1, y - 0.05, g - 0.06 * o), 0.065, 0.065, 7, '#6d4a40'); } b.tube('gasior', P(a0, top - d + 0.14, hS), P(a1, top - d + 0.14, hS), 0.1, 0.1, 8, DC); };
  polac(ak - 0.25, S.L + 0.3, LE, 0, 0.32); polac(-0.2, ak, Lz, ob, -wt);
  // Wieża 3,3 m, wysokie okna z łukiem, niski dach namiotowy i krzyż.
  const ht = 14.2, wz = [lico(P2(0, wt), P2(0, 0)), lico(P2(0, 0), P2(wt, 0)), lico(P2(wt, 0), P2(wt, wt)), lico(P2(wt, wt), P2(0, wt))];
  wz.forEach((L, i) => { const o = 0.06, t: Otw[] = [{ x: wt / 2, w: 0.8, z: 10.4, h: 2.15, rama: '#5b6460', n: 1, m: 3, d: 0.25 }]; if (i === 0) t.push({ x: wt / 2, w: 0.6, z: 6.6, h: 0.65, rama: '#5b4426', n: 1 }); if (i === 1) t.push({ x: 1.1, w: 0.55, z: 2.7, h: 0.75, rama: '#5b4426', n: 1 }); mur(b, L, Z, -o, wt + o, i < 2 ? dol : 5, ht, 'tynk', '#e9e1cd', t, o); luk(L, wt / 2, 0.8, 12.25, 0.3, 0.34, '#e9e1cd', o + 0.012); belka(b, L, 'tynk', -0.16, wt + 0.16, Z + ht - 0.2, Z + ht, 0, 0.2, SZA); if (i < 2) belka(b, L, 'cokol', -0.1, wt + 0.1, low, Z + 0.42, 0, 0.12, '#b9837a'); });
  { const e = 0.42, q = [[-e, -e], [wt + e, -e], [wt + e, wt + e], [-e, wt + e]].map(([a, g]) => P(a!, ht, g!)), t = P(wt / 2, ht + 1.95, wt / 2); q.forEach((x, i) => { const y = q[(i + 1) % 4]!, L = Math.hypot(...sub(y, x)); b.tri('dachowka', x, y, t, [0, 0], [L, 0], [L / 2, 2.8], DC); b.quad('plastik', [x[0], x[1] - 0.16, x[2]], [y[0], y[1] - 0.16, y[2]], y, x, '#7a3a32'); b.tube('gasior', x, t, 0.07, 0.07, 6, DC); }); b.quad('drewnoL', q[3]!, q[2]!, q[1]!, q[0]!, '#8a7560'); const w = (a: number, z: number) => P(wt / 2, z, wt / 2 + a); b.kula('metal', w(0, ht + 2.05), [0.16, 0.16, 0.16], '#5a4a30'); b.tube('metal', w(0, ht + 1.9), w(0, ht + 4), 0.045, 0.04, 8, '#4a3a26'); b.tube('metal', w(-0.55, ht + 3.35), w(0.55, ht + 3.35), 0.04, 0.04, 8, '#4a3a26'); }
}

/** Dzwonnica na czterech pochyłych nogach, w rogu działki za parkingiem. */
function dzwonnica(b: MeshBuilder, H: HeightFn, col: Colliders) {
  const x = 1229.5, y = 255.5, t = 0.3226, Z = H(x, y), P = (u: number, v: number, z: number): V3 => [x + u * Math.cos(t) - v * Math.sin(t), Z + z, -(y + u * Math.sin(t) + v * Math.cos(t))], D = '#4a3a30', M = '#a9b0b3', q = [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const, r = (z: number) => 1.75 - z * 0.06;
  for (const [a, e] of q) { b.tube('drewnoL', P(a * r(0), e * r(0), -0.3), P(a * r(10), e * r(10), 10), 0.14, 0.12, 8, D); const w = P(a * r(0), e * r(0), 0); col.circle([w[0], -w[2]], 0.16); }
  for (let i = 0; i < 4; i++) { const [a, e] = q[i]!, [c, g] = q[(i + 1) % 4]!; for (const z of [3.2, 6.4, 8.2, 9.9]) b.tube('drewnoL', P(a * r(z), e * r(z), z), P(c * r(z), g * r(z), z), 0.08, 0.08, 6, D); for (const [z0, z1] of [[0.4, 3.2], [3.2, 6.4]] as const) { b.tube('drewnoL', P(a * r(z0), e * r(z0), z0), P(c * r(z1), g * r(z1), z1), 0.05, 0.05, 6, D); b.tube('drewnoL', P(c * r(z0), g * r(z0), z0), P(a * r(z1), e * r(z1), z1), 0.05, 0.05, 6, D); } }
  b.tube('metal', P(0, 0, 8), P(0, 0, 8.75), 0.42, 0.2, 16, '#6b5a32'); b.tube('metal', P(0, 0, 8.75), P(0, 0, 9.9), 0.04, 0.04, 6, D);
  for (const s of [-1, 1]) { const A = P(-1.9, s * 1.85, 9.9), B = P(1.9, s * 1.85, 9.9), C = P(1.9, 0, 13), E = P(-1.9, 0, 13); if (s < 0) { b.quad('blacha', A, B, C, E, M); b.quad('drewnoL', B, A, E, C, D); } else { b.quad('blacha', B, A, E, C, M); b.quad('drewnoL', A, B, C, E, D); } const o = s * 1.85, l = P(o, -1.8, 9.95), k = P(o, 1.8, 9.95), g = P(o, 0, 12.9); if (s > 0) { b.tri('blacha', l, k, g, [0, 0], [3.6, 0], [1.8, 3], M); b.tri('drewnoL', k, l, g, [0, 0], [3.6, 0], [1.8, 3], D); } else { b.tri('blacha', k, l, g, [0, 0], [3.6, 0], [1.8, 3], M); b.tri('drewnoL', l, k, g, [0, 0], [3.6, 0], [1.8, 3], D); } }
  b.tube('metal', P(0, 0, 12.9), P(0, 0, 14.1), 0.035, 0.035, 6, '#3a3f40'); b.tube('metal', P(-0.3, 0, 13.75), P(0.3, 0, 13.75), 0.03, 0.03, 6, '#3a3f40');
}
/** Gablota parafialna przy bramie w Strumianach: tynkowany domek, blaszany dach 60°, szyby z ogłoszeniami od strony kościoła. */
function gablota(b: MeshBuilder, H: HeightFn, col: Colliders) {
  const p: Pt[] = [[1182.4, 238.9], [1187.2, 240], [1186.2, 244.2], [1181.4, 243.1]], Z = Math.max(...p.map((q) => H(q[0], q[1]))) + 0.05, S = p.map((q, i) => lico(q, p[(i + 1) % 4]!)), L = S[0]!.L, w = S[1]!.L, he = 2.8, top = 6.2, T = '#b7b5ae', D = '#6f4a36', P = (a: number, z: number, g: number) => S[0]!.P(a, Z + z, -g);
  mur(b, S[0]!, Z, 0, L, -0.6, he, 'tynk', T, [{ x: L / 2, w: L - 0.7, z: 1, h: 1.3, rama: '#d7d8d4', n: 4, m: 1, d: 0.1, szklo: '#dfe6e2' }]); mur(b, S[2]!, Z, 0, L, -0.6, he, 'tynk', T); for (const i of [1, 3]) { mur(b, S[i]!, Z, 0, w, -0.6, he, 'tynk', T); b.tri('tynk', S[i]!.P(0, Z + he), S[i]!.P(w, Z + he), S[i]!.P(w / 2, Z + top), [0, 0], [w, 0], [w / 2, top - he], T); }
  const tan = (top - he) / (w / 2), e = 0.45, zz = he - e * tan; for (const o of [0, 1]) { const g = o ? w + e : -e, a = P(-0.35, zz + 0.08, g), c = P(L + 0.35, zz + 0.08, g), t1 = P(L + 0.35, top + 0.08, w / 2), t0 = P(-0.35, top + 0.08, w / 2), d = (q: V3): V3 => [q[0], q[1] - 0.09, q[2]]; if (o) { b.quad('blacha', c, a, t0, t1, D); b.quad('drewnoL', d(a), d(c), d(t1), d(t0), '#8a7560'); } else { b.quad('blacha', a, c, t1, t0, D); b.quad('drewnoL', d(c), d(a), d(t0), d(t1), '#8a7560'); } }
  b.tube('blacha', P(-0.35, top + 0.1, w / 2), P(L + 0.35, top + 0.1, w / 2), 0.09, 0.09, 7, D); col.poly([...p, p[0]!]);
}
