import type { Atlas } from '../core/atlas';
import type { MeshBuilder, V3 } from '../core/mesh';
import type { Pt } from '../osm/projection';
import type { House } from './buildings';
import type { Colliders } from './collide';
import type { HeightFn } from './terrain';

/** Biedronka: bryła wg obrysu OSM, dach i PV z ortofotomapy, elewacja wg zdjęć z ulicy (kwiecień 2026). */
export function buildBiedronka(h: House, b: MeshBuilder, H: HeightFn, atlas: Atlas, col: Colliders) {
  const near = (x: number, y: number) => h.ring.reduce((m, p) => (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(m[0] - x, m[1] - y) ? p : m));
  // Układ: u wzdłuż ściany południowej (od rogu przy skrzyżowaniu), v w głąb budynku.
  const O = near(-48.5, 306), E = near(-24, 312), L = Math.hypot(E[0] - O[0], E[1] - O[1]), U: Pt = [(E[0] - O[0]) / L, (E[1] - O[1]) / L], N: Pt = [-U[1], U[0]];
  const xy = (u: number, v: number): Pt => [O[0] + U[0] * u + N[0] * v, O[1] + U[1] * u + N[1] * v], g0 = Math.max(H(...(xy(4, -1) as [number, number])), H(...(xy(20, -1) as [number, number]))) + 0.06;
  const W = (u: number, v: number, z: number): V3 => { const p = xy(u, v); return [p[0], g0 + z, -p[1]]; }, rot = Math.atan2(U[1], U[0]);
  const loc = (p: Pt): Pt => [(p[0] - O[0]) * U[0] + (p[1] - O[1]) * U[1], (p[0] - O[0]) * N[0] + (p[1] - O[1]) * N[1]];
  const back = loc(near(-53, 327))[1], wing = loc(near(-8.3, 328)), wb = loc(near(-10.2, 336)), v1 = loc(near(-26.5, 323.8))[1], D = back, X = wing[0];
  const WHITE = '#efede6', GREY = '#c9c8c4', DARK = '#3c4043', LIME = '#b4c71c', ROOF = '#383c40', TRIM = '#2c2f32';
  b.at(-36, -318);
  const bx = (m: string, u: number, v: number, z: number, w: number, hh: number, d: number, c: string) => { const p = W(u, v, z); b.box(m, p[0], p[1], p[2], w, hh, d, rot, c, true); };

  interface Op { a: number; b: number; z0: number; z1: number }
  /** Ściana od (u0,v0) do (u1,v1) z otworami; strona zewnętrzna po prawej od kierunku. */
  const wall = (p: Pt, q: Pt, top: number, c: string, plinth: string, ops: Op[] = []) => {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]), d: Pt = [(q[0] - p[0]) / len, (q[1] - p[1]) / len], P = (a: number, z: number, o = 0): V3 => W(p[0] + d[0] * a + d[1] * o, p[1] + d[1] * a - d[0] * o, z);
    const as = [...new Set([0, len, ...ops.flatMap((o) => [o.a, o.b])])].sort((x, y) => x - y), zs = [...new Set([0.45, top, ...ops.flatMap((o) => [Math.max(0.45, o.z0), o.z1])])].sort((x, y) => x - y);
    for (let i = 1; i < as.length; i++) { const m = (as[i - 1]! + as[i]!) / 2; if (!ops.some((o) => m > o.a && m < o.b && o.z0 < 0.4)) { b.quad('cokol', P(as[i - 1]!, -0.8, 0.03), P(as[i]!, -0.8, 0.03), P(as[i]!, 0.45, 0.03), P(as[i - 1]!, 0.45, 0.03), plinth); b.quad('cokol', P(as[i - 1]!, 0.45, 0.03), P(as[i]!, 0.45, 0.03), P(as[i]!, 0.45, 0), P(as[i - 1]!, 0.45, 0), plinth); }
      for (let j = 1; j < zs.length; j++) { const z = (zs[j - 1]! + zs[j]!) / 2; if (ops.some((o) => m > o.a && m < o.b && z > o.z0 && z < o.z1)) continue; b.quad('tynk', P(as[i - 1]!, zs[j - 1]!), P(as[i]!, zs[j - 1]!), P(as[i]!, zs[j]!), P(as[i - 1]!, zs[j]!), c, [as[i - 1]!, zs[j - 1]!]); } }
    return P;
  };
  const right = (P: (a: number, z: number, o?: number) => V3): V3 => { const a = P(0, 0), q = P(1, 0); return [q[0] - a[0], 0, q[2] - a[2]]; };
  const windowIn = (P: (a: number, z: number, o?: number) => V3, o: Op, panes: number) => { // okno w głębokim ościeżu
    const d = -0.18; b.quad('tynk', P(o.a, o.z0), P(o.a, o.z0, d), P(o.a, o.z1, d), P(o.a, o.z1), GREY); b.quad('tynk', P(o.b, o.z0, d), P(o.b, o.z0), P(o.b, o.z1), P(o.b, o.z1, d), GREY); b.quad('tynk', P(o.a, o.z1, d), P(o.b, o.z1, d), P(o.b, o.z1), P(o.a, o.z1), GREY); b.quad('metal', P(o.a, o.z0), P(o.b, o.z0), P(o.b, o.z0 + 0.02, d), P(o.a, o.z0 + 0.02, d), '#9a9d9e');
    b.quad('szyba', P(o.a, o.z0, d), P(o.b, o.z0, d), P(o.b, o.z1, d), P(o.a, o.z1, d)); for (let i = 0; i <= panes; i++) { const a = o.a + ((o.b - o.a) * i) / panes; b.quad('plastik', P(a - 0.04, o.z0, d + 0.03), P(a + 0.04, o.z0, d + 0.03), P(a + 0.04, o.z1, d + 0.03), P(a - 0.04, o.z1, d + 0.03), DARK); } for (const z of [o.z0 + 0.03, o.z1 - 0.03]) b.quad('plastik', P(o.a, z - 0.03, d + 0.03), P(o.b, z - 0.03, d + 0.03), P(o.b, z + 0.03, d + 0.03), P(o.a, z + 0.03, d + 0.03), DARK);
  };

  // Hala główna: dach dwuspadowy z kalenicą wzdłuż ściany południowej, strome szczyty.
  const eS = 3.9, k = 9.3, tS = Math.tan((37 * Math.PI) / 180), top = eS + k * tS, eN = 3.7, tN = (top - eN) / (D - k);
  const door: Op = { a: 3.7, b: 6.9, z0: 0, z1: 2.75 }, win: Op = { a: 14.6, b: 16.2, z0: 1.35, z1: 2.55 };
  const S = wall([0, 0], [L, 0], eS, GREY, '#8c8b87', [door, win]); windowIn(S, win, 2);
  const eWall = wall([L, 0], [L, v1], eS, GREY, '#8c8b87'); void eWall; const Nw = wall([L, D], [0, D], eN, WHITE, '#8c8b87'), Ww = wall([0, D], [0, 0], eN, WHITE, '#8c8b87');
  const gable = (u: number, sg: number) => { const A = W(u, 0, Math.min(eS, eN)), B = W(u, D, Math.min(eS, eN)), T = W(u, k, top), C = W(u, 0, eS); if (sg < 0) { b.tri('tynk', B, A, T, [0, 0], [D, 0], [D - k, top - eN], WHITE); b.tri('tynk', A, C, T, [0, 0], [0, 0.2], [k, top - eN], WHITE); } else { b.tri('tynk', A, B, T, [0, 0], [D, 0], [k, top - eN], GREY); b.tri('tynk', C, A, T, [0, 0.2], [0, 0], [k, top - eN], GREY); } };
  gable(0, -1); gable(L, 1);
  const e = 0.55, th = 0.24, slope = (sg: number) => { const v0 = sg < 0 ? 0 : D, t = sg < 0 ? tS : tN, z0 = (sg < 0 ? eS : eN) - e * t, vo = v0 + sg * e, a = -e, c = L + e, q = (m: string, A: V3, B: V3, C: V3, F: V3, cc: string, uv?: number) => { void uv; if (sg < 0) b.quad(m, A, B, C, F, cc); else b.quad(m, B, A, F, C, cc); };
    q('blacha', W(a, vo, z0 + th), W(c, vo, z0 + th), W(c, k, top + th), W(a, k, top + th), ROOF); q('drewnoL', W(c, vo, z0), W(a, vo, z0), W(a, k, top), W(c, k, top), '#b9b4a8'); q('plastik', W(a, vo, z0), W(c, vo, z0), W(c, vo, z0 + th), W(a, vo, z0 + th), TRIM);
    b.tube('plastik', W(a, vo + sg * 0.08, z0 + th - 0.08), W(c, vo + sg * 0.08, z0 + th - 0.08), 0.085, 0.085, 8, TRIM);
    for (const u of [a, c]) { const A = W(u, vo, z0 - 0.04), B = W(u, k, top - 0.04), C = W(u, k, top + th + 0.05), F = W(u, vo, z0 + th + 0.05); b.quad('plastik', A, B, C, F, TRIM); b.quad('plastik', B, A, F, C, TRIM); }
    for (const u of [L * 0.36, L - 0.4]) { b.tube('plastik', W(u, vo + sg * 0.05, z0 + 0.1), W(u, v0 + sg * 0.1, z0 - 0.5), 0.055, 0.055, 8, TRIM); b.tube('plastik', W(u, v0 + sg * 0.1, z0 - 0.5), W(u, v0 + sg * 0.1, -0.1), 0.055, 0.055, 8, TRIM); } };
  slope(-1); slope(1); b.tube('plastik', W(-e, k, top + th + 0.03), W(L + e, k, top + th + 0.03), 0.12, 0.12, 8, TRIM);
  for (const u of [3, 9, 15, 21]) b.tube('metal', W(u, k + 0.7, top - 0.2), W(u, k + 0.7, top + 0.75), 0.09, 0.09, 10, '#53585b');
  // Fotowoltaika na całej południowej połaci, cztery okna dachowe w przerwach, płotki śniegowe.
  const pw = 1.08, ph = 1.74, cols = Math.floor((L - 0.6) / pw), len = Math.hypot(k, k * tS), rows = Math.floor((len - 0.7) / ph), cs = k / len, sn = (k * tS) / len, R = (u: number, s: number, o: number) => W(u, s * cs - o * sn, eS + s * sn + th / cs + o * cs), sky = new Set(['3|2', '10|2', '12|3', '17|2']);
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const u0 = 0.35 + i * pw, s0 = 0.55 + j * ph, u1 = u0 + pw - 0.025, s1 = s0 + ph - 0.03;
    if (sky.has(`${i}|${j}`)) { b.quad('plastik', R(u0 + 0.05, s0 + 0.1, 0.06), R(u1 - 0.05, s0 + 0.1, 0.06), R(u1 - 0.05, s1 - 0.1, 0.06), R(u0 + 0.05, s1 - 0.1, 0.06), '#5a5f63'); b.quad('szyba', R(u0 + 0.14, s0 + 0.2, 0.075), R(u1 - 0.14, s0 + 0.2, 0.075), R(u1 - 0.14, s1 - 0.2, 0.075), R(u0 + 0.14, s1 - 0.2, 0.075)); continue; }
    b.quad('pv', R(u0, s0, 0.1), R(u1, s0, 0.1), R(u1, s1, 0.1), R(u0, s1, 0.1)); if (!j) b.quad('metal', R(u0, s0, 0.02), R(u1, s0, 0.02), R(u1, s0, 0.1), R(u0, s0, 0.1), '#8a9095');
  }
  for (const o of [0.1, 0.17]) b.tube('metal', R(0, 0.28, o), R(L, 0.28, o), 0.014, 0.014, 6, '#7d8386');

  // Skrzydło północno-wschodnie: niższy dach dwuspadowy, jasne zadaszenie rampy.
  const vm = (v1 + wb[1]) / 2, hf = (wb[1] - v1) / 2, tz = 3.5 + hf * 0.52;
  wall([L, v1], [X, v1], 3.5, '#d9d6cd', '#8c8b87'); wall([X, v1], [X, wb[1]], 3.5, '#d9d6cd', '#8c8b87'); wall([X, wb[1]], [L, wb[1]], 3.5, '#d9d6cd', '#8c8b87');
  b.tri('tynk', W(X, v1, 3.5), W(X, wb[1], 3.5), W(X, vm, tz), [0, 0], [2 * hf, 0], [hf, 2], '#d9d6cd');
  for (const sg of [-1, 1]) { const vo = vm + sg * (hf + 0.5), zo = 3.5 - 0.26, A = W(L - 3, vo, zo + 0.2), B = W(X + 0.5, vo, zo + 0.2), C = W(X + 0.5, vm, tz + 0.2), F = W(L - 3, vm, tz + 0.2), dn = (p: V3): V3 => [p[0], p[1] - 0.2, p[2]]; if (sg < 0) { b.quad('dachowka', A, B, C, F, '#4a3b36'); b.quad('drewnoL', dn(B), dn(A), dn(F), dn(C), '#b9b4a8'); b.quad('plastik', dn(A), dn(B), B, A, TRIM); } else { b.quad('dachowka', B, A, F, C, '#4a3b36'); b.quad('drewnoL', dn(A), dn(B), dn(C), dn(F), '#b9b4a8'); b.quad('plastik', dn(B), dn(A), A, B, TRIM); } b.quad('plastik', dn(B), dn(C), C, B, TRIM); b.quad('plastik', dn(C), dn(B), B, C, TRIM); }
  { const v0 = v1 - 4.2, z = 3.05; bx('blacha', (L + X) / 2 + 1.5, v1 - 2.1, z, X - L - 4, 0.09, 4.3, '#eceded'); bx('metal', (L + X) / 2 + 1.5, v0, z - 0.14, X - L - 4, 0.2, 0.08, '#dfe1e1'); for (const u of [L + 4, (L + X) / 2 + 1.5, X - 1]) b.tube('metal', W(u, v0 + 0.1, -0.1), W(u, v0 + 0.1, z), 0.06, 0.06, 10, '#d5d8d8'); bx('plastik', L + 8, v1 - 0.04, 0.1, 2.6, 2.6, 0.1, '#8f979c'); for (let i = 0; i < 6; i++) bx('plastik', L + 8, v1 - 0.1, 0.25 + i * 0.42, 2.6, 0.025, 0.02, '#6f777b'); for (let i = 0; i < 5; i++) for (let j = 0; j < 2 + (i % 3); j++) { bx('drewnoL', L + 11.5 + i * 1.25, v1 - 1, 0.05 + j * 0.16, 1.15, 0.13, 0.85, '#a98253'); } }

  // Wejście: limonkowy portal, drzwi rozsuwane, białe zadaszenie zawijające za róg.
  const r = right(S), cu = (door.a + door.b) / 2;
  const shop = atlas.cell('wnetrze', 420, 340, (g) => { g.fillStyle = '#171a1a'; g.fillRect(0, 0, 420, 340); const l = g.createLinearGradient(0, 0, 0, 340); l.addColorStop(0, '#59605c'); l.addColorStop(0.5, '#33393a'); l.addColorStop(1, '#4a4e4b'); g.fillStyle = l; g.fillRect(0, 0, 420, 340);
    g.fillStyle = '#f4fbf3'; for (let i = 0; i < 6; i++) { const y = 24 + i * 16, w = 250 - i * 34; g.globalAlpha = 0.85 - i * 0.1; g.fillRect(210 - w / 2, y, w * 0.4, 5); g.fillRect(210 + w * 0.12, y, w * 0.4, 5); } g.globalAlpha = 1; let s = 7; const R2 = () => ((s = (s * 16807) % 2147483647), s / 2147483647); for (const [x0, x1, y0, y1, n] of [[8, 150, 120, 290, 5], [270, 412, 120, 290, 5], [165, 255, 140, 220, 4]] as [number, number, number, number, number][]) for (let j = 0; j < n; j++) for (let x = x0; x < x1; x += 7) { g.fillStyle = `hsl(${R2() * 360},${40 + R2() * 30}%,${30 + R2() * 28}%)`; g.fillRect(x, y0 + ((y1 - y0) * j) / n, 6, ((y1 - y0) / n) * (0.55 + R2() * 0.25)); }
    g.fillStyle = '#23292b'; g.fillRect(100, 0, 6, 340); g.fillRect(207, 0, 7, 340); g.fillRect(314, 0, 6, 340); g.fillStyle = '#c4141c'; g.fillRect(222, 150, 84, 112); g.fillStyle = '#ffd400'; g.fillRect(116, 150, 82, 112); g.textAlign = 'center'; g.font = '800 26px "Segoe UI",Arial'; g.fillStyle = '#fff'; g.fillText('SUPER', 264, 192, 76); g.fillText('CENA', 264, 222, 76); g.fillStyle = '#b3131a'; g.fillText('Świeże', 157, 192, 74); g.fillText('pieczywo', 157, 222, 74); g.fillStyle = '#ffffff30'; g.beginPath(); g.moveTo(0, 340); g.lineTo(150, 0); g.lineTo(200, 0); g.lineTo(50, 340); g.fill(); });
  atlas.panel(b, shop, S(cu, 1.32, -0.12), r, door.b - door.a, 2.86); for (const a of [door.a, door.b]) { const A = S(a, -0.1, 0), B = S(a, -0.1, -0.12), C = S(a, 2.75, -0.12), F = S(a, 2.75, 0); b.quad('plastik', A, B, C, F, DARK); b.quad('plastik', B, A, F, C, DARK); }
  for (const s of [-1, 1]) bx('plastik', cu + s * 1.78, -0.28, -0.05, 0.34, 3.12, 0.62, LIME); bx('plastik', cu, -0.28, 2.77, 3.9, 0.32, 0.62, LIME); bx('metal', cu, -0.75, -0.02, 2.6, 0.03, 1.1, '#3b3e40');
  b.quad('plastik', S(0, 0.45, 0.015), S(3.7, 0.45, 0.015), S(3.7, 3.06, 0.015), S(0, 3.06, 0.015), DARK); b.quad('plastik', S(6.9, 0.45, 0.015), S(9.2, 0.45, 0.015), S(9.2, 3.06, 0.015), S(6.9, 3.06, 0.015), DARK);
  bx('plastik', 4.35, -0.85, 3.12, 10.1, 0.2, 1.9, '#f1f1ed'); bx('plastik', -0.75, 2.9, 3.12, 1.5, 0.2, 6.0, '#f1f1ed'); for (const [u, v] of [[-1.35, -1.6], [-1.35, 5.7], [-1.35, 2.4]] as const) b.tube('metal', W(u, v, -0.1), W(u, v, 3.12), 0.05, 0.05, 10, TRIM);
  // Ściana zachodnia pod zadaszeniem i oszklona witryna z plakatami.
  b.quad('plastik', Ww(D - 6, 0.45, 0.015), Ww(D, 0.45, 0.015), Ww(D, 3.06, 0.015), Ww(D - 6, 3.06, 0.015), DARK);
  const rw = right(Ww), poster = (key: string, bg: string, fg: string, t: string[], c: V3, rr: V3, w: number, hh: number) => atlas.panel(b, atlas.banner(t, bg, fg, w / hh), c, rr, w, hh); poster('a', '#ffd400', '#b3131a', ['Codziennie', 'niskie ceny'], Ww(D - 1.6, 1.9, 0.05), rw, 1.9, 1.3); poster('b', '#2f7d32', '#ffffff', ['Warzywa', 'i owoce'], Ww(D - 4.1, 1.9, 0.05), rw, 1.9, 1.3); poster('c', '#c4141c', '#ffffff', ['Czynne', '6–22'], S(1.6, 1.95, 0.05), r, 1.5, 1.1);
  // Szyldy: żółta tablica z nazwą z danych OSM i własny, uproszczony rysunek owada.
  const name = h.tags.name ?? 'Biedronka', sign = (bug: boolean) => atlas.cell(`szyld|${bug}`, bug ? 640 : 520, bug ? 300 : 170, (g) => {
    const x0 = bug ? 150 : 4, y0 = bug ? 78 : 4, w = bug ? 484 : 512, hh = 162; g.fillStyle = '#c4141c'; g.beginPath(); g.roundRect(x0, y0, w, hh, 34); g.fill(); g.fillStyle = '#ffd200'; g.beginPath(); g.roundRect(x0 + 7, y0 + 7, w - 14, hh - 14, 28); g.fill(); g.textAlign = 'center'; g.fillStyle = '#c4141c'; g.font = 'italic 800 86px "Segoe UI",Arial'; g.fillText(name, x0 + w / 2 + (bug ? 14 : 0), y0 + 90, w - 60); g.font = 'italic 700 34px "Segoe UI",Arial'; g.fillText('Codziennie niskie ceny', x0 + w / 2 + (bug ? 14 : 0), y0 + 134, w - 70);
    if (bug) { g.save(); g.translate(92, 178); g.fillStyle = '#1a1512'; g.beginPath(); g.ellipse(0, 0, 80, 98, 0, 0, 7); g.fill(); g.fillStyle = '#c81c1c'; g.beginPath(); g.ellipse(0, 6, 73, 88, 0, 0, 7); g.fill(); g.fillStyle = '#1a1512'; g.fillRect(-3, -84, 6, 178); for (const [x, y, q] of [[-36, -26, 15], [36, -26, 15], [-42, 26, 14], [42, 26, 14], [-20, 62, 11], [20, 62, 11]] as [number, number, number][]) { g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); } g.beginPath(); g.arc(0, -100, 48, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, -94, 36, 0, 7); g.fill(); g.fillStyle = '#1a1512'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 13, -102, 5, 8, 0, 0, 7); g.fill(); } g.lineWidth = 4; g.strokeStyle = '#1a1512'; g.beginPath(); g.arc(0, -90, 17, 0.35, 2.8); g.stroke(); g.lineWidth = 5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 14, -140); g.quadraticCurveTo(s * 24, -166, s * 44, -168); g.stroke(); } g.restore(); }
  });
  bx('plastik', cu - 0.1, -1.72, 3.36, 3.3, 1.02, 0.16, '#c4141c'); atlas.panel(b, sign(false), S(cu - 0.1, 3.87, 1.815), r, 3.36, 1.1);
  { const cv = 9.8, z = 6.7, t = 0.17, w = 5.6, hh = w * 300 / 640, uv = sign(true), P = (i: number, j: number): V3 => W(-0.22, cv - (i * Math.cos(t) * w - j * Math.sin(t) * hh), z + i * Math.sin(t) * w + j * Math.cos(t) * hh), A = P(-0.5, -0.5), B = P(0.5, -0.5), C = P(0.5, 0.5), F = P(-0.5, 0.5); b.tri('napisy', A, B, C, [uv[0], uv[1]], [uv[2], uv[1]], [uv[2], uv[3]]); b.tri('napisy', A, C, F, [uv[0], uv[1]], [uv[2], uv[3]], [uv[0], uv[3]]);
    for (const [i, j] of [[-0.1, -0.05], [0.35, -0.05]] as const) { const q = P(i, j); b.tube('metal', q, W(0, loc([q[0], -q[2]])[1], q[1] - g0), 0.03, 0.03, 6, '#777'); } }
  // Matowa tafla z grafiką na szczycie, tablica P, niebieska tablica parkingu, mural na ścianie południowej.
  const pane = (P: (a: number, z: number, o?: number) => V3, a: number, z: number, w: number, hh: number, n: number, c: string) => { b.quad('lakier', P(a, z, 0.06), P(a + w, z, 0.06), P(a + w, z + hh, 0.06), P(a, z + hh, 0.06), c); for (let i = 0; i <= n; i++) { const x = a + (w * i) / n; b.quad('metal', P(x - 0.03, z, 0.075), P(x + 0.03, z, 0.075), P(x + 0.03, z + hh, 0.075), P(x - 0.03, z + hh, 0.075), '#6f7678'); } for (const y of [z, z + hh]) b.quad('metal', P(a, y - 0.03, 0.075), P(a + w, y - 0.03, 0.075), P(a + w, y + 0.03, 0.075), P(a, y + 0.03, 0.075), '#6f7678'); };
  pane(Ww, 2.4, 1.1, 5.2, 3.1, 3, '#8fa5a3'); pane(S, 18.8, 0.9, 4.6, 2.2, 3, '#93999c'); atlas.panel(b, atlas.sign('D-18')!.uv, S(11.2, 1.9, 0.05), r, 0.5, 0.5); void Nw;
  for (const u of [6, 9.4]) { bx('plastik', u, D + 0.4, 0.5, 1.0, 1.35, 0.45, '#dfe1df'); const c = W(u, D + 0.64, 1.18); b.tube('metal', c, W(u, D + 0.66, 1.18), 0.4, 0.4, 20, '#4a4e50'); }
  // Numer budynku.
  atlas.panel(b, atlas.address(`${h.tags['addr:place'] ?? h.tags['addr:street'] ?? 'Kokotów'} ${h.tags['addr:housenumber'] ?? '468'}`), S(13.2, 2.3, 0.04), r, 0.42, 0.273);

  // Wózki pod zadaszeniem, stojak rowerowy, worki, słupki ochronne.
  const trolley = (u: number, v: number) => { const C = '#a9afb3', q = (x: number, y: number, z: number) => W(u + y, v + x, z); for (const [x, y] of [[-0.24, 0.05], [0.24, 0.05], [-0.18, 0.82], [0.18, 0.82]] as const) b.tube('guma', q(x, y, 0.06), q(x + 0.03, y, 0.06), 0.055, 0.055, 9, '#26282a'); for (const s of [-1, 1]) { b.tube('metal', q(s * 0.24, 0.02, 0.12), q(s * 0.2, 0.86, 0.12), 0.013, 0.013, 6, C); b.tube('metal', q(s * 0.24, 0.02, 0.12), q(s * 0.25, -0.06, 0.98), 0.013, 0.013, 6, C); const P = [q(s * 0.25, 0, 0.5), q(s * 0.18, 0.86, 0.56), q(s * 0.2, 0.9, 0.9), q(s * 0.26, -0.03, 0.94)] as const; b.quad('panel', P[0], P[1], P[2], P[3], '#c3c8cb'); b.quad('panel', P[1], P[0], P[3], P[2], '#c3c8cb'); } const F = [q(-0.18, 0.86, 0.56), q(0.18, 0.86, 0.56), q(0.2, 0.9, 0.9), q(-0.2, 0.9, 0.9)] as const; b.quad('panel', F[0], F[1], F[2], F[3], '#c3c8cb'); b.quad('panel', F[1], F[0], F[3], F[2], '#c3c8cb'); b.tube('plastik', q(-0.27, -0.08, 0.99), q(0.27, -0.08, 0.99), 0.018, 0.018, 8, '#c4141c'); };
  for (let i = 0; i < 7; i++) { trolley(0.9 + i * 0.24, -0.95); trolley(0.9 + i * 0.24, -1.65); } for (const v of [-0.6, -2.0]) b.tube('metal', W(0.6, v, 0.55), W(3.4, v, 0.55), 0.025, 0.025, 8, '#d5d8d8');
  for (let i = 0; i < 6; i++) { const u = 8.6 + i * 0.75; for (const s of [-0.18, 0.18]) b.tube('metal', W(u, -0.6 + s, -0.05), W(u, -0.6 + s, 0.72), 0.02, 0.02, 7, '#b6bbbd'); b.tube('metal', W(u, -0.78, 0.72), W(u, -0.42, 0.72), 0.02, 0.02, 7, '#b6bbbd'); }
  for (let i = 0; i < 9; i++) { bx('mat', 7.6 + (i % 3) * 0.42, -0.75 - Math.floor(i / 3) * 0.02, 0.02 + Math.floor(i / 3) * 0.17, 0.4, 0.16, 0.62, ['#d9dcd6', '#cfd6cf', '#b9c4a8'][i % 3]!); }
  for (const u of [2.6, 3.4, 7.2, 8]) { b.tube('metal', W(u, -2.5, -0.1), W(u, -2.5, 0.85), 0.055, 0.055, 10, '#ffd200'); b.tube('metal', W(u, -2.5, 0.5), W(u, -2.5, 0.66), 0.057, 0.057, 10, '#1b1b1b'); }
  { const p = xy(-3.4, 10.8); bx('beton', -3.4, 10.8, -0.1, 1.0, 0.25, 0.56, '#a9a69e'); bx('metal', -3.4, 10.8, 0.15, 0.9, 1.55, 0.45, '#2f6049'); bx('metal', -3.4, 10.8, 1.7, 1.0, 0.06, 0.55, '#274f3c'); for (const s of [-1, 1]) { const sd = s * 0.235; bx('metal', -3.4, 10.8 + sd, 0.2, 0.012, 1.44, 0.012, '#16281f'); bx('metal', -3.28, 10.8 + sd, 0.9, 0.03, 0.16, 0.03, '#c9cccb'); for (let i = 0; i < 4; i++) for (const o of [-0.22, 0.22]) bx('metal', -3.4 + o, 10.8 + sd, 1.42 + i * 0.05, 0.28, 0.018, 0.014, '#1d3b2c'); bx('plastik', -3.62, 10.8 + sd, 1.1, 0.12, 0.12, 0.012, '#f2c81a'); } col.circle(p, 0.45); }
  col.poly([...h.ring, h.ring[0]!]); col.line([xy(0.6, -1.3), xy(3.1, -1.3)], 0.5); return { xy };
}
