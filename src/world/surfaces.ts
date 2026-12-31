import type { OsmData, OsmLine } from '../osm/parser';
import { nearestOnSegment, type Pt } from '../osm/projection';
import { inPoly, smooth, rng } from '../core/util';
import { boiska, linie } from './boiska';
import type { Detale } from './detale';

/** Nawierzchnie jako kształty wektorowe: jedno źródło dla rysowania i dla fizyki. */
export type Kind = 'asfalt' | 'kostka' | 'zwir' | 'trawa';
export interface Shape { kind: Kind; poly?: Pt[]; line?: Pt[]; w?: number; red?: number }
export interface Walk { left: Pt[]; right: Pt[]; h: number[]; s: number[]; red: number[]; side: number }

export const ROAD_W = 6.3;
/** Oznakowanie i gładka nawierzchnia dróg obejrzanych na zdjęciach z ulicy (2026). bok: 1 prawa krawędź, -1 lewa, 0 podwójna linia w osi; od–do to y w metrach, xod–xdo opcjonalnie x. Czego tu nie ma, tego na jezdni nie widać. */
const LINIE: Record<string, { bok: 1 | -1 | 0; od: number; do: number; xod?: number; xdo?: number; kreska?: [number, number] }[]> = {
  'way/233663248': [{ bok: 1, od: -618, do: -302 }, { bok: 1, od: -893, do: -620, kreska: [2, 2] }, { bok: -1, od: -1000, do: -962, kreska: [2, 2] }, { bok: 0, od: -1001, do: -900 }, { bok: 0, od: -600, do: -574 }, { bok: 0, od: -362, do: -326 }],
  'way/1075715919': [{ bok: -1, od: -1146, do: -1002, kreska: [2, 2] }, { bok: 0, od: -1146, do: -1001 }],
  'way/1205402867': [{ bok: 1, od: 188, do: 268, kreska: [2, 2] }],
  'way/1107082726': [{ bok: -1, od: 200, do: 400, xod: -585, xdo: -212 }],
};
/** Ulice, na których wjazdy na posesje przecinają chodnik czerwoną kostką (zdjęcia z ulicy, 2026). */
const CZERWONE_WJAZDY = new Set(['way/120510752', 'way/233663248', 'way/1075715919', 'way/1205402867', 'way/174265586']);
export const NIEDZIELSKICH = ['way/120510752', 'way/430625435'];
/** Szerokości zmierzone na ortofotomapie (public/data/szerokosci.json). */
let measured: Record<string, number> = {};
export const setWidths = (m: Record<string, number>) => { measured = m; };
/** Szerokość jezdni: pomiar ręczny → tag width → pomiar z ortofotomapy → wartość typowa dla klasy drogi. */
export const width = (r: OsmLine) => { const w = rawWidth(r), m = measured[r.id] ?? 0; return m < 0 && !HAND.includes(r.id) && !NIEDZIELSKICH.includes(r.id) ? Math.min(w, -m) : w; };
const rawWidth = (r: OsmLine) => {
  const h = r.tags.highway ?? '', tag = parseFloat(r.tags.width ?? '');
  if (NIEDZIELSKICH.includes(r.id)) return ROAD_W;
  if (HAND.includes(r.id)) return h === 'tertiary' ? 7 : 4.2;
  if (tag > 1.5 && tag < 16) return tag;
  const m = Math.max(0, measured[r.id] ?? 0), c = (a: number, b: number, q: number) => (m ? Math.max(a, Math.min(b, m)) : q);
  if (h === 'motorway') return 11;
  if (h === 'motorway_link') return 5.5;
  // Droga krajowa razem z utwardzonym poboczem; 13 m na odcinkach z trzema pasami zmierzone na ortofotomapie przy wjeździe do wsi.
  if (h === 'primary') return r.tags.oneway === 'yes' ? 8.5 : r.tags.lanes === '3' ? 13 : 10;
  if (h === 'tertiary') return c(5.4, 7.2, 6.2);
  if (h === 'service') return r.tags.service === 'parking_aisle' ? 5 : r.tags.service === 'driveway' ? 3 : 3.4;
  if (h === 'track') return 2.6;
  return c(3.6, 6.2, 4.6);
};
/** Drogi przy skrzyżowaniu opisanym ręcznie: ich szerokość jest wpisana w detale.json. */
const HAND: string[] = [];
export const setHand = (ids: string[]) => { HAND.splice(0, HAND.length, ...ids); };
/** Pas opisany ręcznie z ortofotomapy i zdjęć: tu niczego nie dokładamy automatycznie. */
export const byHand = (x: number, y: number) => y > -45 && ((y < 262 && Math.abs(x + 37 + Math.max(0, y - 150) * 0.12) < 13) || (y < 175 && x > -85 && x < 22) || Math.hypot(x + 55, y - 287) < 34 || (x > -56 && x < 4 && y > 286 && y < 342));
const kindOf = (r: OsmLine): Kind => {
  const s = r.tags.surface;
  if (s === 'unpaved' || s === 'dirt' || s === 'ground' || r.tags.highway === 'track') return 'zwir';
  if (s === 'gravel' || s === 'fine_gravel' || s === 'compacted') return 'zwir';
  if (s === 'asphalt') return 'asfalt';
  if (s === 'paving_stones' || s === 'sett' || s === 'concrete:plates' || s === 'grass_paver' || (r.tags.highway === 'service' && (r.tags.service === 'driveway' || (r.tags.service === 'parking_aisle' && byHand(r.pts[0]![0], r.pts[0]![1]))))) return 'kostka';
  return 'asfalt';
};

/** Zagęszcza linię i wygładza załamania osi krzywą Catmulla-Roma (przechodzi przez węzły OSM). */
export function densify(l: readonly Pt[], step = 1): Pt[] {
  const o: Pt[] = [];
  for (let i = 0; i < l.length - 1; i++) {
    const p0 = l[Math.max(0, i - 1)]!, p1 = l[i]!, p2 = l[i + 1]!, p3 = l[Math.min(l.length - 1, i + 2)]!;
    const d = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(1, Math.round(d / step));
    const d0 = Math.max(0.5, Math.hypot(p1[0] - p0[0], p1[1] - p0[1])), d2 = Math.max(0.5, Math.hypot(p3[0] - p2[0], p3[1] - p2[1]));
    for (let k = 0; k < n; k++) {
      const t = k / n, f = (a: number, b: number, c: number, e: number) => {
        const m1 = d * ((b - a) / d0 * d + (c - b) / d * d0) / (d0 + d), m2 = d * ((c - b) / d * d2 + (e - c) / d2 * d) / (d + d2);
        const T1 = i === 0 ? c - b : m1, T2 = i === l.length - 2 ? c - b : m2, t2 = t * t, t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * b + (t3 - 2 * t2 + t) * T1 + (-2 * t3 + 3 * t2) * c + (t3 - t2) * T2;
      };
      o.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  o.push(l.at(-1)!);
  return o;
}
/** Oś drogi wierna linii OSM: narożniki zaokrąglone łukiem, który odchodzi od węzła najwyżej o max metrów. */
export function rounded(l: readonly Pt[], step = 1, max = 0.8): Pt[] {
  const o: Pt[] = []; const to = (q: Pt) => { const p = o.at(-1); if (!p) { o.push(q); return; } const d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.round(d / step); for (let k = 1; k < n; k++) o.push([p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n]); if (d > 0.01) o.push(q); };
  l.forEach((p, i) => {
    const a = l[i - 1], b = l[i + 1]; if (!a || !b) { to(p); return; } const A = Math.hypot(a[0] - p[0], a[1] - p[1]) || 1, B = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1, u: Pt = [(a[0] - p[0]) / A, (a[1] - p[1]) / A], v: Pt = [(b[0] - p[0]) / B, (b[1] - p[1]) / B], half = Math.hypot(u[0] + v[0], u[1] + v[1]) / 2; // = sin(połowa kąta skrętu)
    const t = Math.min(A / 2, B / 2, (2 * max) / Math.max(half, 0.02), 30); if (half < 0.01) { to(p); return; } const s: Pt = [p[0] + u[0] * t, p[1] + u[1] * t], e: Pt = [p[0] + v[0] * t, p[1] + v[1] * t]; to(s); for (const q of bezier([s, p, e], Math.max(2, Math.round((2 * t) / step))).slice(1)) o.push(q);
  });
  return o;
}
/** Oś używana do rysowania: przy skrzyżowaniu opisanym ręcznie dawne wygładzenie, bo do niego odnoszą się wymiary w detale.json. */
/** Ul. Świętego Jana: odwodnienie korytkiem z prefabrykatów w osi jezdni (ortofotomapa GUGiK 4 cm i opis mieszkańca); połowa szerokości korytka w m. */
export const ZE_SCIEKIEM = new Set(['way/174265550']), SCIEK = 0.26, SCIEK_OD = 40;
/** Oś ścieku: zaczyna się 40 m od Niedzielskich, przy samym skrzyżowaniu jest zwykły asfalt. */
export const osScieku = (r: OsmLine, krok: number): Pt[] => { let s = 0; return roadAxis(r, krok).filter((p, i, l) => { if (i) s += Math.hypot(p[0] - l[i - 1]![0], p[1] - l[i - 1]![1]); return s >= SCIEK_OD; }); };
export const roadAxis = (r: OsmLine, step = 1) => (HAND.includes(r.id) || NIEDZIELSKICH.includes(r.id) ? densify(r.pts, step) : rounded(r.pts, step));
export function offset(l: readonly Pt[], d: number | ((i: number) => number)): Pt[] {
  return l.map((p, i) => {
    const a = l[Math.max(0, i - 1)]!, b = l[Math.min(l.length - 1, i + 1)]!, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = typeof d === 'number' ? d : d(i);
    return [p[0] + ((b[1] - a[1]) / L) * q, p[1] - ((b[0] - a[0]) / L) * q];
  });
}

/** Fragment linii między odległościami a i b od początku (ujemne liczone od końca). */
export function along(l: readonly Pt[], a: number, b: number): Pt[] {
  const s = [0]; for (let i = 1; i < l.length; i++) s.push(s[i - 1]! + Math.hypot(l[i]![0] - l[i - 1]![0], l[i]![1] - l[i - 1]![1])); const L = s.at(-1)!; if (a < 0) a += L; if (b <= 0) b += L;
  return l.filter((_, i) => s[i]! >= a - 0.01 && s[i]! <= b + 0.01);
}
export const bezier = ([a, c, b]: readonly [Pt, Pt, Pt], n = 16): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]] as Pt; });

/** Narożniki wszystkich skrzyżowań: łuk między krawędziami sąsiednich ramion schodzących się w węźle OSM. */
function corners(roads: OsmLine[]): (Shape & { over: OsmLine })[] {
  const n = new Map<string, { p: Pt; q: Pt; w: number; r: OsmLine }[]>(), out: (Shape & { over: OsmLine })[] = [];
  for (const r of roads) if (!/construction|motorway/.test(r.tags.highway!)) r.pts.forEach((p, i) => { for (const j of [i - 1, i + 1]) { const q = r.pts[j]; if (!q) continue; const k = r.nodes[i]!, a = n.get(k), e = { p, q, w: width(r) / 2, r }; if (a) a.push(e); else n.set(k, [e]); } });
  for (const arms of n.values()) {
    if (arms.length < 3 || new Set(arms.map((a) => a.r.id)).size < 2) continue; const c = arms[0]!.p; if (byHand(c[0], c[1])) continue;
    const s = arms.map((a) => ({ ...a, a: Math.atan2(a.q[1] - c[1], a.q[0] - c[0]) })).sort((x, y) => x.a - y.a);
    s.forEach((A, i) => {
      const B = s[(i + 1) % s.length]!; let th = B.a - A.a; if (th <= 0) th += Math.PI * 2; if (th > 2.75 || th < 0.35) return;
      // A leży po prawej, B po lewej stronie narożnika; X = przecięcie ich krawędzi.
      const u: Pt = [Math.cos(A.a), Math.sin(A.a)], v: Pt = [Math.cos(B.a), Math.sin(B.a)], ta = (B.w + A.w * Math.cos(th)) / Math.sin(th), tb = (A.w + B.w * Math.cos(th)) / Math.sin(th), X: Pt = [c[0] + u[0] * ta - u[1] * A.w, c[1] + u[1] * ta + u[0] * A.w], lim = (e: typeof A) => Math.hypot(e.q[0] - c[0], e.q[1] - c[1]) + 6;
      const drive = [A, B].some((e) => e.r.tags.highway === 'service' || e.r.tags.highway === 'track'), kr = !drive && [A, B].some((e) => e.r.tags.highway === 'primary'), R = (drive ? 1.8 : kr ? 11 : 5) / Math.tan(th / 2), t = Math.min(R, kr ? 16 : 9, lim(A) - ta, lim(B) - tb); if (!(t > 0.4)) return;
      const [lo, hi] = roads.indexOf(A.r) <= roads.indexOf(B.r) ? [A.r, B.r] : [B.r, A.r]; out.push({ kind: kindOf(lo), over: hi, poly: [...bezier([[X[0] + u[0] * t, X[1] + u[1] * t], X, [X[0] + v[0] * t, X[1] + v[1] * t]], 8), c] });
    });
  }
  return out;
}
/** Oznakowane przejścia dla pieszych z OSM: miejsce, kierunek i szerokość jezdni. */
function zebras(d: OsmData) {
  const n = new Map<string, { r: OsmLine; i: number }>(); for (const r of d.roads) if (/primary|secondary|tertiary|residential|unclassified/.test(r.tags.highway!)) r.pts.forEach((p, i) => n.set(p.join(), { r, i }));
  return d.points.flatMap((q) => {
    const t = q.tags, e = n.get(q.p.join()); if (t.highway !== 'crossing' || !e || byHand(q.p[0], q.p[1]) || t['crossing:markings'] === 'no' || t.crossing === 'unmarked' || !(t.crossing || t['crossing:markings'] || t.crossing_ref || /primary|tertiary/.test(e.r.tags.highway!))) return [];
    const a = e.r.pts[Math.max(0, e.i - 1)]!, b = e.r.pts[Math.min(e.r.pts.length - 1, e.i + 1)]!; return [{ id: q.id, p: q.p, a: Math.atan2(b[0] - a[0], b[1] - a[1]), w: width(e.r) }];
  });
}

/** Podwórka i podjazdy odczytane z ortofotomapy: siatka 1 m, 2 bity na pole (1 kostka, 2 żwir, 3 asfalt). */
export interface Grunt { x0: number; y0: number; w: number; h: number; a: Uint8Array }
/** Sygnalizatory z OSM (poza skrzyżowaniem opisanym ręcznie): miejsce, kurs ruchu, szerokość jezdni i odcinek linii zatrzymania. */
export function stops(d: OsmData) {
  const n = new Map<string, { r: OsmLine; i: number }>(); for (const r of d.roads) if (/primary|tertiary|residential/.test(r.tags.highway!)) r.pts.forEach((p, i) => { if (!n.has(p.join()) || r.tags.highway === 'primary') n.set(p.join(), { r, i }); });
  return d.points.flatMap((q) => {
    const e = n.get(q.p.join()); if (q.tags.highway !== 'traffic_signals' || !e || byHand(q.p[0], q.p[1])) return []; const s = q.tags['traffic_signals:direction'] === 'backward' ? -1 : 1, a = e.r.pts[Math.max(0, e.i - 1)]!, b = e.r.pts[Math.min(e.r.pts.length - 1, e.i + 1)]!, k = Math.atan2((b[0] - a[0]) * s, (b[1] - a[1]) * s), w = width(e.r) / 2, main = e.r.tags.highway === 'primary', three = main && e.r.tags.lanes === '3' && e.r.tags.oneway !== 'yes', one = e.r.tags.oneway === 'yes';
    return [{ id: q.id, p: q.p, a: k, w, main, three, x0: one ? -w + 0.4 : three ? -1.7 : 0.15, x1: main ? w - 1.35 : w - 0.2 }];
  });
}
export function buildSurfaces(d: OsmData, det: Detale, g: Grunt | null = null) {
  const grunt = (x: number, y: number) => { if (!g) return 0; const i = Math.floor(x - g.x0), j = Math.floor(y - g.y0); if (i < 0 || j < 0 || i >= g.w || j >= g.h || byHand(x, y)) return 0; const k = j * g.w + i; return (g.a[k >> 2]! >> ((k & 3) * 2)) & 3; };
  const shapes: Shape[] = [];
  for (const a of d.areas) {
    const t = a.tags, r = a.rings[0]!;
    if (t.amenity === 'parking') shapes.push({ kind: /ground|gravel|unpaved|compacted/.test(t.surface ?? '') ? 'zwir' : /paving|sett|concrete/.test(t.surface ?? '') || (!t.surface && byHand(r[0]![0], r[0]![1])) ? 'kostka' : 'asfalt', poly: r });
    else if (t.landuse === 'construction') shapes.push({ kind: 'zwir', poly: r });
  }
  const pola = boiska(d); for (const b of pola) if (b.typ !== 'trawa') shapes.push({ kind: 'asfalt', poly: b.ring, red: b.typ === 'kosz' ? 1 : 2 });
  // Ścieżki i chodniki z OSM pod jezdniami; równoległe do jezdni dostają krawężnik (niżej).
  const walkLines: { l: Pt[]; w: number; czerw: boolean }[] = [];
  for (const r of d.paths) {
    const h = r.tags.highway!, sf = r.tags.surface ?? '', soft = /ground|dirt|unpaved|gravel|grass|compacted/.test(sf) || (h === 'path' && !sf), w = h === 'path' ? 1.3 : h === 'cycleway' ? 2.4 : h === 'pedestrian' ? 3.5 : parseFloat(r.tags.width ?? '') || 1.7;
    let run: Pt[] = []; const flush = () => { if (run.length > 2) { if (!soft && h !== 'steps' && !r.tags.zatoka) walkLines.push({ l: run, w, czerw: CZERWONE_WJAZDY.has(r.id.replace('/chodnik', '')) }); shapes.push({ kind: soft ? 'zwir' : sf === 'asphalt' ? 'asfalt' : 'kostka', line: run, w, red: r.tags.zatoka === '1' ? 1 : 0 }); } run = []; };
    for (const p of rounded(r.pts, 1.5)) if (byHand(p[0], p[1])) flush(); else run.push(p);
    flush();
  }
  for (const s of det.nawierzchnie) shapes.push({ kind: s.typ, poly: s.obrys, line: s.linia, w: s.szer, red: s.czerwona ? 1 : 0 });
  const roads = [...d.roads].sort((a, b) => width(a) - width(b));
  // Narożnik leży pod szerszą z dwóch dróg, żeby kostka podjazdu nie wchodziła na asfalt.
  const cor = new Map<OsmLine, Shape[]>(); for (const { over, ...c } of corners(roads)) { const l = cor.get(over); if (l) l.push(c); else cor.set(over, [c]); }
  for (const r of roads) if (r.tags.highway !== 'construction') { shapes.push(...(cor.get(r) ?? [])); const h = r.tags.highway!, major = HAND.includes(r.id) || NIEDZIELSKICH.includes(r.id); shapes.push({ kind: kindOf(r), line: roadAxis(r, major ? 1 : h === 'motorway' ? 4 : 2), w: width(r) }); }
  // Oś Niedzielskich: oba odcinki OSM razem, z południa na północ.
  for (const n of det.narozniki) shapes.push({ kind: 'asfalt', poly: [...bezier(n.luk), n.srodek] });
  const line = (id: string) => densify(d.roads.find((r) => r.id === id)!.pts, 1);
  const [a, b] = NIEDZIELSKICH.map((id) => d.roads.find((r) => r.id === id)!);
  const axis = densify([...a!.pts, ...b!.pts.slice(1)], 1);

  const walks: Walk[] = det.chodniki.map((c) => {
    // Krawędź jezdni i metryka: y dla Niedzielskich, metry wzdłuż linii dla reszty.
    const side = c.bok ?? (c.strona === 'wschod' ? 1 : -1), w = c.droga ? width(d.roads.find((r) => r.id === c.droga)!) / 2 : c.luk ? 0 : ROAD_W / 2 + (c.odsun ?? 0);
    const l = c.luk ? bezier(c.luk) : c.droga ? along(line(c.droga), c.od!, c.do!) : axis.filter((p) => p[1] >= c.od! && p[1] <= c.do!), dist = [0]; l.forEach((p, i) => { if (i) dist.push(dist[i - 1]! + Math.hypot(p[0] - l[i - 1]![0], p[1] - l[i - 1]![1])); });
    const key = (i: number) => (c.strona ? l[i]![1] : dist[i]!);
    const lower = (y: number) => c.obnizenia.reduce((m, [u, v]) => Math.min(m, 1 - smooth(u - 1, u, y) * smooth(v + 1, v, y)), 1);
    const h = l.map((_, i) => 0.035 + 0.085 * lower(key(i))), s = dist;
    return { left: offset(l, side * w), right: offset(l, side * (w + c.szer)), h, s, side, red: l.map((_, i) => (c.czerwone.some(([u, v]) => key(i) > u && key(i) < v) ? 1 : 0)) };
  });

  const hand = walks.length;
  const near = (p: Pt, l: readonly Pt[]) => { let m = Infinity, k = 0; for (let i = 1; i < l.length; i++) { const q = nearestOnSegment(p, l[i - 1]!, l[i]!), e = Math.hypot(q[0] - p[0], q[1] - p[1]); if (e < m) { m = e; k = i; } } return { d: m, i: k }; };
  const box = (q: readonly Pt[], m: number) => [Math.min(...q.map((p) => p[0])) - m, Math.min(...q.map((p) => p[1])) - m, Math.max(...q.map((p) => p[0])) + m, Math.max(...q.map((p) => p[1])) + m] as const;
  const boxes = shapes.map((s) => box(s.poly ?? s.line!, (s.w ?? 0) / 2));
  // Indeks 16 m: w każdym polu odcinki i wielokąty od najwyższej warstwy w dół.
  const C = 16, idx = new Map<number, number[]>(), key = (i: number, j: number) => (i + 4096) * 8192 + j + 4096;
  shapes.forEach((s, k) => {
    const put = (b: readonly number[], v: number) => { for (let i = Math.floor(b[0]! / C); i <= Math.floor(b[2]! / C); i++) for (let j = Math.floor(b[1]! / C); j <= Math.floor(b[3]! / C); j++) { const q = key(i, j), a = idx.get(q); if (a) a.push(k, v); else idx.set(q, [k, v]); } };
    if (s.poly) put(boxes[k]!, 0); else for (let i = 1; i < s.line!.length; i++) put(box([s.line![i - 1]!, s.line![i]!], s.w! / 2), i);
  });
  /** Najwyższa warstwa nawierzchni w punkcie, bez chodników. */
  const flat = (x: number, y: number): Kind => {
    const a = idx.get(key(Math.floor(x / C), Math.floor(y / C))); if (!a) return 'trawa';
    for (let q = a.length - 2; q >= 0; q -= 2) { const s = shapes[a[q]!]!, i = a[q + 1]!; if (s.poly) { if (inPoly(x, y, s.poly)) return s.kind; } else { const A = s.line![i - 1]!, B = s.line![i]!, dx = B[0] - A[0], dy = B[1] - A[1], t = Math.max(0, Math.min(1, ((x - A[0]) * dx + (y - A[1]) * dy) / (dx * dx + dy * dy || 1))), ex = A[0] + t * dx - x, ey = A[1] + t * dy - y; if (ex * ex + ey * ey < (s.w! * s.w!) / 4) return s.kind; } }
    return 'trawa';
  };
  const rl = roads.filter((r) => r.tags.highway !== 'construction').map((r) => ({ l: roadAxis(r, 4), w: width(r) / 2, m: !/service|track/.test(r.tags.highway!) })), ri = new Map<number, number[]>();
  rl.forEach((r, k) => { for (let i = 1; i < r.l.length; i++) { const b = box([r.l[i - 1]!, r.l[i]!], r.w + 3); for (let x = Math.floor(b[0] / C); x <= Math.floor(b[2] / C); x++) for (let y = Math.floor(b[1] / C); y <= Math.floor(b[3] / C); y++) { const q = key(x, y), a = ri.get(q); if (a) a.push(k, i); else ri.set(q, [k, i]); } } });
  const edge = (x: number, y: number, m: boolean) => { let e = 9; const a = ri.get(key(Math.floor(x / C), Math.floor(y / C))) ?? []; for (let q = 0; q < a.length; q += 2) { const r = rl[a[q]!]!; if (r.m !== m) continue; const p = nearestOnSegment([x, y], r.l[a[q + 1]! - 1]!, r.l[a[q + 1]!]!); e = Math.min(e, Math.hypot(p[0] - x, p[1] - y) - r.w); } return e; };
  const roadsAt = (x: number, y: number) => edge(x, y, true), main = (x: number, y: number) => edge(x, y, true) < 0.9, service = (x: number, y: number) => edge(x, y, false) < 0.4;
  // Chodniki przy jezdni z OSM: krawężnik od strony ulicy, obniżony na wjazdach i przejściach.
  for (const { l: src, w, czerw } of walkLines) {
    let run: Pt[] = [], side = 0; const l = src.length > 3 ? src : [];
    const flush = () => {
      // Wjazd na posesję: za chodnikiem utwardzony grunt z ortofotomapy na długości 2–10 m.
      const zew = offset(run, side * (w / 2 + 1.6)), brama = run.map(() => false); if (czerw) { let z = -1; for (let i = 0; i <= run.length; i++) { const t = i < run.length && grunt(zew[i]![0], zew[i]![1]) > 0; if (t && z < 0) z = i; if (!t && z >= 0) { const D = (i - z) * 1.5; if (D >= 3 && D <= 12) brama.fill(true, z, i); z = -1; } } }
      if (run.length > 5) for (let q = 0; q < run.length - 1; q += 30) {
        const p = run.slice(Math.max(0, q), q + 31); if (p.length < 3) break; const a = offset(p, (-side * w) / 2), b = offset(p, (side * w) / 2), dist = [0]; p.forEach((e, i) => { if (i) dist.push(dist[i - 1]! + Math.hypot(e[0] - p[i - 1]![0], e[1] - p[i - 1]![1])); });
        const low = p.map((e, i) => (cross(e) || brama[q + i] ? 0.02 : 0.12)), h = low.map((_, i) => (low[Math.max(0, i - 1)]! + low[i]! * 2 + low[Math.min(low.length - 1, i + 1)]!) / 4);
        walks.push({ left: a, right: b, h, s: dist, side, red: p.map((e, i) => (service(e[0], e[1]) || brama[q + i] ? 1 : 0)) }); // czerwona kostka na wjazdach, jak na Niedzielskich
      }
      run = [];
    };
    const reczny = (e: Pt) => walks.slice(0, hand).some((q) => { const m = near(e, q.left).d, z = near(e, q.right).d, W = Math.hypot(q.left[0]![0] - q.right[0]![0], q.left[0]![1] - q.right[0]![1]); return m + z < W + 1.2; }), onRoad = (e: Pt) => roadsAt(e[0], e[1]) < 0 || reczny(e), cross = (e: Pt) => roadsAt(e[0], e[1]) < 0.35 || service(e[0], e[1]);
    l.forEach((e, i) => {
      const n = l[Math.min(i + 1, l.length - 1)]!, o = l[Math.max(0, i - 1)]!, L = Math.hypot(n[0] - o[0], n[1] - o[1]) || 1, r: Pt = [(n[1] - o[1]) / L, -(n[0] - o[0]) / L], q = w / 2 + 0.7, R = main(e[0] + r[0] * q, e[1] + r[1] * q), Lf = main(e[0] - r[0] * q, e[1] - r[1] * q), sd = R && !Lf ? -1 : Lf && !R ? 1 : 0;
      if (onRoad(e) || !sd || (side && sd !== side)) { flush(); side = 0; if (onRoad(e) || !sd) return; }
      side = sd; run.push(e);
    });
    flush();
  }
  const wb = walks.map((w) => { const mid = w.left.map((p, i) => [(p[0] + w.right[i]![0]) / 2, (p[1] + w.right[i]![1]) / 2] as Pt), q = [...w.left, ...w.right]; return { w, mid, x0: Math.min(...q.map((p) => p[0])), x1: Math.max(...q.map((p) => p[0])), y0: Math.min(...q.map((p) => p[1])), y1: Math.max(...q.map((p) => p[1])) }; });
  const wi = new Map<number, number[]>(); wb.forEach((q, k) => { for (let i = Math.floor(q.x0 / C); i <= Math.floor(q.x1 / C); i++) for (let j = Math.floor(q.y0 / C); j <= Math.floor(q.y1 / C); j++) { const e = key(i, j); wi.set(e, [...(wi.get(e) ?? []), k]); } });
  const scieki = roads.filter((r) => ZE_SCIEKIEM.has(r.id)).map((r) => osScieku(r, 2)), naScieku = new Set(scieki.flatMap((l) => l.flatMap((p) => [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => key(Math.floor((p[0] + a * SCIEK) / C), Math.floor((p[1] + b * SCIEK) / C)))))));
  /** Rodzaj nawierzchni i wysokość chodnika nad jezdnią w punkcie. */
  function at(x: number, y: number): { kind: Kind; h: number } {
    for (const k of wi.get(key(Math.floor(x / C), Math.floor(y / C))) ?? []) {
      const q = wb[k]!, { w, mid } = q; if (x < q.x0 || x > q.x1 || y < q.y0 || y > q.y1) continue;
      const c = near([x, y], mid), i = c.i;
      if (c.d < Math.hypot(w.left[i]![0] - w.right[i]![0], w.left[i]![1] - w.right[i]![1]) / 2) return { kind: 'kostka', h: w.h[i]! };
    }
    if (naScieku.has(key(Math.floor(x / C), Math.floor(y / C)))) for (const l of scieki) { const q = near([x, y], l); if (q.d < SCIEK) return { kind: 'kostka', h: -0.025 * (1 - q.d / SCIEK) }; }
    return { kind: flat(x, y), h: 0 };
  }
  /** Punkt stojący na chodniku przesunięty za jego zewnętrzną krawędź (o m metrów); null, gdy nie stoi na chodniku. */
  const zaChodnik = (x: number, y: number, m: number): Pt | null => {
    for (const k of wi.get(key(Math.floor(x / C), Math.floor(y / C))) ?? []) {
      const { w, mid, x0, x1, y0, y1 } = wb[k]!; if (x < x0 || x > x1 || y < y0 || y > y1) continue; const c = near([x, y], mid), i = c.i, a = w.left[i]!, b = w.right[i]!, W = Math.hypot(b[0] - a[0], b[1] - a[1]); if (c.d >= W / 2 || !W) continue;
      const n: Pt = [(b[0] - a[0]) / W, (b[1] - a[1]) / W], d = W + m - ((x - a[0]) * n[0] + (y - a[1]) * n[1]); return [x + n[0] * d, y + n[1] * d];
    }
    return null;
  };
  // Drogi z ruchem: ślady kół, łaty i spękania rysowane tak samo jak na Niedzielskich.
  // Miejsca, w których oznakowanie poziome ma przerwę: wloty innych dróg (węzeł, promień, strona 1 = prawa, −1 = lewa, czy przerywa też oś).
  const arms = new Map<string, OsmLine[]>(); for (const r of roads) if (!/construction|motorway/.test(r.tags.highway!)) for (const k of r.nodes) { const a = arms.get(k); if (a) a.push(r); else arms.set(k, [r]); }
  const cuts = (r: OsmLine) => r.nodes.flatMap((k, i) => (arms.get(k) ?? []).flatMap((o) => {
    if (o === r) return []; const p = r.pts[i]!, a = r.pts[Math.max(0, i - 1)]!, b = r.pts[Math.min(r.pts.length - 1, i + 1)]!, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n: Pt = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], j = o.nodes.indexOf(k);
    return [o.pts[j - 1], o.pts[j + 1]].flatMap((q) => { if (!q) return []; const D = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, c = ((q[0] - p[0]) * n[0] + (q[1] - p[1]) * n[1]) / D; return Math.abs(c) < 0.4 ? [] : [{ p, R: width(o) / 2 / Math.abs(c) + 1.2, side: Math.sign(c), os: !/service|track/.test(o.tags.highway!) }]; });
  }));
  const major = d.roads.filter((r) => /^(tertiary|residential|unclassified|living_street|primary)$/.test(r.tags.highway!) && !NIEDZIELSKICH.includes(r.id) && kindOf(r) === 'asfalt').map((r) => { const l = roadAxis(r, 1); return { id: r.id, l, w: width(r), cuts: /primary|tertiary/.test(r.tags.highway!) ? cuts(r) : [], cls: r.tags.highway!, trzy: r.tags.lanes === '3' && r.tags.oneway !== 'yes', b: box(l, width(r)), hand: HAND.includes(r.id) }; });
  return { shapes, boxes, walks, hand, axis, axisBox: box(axis, 4), at, zaChodnik, flat, major, line, grunt, zatoki: d.paths.filter((r) => r.tags.linia).map((r) => { const l = offset(r.pts, (+r.tags.linia! * parseFloat(r.tags.width!)) / 2); return { l, b: box(l, 1) }; }), zebras: zebras(d), stopy: stops(d), boiska: pola.map((b) => ({ ...b, l: linie(b), b: box(b.ring, 1) })) };
}
export type Surfaces = ReturnType<typeof buildSurfaces>;

/** Rysuje maski: [nawierzchnie: R asfalt, G kostka, B żwir] i [farba: R biała, G czerwona, B zużycie]. */
export function paintMasks(s: Surfaces, det: Detale, r: { x0: number; y0: number; x1: number; y1: number }, px: number, full: boolean, ppx = px) {
  const hit = (b: readonly number[], m = 0) => b[0]! < r.x1 + m && b[2]! > r.x0 - m && b[1]! < r.y1 + m && b[3]! > r.y0 - m;
  // Wiersz 0 płótna to południowy brzeg: ImageBitmap trafia do WebGL bez odwracania.
  const mk = (px: number) => { const c = new OffscreenCanvas(px, Math.round((px * (r.y1 - r.y0)) / (r.x1 - r.x0))), g = c.getContext('2d', { alpha: false })!; g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); const k = px / (r.x1 - r.x0); g.setTransform(k, 0, 0, k, -r.x0 * k, -r.y0 * k); g.lineJoin = 'round'; return g; };
  const m = mk(px), p = mk(full ? ppx : 1), COL: Record<Kind, string> = { asfalt: '#f00', kostka: '#0f0', zwir: '#00f', trawa: '#000' };
  const path = (g: OffscreenCanvasRenderingContext2D, l: readonly Pt[], close = false) => { g.beginPath(); l.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); if (close) g.closePath(); };
  { // Podwórka z ortofotomapy pod wszystkim; rozmycie skalowania i próg w shaderze dają gładki brzeg.
    const M = 3, W = Math.round(r.x1 - r.x0) + 2 * M, K = Math.round(r.y1 - r.y0) + 2 * M, im = new ImageData(W, K); let any = false; for (let j = 0; j < K; j++) for (let i = 0; i < W; i++) { const v = s.grunt(r.x0 - M + i + 0.5, r.y0 - M + j + 0.5), o = (j * W + i) * 4; im.data[o + 3] = 255; if (v) { im.data[o + (v === 3 ? 0 : v)] = 255; any = true; } }
    if (any) { const c = new OffscreenCanvas(W, K); c.getContext('2d')!.putImageData(im, 0, 0); m.imageSmoothingEnabled = true; m.imageSmoothingQuality = 'high'; m.drawImage(c, r.x0 - M, r.y0 - M, W, K); }
  }
  for (const [k, q] of s.shapes.entries()) if (hit(s.boxes[k]!)) for (const g of full ? [m, p] : [m]) {
    g.fillStyle = g.strokeStyle = g === m ? COL[q.kind] : q.red === 2 ? '#ff0' : q.red ? '#0f0' : '#000';
    if (q.poly) { path(g, q.poly, true); g.fill(); } else { path(g, q.line!); g.lineWidth = q.w!; g.lineCap = 'butt'; g.stroke(); }
  }
  if (!full) return { mask: m.canvas, paint: p.canvas };
  // Pobocze: piasek przy krawędzi asfaltu bez krawężnika.
  p.globalCompositeOperation = 'lighter';
  const line = (l: Pt[], w: number, c: string, dash?: number[]) => { path(p, l); p.lineWidth = w; p.strokeStyle = c; p.setLineDash(dash ?? []); p.stroke(); p.setLineDash([]); };
  // Ślady kół i ciemniejszy środek pasa.
  for (const { l: a, w: W, id, b } of [{ l: s.axis, w: ROAD_W, id: 'os', b: s.axisBox }, ...s.major]) {
    if (a.length < 2 || !hit(b)) continue; const R = rng(id), E = W / 2 - 0.35;
    for (const o of W > 5.2 ? [-2.35, -0.85, 0.85, 2.35] : [-0.8, 0.8]) { line(offset(a, o), 0.6, 'rgb(0,0,24)'); line(offset(a, o), 0.3, 'rgb(0,0,18)'); }
    if (LINIE[id]) continue; // nowa nawierzchnia: bez łat i spękań
    // Szew technologiczny w osi jezdni: nierówna, miejscami otwarta szczelina.
    let run: Pt[] = []; const seam = W > 5.2 ? offset(a, () => 0.12 + (R() - 0.5) * 0.09) : []; for (const q of seam) { run.push(q); if (R() < 0.05) { if (run.length > 2) line(run, 0.035 + R() * 0.03, `rgb(0,0,${90 + R() * 90})`); run = []; } } if (run.length > 1) line(run, 0.04, 'rgb(0,0,110)');
    a.forEach((q, i) => {
      const n = a[Math.min(i + 1, a.length - 1)]!, dx = n[0] - q[0], dy = n[1] - q[1], L = Math.hypot(dx, dy) || 1, t: Pt = [dx / L, dy / L], P = (f: number, r: number): Pt => [q[0] + t[0] * f + t[1] * r, q[1] + t[1] * f - t[0] * r];
      if (R() < 0.05) { // łata z zalanym szwem
        const w = 0.6 + R() * 1.7, h = 0.9 + R() * 3.4, r = (R() - 0.5) * (W - 2.1), l = [P(0, r - w / 2), P(0, r + w / 2), P(h, r + w / 2), P(h, r - w / 2), P(0, r - w / 2)]; path(p, l, true); p.fillStyle = `rgb(0,0,${34 + R() * 52})`; p.fill(); line(l, 0.045, 'rgb(0,0,80)');
      }
      if (R() < 0.13) { // spękania podłużne i poprzeczne
        const v = R() < 0.62; let f = 0, r = (R() - 0.5) * (W - 0.7); const l: Pt[] = [P(f, r)];
        for (let k = 0; k < 14; k++) { f += v ? 0.22 + R() * 0.3 : (R() - 0.5) * 0.24; r += v ? (R() - 0.5) * 0.26 : 0.2 + R() * 0.2; if (Math.abs(r) > E + 0.3) break; l.push(P(f, r)); if (R() < 0.12) line([P(f, r), P(f + (R() - 0.5) * 0.7, r + (R() - 0.5) * 0.7)], 0.02, 'rgb(0,0,110)'); }
        line(l, 0.018 + R() * 0.03, `rgb(0,0,${110 + R() * 70})`);
      }
      if (R() < 0.03) { // siatka spękań przy krawędzi
        const r0 = (R() < 0.5 ? -1 : 1) * (E - 0.6 + R() * 0.6); for (let k = 0; k < 16; k++) { const f = R() * 1.6, r = r0 + (R() - 0.5) * 0.9; line([P(f, r), P(f + (R() - 0.5) * 0.5, r + (R() - 0.5) * 0.5)], 0.016, 'rgb(0,0,120)'); }
      }
    });
  }
  // Wycieki pod parkującymi autami i na dojazdach do sygnalizatorów.
  const R = rng(5);
  for (const c of det.auta) { p.fillStyle = 'rgb(0,0,60)'; p.beginPath(); p.arc(c.p[0] + (R() - 0.5), c.p[1] + (R() - 0.5), 0.25 + R() * 0.3, 0, 7); p.fill(); }
  p.globalCompositeOperation = 'source-over';
  for (const z of det.oznakowanie) {
    if (z.typ === 'przejscie') {
      // Pasy na przemian białe i czerwone, wzdłuż osi jezdni.
      const n = 12, w = (ROAD_W - 0.3) / n;
      for (let i = 0; i < n; i++) { p.fillStyle = i % 2 ? (z.czerwone ? '#0f0' : '#000') : '#f00'; p.fillRect(z.x - ROAD_W / 2 + 0.15 + i * w, z.y - 2, w, 4); }
    } else if (z.typ === 'pasy') {
      const a = (z.kat * Math.PI) / 180, t: Pt = [Math.sin(a), Math.cos(a)], n = Math.floor(z.szer); p.fillStyle = '#f00';
      for (let i = 0; i < n; i++) { const r = -z.szer / 2 + (z.szer - n + 0.5) / 2 + i, P = (f: number, q: number): Pt => [z.p[0] + t[0] * f + t[1] * q, z.p[1] + t[1] * f - t[0] * q]; path(p, [P(-2, r), P(-2, r + 0.5), P(2, r + 0.5), P(2, r)], true); p.fill(); }
    } else if (z.typ === 'odcinek') line(z.linia, z.szer, '#f00', z.kreska);
    else if (z.typ === 'wzdluz') line(offset(along(s.line(z.droga), z.od, z.do), z.odsuniecie), z.szer, '#f00', z.kreska);
    else if (z.typ === 'linia') {
      line(offset(s.axis.filter((q) => q[1] > z.od && q[1] < z.do), z.odsuniecie), z.szer, '#f00', z.kreska);
    } else {
      const l = s.axis.filter((q) => q[1] > z.od && q[1] < z.do && Math.round(q[1]) % 2 === 0);
      const e = offset(s.axis.filter((q) => q[1] > z.od && q[1] < z.do), -2.8), i0 = offset(s.axis.filter((q) => q[1] > z.od && q[1] < z.do), -1.2);
      line(e.map((q, i) => (Math.floor(i / 2) % 2 ? q : i0[i]!)).filter((_, i) => i % 2 === 0), 0.12, '#f00'); void l;
    }
  }
  // Oznakowanie dróg opisanych tylko w OSM: oś na drogach zbiorczych, krawędzie na krajowej, pasy na przejściach.
  // Trzy pasy: środkowy to lewoskręt przed sygnalizacją, dalej pole wyłączone z ruchu, a poza dojazdem pas dla kierunku, który ma ich dwa.
  const pasy3 = (l: Pt[]) => {
    const near = l.map((q) => { let m = 1e9, k = 0; for (const z of s.stopy) if (z.three) { const dx = q[0] - z.p[0], dy = q[1] - z.p[1], f = -(dx * Math.sin(z.a) + dy * Math.cos(z.a)); if (f > -2 && f < 160 && Math.hypot(dx, dy) < f + 6 && f < m) { m = f; k = z.a; } } return { m, k }; }), dir = (i: number) => { const a = l[Math.max(0, i - 1)]!, b = l[Math.min(l.length - 1, i + 1)]!; return Math.atan2(b[0] - a[0], b[1] - a[1]); }, L = offset(l, -1.75), P = offset(l, 1.75); let q0 = 0; const typ = (i: number) => { const { m, k } = near[i]!; if (m > 1e8) return 'wolne'; const s2 = Math.cos(k - dir(i)) > 0 ? '+' : '-'; return (m < 28 ? 'stop' : m < 88 ? 'lewo' : m < 135 ? 'pole' : 'wolne') + s2; };
    for (let i = 1; i <= l.length; i++) { if (i < l.length && typ(i) === typ(q0)) continue; const t = typ(q0), a = L.slice(q0, i + 1), b = P.slice(q0, i + 1), fw = t.endsWith('+'), own = fw ? b : a, opp = fw ? a : b;
      if (a.length > 1) { if (t.startsWith('wolne')) { line(a, 0.12, '#f00'); line(offset(a, 0.28), 0.12, '#f00'); line(b, 0.12, '#f00', [4, 2]); } else if (t.startsWith('pole')) { line(a, 0.14, '#f00'); line(b, 0.14, '#f00'); for (let j = q0; j < i - 1; j += 2) { const u = L[j]!, v = P[Math.min(l.length - 1, j + 2)]!; line(fw ? [u, v] : [P[j]!, L[Math.min(l.length - 1, j + 2)]!], 0.5, '#f00'); } } else { line(opp, 0.14, '#f00'); line(own, 0.12, '#f00', t.startsWith('stop') ? undefined : [2, 1]); } } q0 = i; }
    near.forEach(({ m, k }, i) => { for (const f of [12, 34, 58]) if (Math.abs(m - f) < 0.5) { const c = l[i]!, t: Pt = [Math.sin(k), Math.cos(k)], Q = (v: number, r: number): Pt => [c[0] + t[0] * v + t[1] * r, c[1] + t[1] * v - t[0] * r]; line([Q(-2.4, 0.35), Q(0.8, 0.35), Q(1.4, -0.15)], 0.16, '#f00'); path(p, [Q(1.95, -0.05), Q(1.05, -1), Q(0.75, 0.15)], true); p.fillStyle = '#f00'; p.fill();
      const o = 3.4, S = (v: number, r: number) => Q(v, o + r); line([S(-2.4, 0), S(1.2, 0)], 0.16, '#f00'); path(p, [S(2.3, 0), S(1.1, -0.38), S(1.1, 0.38)], true); p.fill(); } });
  };
  for (const z of s.zatoki) if (hit(z.b)) line(z.l, 0.24, '#f00', [2, 2]);
  for (const { l, w, cls, b, hand, cuts, trzy, id } of s.major) {
    const kr = LINIE[id]; if (kr && hit(b)) for (const z of kr) for (const o of z.bok ? [z.bok * (w / 2 - 0.22)] : [-0.13, 0.13]) {
      let q: Pt[] = []; const e = offset(l, o), koniec = () => { if (q.length > 1) line(q, z.bok ? 0.14 : 0.12, '#f00', z.kreska); q = []; }, przerwa = (c: Pt) => cuts.some((x) => (z.bok ? x.side === z.bok : x.os) && Math.hypot(x.p[0] - c[0], x.p[1] - c[1]) < x.R + 1.5);
      l.forEach((c, i) => { if (c[1] < z.od || c[1] > z.do || c[0] < (z.xod ?? -1e9) || c[0] > (z.xdo ?? 1e9) || byHand(c[0], c[1]) || przerwa(c)) koniec(); else q.push(e[i]!); }); koniec();
    }
    if (kr) continue;
    if (hand || !hit(b) || !/primary|tertiary/.test(cls) || w < 5.2) continue; let run: Pt[] = [];
    const flush = () => { if (run.length > 8) { if (trzy) pasy3(run); else line(run, 0.12, '#f00', cls === 'primary' ? [4, 2] : [2, 4]); if (cls === 'primary') for (const o of [-1, 1]) { const e = offset(run, o * (w / 2 - 1.3)); let q: Pt[] = []; run.forEach((c, i) => { if (cuts.some((x) => x.side === o && Math.hypot(x.p[0] - c[0], x.p[1] - c[1]) < x.R + 1)) { if (q.length > 1) line(q, 0.24, '#f00'); q = []; } else q.push(e[i]!); }); if (q.length > 1) line(q, 0.24, '#f00'); } } run = []; };
    for (const q of l) if (byHand(q[0], q[1]) || cuts.some((x) => x.os && Math.hypot(x.p[0] - q[0], x.p[1] - q[1]) < x.R)) flush(); else run.push(q); flush();
  }
  for (const z of s.zebras) {
    if (!hit([z.p[0] - 8, z.p[1] - 8, z.p[0] + 8, z.p[1] + 8])) continue; const t: Pt = [Math.sin(z.a), Math.cos(z.a)], n = Math.floor((z.w - 0.4) / 1), P = (f: number, q: number): Pt => [z.p[0] + t[0] * f + t[1] * q, z.p[1] + t[1] * f - t[0] * q];
    path(p, [P(-2.2, -z.w / 2), P(-2.2, z.w / 2), P(2.2, z.w / 2), P(2.2, -z.w / 2)], true); p.fillStyle = '#000'; p.fill(); p.fillStyle = '#f00';
    for (let i = 0; i < n; i++) { const e = -n / 2 + i + 0.25; path(p, [P(-2, e), P(-2, e + 0.5), P(2, e + 0.5), P(2, e)], true); p.fill(); }
  }
  for (const z of s.boiska) if (hit(z.b)) for (const l of z.l) line(l, z.duze ? 0.13 : 0.09, '#f00');
  for (const z of s.stopy) { if (!hit([z.p[0] - 8, z.p[1] - 8, z.p[0] + 8, z.p[1] + 8])) continue; const t: Pt = [Math.sin(z.a), Math.cos(z.a)], P = (f: number, q: number): Pt => [z.p[0] + t[0] * f + t[1] * q, z.p[1] + t[1] * f - t[0] * q]; path(p, [P(-0.25, z.x0), P(-0.25, z.x1), P(0.25, z.x1), P(0.25, z.x0)], true); p.fillStyle = '#f00'; p.fill(); }
  return { mask: m.canvas, paint: p.canvas };
}
