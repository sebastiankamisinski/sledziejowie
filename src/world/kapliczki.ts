import type { MeshBuilder, V3 } from '../core/mesh';
import type { Pt } from '../osm/projection';
import type { Colliders } from './collide';
import type { HeightFn } from './terrain';

/** Kapliczki narysowane osobno, według zdjęć z ulicy. az: azymut, na który patrzy front. */
interface Wspolne { p: Pt; az: number; plotek?: { a: number; h: number; kolor: string } }
interface Dom extends Wspolne { typ: 'dom'; w: number; d: number; okap: number; kalenica: number; sciana: string; frontMat?: string; dach: string; dachMat?: string; cokol: string; drzwi: { w: number; h: number; ostre?: boolean; kolor: string }; oculus?: boolean; schodkowy?: boolean; wiezyczka?: string; daszek?: string; nisza?: boolean; ozdoby?: boolean; kwiaty?: boolean }
interface Slup extends Wspolne { typ: 'slup'; kolor: string; mat?: string; /** od dołu: szerokość, wysokość, czy z wnęką */ pietra: [number, number, boolean?][]; krzyz?: number; posag?: { h: number; daszek?: boolean }; wstazki?: boolean; figury: [string, string]; czapka?: string }
interface Wneka extends Wspolne { typ: 'wneka'; w: number; d: number; dol: number; h: number; kolor: string; dach: string; tlo: string; figura: [string, string]; szczyt?: number }
interface Krzyz extends Wspolne { typ: 'krzyz'; wys: number; mat: 'drewno' | 'beton'; g: number; /** niebieska owalna tablica z krucyfiksem na słupku */ medal?: boolean; /** niskie słupki wokół */ slupki?: boolean }
export type Kapliczka = Dom | Slup | Wneka | Krzyz;

export const KAPLICZKI: Kapliczka[] = [
  // Niedzielskich, przy wjeździe do domu 175: nie ma jej w OSM; miejsce ze zdjęć i z pomiaru wysokości (dach 4,6 m).
  { typ: 'dom', p: [25, -496.1], az: 142, w: 3.3, d: 3.8, okap: 3.25, kalenica: 5, sciana: '#efe3c2', dach: '#e39570', cokol: '#dcbfae', drzwi: { w: 1.25, h: 2.85, ostre: true, kolor: '#7d4c2d' }, oculus: true, schodkowy: true, ozdoby: true },
  // Mała Wieś, Centralna.
  { typ: 'dom', p: [1407, -545], az: 118, w: 4, d: 5, okap: 3.1, kalenica: 5.2, sciana: '#f1ead2', dach: '#c4633d', cokol: '#cfc6b2', drzwi: { w: 1.1, h: 2.2, kolor: '#2f2a26' }, wiezyczka: '#8a5a3c', nisza: true },
  // Kokotów, rozwidlenie: obrys z OSM.
  { typ: 'dom', p: [836.6, 502.1], az: 170, w: 3.35, d: 4.25, okap: 2.7, kalenica: 4.7, sciana: '#d2cbbb', frontMat: 'pustak', dach: '#4a4440', cokol: '#8f897d', drzwi: { w: 1.15, h: 2.1, kolor: '#5c3522' }, daszek: '#8e3b34', kwiaty: true, plotek: { a: 5.4, h: 0.95, kolor: '#8a4a3c' } },
  // Kresy: kamienny słup z dwiema wnękami.
  { typ: 'slup', p: [-1183.6, -1383], az: 195, kolor: '#aaa292', pietra: [[1.35, 0.35], [1, 0.85], [0.74, 1.25, true], [0.62, 1.15, true], [0.44, 0.3]], krzyz: 0.85, figury: ['#8d8576', '#7c7466'], plotek: { a: 2.7, h: 1, kolor: '#d9d8d2' } },
  // Czarnochowice, kapliczka Dziesięciu Świętych.
  { typ: 'slup', p: [-1532.6, -780.1], az: 165, kolor: '#b59d72', pietra: [[2, 0.2], [1.65, 0.2], [1.3, 0.2], [1.05, 1.15, true], [0.86, 1.3, true], [0.66, 1, true], [0.42, 0.25]], krzyz: 0.6, figury: ['#a8443c', '#a08a63'], plotek: { a: 2.9, h: 1.15, kolor: '#24272a' } },
  // Europejska 17: w ogrodzie, brak w OSM; miejsce ze zdjęcia, ok. 1,5 m dokładności.
  { typ: 'slup', p: [-1002.6, -411.6], az: 160, kolor: '#a89c84', pietra: [[1.2, 0.3], [0.95, 1.1], [0.72, 1.15, true], [0.86, 0.12], [0.6, 0.95, true], [0.42, 0.25]], krzyz: 0.75, figury: ['#8f8570', '#9c927d'] },
  // Strumiany, Nowy Świat: figura Matki Bożej pod daszkiem.
  { typ: 'slup', p: [1166.7, 142.3], az: 290, kolor: '#b9ad93', pietra: [[1.5, 0.3], [1.1, 1.25], [0.82, 1.05, true], [0.98, 0.14]], posag: { h: 1.35, daszek: true }, figury: ['#8a5a3a', '#e9e2d2'], plotek: { a: 2.8, h: 1.1, kolor: '#2a2c2e' } },
  // Czarnochowice, Ochocza: biały słup za ogrodzeniem.
  { typ: 'slup', p: [-1296.7, 371], az: 190, kolor: '#ecebe6', mat: 'tynk', pietra: [[1.15, 0.4], [0.9, 1.1], [0.72, 1.3, true], [0.5, 0.3]], posag: { h: 0.75 }, figury: ['#6d8fae', '#ecebe6'] },
  // Kokotów, Świętego Jana 553.
  { typ: 'wneka', p: [627.9, 381.7], az: 72, w: 1.35, d: 1.15, dol: 0.95, h: 1.75, kolor: '#c2bdb1', dach: '#a5453a', tlo: '#dfdacd', figura: ['#2f2a2a', '#ece8df'], szczyt: 0.7, plotek: { a: 2.5, h: 0.85, kolor: '#8f3b30' } },
  // Kokotów, przystanek przy Kokotowskiej 30.
  { typ: 'wneka', p: [725.6, 473.3], az: 166, w: 0.78, d: 0.7, dol: 1.35, h: 1.15, kolor: '#efeee9', dach: '#9d3e35', tlo: '#b7cbd8', figura: ['#6d8fae', '#f0ece2'] },
  // Wieliczka, Wygoda: niebieska skrzynka z figurą.
  { typ: 'wneka', p: [-1610.8, -2023.9], az: 272, w: 0.72, d: 0.62, dol: 0.55, h: 1.15, kolor: '#2a6fc0', dach: '#6d4436', tlo: '#9cc3e6', figura: ['#e9eef2', '#e9eef2'] },
  // Sułków: biała kolumna z figurą pod brązowym daszkiem, wstążki i niebieski płotek na skarpie.
  { typ: 'slup', p: [1510, -1716.7], az: 285, kolor: '#eceae4', mat: 'tynk', pietra: [[1.5, 0.35], [0.95, 0.5], [0.62, 1.7]], posag: { h: 0.95, daszek: true }, wstazki: true, figury: ['#7fa3c6', '#ecebe6'], plotek: { a: 3.2, h: 1.05, kolor: '#4a76a8' } },
  // Wieliczka, Grottgera: słupek z owalną tablicą.
  { typ: 'krzyz', p: [-705.5, -1652.2], az: 65, wys: 2.5, mat: 'drewno', g: 0.12, medal: true },
  // Czarnochowice, Ochocza: brązowy drewniany krzyż.
  { typ: 'krzyz', p: [-1286.9, 366.7], az: 190, wys: 2.65, mat: 'drewno', g: 0.17, slupki: true },
  // Sułków: betonowy krzyż (materiał z OSM, wygląd założony).
  { typ: 'krzyz', p: [1486.5, -1899.7], az: 20, wys: 3, mat: 'beton', g: 0.2 },
];

export function buildKapliczka(k: Kapliczka, b: MeshBuilder, H: HeightFn, col: Colliders | null) {
  const a = (k.az * Math.PI) / 180, F: Pt = [Math.sin(a), Math.cos(a)], R: Pt = [-Math.cos(a), Math.sin(a)], z = H(k.p[0], k.p[1]);
  // Układ: o w prawo dla patrzącego na front, y w górę, f do przodu.
  const P = (o: number, y: number, f: number): V3 => [k.p[0] + R[0] * o + F[0] * f, z + y, -(k.p[1] + R[1] * o + F[1] * f)];
  const bx = (m: string, o: number, y: number, f: number, w: number, h: number, d: number, c: string) => {
    const [l, r, t, u, p, q] = [o - w / 2, o + w / 2, y, y + h, f + d / 2, f - d / 2];
    b.quad(m, P(l, t, p), P(r, t, p), P(r, u, p), P(l, u, p), c); b.quad(m, P(r, t, q), P(l, t, q), P(l, u, q), P(r, u, q), c); b.quad(m, P(r, t, p), P(r, t, q), P(r, u, q), P(r, u, p), c); b.quad(m, P(l, t, q), P(l, t, p), P(l, u, p), P(l, u, q), c); b.quad(m, P(l, u, p), P(r, u, p), P(r, u, q), P(l, u, q), c); b.quad(m, P(l, t, q), P(r, t, q), P(r, t, p), P(l, t, p), c);
  };
  const wielokat = (m: string, q: [number, number][], f: number, c: string) => { const n = q.length, g: [number, number] = [q.reduce((s, e) => s + e[0], 0) / n, q.reduce((s, e) => s + e[1], 0) / n]; q.forEach((e, i) => { const h = q[(i + 1) % n]!; b.tri(m, P(g[0], g[1], f), P(e[0], e[1], f), P(h[0], h[1], f), g, e, h, c); }); };
  /** Otwór zakończony łukiem: pełnym albo ostrym. */
  const luk = (o: number, y: number, w: number, h: number, ostre = false): [number, number][] => { const r = w / 2, q: [number, number][] = [[o - r, y], [o + r, y]], N = 7; if (ostre) { const s = h - w * 0.866; for (let i = 0; i <= N; i++) { const t = (i / N) * (Math.PI / 3); q.push([o - r + w * Math.cos(t), y + s + w * Math.sin(t)]); } for (let i = N - 1; i >= 0; i--) { const t = (i / N) * (Math.PI / 3); q.push([o + r - w * Math.cos(t), y + s + w * Math.sin(t)]); } } else for (let i = 0; i <= N * 2; i++) { const t = (i / (N * 2)) * Math.PI; q.push([o + r * Math.cos(t), y + h - r + r * Math.sin(t)]); } return q; };
  const krzyz = (y: number, f: number, h: number, c: string, g = 0.035, m = 'metal') => { bx(m, 0, y, f, g, h, g, c); bx(m, 0, y + h * 0.58, f, h * 0.6, g, g, c); };
  /** Figura: szata w fałdach, płaszcz z welonem, twarz i złożone dłonie; gładkie normalne. */
  const figura = (y: number, f: number, h: number, [szata, plaszcz]: [string, string]) => {
    const N = b.fine ? 26 : 12, bryla = (pr: [number, number, number, number, number][], c: string, od = 0, ile = N) => { const Q = (i: number, j: number): V3 => { const [v, rx, rz, fo, df] = pr[j]!, t = od + (i / N) * 6.28319, m = 1 + fo * Math.sin(t * 9) * (0.6 + 0.4 * Math.sin(t * 2 + 1)); return [Math.sin(t) * rx * h * m, y + v * h, f + df * h + Math.cos(t) * rz * h * m]; }, S = (i: number, j: number): V3 => P(...Q(i, j)), nn = (i: number, j: number): V3 => { const A = S(i - 0.5, j), B = S(i + 0.5, j), C = S(i, Math.max(0, j - 1)), D = S(i, Math.min(pr.length - 1, j + 1)), u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [D[0] - C[0], D[1] - C[1], D[2] - C[2]], n: V3 = [u[1]! * w[2]! - u[2]! * w[1]!, u[2]! * w[0]! - u[0]! * w[2]!, u[0]! * w[1]! - u[1]! * w[0]!], o = S(i, j), g = P(0, y + pr[j]![0] * h, f + pr[j]![4] * h), l = Math.hypot(...n) || 1, s = n[0] * (o[0] - g[0]) + n[1] * (o[1] - g[1]) + n[2] * (o[2] - g[2]) < 0 ? -1 / l : 1 / l; return [n[0] * s, n[1] * s, n[2] * s]; };
      for (let j = 0; j < pr.length - 1; j++) for (let i = 0; i < ile; i++) { const A = S(i, j), B = S(i + 1, j), C = S(i + 1, j + 1), D = S(i, j + 1), na = nn(i, j), nb = nn(i + 1, j), nc = nn(i + 1, j + 1), nd = nn(i, j + 1); b.tri('tynk', A, B, C, [0, 0], [0.1, 0], [0.1, 0.1], c, [na, nb, nc]); b.tri('tynk', A, C, D, [0, 0], [0.1, 0.1], [0, 0.1], c, [na, nc, nd]); } };
    bryla([[0, 0.2, 0.17, 0, 0], [0.05, 0.2, 0.17, 0, 0], [0.05, 0.001, 0.001, 0, 0]], '#c9c2b2'); bryla([[0.04, 0.165, 0.13, 0.09, 0], [0.12, 0.15, 0.115, 0.1, 0], [0.35, 0.125, 0.095, 0.08, 0], [0.56, 0.1, 0.08, 0.04, 0], [0.7, 0.115, 0.085, 0.01, 0], [0.79, 0.095, 0.07, 0, 0], [0.83, 0.035, 0.035, 0, 0], [0.86, 0.033, 0.033, 0, 0]], szata);
    // Płaszcz otwarty z przodu, przechodzi w welon.
    bryla([[0.07, 0.19, 0.15, 0.07, -0.012], [0.3, 0.17, 0.135, 0.07, -0.012], [0.56, 0.15, 0.115, 0.04, -0.012], [0.72, 0.15, 0.105, 0.01, -0.012], [0.8, 0.12, 0.088, 0, -0.012], [0.85, 0.066, 0.066, 0, -0.012], [0.92, 0.068, 0.07, 0, -0.012], [0.975, 0.05, 0.055, 0, -0.012], [1, 0.004, 0.004, 0, -0.012]], plaszcz, 0.75, Math.round(N * 0.76));
    const g = P(0, y + h * 0.905, f + h * 0.012); b.kula('tynk', g, [h * 0.046, h * 0.062, h * 0.046], '#dcbd9f', 12, 9);
    for (const u of [1, -1]) { b.tube('tynk', P(u * h * 0.125, y + h * 0.75, f + h * 0.01), P(u * h * 0.13, y + h * 0.6, f + h * 0.07), h * 0.04, h * 0.042, 9, plaszcz); b.tube('tynk', P(u * h * 0.13, y + h * 0.6, f + h * 0.07), P(u * h * 0.02, y + h * 0.665, f + h * 0.13), h * 0.042, h * 0.026, 9, plaszcz); } b.kula('tynk', P(0, y + h * 0.69, f + h * 0.135), [h * 0.02, h * 0.042, h * 0.02], '#dcbd9f', 8, 6);
  };
  /** Wazon z bukietem i znicz obok. */
  const kwiaty = (o: number, y: number, f: number, s: number, c: string) => { b.tube('beton', P(o, y, f), P(o, y + s * 0.62, f), s * 0.2, s * 0.3, 10, '#8f7f70'); for (let i = 0; i < 11; i++) { const t = i * 2.4, r = s * 0.42 * Math.sqrt((i + 0.5) / 11), v = y + s * (1.12 - r / s * 0.55); if (i % 3 === 2) b.kula('mat', P(o + Math.cos(t) * r * 1.15, v - s * 0.14, f + Math.sin(t) * r), [s * 0.15, s * 0.12, s * 0.15], '#48672f', 6, 4); else b.kula('mat', P(o + Math.cos(t) * r, v, f + Math.sin(t) * r), [s * 0.12, s * 0.1, s * 0.12], i % 4 === 1 ? '#f0ece2' : c, 7, 5); } b.tube('plastik', P(o + s * 0.75, y, f + s * 0.1), P(o + s * 0.75, y + s * 0.55, f + s * 0.1), s * 0.17, s * 0.15, 9, '#9c3a34'); b.tube('metal', P(o + s * 0.75, y + s * 0.55, f + s * 0.1), P(o + s * 0.75, y + s * 0.72, f + s * 0.1), s * 0.17, s * 0.05, 9, '#c9a94e'); };
  if (k.plotek) { const { a: q, h, kolor } = k.plotek, r = q / 2, n = Math.round(q / 0.14); for (const s of [0, 1, 2, 3]) { const E = (t: number, y: number): V3 => (s === 0 ? P(t, y, r) : s === 1 ? P(r, y, t) : s === 2 ? P(t, y, -r) : P(-r, y, t)); b.tube('metal', E(-r, h * 0.86), E(r, h * 0.86), 0.018, 0.018, 4, kolor, false); b.tube('metal', E(-r, 0.14), E(r, 0.14), 0.018, 0.018, 4, kolor, false); for (let i = 0; i <= n; i++) { const t = -r + (q * i) / n; b.tube('metal', E(t, -0.1), E(t, i % 6 ? h : h * 1.08), i % 6 ? 0.009 : 0.026, i % 6 ? 0.006 : 0.022, i % 6 ? 3 : 5, kolor, false); } } }

  if (k.typ === 'krzyz') {
    const { wys: h, g } = k, m = k.mat === 'drewno' ? 'drewnoL' : 'beton', c = k.mat === 'drewno' ? '#5b4334' : '#bdb8ac';
    if (k.medal) { bx(m, 0, -0.3, 0, g, h + 0.3, g, '#4b3a30'); const el = (q: number, y = h - 0.55): [number, number][] => Array.from({ length: 26 }, (_, i) => [Math.cos(i * 0.24166) * 0.3 * q, y + Math.sin(i * 0.24166) * 0.46 * q]); for (const u of [1, -1]) { const w = u > 0 ? el(1.12) : [...el(1.12)].reverse(); wielokat('drewnoL', w, u * 0.075, '#3d2f28'); } wielokat('plastik', el(1), 0.085, '#3f6ea6'); const z = h - 0.55; bx('drewnoL', 0, z - 0.32, 0.1, 0.045, 0.66, 0.03, '#4a3022'); bx('drewnoL', 0, z + 0.12, 0.1, 0.34, 0.045, 0.03, '#4a3022'); b.tube('tynk', P(0, z - 0.2, 0.125), P(0, z + 0.1, 0.125), 0.018, 0.028, 8, '#e3d9c4'); for (const u of [1, -1]) b.tube('tynk', P(0, z + 0.09, 0.125), P(u * 0.14, z + 0.145, 0.125), 0.014, 0.011, 6, '#e3d9c4'); b.kula('tynk', P(0, z + 0.145, 0.13), [0.024, 0.032, 0.024], '#e3d9c4', 8, 6); bx('blacha', 0, h, 0, 0.78, 0.04, 0.34, '#5a3d32'); kwiaty(0, h - 1.2, 0.13, 0.13, '#c9566a'); kwiaty(0.2, 0, 0.3, 0.2, '#e7d9ec'); }
    else { bx('beton', 0, -0.3, 0, g * 4.6, 0.48, g * 4.6, '#aaa69b'); bx(m, 0, 0.15, 0, g, h - 0.15, g, c); bx(m, 0, h * 0.7, 0, h * 0.5, g, g * 0.96, c); const z = h * 0.7 + g / 2, o = g / 2 + 0.03; b.tube('tynk', P(0, z - 0.5, o), P(0, z - 0.02, o), 0.03, 0.05, 9, '#cfc4b0'); for (const u of [1, -1]) b.tube('tynk', P(0, z - 0.03, o), P(u * 0.27, z + 0.05, o), 0.026, 0.018, 7, '#cfc4b0'); b.kula('tynk', P(0, z + 0.05, o + 0.02), [0.04, 0.055, 0.04], '#cfc4b0', 9, 7); kwiaty(-0.22, 0.18, 0.3, 0.17, '#c9566a'); kwiaty(0.22, 0.18, 0.3, 0.17, '#e7d08a'); }
    if (k.slupki) for (const u of [1, -1]) for (const v of [1, -1]) { bx(m, u * 0.95, -0.2, v * 0.95, 0.11, 0.85, 0.11, c); if (v > 0) { b.tube(m, P(u * 0.95, 0.5, 0.95), P(u * 0.95, 0.5, -0.95), 0.035, 0.035, 6, c); } else b.tube(m, P(0.95, 0.5, v * 0.95), P(-0.95, 0.5, v * 0.95), 0.035, 0.035, 6, c); }
    col?.circle(k.p, k.slupki ? 1.05 : 0.45); return;
  }
  if (k.typ === 'dom') {
    const { w, d, okap: e, kalenica: g } = k, r = w / 2, f = d / 2, fm = k.frontMat ?? 'tynk', dm = k.dachMat ?? 'dachowka';
    bx('cokol', 0, -0.5, 0, w + 0.14, 0.95, d + 0.14, k.cokol);
    b.quad(fm, P(-r, 0, f), P(r, 0, f), P(r, e, f), P(-r, e, f), k.sciana); b.quad('tynk', P(r, 0, -f), P(-r, 0, -f), P(-r, e, -f), P(r, e, -f), k.sciana); b.quad('tynk', P(r, 0, f), P(r, 0, -f), P(r, e, -f), P(r, e, f), k.sciana); b.quad('tynk', P(-r, 0, -f), P(-r, 0, f), P(-r, e, f), P(-r, e, -f), k.sciana);
    // Szczyty; attyka wystaje nad połać.
    const nad = k.schodkowy ? 0.24 : 0.02, gr = k.schodkowy ? 0.26 : 0.02; for (const s of [1, -1]) { const p = s > 0 ? f : -f + gr, q = p - gr, m = s > 0 ? fm : 'tynk', A: [number, number][] = [[-r, e], [r, e], [r, e + nad * 0.7], [0, g + nad], [-r, e + nad * 0.7]]; wielokat(m, A, p, k.sciana); wielokat(m, [...A].reverse(), q, k.sciana); for (const u of [1, -1]) { const X = P(u * r, e + nad * 0.7, p), Y = P(u * r, e + nad * 0.7, q), Z = P(0, g + nad, q), W = P(0, g + nad, p); if (u > 0) b.quad('beton', X, Y, Z, W, '#c9ac93'); else b.quad('beton', Y, X, W, Z, '#c9ac93'); } }
    const ov = k.schodkowy ? -gr : 0.3, sp = 0.22, nx = (g - e) / r; for (const u of [1, -1]) { const X0 = P(u * (r + sp), e - sp * nx + 0.06, f + ov), X1 = P(u * (r + sp), e - sp * nx + 0.06, -f - ov), Y1 = P(0, g + 0.06, -f - ov), Y0 = P(0, g + 0.06, f + ov); if (u > 0) { b.quad(dm, X0, X1, Y1, Y0, k.dach); b.quad('beton', X1, X0, Y0, Y1, '#8d7a68'); } else { b.quad(dm, X1, X0, Y0, Y1, k.dach); b.quad('beton', X0, X1, Y1, Y0, '#8d7a68'); } b.tube('metal', P(u * (r + sp + 0.05), e - sp * nx + 0.02, f + Math.min(ov, 0)), P(u * (r + sp + 0.05), e - sp * nx + 0.02, -f), 0.055, 0.055, 6, '#5b4436'); }
    b.tube(dm, P(0, g + 0.08, f + ov), P(0, g + 0.08, -f - ov), 0.08, 0.08, 6, k.dach);
    // Narożne pilastry, wejście, okna boczne.
    if (k.schodkowy) for (const u of [1, -1]) { bx('tynk', u * (r - 0.17), 0.45, f + 0.05, 0.36, e - 0.45, 0.12, k.sciana); bx('cokol', u * (r - 0.17), -0.3, f + 0.12, 0.62, 0.92, 0.34, k.cokol); bx('tynk', u * (r - 0.17), e - 0.05, f + 0.07, 0.44, 0.1, 0.18, '#dcc7a6'); }
    const { w: dw, h: dh, ostre, kolor } = k.drzwi, y0 = 0.22; bx('beton', 0, -0.3, f + 0.3, dw + 0.7, 0.5, 0.6, '#b8b1a4');
    wielokat('tynk', luk(0, y0, dw + 0.34, dh + 0.2, ostre), f + 0.03, ostre ? '#cf9f86' : '#d8cfba'); wielokat('tynk', luk(0, y0, dw + 0.16, dh + 0.09, ostre), f + 0.04, k.sciana); wielokat('drewnoL', luk(0, y0, dw, dh, ostre), f + 0.05, kolor);
    if (ostre) { for (const u of [1, -1]) for (let i = 0; i < 3; i++) for (const v of [0.13, 0.4]) bx('szyba', u * v * dw * 0.92, y0 + 1.05 + i * 0.36, f + 0.055, dw * 0.19, 0.29, 0.02, '#4a5257'); bx('drewnoL', 0, y0, f + 0.06, 0.06, dh * 0.96, 0.04, '#643a21'); for (const u of [1, -1]) bx('drewnoL', u * dw * 0.25, y0 + 0.18, f + 0.055, dw * 0.34, 0.62, 0.03, '#8b5735'); kwiaty(0, y0, f + 0.35, 0.22, '#f2efe4'); }
    if (k.oculus) { const kolo = (q: number): [number, number][] => Array.from({ length: 16 }, (_, i) => [Math.cos(i * 0.3927) * q, e + 0.45 + Math.sin(i * 0.3927) * q]); wielokat('tynk', kolo(0.36), f + 0.03, '#d9b69c'); wielokat('szyba', kolo(0.27), f + 0.04, '#3a4046'); bx('metal', 0, e + 0.92, f + 0.18, 0.04, 0.04, 0.34, '#2b2d2f'); b.tube('metal', P(0, e + 0.62, f + 0.34), P(0, e + 0.86, f + 0.34), 0.07, 0.1, 6, '#2b2d2f'); }
    if (k.nisza) { wielokat('tynk', luk(0, e + 0.1, 0.62, 1.15), f + 0.03, '#7f9db5'); figura(e + 0.14, f + 0.12, 0.85, ['#e8edf0', '#6f93b8']); }
    for (const u of [1, -1]) if (!k.schodkowy) { const Q = (t: number, y: number): V3 => P(u * (r + 0.02), y, t); for (let i = 0; i < 1; i++) { const q = u > 0 ? [Q(0.3, 1.5), Q(-0.3, 1.5), Q(-0.3, 2.3), Q(0.3, 2.3)] : [Q(-0.3, 1.5), Q(0.3, 1.5), Q(0.3, 2.3), Q(-0.3, 2.3)]; b.quad('szyba', q[0]!, q[1]!, q[2]!, q[3]!, '#5a6064'); } }
    if (k.ozdoby) for (const u of [1, -1]) { bx('metal', u * (r + 0.05), 1.95, f - 0.02, 0.5, 0.045, 0.03, '#26282a'); bx('metal', u * (r + 0.05), 1.72, f + 0.13, 0.045, 0.5, 0.03, '#26282a'); }
    if (k.daszek) { bx('blacha', 0, y0 + dh + 0.22, f + 0.4, dw + 1.1, 0.1, 0.9, k.daszek); wielokat('drewnoL', luk(0, e + 0.55, 0.3, 0.6), f + 0.04, '#4d3a2c'); for (const u of [1, -1]) kwiaty(u * (dw / 2 + 0.42), y0 + 1.5, f + 0.16, 0.26, '#d6457d'); }
    if (k.wiezyczka) { const c = k.wiezyczka, q = f * 0.1; bx('blacha', 0, g - 0.35, q, 0.9, 0.7, 0.9, c); for (let i = 0; i < 6; i++) { const t = i * 1.0472; b.tube('metal', P(Math.cos(t) * 0.32, g + 0.35, q + Math.sin(t) * 0.32), P(Math.cos(t) * 0.32, g + 1.05, q + Math.sin(t) * 0.32), 0.05, 0.05, 6, c); } b.tube('blacha', P(0, g + 1.05, q), P(0, g + 1.15, q), 0.52, 0.52, 10, c); b.tube('blacha', P(0, g + 1.15, q), P(0, g + 1.4, q), 0.34, 0.46, 10, c); b.tube('blacha', P(0, g + 1.4, q), P(0, g + 1.75, q), 0.46, 0.16, 10, c); b.tube('blacha', P(0, g + 1.75, q), P(0, g + 2.35, q), 0.13, 0.02, 8, c); krzyz(g + 2.3, q, 0.5, '#2b2d2f'); } else krzyz(g + nad, f - gr / 2, 0.62, '#5a3a2c', 0.045);
    col?.poly([[-r, f], [r, f], [r, -f], [-r, -f], [-r, f]].map(([o, q]): Pt => [k.p[0] + R[0] * o! + F[0] * q!, k.p[1] + R[1] * o! + F[1] * q!])); return;
  }
  if (k.typ === 'slup') {
    const m = k.mat ?? 'beton'; let y = 0; bx(m, 0, -0.4, 0, k.pietra[0]![0], 0.42, k.pietra[0]![0], k.kolor);
    k.pietra.forEach(([w, h, wn], i) => {
      if (!wn) bx(m, 0, y, 0, w, h, w, k.kolor); else { // cztery narożniki, tło wnęki i łuk
        const g = w * 0.17, t = h * 0.12; bx(m, 0, y, 0, w, t, w, k.kolor); bx(m, 0, y + t, -w * 0.12, w, h - t, w * 0.76, k.kolor); for (const u of [1, -1]) bx(m, u * (w - g) / 2, y + t, w * 0.38, g, h - t, w * 0.24, k.kolor); bx(m, 0, y + h * 0.84, w * 0.38, w, h * 0.16, w * 0.24, k.kolor); wielokat(m, luk(0, y + t, w * 0.56, h * 0.7), w * 0.265, '#7d776b'); figura(y + t, w * 0.36, h * 0.62, i % 2 ? k.figury : [k.figury[1], k.figury[0]]);
        for (const u of [1, -1]) { const Q = (o: number, v: number): V3 => P(u * (w / 2 + 0.012), v, o * u), s = w * 0.27; b.quad(m, Q(s, y + h * 0.2), Q(-s, y + h * 0.2), Q(-s, y + h * 0.75), Q(s, y + h * 0.75), '#8b8475'); }
      }
      y += h; if (h > 0.5) { bx(m, 0, y, 0, w * 1.18, 0.07, w * 1.18, k.kolor); bx(m, 0, y + 0.07, 0, w * 1.06, 0.06, w * 1.06, k.kolor); y += 0.13; }
    });
    if (k.krzyz) krzyz(y, 0, k.krzyz, k.kolor, 0.15, m);
    if (k.posag) { const h = k.posag.h; figura(y, 0, h, ['#e8ecee', '#7fa3c6']); if (k.posag.daszek) { for (const u of [1, -1]) b.tube('metal', P(u * 0.42, y, -0.2), P(u * 0.5, y + h + 0.12, -0.05), 0.018, 0.018, 5, '#3b3d3c'); for (let i = 0; i < 8; i++) { const t0 = (i / 8) * Math.PI, t1 = ((i + 1) / 8) * Math.PI, A = (t: number, f: number) => P(Math.cos(t) * 0.62, y + h + 0.1 + Math.sin(t) * 0.24, f); b.quad('blacha', A(t0, 0.5), A(t0, -0.4), A(t1, -0.4), A(t1, 0.5), '#4c5145'); const D = (t: number, f: number) => P(Math.cos(t) * 0.58, y + h + 0.07 + Math.sin(t) * 0.22, f); b.quad('blacha', D(t1, 0.5), D(t1, -0.4), D(t0, -0.4), D(t0, 0.5), '#4c5145'); } } }
    if (k.wstazki) { ['#c9566a', '#e7d08a', '#6f97c4', '#f0eee6', '#7fae7a'].forEach((c, i) => { for (const s of [1, -1]) b.tube('mat', P(0, y + 0.35, 0.1), P(s * (0.35 + i * 0.22), 1.05, s * 0.5 + (i - 2) * 0.32), 0.014, 0.014, 5, c, false); }); }
    if (k.plotek) { kwiaty(-0.75, 0.02, k.plotek.a / 2 - 0.4, 0.24, '#e9d9ef'); kwiaty(0.7, 0.02, k.plotek.a / 2 - 0.35, 0.22, '#e7b84a'); }
    col?.circle(k.p, k.plotek ? k.plotek.a * 0.6 : 0.75); return;
  }
  const { w, d, dol, h, kolor: c } = k, g = w * 0.17, y1 = dol + h; bx('beton', 0, -0.4, 0, w * 1.5, 0.55, d * 1.5, '#a9a498'); bx('tynk', 0, 0.15, 0, w, dol - 0.15, d, c); bx('beton', 0, dol, 0, w * 1.1, 0.07, d * 1.1, '#c9c4b8');
  for (const u of [1, -1]) bx('tynk', (u * (w - g)) / 2, dol + 0.07, 0, g, h - 0.07, d, c); bx('tynk', 0, dol + 0.07, -d / 2 + 0.06, w - 2 * g, h - 0.07, 0.12, k.tlo); bx('tynk', 0, y1 - 0.28, d / 2 - 0.12, w - 2 * g, 0.28, 0.24, c); bx('tynk', 0, y1, 0, w * 1.08, 0.08, d * 1.08, c); figura(dol + 0.07, 0, h * 0.72, k.figura);
  const s = k.szczyt ?? 0, W = w * 0.64, D = d * 0.66, e = y1 + 0.08;
  if (s) { for (const u of [1, -1]) { const A = P(u * W, e - 0.04, D), B = P(u * W, e - 0.04, -D), C = P(0, e + s, -D), E = P(0, e + s, D); if (u > 0) { b.quad('blacha', A, B, C, E, k.dach); b.quad('blacha', B, A, E, C, k.dach); } else { b.quad('blacha', B, A, E, C, k.dach); b.quad('blacha', A, B, C, E, k.dach); } } wielokat('tynk', [[-w / 2, e], [w / 2, e], [0, e + s - 0.06]], d / 2, c); wielokat('tynk', [[0, e + s - 0.06], [w / 2, e], [-w / 2, e]], -d / 2, c); }
  else { const T = P(0, e + w * 0.55, 0), q = [P(-W, e, D), P(W, e, D), P(W, e, -D), P(-W, e, -D)]; q.forEach((v, i) => b.tri('blacha', v, q[(i + 1) % 4]!, T, [0, 0], [1, 0], [0.5, 1], k.dach)); }
  krzyz(e + (s || w * 0.55) - 0.02, 0, 0.34, '#2b2d2f', 0.028); kwiaty(0, 0.15, d * 0.68, 0.18, '#e6c6d4'); col?.circle(k.p, k.plotek ? k.plotek.a * 0.6 : 0.7);
}
