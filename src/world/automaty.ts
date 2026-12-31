import type { Atlas } from '../core/atlas';
import type { MeshBuilder, V3 } from '../core/mesh';
import type { Pt } from '../osm/projection';
import type { Colliders } from './collide';
import type { HeightFn } from './terrain';

/** Automaty paczkowe z OSM (amenity=parcel_locker). Miejsce i operator: OSM; kierunek: ściana albo dojście obok; liczba kolumn: zdjęcia z ulicy tam, gdzie automat widać, inaczej założenie. */
export type Marka = 'inpost' | 'orlen' | 'dhl' | 'allegro' | 'dpd';
export interface Automat { /** środek tylnej krawędzi */ p: Pt; /** azymut, na który patrzy front */ az: number; /** kolumny po 0,46 m */ n: number; ekran: number; m: Marka; daszek?: boolean; slupki?: boolean }
export const KOL = 0.46, GL = 0.62, WYS = 2.12;
export const AUTOMATY: Automat[] = [
  { p: [504.05, 452.93], az: 170, n: 8, ekran: 3, m: 'inpost', daszek: true, slupki: true }, { p: [508.75, 453.73], az: 170, n: 12, ekran: 5, m: 'inpost', slupki: true },
  { p: [-50.35, 327.42], az: 347, n: 10, ekran: 4, m: 'inpost', daszek: true },
  { p: [-1116.3, -399.5], az: 300, n: 8, ekran: 3, m: 'inpost', daszek: true }, { p: [-1385.7, -655.8], az: 236, n: 8, ekran: 3, m: 'inpost', daszek: true },
  { p: [-1613.7, -847.5], az: 209, n: 5, ekran: 2, m: 'dpd' }, { p: [-1618.4, -845.0], az: 209, n: 8, ekran: 3, m: 'orlen' }, { p: [-1623.2, -842.4], az: 209, n: 6, ekran: 2, m: 'dhl' }, { p: [-1628.2, -839.7], az: 209, n: 8, ekran: 3, m: 'allegro' },
  { p: [-1025.4, -2046.1], az: 316, n: 8, ekran: 3, m: 'inpost', daszek: true }, { p: [-882.4, -1790.5], az: 309, n: 8, ekran: 3, m: 'inpost', daszek: true },
  { p: [-896.1, -1801.5], az: 129, n: 6, ekran: 2, m: 'orlen' }, { p: [-895.4, -1758.3], az: 334, n: 6, ekran: 2, m: 'dhl' }, { p: [-890.9, -1756.1], az: 334, n: 6, ekran: 2, m: 'allegro' },
  { p: [1311, -2101], az: 292, n: 10, ekran: 4, m: 'inpost', daszek: true, slupki: true },
];
/** Rysunki frontu w atlasie: dwa układy skrytek, kolumna z ekranem i pas z napisem dla każdego operatora. */
export const AUTOMAT_ZNAKI = ['skrytki|0', 'skrytki|1', ...(['inpost', 'orlen', 'dhl', 'allegro', 'dpd'] as const).flatMap((m) => [`ekran|${m}`, `pas|${m}`])];
const BARWY: Record<Marka, { bok: string; pas: string; napis: string; ekran: string; tekst: string }> = {
  inpost: { bok: '#eceded', pas: '#2f3336', napis: '#ffffff', ekran: '#f2c61f', tekst: 'Paczkomat 24h' }, orlen: { bok: '#eeeeec', pas: '#c8202a', napis: '#ffffff', ekran: '#c8202a', tekst: 'Automat paczkowy' },
  dhl: { bok: '#f2c318', pas: '#f2c318', napis: '#b8161c', ekran: '#b8161c', tekst: 'Automat paczkowy 24/7' }, allegro: { bok: '#e9e7e2', pas: '#e4602a', napis: '#ffffff', ekran: '#e4602a', tekst: 'Automat paczkowy' }, dpd: { bok: '#8f9294', pas: '#5c6062', napis: '#ffffff', ekran: '#b3202c', tekst: 'Automat paczkowy' },
};
export function rysujAutomat(g: CanvasRenderingContext2D, kod: string, w: number, h: number) {
  const [co, x] = kod.split('|') as [string, string], F = '"Segoe UI",Arial,sans-serif';
  if (co === 'pas') { const c = BARWY[x as Marka]; g.fillStyle = c.pas; g.fillRect(0, 0, w, h); g.fillStyle = c.napis; g.font = `700 ${h * 0.62}px ${F}`; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(c.tekst, w / 2, h * 0.54, w * 0.94); return; }
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#5b5f61'; g.fillRect(0, 0, 2, h);
  if (co === 'skrytki') {
    const wys = x === '0' ? [3, 1, 1, 2, 1, 1, 2, 3] : [2, 2, 1, 1, 1, 1, 3, 1, 2], s = wys.reduce((a, b) => a + b, 0); let y = 0;
    for (const k of wys) { const d = (h * k) / s, l = g.createLinearGradient(0, y, 0, y + d); l.addColorStop(0, '#ffffff'); l.addColorStop(1, '#eceded'); g.fillStyle = l; g.fillRect(3, y + 2, w - 5, d - 3); g.strokeStyle = '#6d7173'; g.lineWidth = 1.6; g.strokeRect(2.5, y + 1.5, w - 4, d - 2); g.fillStyle = '#a9adaf'; g.fillRect(w - 13, y + d / 2 - 4, 5, 8); y += d; } return;
  }
  const c = BARWY[x as Marka]; g.fillStyle = '#34383b'; g.fillRect(3, 0, w - 5, h); g.fillStyle = c.ekran; g.fillRect(3, 0, w - 5, h * 0.2);
  const l = g.createLinearGradient(0, h * 0.27, w, h * 0.42); l.addColorStop(0, '#dcebf3'); l.addColorStop(1, '#7fa9c2'); g.fillStyle = '#0f1214'; g.fillRect(w * 0.12, h * 0.255, w * 0.76, h * 0.185); g.fillStyle = l; g.fillRect(w * 0.17, h * 0.268, w * 0.66, h * 0.158);
  g.fillStyle = '#ffffff'; g.fillRect(w * 0.24, h * 0.3, w * 0.4, h * 0.018); g.fillRect(w * 0.24, h * 0.335, w * 0.52, h * 0.014); g.fillStyle = c.ekran; g.fillRect(w * 0.24, h * 0.372, w * 0.3, h * 0.03);
  g.fillStyle = '#0f1214'; g.fillRect(w * 0.2, h * 0.475, w * 0.28, h * 0.05); g.fillStyle = '#8f9497'; g.fillRect(w * 0.58, h * 0.475, w * 0.24, h * 0.05); g.fillStyle = '#e9eaea'; g.fillRect(6, h * 0.58, w - 11, h * 0.4); g.strokeStyle = '#6d7173'; g.lineWidth = 1.6; g.strokeRect(6, h * 0.58, w - 11, h * 0.4);
}
/** Ściana frontu: P(od lewej dla patrzącego, wysokość, wysunięcie). */
export const lico = (p: Pt, q: Pt) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), d: Pt = [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; return { L, d, P: (a: number, z: number, o = 0): V3 => [p[0] + d[0] * a + d[1] * o, z, -(p[1] + d[1] * a - d[0] * o)], r: [d[0], 0, -d[1]] as V3 }; };
export type Lico = ReturnType<typeof lico>;
/** Bryła na ścianie: od wysunięcia o0 do o1, zamknięta z pięciu stron. */
export function belka(b: MeshBuilder, S: Lico, m: string, a0: number, a1: number, z0: number, z1: number, o0: number, o1: number, k: string) {
  const { P } = S, q = (A: V3, B: V3, C: V3, D: V3) => b.quad(m, A, B, C, D, k);
  if (b.fine) b.listwa(m, P, a0, a1, z0, z1, o0, o1, k); else { q(P(a0, z0, o1), P(a1, z0, o1), P(a1, z1, o1), P(a0, z1, o1)); q(P(a0, z1, o1), P(a1, z1, o1), P(a1, z1, o0), P(a0, z1, o0)); q(P(a1, z0, o1), P(a1, z0, o0), P(a1, z1, o0), P(a1, z1, o1)); q(P(a0, z0, o0), P(a0, z0, o1), P(a0, z1, o1), P(a0, z1, o0)); q(P(a0, z0, o0), P(a1, z0, o0), P(a1, z0, o1), P(a0, z0, o1)); }
}
/** Miejsce zajęte przez automat i dojście do niego (m = głębokość dojścia): tam nie stają wygenerowane płoty, auta ani krzaki. */
export const przyAutomacie = (p: Pt, m: number, bok = 0.8) => AUTOMATY.some((a) => { const t = (a.az * Math.PI) / 180, x = p[0] - a.p[0], y = p[1] - a.p[1], o = x * Math.sin(t) + y * Math.cos(t), s = Math.abs(-x * Math.cos(t) + y * Math.sin(t)); return o > -0.5 && o < m && s < (a.n * KOL) / 2 + bok; });
export function buildAutomat(a: Automat, b: MeshBuilder, H: HeightFn, atlas: Atlas, col: Colliders | null) {
  const L = a.n * KOL, t = (a.az * Math.PI) / 180, d: Pt = [-Math.cos(t), Math.sin(t)], S = lico([a.p[0] - (d[0] * L) / 2, a.p[1] - (d[1] * L) / 2], [a.p[0] + (d[0] * L) / 2, a.p[1] + (d[1] * L) / 2]), c = BARWY[a.m];
  const w = (x: number, o: number): Pt => { const q = S.P(x, 0, o); return [q[0], -q[2]]; }, g = [w(0, 0), w(L, 0), w(0, GL), w(L, GL)].map((p) => H(p[0], p[1])), Z = Math.max(...g) + 0.1, low = Math.min(...g) - 0.2;
  belka(b, S, 'plastik', 0, L, Z, Z + WYS, 0, GL, c.bok); b.quad('plastik', S.P(L, Z, 0), S.P(0, Z, 0), S.P(0, Z + WYS, 0), S.P(L, Z + WYS, 0), c.bok);
  if (!col) return;
  belka(b, S, 'beton', -0.12, L + 0.12, low, Z, -0.1, GL + 0.14, '#a7a49c');
  for (let i = 0; i < a.n; i++) { const s = atlas.sign(i === a.ekran ? `ekran|${a.m}` : `skrytki|${(i * 7 + a.n) % 3 ? 1 : 0}`)!; atlas.panel(b, s.uv, S.P((i + 0.5) * KOL, Z + WYS / 2, GL + 0.006), S.r, KOL, WYS - 0.04); }
  if (b.fine) for (let i = 0; i <= a.n; i++) belka(b, S, 'plastik', Math.max(0, i * KOL - 0.012), Math.min(L, i * KOL + 0.012), Z, Z + WYS, GL, GL + 0.014, c.bok);
  const pas = atlas.sign(`pas|${a.m}`)!, top = Z + WYS;
  if (a.daszek) { belka(b, S, 'plastik', -0.1, L + 0.1, top, top + 0.2, -0.05, GL + 0.62, '#f1f1ef'); belka(b, S, 'swiatlo', L * 0.2, L * 0.8, top - 0.02, top, GL + 0.25, GL + 0.33, '#ffffff'); atlas.panel(b, pas.uv, S.P(L / 2, top + 0.1, GL + 0.625), S.r, 1.9, 0.18); }
  else { belka(b, S, 'plastik', -0.02, L + 0.02, top, top + 0.24, 0, GL + 0.05, c.pas); atlas.panel(b, pas.uv, S.P(L / 2, top + 0.12, GL + 0.056), S.r, 2.1, 0.2); }
  if (a.slupki) for (let x = 0.3; x < L; x += 1.5) { const p = w(x, GL + 1.15), z = H(p[0], p[1]); b.tube('metal', [p[0], z - 0.1, -p[1]], [p[0], z + 0.85, -p[1]], 0.055, 0.055, 12, '#e3b51c'); b.tube('metal', [p[0], z + 0.55, -p[1]], [p[0], z + 0.68, -p[1]], 0.057, 0.057, 12, '#22262a'); col.circle(p, 0.07); }
  col.line([w(0, GL / 2), w(L, GL / 2)], GL / 2);
}
