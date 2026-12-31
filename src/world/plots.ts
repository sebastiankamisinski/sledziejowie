import { MIEJSCA } from './miejsca';
import { przyAutomacie } from './automaty';
import { inPoly, rng } from '../core/util';
import type { OsmData, OsmLine } from '../osm/parser';
import { nearestOnSegment, type Pt } from '../osm/projection';
import type { House } from './buildings';
import type { Detale, Slupek } from './detale';
import { byHand, roadAxis, offset, width, type Surfaces } from './surfaces';
import { nazwaUlicy, ROZMIAR, type Ogrod, type Tablica, type TypOgrodu } from './ogrod';
import { ABC, APTEKA, DELIK, DL_ST, LEW_GR, LEW_QP, OSP_SU, OSP_ZA, PIZZERIA, PUBLICZNE, SKLEP_MW, SKLEP_SU, ZABKA_KO, ZABKA_ZA, ZAK } from './publiczne';
import { KAPLICZKI } from './kapliczki';
import { CARREFOUR, KAPLICA_ST, KAPLICA_ZA, KROPKA, OSP_CZ, OSP_KO } from './obiekty';
/** Remizy i sklepy mają otwarty wjazd, więc nie dostają ogrodzenia frontowego. */
const BEZ_PLOTU = new Set([OSP_CZ, OSP_KO, CARREFOUR, KROPKA, OSP_ZA, OSP_SU, SKLEP_SU, DL_ST, ABC, ZABKA_KO, ZABKA_ZA, LEW_GR, LEW_QP, DELIK, ZAK, APTEKA, SKLEP_MW, PIZZERIA, KAPLICA_ZA, KAPLICA_ST]);

export const CELL = 128;
export const cellKey = (i: number, j: number) => (i + 512) * 1024 + j + 512;
export type Czesc = Pick<Detale, 'ploty' | 'bramy' | 'zywoploty' | 'slupy' | 'przewody' | 'przylacza' | 'znaki' | 'auta' | 'kosze' | 'studzienki' | 'wiaty'> & { ogrod: Ogrod[]; tablice: Tablica[]; };
export const empty = (): Czesc => ({ ploty: [], bramy: [], zywoploty: [], slupy: [], przewody: [], przylacza: [], znaki: [], auta: [], kosze: [], studzienki: [], wiaty: [], ogrod: [], tablice: [] });
/** Rodzaj, kolor i wysokość płotu: stałe dla domu (założenie, z góry nie widać). */
const stylR = (id: string) => { const R = rng(`plot${id}`), k = R(), typ = (['lamele', 'panel', 'klinkier', 'sztachety', 'siatka', 'panel', 'panel', 'siatka', 'sztachety', 'panel', 'siatka', 'panel'] as const)[Math.floor(R() * 12)]!, kolor = typ === 'siatka' ? '#5f6e64' : typ === 'sztachety' ? ['#6b4a30', '#4b3526', '#8f918c'][Math.floor(R() * 3)]! : ['#33363a', '#2c2a28', '#3d4a40', '#4c5154'][Math.floor(R() * 4)]!; return { R, k, typ, kolor, h: 1.35 + R() * 0.35 }; };
const styl = (id: string) => { const { typ, kolor, h } = stylR(id); return { typ, kolor, h }; };
const PAINT = ['#8d9296', '#2a2d31', '#d7d9d8', '#6f1d20', '#24364f', '#a9adae', '#474b4e', '#e8e6df', '#31473a', '#7d7568'];

interface Odc { p: Pt; wjazd: boolean; h: House | null; o?: Ogladane[string][number] }
/** Siatka pól do szybkiego szukania obiektów w pobliżu punktu. */
export class Grid<T> {
  private m = new Map<number, T[]>(); constructor(private s: number) {}
  add(x0: number, y0: number, x1: number, y1: number, v: T) { for (let i = Math.floor(x0 / this.s); i <= Math.floor(x1 / this.s); i++) for (let j = Math.floor(y0 / this.s); j <= Math.floor(y1 / this.s); j++) { const k = (i + 4096) * 8192 + j + 4096, a = this.m.get(k); if (a) a.push(v); else this.m.set(k, [v]); } }
  at(x: number, y: number): readonly T[] { return this.m.get((Math.floor(x / this.s) + 4096) * 8192 + Math.floor(y / this.s) + 4096) ?? []; }
}
const bb = (l: readonly Pt[], m = 0) => [Math.min(...l.map((p) => p[0])) - m, Math.min(...l.map((p) => p[1])) - m, Math.max(...l.map((p) => p[0])) + m, Math.max(...l.map((p) => p[1])) + m] as const;
const inside = (p: Pt, r: readonly Pt[]) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i]!, b = r[j]!; if (a[1] > p[1] !== b[1] > p[1] && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };

/**
 * Otoczenie dróg dla dowolnej komórki świata. Dane OSM: słupy, latarnie, przystanki, przejścia, płoty i żywopłoty narysowane na mapie.
 * Wygenerowane (stałe ziarno = id OSM): ogrodzenia frontowe, słupy niskiego napięcia, auta na podjazdach. Żywopłot powstaje tylko tam, gdzie NMPT pokazuje rośliny.
 */
/** Ogrodzenia zmierzone na ortofotomapie: dla drogi strona lewa i prawa, co 2,5 m osi odległość w dm (0 = brak płotu); null = brak zdjęcia. */
export type Ogrodzenia = Record<string, (number[] | null)[]>;
/** Ogląd z ulicy (data/ploty.json): droga → [od, do (m wzdłuż osi), strona, rodzaj, kolor?]; ma pierwszeństwo przed pomiarem ze zdjęcia lotniczego. */
export type Rodzaj = 'brak' | 'zywoplot' | 'panel' | 'sztachety' | 'klinkier' | 'siatka' | 'lamele' | 'beton' | 'gabion' | 'prety' | 'mata' | /** rząd osobnych tui */ 'tuje';
export type Ogladane = Record<string, [number, number, 'L' | 'P', Rodzaj, string?, Slupek?][]>;
/** Ogrodzenia wpisane punkt po punkcie (klucz „reczne” w ploty.json) i pola, z których znika to, co wygenerowane. */
export interface Reczne { ploty?: Czesc['ploty']; bramy?: Czesc['bramy']; zywoploty?: Czesc['zywoploty']; usun?: [number, number, number, number][]; /** drzewa: x, y, wysokość, gatunek (0 liściaste, 1 świerk, 2 tuja, 3 krzew, 4 bordowe) */ drzewa?: [number, number, number, number][]; usunDrzewa?: [number, number, number, number][] }
const gesto = (l: readonly Pt[]): Pt[] => l.flatMap((p, i) => { const b = l[i + 1]; if (!b) return [p]; const n = Math.max(1, Math.ceil(Math.hypot(b[0] - p[0], b[1] - p[1]) / 1)); return Array.from({ length: n }, (_, k): Pt => [p[0] + ((b[0] - p[0]) * k) / n, p[1] + ((b[1] - p[1]) * k) / n]); });
export class Plots {
  reczne: Reczne = {};
  private ogrody = new Map<number, number[][]>(); private bins = new Map<number, Czesc>(); private done = new Set<string>(); private roadsIn = new Grid<OsmLine>(CELL); private hs = new Grid<{ h: House; wall: (p: Pt) => number }>(40); private axes = new Grid<{ r: OsmLine; a: Pt; b: Pt }>(32); private boki = new Grid<{ a: Pt; b: Pt }>(16); private domy = new Map<number, House[]>(); private zPradem = new Set<string>(); private barriers = new Grid<{ a: Pt; b: Pt }>(16);
  constructor(private d: OsmData, houses: House[], private s: Surfaces, private veg: (x: number, y: number) => number, zyw: Int16Array | null = null, private ogr: Ogrodzenia | null = null, private ogl: Ogladane = {}) {
    if (zyw) for (let i = 0; i < zyw.length; i += 6) { const q = [...zyw.subarray(i, i + 6)].map((v) => v / 10), k = cellKey(Math.floor((q[0]! + q[2]!) / 2 / CELL), Math.floor((q[1]! + q[3]!) / 2 / CELL)), a = this.ogrody.get(k); if (a) a.push(q); else this.ogrody.set(k, [q]); }
    for (const h of houses) { const b = bb(h.ring, 36); this.hs.add(b[0], b[1], b[2], b[3], { h, wall: (p) => (inside(p, h.ring) ? 0 : Math.min(...h.ring.map((a, i) => { const n = nearestOnSegment(p, a, h.ring[(i + 1) % h.ring.length]!); return Math.hypot(n[0] - p[0], n[1] - p[1]); }))) }); }
    for (const r of d.roads) { if (/construction|motorway/.test(r.tags.highway!)) continue; const b = bb(r.pts, 12); this.roadsIn.add(b[0], b[1], b[2], b[3], r); for (let i = 1; i < r.pts.length; i++) { const q = bb([r.pts[i - 1]!, r.pts[i]!], 14); this.axes.add(q[0], q[1], q[2], q[3], { r, a: r.pts[i - 1]!, b: r.pts[i]! }); } }
    for (const h of houses) { const p = h.ring[0]!, k = cellKey(Math.floor(p[0] / CELL), Math.floor(p[1] / CELL)), a = this.domy.get(k); if (a) a.push(h); else this.domy.set(k, [h]); }
    this.reczne = (ogl as unknown as { reczne?: Reczne }).reczne ?? {}; this.osm(); this.tabliceUlic();
    // Tablice prowadzące U-3 na łuku Niedzielskich przy Świętego Jana (z oglądu z ulicy).
    for (const [x, y, k] of [[111.2, -383.2, 20], [110.3, -387, 25], [109, -390.6, 30]] as const) this.bin([x, y]).znaki.push({ p: [x, y], kod: 'U-3', patrzy: k });
    // Płoty między działkami: [x1, y1, x2, y2, czy z obrazu] w dm; rodzaj to założenie, najczęściej siatka.
    for (const z of ogr?.boczne ?? []) { const a: Pt = [z![0]! / 10, z![1]! / 10], e: Pt = [z![2]! / 10, z![3]! / 10], D = Math.hypot(e[0] - a[0], e[1] - a[1]); let t = 0; while (t < D && !this.naJezdni([a[0] + ((e[0] - a[0]) * t) / D, a[1] + ((e[1] - a[1]) * t) / D], t < 2 ? 0.3 : 0.9)) t += 0.5; if (t < 5) continue; t = Math.min(t < D ? t - 0.5 : D, D); const b: Pt = [a[0] + ((e[0] - a[0]) * t) / D, a[1] + ((e[1] - a[1]) * t) / D], m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if ([a, b, m].some((p) => byHand(p[0], p[1]))) continue; const Q = bb([a, b], 3); this.boki.add(Q[0], Q[1], Q[2], Q[3], { a, b }); const R = rng(`bok${z!.join()}`), panel = R() < 0.3, n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)); this.bin(m).ploty.push({ linia: Array.from({ length: n + 1 }, (_, i): Pt => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]), typ: panel ? 'panel' : 'siatka', h: 1.4, kolor: panel ? '#3d4a40' : '#5f6e64' }); }
  }
  private bin(p: Pt) { const k = cellKey(Math.floor(p[0] / CELL), Math.floor(p[1] / CELL)); let b = this.bins.get(k); if (!b) this.bins.set(k, (b = empty())); return b; }
  /** Najbliższa oś drogi (bez jezdni technicznych, jeśli main). */
  near(p: Pt, main = true) { let m = 14, o: { r: OsmLine; a: Pt; b: Pt; q: Pt; d: number } | null = null; for (const e of this.axes.at(p[0], p[1])) { if (main && /service|track/.test(e.r.tags.highway!)) continue; const q = nearestOnSegment(p, e.a, e.b), d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < m) { m = d; o = { ...e, q, d }; } } return o; }
  /** Czy punkt leży na jakiejkolwiek jezdni albo bliżej niż m od jej krawędzi. */
  private naJezdni(p: Pt, m: number) { return this.axes.at(p[0], p[1]).some((e) => { const q = nearestOnSegment(p, e.a, e.b); return Math.hypot(q[0] - p[0], q[1] - p[1]) < width(e.r) / 2 + m; }); }
  /** Czy punkt jest dalej niż m od ścian budynków. */
  clear(p: Pt, m: number) { return !this.hs.at(p[0], p[1]).some((h) => h.wall(p) < m); }
  /** Słup wypadający na jezdni przesunięty na najbliższe pobocze. */
  private off(p: Pt): Pt { for (const e of this.axes.at(p[0], p[1])) { const q = nearestOnSegment(p, e.a, e.b), d = Math.hypot(q[0] - p[0], q[1] - p[1]), m = width(e.r) / 2 + 0.5; if (d < m && d > 0.05) return [q[0] + ((p[0] - q[0]) / d) * m, q[1] + ((p[1] - q[1]) / d) * m]; } return p; }
  inside(p: Pt) { return this.hs.at(p[0], p[1]).some((h) => inPoly(p[0], p[1], h.h.ring)); }
  private free(p: Pt) { return this.s.at(p[0], p[1]).kind === 'trawa' && !this.hs.at(p[0], p[1]).some((h) => h.wall(p) < 0.7); }

  private osm() {
    const d = this.d, s = this.s;
    for (const l of d.lines) {
      const t = l.tags; if (!/^(fence|wall|hedge|retaining_wall|guard_rail)$/.test(t.barrier ?? '')) continue; const R = rng(l.id);
      for (let i = 1; i < l.pts.length; i++) {
        const a = l.pts[i - 1]!, b = l.pts[i]!, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 40)), q = bb([a, b], 3); this.barriers.add(q[0], q[1], q[2], q[3], { a, b });
        const P = (e: number): Pt => [a[0] + ((b[0] - a[0]) * e) / n, a[1] + ((b[1] - a[1]) * e) / n], parts: [Pt, Pt][] = [];
        // Płot z OSM przecięty jezdnią ma tam przerwę.
        for (let k = 0; k < n; k++) { const N = Math.max(1, Math.ceil(L / n)); let from = -1; for (let u = 0; u <= N; u++) { const p = P(k + u / N), hit = this.axes.at(p[0], p[1]).some((e) => { const q = nearestOnSegment(p, e.a, e.b); return Math.hypot(q[0] - p[0], q[1] - p[1]) < width(e.r) / 2 + 0.35; }); if (!hit && from < 0) from = u; if ((hit || u === N) && from >= 0) { const to = hit ? u - 1 : u; if (to > from || (N === 1 && !hit)) parts.push([P(k + from / N), P(k + to / N)]); from = -1; } } }
        for (const [A, B] of parts) { const c: Pt = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; if (byHand(c[0], c[1]) || L < 0.3) continue; const h = parseFloat(t.height ?? '');
          if (t.barrier === 'hedge') this.bin(c).zywoploty.push({ linia: [A, B], h: h || 1.6 + R() * 0.4, w: 0.9, typ: 'tuja' }); else if (t.barrier === 'guard_rail') this.bin(c).ploty.push({ linia: [A, B], typ: 'zolty', h: 0.75, kolor: '#9a9d9e' }); else this.bin(c).ploty.push({ linia: [A, B], typ: /wall/.test(t.barrier!) ? 'beton' : 'panel', h: h || (/wall/.test(t.barrier!) ? 1.2 : 1.5), kolor: ['#33363a', '#3d4a40', '#4c5154'][Math.floor(R() * 3)]! }); }
      }
    }
    // Słupy i przewody linii średniego napięcia dokładnie według OSM.
    for (const l of d.lines) if (l.tags.power === 'minor_line') for (let i = 1; i < l.pts.length; i++) { const a = this.off(l.pts[i - 1]!), b = this.off(l.pts[i]!); if (byHand(a[0], a[1]) && byHand(b[0], b[1])) continue; const c = this.bin(a), n = c.slupy.length; c.slupy.push({ p: a, h: 10.5, typ: 'beton' }, { p: b, h: 10.5, typ: i === l.pts.length - 1 ? 'beton' : 'duch' }); c.przewody.push([n, n + 1]); }
    const zatoki = d.paths.filter((r) => r.tags.zatoka);
    for (const q of d.points) {
      const t = q.tags; if (byHand(q.p[0], q.p[1])) continue; const c = this.bin(q.p);
      if (t.highway === 'street_lamp') { const e = this.near(q.p, false); c.slupy.push({ p: q.p, h: 8, typ: 'beton', lampa: e ? (Math.atan2(e.q[0] - q.p[0], e.q[1] - q.p[1]) * 180) / Math.PI : 0 }); }
      const e = this.near(q.p); if (!e) continue; const dir = Math.atan2(e.b[0] - e.a[0], e.b[1] - e.a[1]), w = width(e.r) / 2, R: Pt = [Math.cos(dir), -Math.sin(dir)], deg = (dir * 180) / Math.PI, side = Math.sign((q.p[0] - e.q[0]) * R[0] + (q.p[1] - e.q[1]) * R[1]) || 1, at = (o: number, f = 0): Pt => [e.q[0] + R[0] * o + Math.sin(dir) * f, e.q[1] + R[1] * o + Math.cos(dir) * f];
      if (t.highway === 'bus_stop') {
        const zat = at(side * (w + 1.2)), z = zatoki.find((r) => r.pts.some((a) => Math.hypot(a[0] - zat[0], a[1] - zat[1]) < 3)), ws = w + (z ? parseFloat(z.tags.width!) : 0), p = e.d > ws + 0.5 ? q.p : at(side * (ws + (z ? 0.7 : 1.1))); c.znaki.push({ p, kod: 'D-15', patrzy: side > 0 ? deg + 180 : deg });
        if (t.shelter === 'yes') { const b = at(side * (ws + (z ? 2.5 : 2.9)), side > 0 ? 3.5 : -3.5); if (!this.hs.at(b[0], b[1]).some((h) => h.wall(b) < 2.4) && s.flat(b[0], b[1]) !== 'asfalt') c.wiaty.push({ p: b, kat: side > 0 ? deg - 90 : deg + 90, dl: 3.6 }); }
      } else if (t.highway === 'stop' || t.highway === 'give_way') { const back = t.direction === 'backward'; c.znaki.push({ p: at((back ? -1 : 1) * (w + 0.8)), kod: t.highway === 'stop' ? 'B-20' : 'A-7', patrzy: back ? deg : deg + 180 }); }
      else if (t.highway === 'traffic_mirror') c.znaki.push({ p: e.d > w + 0.3 ? q.p : at(side * (w + 0.8)), kod: 'lustro', patrzy: side > 0 ? deg - 90 : deg + 90 });
    }
    for (const z of s.zebras) for (const g of [1, -1]) { const p: Pt = [z.p[0] + Math.cos(z.a) * g * (z.w / 2 + 0.8) - Math.sin(z.a) * g * 2.4, z.p[1] - Math.sin(z.a) * g * (z.w / 2 + 0.8) - Math.cos(z.a) * g * 2.4]; this.bin(p).znaki.push({ p, kod: 'D-6s', patrzy: (z.a * 180) / Math.PI + (g > 0 ? 180 : 0) }); }
    for (const a of d.areas) if (a.tags.amenity === 'parking_space') { const r = a.rings[0]!, g = rng(a.id), c: Pt = [(r[0]![0] + r[2]![0]) / 2, (r[0]![1] + r[2]![1]) / 2]; if (r.length !== 5 || byHand(c[0], c[1]) || Math.hypot(c[0] + 21, c[1] - 312) < 70 || g() > 0.42) continue; const e = [0, 1].map((i) => [r[i + 1]![0] - r[i]![0], r[i + 1]![1] - r[i]![1]]).sort((x, y) => Math.hypot(...(y as [number, number])) - Math.hypot(...(x as [number, number])))[0]!; if (Math.hypot(e[0]!, e[1]!) < 4) continue; this.bin(c).auta.push({ p: c, kat: (Math.atan2(e[0]!, e[1]!) * 180) / Math.PI + (g() < 0.4 ? 180 : 0), kolor: PAINT[Math.floor(g() * PAINT.length)]!, typ: (['hatch', 'suv', 'kombi', 'hatch'] as const)[Math.floor(g() * 4)]! }); }
  }

  /** Wszystko, co stoi w komórce; drogi z okolicy liczone przy pierwszym użyciu. */
  cell(i: number, j: number): Czesc {
    const c = this.surowa(i, j), r = this.reczne, tu = (l: readonly Pt[]) => { const p = l[l.length >> 1]!; return Math.floor(p[0] / CELL) === i && Math.floor(p[1] / CELL) === j; };
    if (r.usun?.length) { const w = (l: readonly Pt[]) => r.usun!.some((u) => l.some((p) => p[0] > u[0] && p[0] < u[2] && p[1] > u[1] && p[1] < u[3])); c.ploty = c.ploty.filter((e) => !w(e.linia)); c.zywoploty = c.zywoploty.filter((e) => !w(e.linia)); c.bramy = c.bramy.filter((e) => !w([e.a, e.b])); c.kosze = c.kosze.filter((e) => !w([e.p])); }
    this.odsloniete(c); c.ploty.push(...(r.ploty ?? []).filter((e) => tu(e.linia))); c.bramy.push(...(r.bramy ?? []).filter((e) => tu([e.a, e.b]))); c.zywoploty.push(...(r.zywoploty ?? []).filter((e) => tu(e.linia))); return this.pozaChodnikiem(c);
  }
  /** Przed automatami paczkowymi i na placu przedszkola nie ma niczego wygenerowanego; białe ogrodzenie przedszkola przy Politechnicznej obejrzane z ulicy. */
  private odsloniete(c: Czesc) {
    const tnij = <T extends { linia: Pt[] }>(l: T[]): T[] => l.flatMap((e) => { const g = gesto(e.linia); if (!g.some((p) => przyAutomacie(p, 6))) return [e]; const o: T[] = []; let a: Pt[] = []; const koniec = () => { if (a.length > 2) o.push({ ...e, linia: a }); a = []; }; for (const p of g) if (przyAutomacie(p, 6)) koniec(); else a.push(p); koniec(); return o; });
    c.ploty = tnij(c.ploty); c.zywoploty = tnij(c.zywoploty); c.bramy = c.bramy.filter((e) => ![e.a, e.b].some((p) => przyAutomacie(p, 6))); c.auta = c.auta.filter((e) => !przyAutomacie(e.p, 4.2, 2.6)); c.kosze = c.kosze.filter((e) => !przyAutomacie(e.p, 3));
    const plac = this.d.areas.find((a) => a.id === 'way/777349527')?.rings[0]; if (plac) c.ogrod = c.ogrod.filter((e) => !inPoly(e.p[0], e.p[1], plac));
    const bialy = (p: Pt) => Math.hypot(p[0] + 640, p[1] + 1855) < 16; c.ploty = c.ploty.map((e) => (e.linia.some(bialy) ? { ...e, typ: 'prety', kolor: '#f0f0ec', h: 1.4 } : e)); c.bramy = c.bramy.map((e) => (bialy(e.a) ? { ...e, kolor: '#f0f0ec' } : e));
  }
  /** Płoty, żywopłoty, bramy i kubły nie stoją na chodniku: co na niego wchodzi, odsuwa się za jego zewnętrzną krawędź. */
  private pozaChodnikiem(c: Czesc): Czesc {
    const z = this.s.zaChodnik, linia = (l: Pt[], m: number): Pt[] => { const g = gesto(l); if (!g.some((p) => z(p[0], p[1], m))) return l; const o: Pt[] = []; for (const p of g) { const q = z(p[0], p[1], m) ?? p, a = o.at(-1); if (!a || Math.hypot(q[0] - a[0], q[1] - a[1]) > 0.3) o.push(q); } return o; };
    c.ploty = c.ploty.map((e) => ({ ...e, linia: linia(e.linia, 0.12) })).filter((e) => e.linia.length > 1); c.zywoploty = c.zywoploty.map((e) => ({ ...e, linia: linia(e.linia, e.w / 2 + 0.1) })).filter((e) => e.linia.length > 1);
    c.bramy = c.bramy.map((e) => ({ ...e, a: z(e.a[0], e.a[1], 0.12) ?? e.a, b: z(e.b[0], e.b[1], 0.12) ?? e.b })); c.kosze = c.kosze.map((e) => ({ ...e, p: z(e.p[0], e.p[1], 0.45) ?? e.p })); return c;
  }
  private surowa(i: number, j: number): Czesc {
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const r of this.roadsIn.at((i + a + 0.5) * CELL, (j + b + 0.5) * CELL)) if (!this.done.has(r.id)) { this.done.add(r.id); this.road(r); }
    const k = cellKey(i, j), g = this.ogrody.get(k), dm = this.domy.get(k); if (dm) { this.domy.delete(k); for (const h of dm) this.ogrod(h); } if (!g) return this.bins.get(k) ?? empty(); this.ogrody.delete(k); const c = this.bin([(i + 0.5) * CELL, (j + 0.5) * CELL]);
    // Żywopłoty w głębi działek: położenie, długość i wysokość z NMPT; pomijane tam, gdzie już stoi żywopłot przy ulicy.
    const old = c.zywoploty.slice(); for (const [x0, y0, x1, y1, h, w] of g as [number, number, number, number, number, number][]) {
      const a: Pt = [x0, y0], b: Pt = [x1, y1], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 3)), l = Array.from({ length: n + 1 }, (_, t): Pt => [x0 + ((x1 - x0) * t) / n, y0 + ((y1 - y0) * t) / n]); if (l.some((p) => byHand(p[0], p[1]) || this.s.at(p[0], p[1]).kind !== 'trawa' || this.s.grunt(p[0], p[1]) || this.hs.at(p[0], p[1]).some((q) => q.wall(p) < 0.7) || !!this.near(p, false) && this.near(p, false)!.d < width(this.near(p, false)!.r) / 2 + w / 2 + 0.55)) continue;
      const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (old.some((z) => z.linia.some((q) => Math.hypot(q[0] - m[0], q[1] - m[1]) < 3))) continue; c.zywoploty.push({ linia: l, h: Math.min(3.6, Math.max(0.9, h)), w, typ: h > 1.5 ? 'tuja' : 'lisc', gest: 5 });
    }
    return c;
  }
  /** Nazwa ulicy z OSM na słupku u jej wylotu na inną ulicę. */
  private tabliceUlic() {
    const pub = this.d.roads.filter((r) => /tertiary|secondary|residential|unclassified|living_street/.test(r.tags.highway!) && !r.tags.bridge && r.pts.length > 1), st = new Map<string, OsmLine[]>(), key = (p: Pt) => p.map((v) => v.toFixed(1)).join(); for (const r of pub) for (const p of r.pts) { const a = st.get(key(p)); if (a) a.push(r); else st.set(key(p), [r]); }
    for (const r of pub) { const n = r.tags.name; if (!n) continue; for (const od of [0, 1]) { const l = od ? [...r.pts].reverse() : r.pts, c = l[0]!, inne = (st.get(key(c)) ?? []).filter((q) => q !== r && q.tags.name !== n); if (!inne.length || (st.get(key(c)) ?? []).some((q) => q !== r && q.tags.name === n)) continue; const e = l[1]!, L = Math.hypot(e[0] - c[0], e[1] - c[1]); if (L < 1) continue; const u: Pt = [(e[0] - c[0]) / L, (e[1] - c[1]) / L], W = Math.max(...inne.map(width)) / 2 + 1.6;
      for (const sg of [1, -1]) { const p: Pt = [c[0] + u[0] * W + u[1] * sg * (width(r) / 2 + 1), c[1] + u[1] * W - u[0] * sg * (width(r) / 2 + 1)]; if (byHand(p[0], p[1]) || !this.free(p) || this.axes.at(p[0], p[1]).some((q) => { const z = nearestOnSegment(p, q.a, q.b); return Math.hypot(z[0] - p[0], z[1] - p[1]) < width(q.r) / 2 + 0.5; })) continue; this.bin(p).tablice.push({ p, kat: Math.atan2(u[0], u[1]), t: nazwaUlicy(n) }); break; } } }
  }
  /** Rzeczy w ogrodzie: rodzaj i miejsce to założenie; trawa za domem, z dala od ścian, płotów i ulicy. */
  private ogrod(h: House) {
    if (/retail|commercial|industrial|church|fuel|fire|school|kindergarten|garage|shed/.test(h.tags.building ?? '') || h.tags.shop || h.napis || MIEJSCA.has(h.id) || PUBLICZNE.has(h.id) || byHand(h.ring[0]![0], h.ring[0]![1])) return; const [x0, y0, x1, y1] = bb(h.ring), pow = (x1 - x0) * (y1 - y0); if (pow < 70 || pow > 480) return;
    const R = rng(`rzeczy${h.id}`), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r0 = Math.hypot(x1 - x0, y1 - y0) / 2, chce: TypOgrodu[] = []; for (const [t, q] of [['rabata', 0.5], ['stolik', 0.42], ['trampolina', 0.24], ['basen', 0.12], ['hustawka', 0.14], ['suszarka', 0.2], ['drewno', 0.2], ['piaskownica', 0.1]] as const) if (R() < q) chce.push(t); const mam: { p: Pt; r: number }[] = [];
    for (const typ of chce.slice(0, 3)) { const m = ROZMIAR[typ]; let best: Pt | null = null, bd = -1; for (let k = 0; k < 9; k++) { const t = R() * 6.2832, e = r0 + m + R() * 7, p: Pt = [cx + Math.cos(t) * e, cy + Math.sin(t) * e], n = this.near(p, false), dr = n ? n.d - width(n.r) / 2 : 14; if (KAPLICZKI.some((q) => Math.hypot(q.p[0] - p[0], q.p[1] - p[1]) < m + 5) || dr < m + 2.5 || dr <= bd || !this.clear(p, m + 0.5) || mam.some((q) => Math.hypot(q.p[0] - p[0], q.p[1] - p[1]) < q.r + m + 0.5)) continue; if ([[0, 0], [m, 0], [-m, 0], [0, m], [0, -m]].some(([a, b]) => { const x = p[0] + a!, y = p[1] + b!; return byHand(x, y) || this.s.at(x, y).kind !== 'trawa' || this.s.grunt(x, y) > 0 || this.veg(x, y) > 1; })) continue; if ([this.boki, this.barriers].some((G) => G.at(p[0], p[1]).some((q) => { const z = nearestOnSegment(p, q.a, q.b); return Math.hypot(z[0] - p[0], z[1] - p[1]) < m + 0.3; }))) continue; if (this.s.boiska.some((q) => p[0] > q.b[0] && p[0] < q.b[2] && p[1] > q.b[1] && p[1] < q.b[3])) continue; best = p; bd = dr; }
      if (best) { mam.push({ p: best, r: m }); this.bin(best).ogrod.push({ p: best, kat: h.theta + (typ === 'drewno' ? 0 : R() * 0.5), typ, ziarno: h.id }); } }
  }
  /** Włazy kanalizacyjne w jezdni asfaltowej, co 35–60 m. */
  private wlazy(r: OsmLine, axis: Pt[]) {
    const g = rng(`wlaz${r.id}`), l = offset(axis, (i) => (Math.floor(i / 40) % 2 ? 1 : -1) * Math.min(0.9, width(r) / 5)); for (let i = 4 + Math.floor(g() * 12); i < l.length - 3; i += 14 + Math.floor(g() * 10)) { const p = l[i]!; if (!byHand(p[0], p[1]) && this.s.at(p[0], p[1]).kind === 'asfalt') this.bin(p).studzienki.push(p); }
  }
  private road(r: OsmLine) {
    const hw = r.tags.highway!;
    if (hw === 'service' && r.tags.service === 'parking_aisle' && r.pts.length > 1) { // auta zaparkowane prostopadle do alejki, częściowo zapełnione
      const g = rng(`park${r.id}`), l = roadAxis(r, 0.5), W = width(r) / 2; for (const sg of [-1, 1]) for (let k = 4; k < l.length - 5; k += 5) { if (g() > 0.4) continue; const a = l[k - 1]!, b = l[k + 1]!, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n: Pt = [((b[1] - a[1]) / L) * sg, (-(b[0] - a[0]) / L) * sg], at = (o: number): Pt => [l[k]![0] + n[0] * o, l[k]![1] + n[1] * o], c = at(W + 2.5);
        const paved = (p: Pt) => (this.s.flat(p[0], p[1]) !== 'trawa' || this.s.grunt(p[0], p[1]) > 0) && !byHand(p[0], p[1]) && !this.hs.at(p[0], p[1]).some((h) => h.wall(p) < 1.2) && !this.axes.at(p[0], p[1]).some((e) => { if (e.r === r) return false; const q = nearestOnSegment(p, e.a, e.b); return Math.hypot(q[0] - p[0], q[1] - p[1]) < width(e.r) / 2 + 1; });
        if (!paved(at(W + 0.4)) || !paved(c) || !paved(at(W + 4.4))) continue; this.bin(c).auta.push({ p: c, kat: (Math.atan2(n[0], n[1]) * 180) / Math.PI + (g() < 0.35 ? 180 : 0), kolor: PAINT[Math.floor(g() * PAINT.length)]!, typ: (['hatch', 'suv', 'kombi', 'suv', 'van'] as const)[Math.floor(g() * 4.3)]! }); }
      return;
    }
    if (hw === 'service') { // auto na podjeździe domu
      const g = rng(`auto${r.id}`); if (r.tags.service !== 'driveway' || r.pts.length < 2 || g() > 0.42) return; const l = roadAxis(r, 1), e = l.at(-1)!, far = this.near(e), use = far && this.near(l[0]!) === null ? l[0]! : e, rev = use === l[0]; if (l.length < 11 || (far && far.d < 9 && !rev)) return;
      const k = rev ? 4 : l.length - 5, p = l[k]!, n = l[k + 1]!; if (byHand(p[0], p[1]) || this.hs.at(p[0], p[1]).some((h) => h.wall(p) < 2.6)) return; this.bin(p).auta.push({ p, kat: (Math.atan2(n[0] - p[0], n[1] - p[1]) * 180) / Math.PI + (g() < 0.5 ? 180 : 0), kolor: PAINT[Math.floor(g() * PAINT.length)]!, typ: (['hatch', 'suv', 'kombi', 'suv', 'van'] as const)[Math.floor(g() * 4.4)]! }); return;
    }
    if (!/tertiary|residential|unclassified|living_street/.test(hw) || r.tags.bridge) return;
    const w = width(r) / 2, axis = roadAxis(r, 2.5), W0 = hw === 'tertiary' ? 2.6 : 1.5;
    this.poles(r, axis, w); this.wlazy(r, axis);
    for (const sg of [-1, 1]) {
      const zm = this.zOgladu(r, axis, sg, this.ogr?.[r.id]?.[sg < 0 ? 0 : 1]); if (zm) { this.zmierzone(r, axis, sg, zm); continue; }
      const tries = [W0, W0 + 1.3, W0 + 2.6].map((o) => offset(axis, sg * (w + o))); let cur: Pt[] = [], owner: House | null = null, lane = 0;
      const flush = () => { if (owner && cur.length > 6) this.fence(owner, cur, sg); cur = []; };
      for (let i = 0; i < axis.length; i++) {
        let best: House | null = null, m = 34, k = -1; for (const o of [lane, 0, 1, 2]) if (this.free(tries[o]![i]!)) { k = o; break; }
        if (k >= 0) { const p = tries[k]![i]!; for (const q of this.hs.at(p[0], p[1])) { const e = q.wall(p), z = q.h.ring[0]!, A = axis[i]!; if (e < m && (z[0] - A[0]) * (p[0] - A[0]) + (z[1] - A[1]) * (p[1] - A[1]) > 0) { m = e; best = q.h; } } if (m < 2.2 || byHand(p[0], p[1]) || (best && /retail|commercial|industrial|church|fuel/.test(best.tags.building ?? '')) || (best && (BEZ_PLOTU.has(best.id) || best.tags.shop || (best.napis && !/kindergarten/.test(best.tags.building ?? ''))))) best = null; for (const e of this.axes.at(p[0], p[1])) if (best && e.r !== r && !/service/.test(e.r.tags.highway!)) { const q = nearestOnSegment(p, e.a, e.b); if (Math.hypot(q[0] - p[0], q[1] - p[1]) < width(e.r) / 2 + 1.4) best = null; } for (const e of this.barriers.at(p[0], p[1])) { const q = nearestOnSegment(p, e.a, e.b); if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 2.4) best = null; } }
        if (!best) { flush(); owner = null; continue; } const p = tries[k]![i]!; if (best !== owner || k !== lane) { const last = k === lane ? cur.at(-1) : undefined; flush(); owner = best; lane = k; if (last) cur.push(last); } cur.push(p);
      }
      flush();
    }
  }
  /** Prawdziwa odległość wzdłuż osi dla każdego jej punktu (krok bywa krótszy niż 2,5 m na załamaniach). */
  private droga(axis: Pt[]) { let s = 0; return axis.map((p, i) => (s += i ? Math.hypot(p[0] - axis[i - 1]![0], p[1] - axis[i - 1]![1]) : 0)); }
  private oglad(r: OsmLine, sg: number, s: number) { return this.ogl[r.id]?.find((e) => e[2] === (sg < 0 ? 'L' : 'P') && s >= e[0] && s <= e[1]); }
  private obok(r: OsmLine, sg: number, s: number) { let o: Ogladane[string][number] | undefined, m = 16; for (const e of this.ogl[r.id] ?? []) { if (e[2] !== (sg < 0 ? 'L' : 'P') || /brak|zywoplot|tuje/.test(e[3])) continue; const d = Math.max(e[0] - s, s - e[1]); if (d < m) { m = d; o = e; } } return o; }
  /** Pomiar poprawiony oglądem: „brak” i żywopłot kasują płot, pozostałe rodzaje uzupełniają brakującą odległość. */
  private zOgladu(r: OsmLine, axis: Pt[], sg: number, zm: number[] | null | undefined): number[] | null | undefined {
    if (!zm || !this.ogl[r.id]) return zm; const w = width(r) / 2, m = zm.filter(Boolean).sort((a, b) => a - b), sr = m.length ? m[m.length >> 1]! : (w + 1.6) * 10, S = this.droga(axis); let zyw: Pt[] = [];
    const o = zm.map((v, i) => { const e = this.oglad(r, sg, S[i] ?? 0); if (!e) return v; if (e[3] === 'brak' || e[3] === 'zywoplot' || e[3] === 'tuje') return 0; if (v) return v; for (let k = 1; k < 9; k++) { const q = zm[i - k] || zm[i + k]; if (q) return q; } return Math.round(sr); });
    const at = offset(axis, (i) => sg * ((zm[i] || sr) / 10 + 0.35)), koniec = () => { if (zyw.length > 1) this.bin(zyw[zyw.length >> 1]!).zywoploty.push({ linia: zyw, h: 1.7, w: 0.9, typ: 'tuja' }); zyw = []; };
    axis.forEach((_, i) => { const p = at[i]!; if (this.oglad(r, sg, S[i]!)?.[3] === 'zywoplot' && !byHand(p[0], p[1]) && this.clear(p, 1) && !this.naJezdni(p, 0.8) && this.s.at(p[0], p[1]).kind === 'trawa') zyw.push(p); else koniec(); }); koniec();
    let tj: Pt[] = []; const kt = () => { if (tj.length > 1) this.bin(tj[tj.length >> 1]!).zywoploty.push({ linia: tj, h: 1.9, w: 0.8, typ: 'tuje' }); tj = []; };
    axis.forEach((_, i) => { const p = at[i]!; if (this.oglad(r, sg, S[i]!)?.[3] === 'tuje' && !byHand(p[0], p[1]) && this.clear(p, 0.8) && !this.naJezdni(p, 0.8) && this.s.at(p[0], p[1]).kind === 'trawa') tj.push(p); else kt(); }); kt(); return o;
  }
  /** Płot w zmierzonej odległości od osi; przerwa z bramą tam, gdzie za płotem jest utwardzony wjazd. */
  private zmierzone(r: OsmLine, axis: Pt[], sg: number, zm: number[]) {
    const o = zm.map((v, i) => { if (!v) return 0; const a = zm.slice(Math.max(0, i - 2), i + 3).filter(Boolean).sort((x, y) => x - y); return a[a.length >> 1]! / 10; }), at = offset(axis, (i) => sg * (o[i] || 1)), za = offset(axis, (i) => sg * ((o[i] || 1) + 1.6)), T: Odc[] = [], S = this.droga(axis); let k = 0;
    const koniec = () => { if (T.length > 2) this.odcinek(r, T, sg, k++); T.length = 0; };
    axis.forEach((_, i) => {
      const p = at[i]!, q = za[i]!; if (!o[i] || byHand(p[0], p[1])) return koniec(); let h: House | null = null, m = 34; for (const e of this.hs.at(p[0], p[1])) { const d = e.wall(p); if (d < m) { m = d; h = e.h; } }
      if (m < 0.5 || (h && BEZ_PLOTU.has(h.id)) || this.barriers.at(p[0], p[1]).some((e) => { const n = nearestOnSegment(p, e.a, e.b), A = axis[Math.max(0, i - 1)]!, B = axis[Math.min(axis.length - 1, i + 1)]!, u = [B[0] - A[0], B[1] - A[1]], v = [e.b[0] - e.a[0], e.b[1] - e.a[1]]; return Math.hypot(n[0] - p[0], n[1] - p[1]) < 2 && Math.abs(u[0]! * v[0]! + u[1]! * v[1]!) > 0.8 * Math.hypot(u[0]!, u[1]!) * Math.hypot(v[0]!, v[1]!); }) || this.axes.at(p[0], p[1]).some((e) => { const n = nearestOnSegment(p, e.a, e.b); return Math.hypot(n[0] - p[0], n[1] - p[1]) < width(e.r) / 2 + (e.r === r ? 0.3 : /service/.test(e.r.tags.highway!) ? 1.2 : 0.6); })) return koniec();
      T.push({ p, h, o: this.oglad(r, sg, S[i]!) ?? this.obok(r, sg, S[i]!), wjazd: this.s.at(p[0], p[1]).kind !== 'trawa' || (this.s.at(q[0], q[1]).kind !== 'trawa' || this.s.grunt(q[0], q[1]) > 0) });
    }); koniec();
  }
  private odcinek(r: OsmLine, T: Odc[], sg: number, nr: number) {
    for (let i = 0; i < T.length - 1; ) { // osobny wygląd dla każdej działki
      const h = T[i]!.h; let j = i; const g = T[i]!.o; while (j < T.length - 1 && T[j]!.o === g && (g || T[j]!.h === h || j - i < 3)) j++; if (T.length - 1 - j < 3 && T.at(-1)!.o === g) j = T.length - 1; if (j === i) j++;
      const S0 = styl(h?.id ?? `${r.id}|${sg}|${nr}`), S = g ? { ...S0, typ: g[3] as typeof S0.typ, kolor: g[4] ?? S0.kolor, slupek: g[5] } : S0, c = this.bin(T[(i + j) >> 1]!.p); let cur: Pt[] = [], z = i;
      while (z <= j) { let e = z; while (e < j && T[z]!.wjazd && T[e + 1]!.wjazd) e++; if (T[z]!.wjazd && z > i && e < j && e - z < 3) { const a = T[z - (e === z ? 0 : 0)]!.p, b = T[e === z ? z + 1 : e]!.p; cur.push(a); if (cur.length > 1) c.ploty.push({ linia: cur, ...S }); c.bramy.push({ a, b, ...S }); this.kubel(a, b, sg, `${h?.id ?? r.id}${z}`); cur = [b]; z = (e === z ? z + 1 : e) + 1; } else { cur.push(T[z]!.p); z++; } }
      if (cur.length > 1) c.ploty.push({ linia: cur, ...S }); this.zaPlotem(T.slice(i, j + 1).map((t) => t.p), sg, c, rng(`zyw${h?.id ?? r.id}${nr}`), !!g); i = j;
    }
  }
  /** Kubły przed płotem obok bramy, przy co trzecim domu. */
  private kubel(a: Pt, b: Pt, sg: number, id: string) {
    const g = rng(`kubel${id}`); if (g() > 0.34) return; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u: Pt = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: Pt = [-u[1] * sg, u[0] * sg], ile = g() < 0.4 ? 2 : 1;
    for (let k = 0; k < ile; k++) { const p: Pt = [a[0] - u[0] * (0.7 + k * 0.68) + n[0] * 0.55, a[1] - u[1] * (0.7 + k * 0.68) + n[1] * 0.55]; if (this.s.at(p[0], p[1]).h > 0 || this.axes.at(p[0], p[1]).some((e) => { const q = nearestOnSegment(p, e.a, e.b); return Math.hypot(q[0] - p[0], q[1] - p[1]) < width(e.r) / 2 + 0.45; })) return; this.bin(p).kosze.push({ p, kolor: ['#33373a', '#2c5136', '#c4a21c', '#2b4f86'][Math.floor(g() * 4)]!, typ: 'kubel' }); }
  }
  private zaPlotem(q: Pt[], sg: number, c: Czesc, R: () => number, znany = false) {
    // Przy obejrzanym płocie bez żywopłotu rosną osobne krzewy; gdzie indziej połowa działek ma strzyżony żywopłot (założenie).
    const w = 0.9 + R() * 0.4, k = R(), typ = znany || k > 0.5 ? 'krzaki' as const : k < 0.33 ? 'tuja' as const : 'lisc' as const, l = offset(q, sg * (w / 2 + 0.25)), v = l.map((p) => this.veg(p[0], p[1])); let run: Pt[] = [], lv = 0; const end = () => { if (run.length > 2) c.zywoploty.push({ linia: run, h: Math.min(2.6, 0.9 + (lv / run.length) * 0.65), w, typ }); run = []; lv = 0; }; l.forEach((p, i) => { if (v[i]! > 0 && !this.naJezdni(p, 0.9)) { run.push(p); lv += v[i]!; } else end(); }); end();
  }
  private fence(o: House, cur: Pt[], sg: number) {
    const { R, k, typ, kolor, h } = stylR(o.id);
    const g = 2 + Math.floor(R() * (cur.length - 4)), a = cur.slice(0, g), b = cur.slice(g + 1 < cur.length ? g + 1 : g), c = this.bin(cur[cur.length >> 1]!);
    for (const q of [a, b]) if (q.length > 1) c.ploty.push({ linia: q, typ, h, kolor }); if (a.length && b.length && k < 0.92) c.bramy.push({ a: a.at(-1)!, b: b[0]!, h, kolor, typ });
    // Żywopłot za ogrodzeniem tylko tam, gdzie model pokrycia terenu pokazuje rośliny.
    const kH = R(), typH = kH > 0.5 ? 'krzaki' as const : kH < 0.33 ? 'tuja' as const : 'lisc' as const, wH = 0.9 + R() * 0.4;
    for (const q of [a, b]) { if (q.length < 3) continue; const l = offset(q, sg * (wH / 2 + 0.25)), v = l.map((p) => this.veg(p[0], p[1])); let run: Pt[] = [], lv = 0; const end = () => { if (run.length > 2) c.zywoploty.push({ linia: run, h: Math.min(2.6, 0.9 + (lv / run.length) * 0.65), w: wH, typ: typH }); run = []; lv = 0; }; l.forEach((p, i) => { if (v[i]! > 0 && !this.naJezdni(p, 0.9)) { run.push(p); lv += v[i]!; } else end(); }); end(); }
    if (R() < 0.3 && a.length > 1) { const p = a.at(-1)!, q = a.at(-2)!, L = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1, n: Pt = [((p[1] - q[1]) / L) * sg, (-(p[0] - q[0]) / L) * sg]; c.kosze.push({ p: [q[0] - n[0] * 0.6, q[1] - n[1] * 0.6], kolor: ['#33373a', '#2c5136', '#7b5a2d', '#c4a21c'][Math.floor(R() * 4)]!, typ: 'kubel' }); }
  }
  /** Linia niskiego napięcia wzdłuż zabudowanej ulicy: słup co ok. 38 m po jednej stronie, co drugi z oprawą. */
  private poles(r: OsmLine, axis: Pt[], w: number) {
    if (r.tags.highway === 'living_street') return; const g = rng(`slup${r.id}`); if (r.tags.highway !== 'tertiary' && g() < 0.3) return; // część nowych ulic ma kable w ziemi
    const sg = g() < 0.5 ? -1 : 1, l = offset(axis, sg * (w + 0.95)); let last: { p: Pt; c: Czesc; n: number; h: number } | null = null, wait = 6, k = 0;
    for (const p of l) {
      if (--wait > 0) continue; const ok = !byHand(p[0], p[1]) && this.free(p) && this.hs.at(p[0], p[1]).length > 0 && !this.axes.at(p[0], p[1]).some((e) => { if (e.r === r) return false; const q = nearestOnSegment(p, e.a, e.b); return Math.hypot(q[0] - p[0], q[1] - p[1]) < width(e.r) / 2 + 1; }); if (!ok) { if (wait < -6) last = null; continue; }
      const h = 8.4 + g() * 0.8, typ = g() < 0.45 ? 'beton' as const : 'drewno' as const, mast = { p, h, typ, ...(k++ % 2 ? {} : { lampa: 0 }) }, i = axis[l.indexOf(p)]!; if ('lampa' in mast) mast.lampa = (Math.atan2(i[0] - p[0], i[1] - p[1]) * 180) / Math.PI;
      const c = this.bin(p), n = c.slupy.push(mast) - 1; if (last && Math.hypot(last.p[0] - p[0], last.p[1] - p[1]) < 58) { if (last.c === c) c.przewody.push([last.n, n]); else c.przewody.push([c.slupy.push({ p: last.p, h: last.h, typ: 'duch' }) - 1, n]); }
      let ile = 0; for (const q of this.hs.at(p[0], p[1])) { if (ile > 2) break; const e = q.wall(p), okap = Math.min(5.6, (q.h.m?.[0] ?? 3.4) + 0.25); if (e > 24 || e < 3 || this.zPradem.has(q.h.id) || /garage|shed/.test(q.h.tags.building ?? '')) continue; const R = q.h.ring; let m = 1e9, w: Pt = p; R.forEach((a, i) => { const z = nearestOnSegment(p, a, R[(i + 1) % R.length]!), d = Math.hypot(z[0] - p[0], z[1] - p[1]); if (d < m) { m = d; w = z; } }); this.zPradem.add(q.h.id); c.przylacza.push([n, w[0], w[1], okap]); ile++; }
      last = { p, c, n, h }; wait = 15;
    }
  }
}
