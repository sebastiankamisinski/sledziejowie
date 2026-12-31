import type { MeshBuilder, V3 } from '../core/mesh';
import type { Pt } from '../osm/projection';
import { belka, lico, type Lico } from './automaty';

/** Części wspólne budynków składanych ręcznie: dachy, łuki, opaski, rynny. G(u, v, z): u wzdłuż lica, v w głąb, z nad poziomem Z. */
export type Rama = (u: number, v: number, z: number) => V3;
export interface Dach { e?: number; g?: number; obr?: string; sciana?: string; mat?: string; th?: number; rynna?: string; szczyty?: [boolean, boolean] }
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export function warsztat(b: MeshBuilder, Z: number, low: number) {
  /** Czy trójkąt ABC patrzy od punktu ref. */
  const od = (A: V3, B: V3, C: V3, ref: V3) => { const e = sub(B, A), f = sub(C, A), d = sub(A, ref); return (e[1] * f[2] - e[2] * f[1]) * d[0] + (e[2] * f[0] - e[0] * f[2]) * d[1] + (e[0] * f[1] - e[1] * f[0]) * d[2] > 0; };
  const q4 = (m: string, A: V3, B: V3, C: V3, D: V3, k: string, ref: V3) => { if (od(A, B, C, ref)) b.quad(m, A, B, C, D, k); else b.quad(m, B, A, D, C, k); };
  const t3 = (m: string, A: V3, B: V3, C: V3, k: string, ref: V3) => { const L = Math.hypot(...sub(B, A)), e = sub(C, A), f = sub(B, A), t = (e[0] * f[0] + e[1] * f[1] + e[2] * f[2]) / L, y = Math.sqrt(Math.max(0, e[0] ** 2 + e[1] ** 2 + e[2] ** 2 - t * t)); if (od(A, B, C, ref)) b.tri(m, A, B, C, [0, 0], [L, 0], [t, y], k); else b.tri(m, B, A, C, [L, 0], [0, 0], [t, y], k); };
  const rama = (S: Lico): Rama => (u, v, z) => S.P(u, Z + z, -v);
  const xy = (p: V3): Pt => [p[0], -p[2]];
  /** Dach dwuspadowy z kalenicą wzdłuż u: okap e, wysunięcie szczytów g. */
  const dwu = (G: Rama, U: [number, number], V: [number, number], zE: number, tan: number, kol: string, o: Dach = {}) => {
    const { e = 0.5, g = 0.4, obr = '#4a3b34', mat = 'blacha', th = 0.13, rynna = obr, szczyty = [true, true] } = o, mid = (V[0] + V[1]) / 2, half = (V[1] - V[0]) / 2, top = zE + half * tan, u0 = U[0] - (szczyty[0] ? g : 0), u1 = U[1] + (szczyty[1] ? g : 0), um = (U[0] + U[1]) / 2, ze = zE - e * tan;
    for (const s of [-1, 1]) { const v = s < 0 ? V[0] - e : V[1] + e, A = (u: number, h: number) => G(u, v, ze + h), T = (u: number, h: number) => G(u, mid, top + h);
      q4(mat, A(u0, th), A(u1, th), T(u1, th), T(u0, th), kol, G(um, mid, -60)); q4('drewnoL', A(u0, 0), A(u1, 0), T(u1, 0), T(u0, 0), '#8a7560', G(um, mid, 90)); q4('plastik', A(u0, -0.02), A(u1, -0.02), A(u1, th), A(u0, th), obr, G(um, mid, ze));
      b.tube('metal', G(u0, v + s * 0.06, ze + 0.05), G(u1, v + s * 0.06, ze + 0.05), 0.062, 0.062, 7, rynna);
      for (const [u, k, c] of [[u0, 1, szczyty[0]], [u1, -1, szczyty[1]]] as const) if (c) { const r = (x: number, h: number) => (x ? T(u, h) : A(u, h)); q4('plastik', r(0, -0.06), r(1, -0.06), r(1, th + 0.03), r(0, th + 0.03), obr, G(u + k, v, ze)); q4('plastik', r(0, -0.06), r(1, -0.06), r(1, th + 0.03), r(0, th + 0.03), obr, G(u - k, v, ze)); } }
    if (mat === 'dachowka') b.tube('gasior', G(u0, mid, top + th), G(u1, mid, top + th), 0.1, 0.1, 8, kol); else b.tube(mat, G(u0, mid, top + th), G(u1, mid, top + th), 0.07, 0.07, 7, kol);
    if (o.sciana) for (const [u, k, c] of [[U[0], 1, szczyty[0]], [U[1], -1, szczyty[1]]] as const) if (c) t3('tynk', G(u, V[0], zE), G(u, V[1], zE), G(u, mid, top), o.sciana, G(u + k, mid, zE));
    return { top, z: (v: number) => top - Math.abs(v - mid) * tan + th };
  };
  /** Dach kopertowy; kalenica wzdłuż dłuższego boku. */
  const kop = (G: Rama, U: [number, number], V: [number, number], zE: number, tan: number, kol: string, o: Dach = {}) => {
    const { e = 0.55, obr = '#4a3b34', mat = 'blacha', th = 0.14, rynna = obr } = o, u0 = U[0] - e, u1 = U[1] + e, v0 = V[0] - e, v1 = V[1] + e, w = u1 - u0, d = v1 - v0, r = Math.min(w, d) / 2, ze = zE - e * tan, top = ze + r * tan, um = (u0 + u1) / 2, vm = (v0 + v1) / 2, P = [G(u0, v0, ze + th), G(u1, v0, ze + th), G(u1, v1, ze + th), G(u0, v1, ze + th)], K = w >= d ? [G(u0 + r, vm, top + th), G(u1 - r, vm, top + th)] : [G(um, v0 + r, top + th), G(um, v1 - r, top + th)], pod = G(um, vm, -60);
    const [a, c] = K as [V3, V3]; if (w >= d) { q4(mat, P[0]!, P[1]!, c, a, kol, pod); q4(mat, P[2]!, P[3]!, a, c, kol, pod); t3(mat, P[1]!, P[2]!, c, kol, pod); t3(mat, P[3]!, P[0]!, a, kol, pod); } else { q4(mat, P[1]!, P[2]!, c, a, kol, pod); q4(mat, P[3]!, P[0]!, a, c, kol, pod); t3(mat, P[0]!, P[1]!, a, kol, pod); t3(mat, P[2]!, P[3]!, c, kol, pod); }
    const gm = mat === 'dachowka' ? 'gasior' : mat, gr = mat === 'dachowka' ? 0.1 : 0.06; b.tube(gm, a, c, gr, gr, 8, kol); for (const [p, t] of w >= d ? [[0, a], [3, a], [1, c], [2, c]] as const : [[0, a], [1, a], [2, c], [3, c]] as const) b.tube(gm, P[p]!, t, gr, gr, 7, kol);
    q4('drewnoL', G(u0, v0, ze), G(u1, v0, ze), G(u1, v1, ze), G(u0, v1, ze), '#8a7560', G(um, vm, 90)); for (let i = 0; i < 4; i++) { const A = P[i]!, B = P[(i + 1) % 4]!, dn = (q: V3): V3 => [q[0], q[1] - th - 0.03, q[2]]; q4('plastik', dn(A), dn(B), B, A, obr, G(um, vm, ze)); b.tube('metal', [A[0], A[1] - 0.09, A[2]], [B[0], B[1] - 0.09, B[2]], 0.06, 0.06, 7, rynna); }
    return { top, z: (v: number) => ze + th + Math.min(v - v0, v1 - v) * tan };
  };
  /** Opaska wokół okna, opcjonalnie z naprzemiennymi bloczkami jak boniowanie. */
  const opaska = (S: Lico, x: number, w: number, z: number, h: number, k: string, g = 0.16, o = 0.05, zab = false) => { const l = x - w / 2, r = x + w / 2; belka(b, S, 'tynk', l - g, r + g, Z + z + h, Z + z + h + g, 0, o, k); belka(b, S, 'tynk', l - g - 0.04, r + g + 0.04, Z + z - 0.12, Z + z, 0, o + 0.05, k); if (!zab) { belka(b, S, 'tynk', l - g, l, Z + z, Z + z + h, 0, o, k); belka(b, S, 'tynk', r, r + g, Z + z, Z + z + h, 0, o, k); return; } const n = Math.max(3, Math.round(h / 0.32)); for (let i = 0; i < n; i++) { const q = i % 2 ? g : g * 1.7, y0 = Z + z + (h * i) / n, y1 = Z + z + (h * (i + 1)) / n; belka(b, S, 'tynk', l - q, l, y0, y1, 0, o, k); belka(b, S, 'tynk', r, r + q, y0, y1, 0, o, k); } };
  /** Okno albo drzwi nałożone na ścianę (szczyty, facjatki): rama wystaje 6 cm. */
  const naklad = (S: Lico, x: number, w: number, z: number, h: number, n: number, m: number, k: string, szklo = '#ffffff', o = 0) => { const l = x - w / 2, r = x + w / 2, f = 0.07, P = (a: number, y: number) => S.P(a, Z + y, o + 0.025); b.quad('szyba', P(l, z), P(r, z), P(r, z + h), P(l, z + h), szklo); const s = (a: number, c: number, y0: number, y1: number) => belka(b, S, 'plastik', a, c, Z + y0, Z + y1, o, o + 0.06, k); s(l - f, r + f, z - f, z); s(l - f, r + f, z + h, z + h + f); s(l - f, l, z, z + h); s(r, r + f, z, z + h); for (let i = 1; i < n; i++) s(l + (w * i) / n - 0.035, l + (w * i) / n + 0.035, z, z + h); for (let j = 1; j < m; j++) s(l, r, z + (h * j) / m - 0.025, z + (h * j) / m + 0.025); };
  /** Okno zamknięte półkolem, z opaską i szprosami. */
  const lukowe = (S: Lico, x: number, w: number, z: number, h: number, ram: string, ops: string, szklo = '#b9c4c0', g = 0.16, o = 0.07) => {
    const r = w / 2, sp = z + h - r, n = 14, P = (a: number, y: number, u: number) => S.P(x + a, Z + y, u), e = (t: number, q: number, u: number) => P(Math.cos(t) * q, sp + Math.sin(t) * q, u);
    b.quad('szyba', P(-r, z, 0.02), P(r, z, 0.02), P(r, sp, 0.02), P(-r, sp, 0.02), szklo);
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI, c = ((i + 1) / n) * Math.PI; b.tri('szyba', P(0, sp, 0.02), e(a, r, 0.02), e(c, r, 0.02), [0, 0], [0.5, 0], [0.5, 0.5], szklo); b.quad('tynk', e(a, r, o), e(a, r + g, o), e(c, r + g, o), e(c, r, o), ops); b.quad('tynk', e(a, r + g, o), e(a, r + g, 0), e(c, r + g, 0), e(c, r + g, o), ops); b.quad('tynk', e(a, r, 0.02), e(a, r, o), e(c, r, o), e(c, r, 0.02), ops); }
    for (const s of [-1, 1]) belka(b, S, 'tynk', x + (s < 0 ? -r - g : r), x + (s < 0 ? -r : r + g), Z + z, Z + sp, 0, o, ops); belka(b, S, 'tynk', x - r - g - 0.05, x + r + g + 0.05, Z + z - 0.13, Z + z, 0, o + 0.05, ops);
    belka(b, S, 'plastik', x - 0.03, x + 0.03, Z + z, Z + sp + r, 0.02, 0.05, ram); for (const s of [-1, 1]) belka(b, S, 'plastik', x + s * (r - 0.03) - 0.03, x + s * (r - 0.03) + 0.03, Z + z, Z + sp, 0.02, 0.055, ram); for (const y of [z + 0.03, z + (sp - z) / 2, sp]) belka(b, S, 'plastik', x - r, x + r, Z + y - 0.03, Z + y + 0.03, 0.02, 0.05, ram);
  };
  const cokol = (S: Lico, a0: number, a1: number, z: number, k: string, m = 'cokol', o = 0.06) => belka(b, S, m, a0, a1, low, Z + z, 0, o, k);
  const rura = (S: Lico, a: number, z: number, k: string) => { b.tube('metal', S.P(a, Z + 0.1, 0.09), S.P(a, Z + z, 0.09), 0.05, 0.05, 8, k); for (const y of [0.6, z * 0.6]) belka(b, S, 'metal', a - 0.07, a + 0.07, Z + y, Z + y + 0.04, 0, 0.12, k); };
  const komin = (G: Rama, rot: number, u: number, v: number, z0: number, z1: number, k: string, m = 'klinkier', w = 0.55) => { const p = G(u, v, z0); b.box(m, p[0], p[1], p[2], w, z1 - z0, w, rot, k); b.box('beton', p[0], p[1] + z1 - z0, p[2], w + 0.14, 0.08, w + 0.14, rot, '#8d8a84'); b.tube('metal', [p[0], p[1] + z1 - z0, p[2]], [p[0], p[1] + z1 - z0 + 0.22, p[2]], 0.09, 0.09, 8, '#5a5c5e'); };
  const klima = (S: Lico, x: number, z: number) => { belka(b, S, 'plastik', x - 0.42, x + 0.42, Z + z, Z + z + 0.58, 0.08, 0.38, '#e7e8e6'); b.tube('plastik', S.P(x - 0.1, Z + z + 0.29, 0.37), S.P(x - 0.1, Z + z + 0.29, 0.395), 0.23, 0.23, 18, '#3a3d3f'); };
  /** Balustrada: słupki, poręcz i pionowe pręty między punktami l. */
  const barierka = (l: V3[], k: string, h = 1, co = 0.13) => { for (let i = 0; i < l.length; i++) { const p = l[i]!, q = l[i + 1]; b.tube('metal', p, [p[0], p[1] + h, p[2]], 0.025, 0.025, 7, k); if (!q) continue; for (const y of [0.08, h]) b.tube('metal', [p[0], p[1] + y, p[2]], [q[0], q[1] + y, q[2]], 0.022, 0.022, 7, k); const L = Math.hypot(q[0] - p[0], q[2] - p[2]), n = b.fine ? Math.round(L / co) : Math.round(L / (co * 2)); for (let j = 1; j < n; j++) { const t = j / n, c: V3 = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]; b.tube('metal', [c[0], c[1] + 0.08, c[2]], [c[0], c[1] + h, c[2]], 0.009, 0.009, 4, k, false); } } };
  const krzyz = (p: V3, d: Pt, r: number, k: string, g = 0.035) => { b.tube('metal', p, [p[0], p[1] + r, p[2]], g, g, 7, k); b.tube('metal', [p[0] - d[0] * r * 0.28, p[1] + r * 0.68, p[2] + d[1] * r * 0.28], [p[0] + d[0] * r * 0.28, p[1] + r * 0.68, p[2] - d[1] * r * 0.28], g, g, 7, k); };
  /** Schody przed licem: n stopni od wysokości z do gruntu. */
  const schody = (S: Lico, a0: number, a1: number, z: number, n: number, o0: number, gl: number, k: string, m = 'beton') => { for (let i = 0; i < n; i++) belka(b, S, m, a0, a1, low, Z + z * (1 - i / n), 0, o0 + i * gl, k); };
  const plaski = (G: Rama, U: [number, number], V: [number, number], z: number, k: string, m = 'blacha') => q4(m, G(U[0], V[0], z), G(U[1], V[0], z), G(U[1], V[1], z), G(U[0], V[1], z), k, G(U[0], V[0], z - 50));
  return { q4, t3, rama, xy, dwu, kop, opaska, naklad, lukowe, cokol, rura, komin, klima, barierka, krzyz, schody, plaski, lico };
}
