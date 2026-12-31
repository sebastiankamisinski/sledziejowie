import { address, type OsmArea, type OsmData, type Tags } from '../osm/parser';
import { distToLine, type Pt } from '../osm/projection';
import { clamp, rng } from '../core/util';
import type { Atlas } from '../core/atlas';
import type { MeshBuilder, V3 } from '../core/mesh';
import type { HeightFn } from './terrain';

type RoofKind = 'dwuspadowy' | 'kopertowy' | 'plaski';
interface Part { u0: number; u1: number; v0: number; v1: number; typ: RoofKind; kalenica: 'u' | 'v'; kat?: number }
/** Wpis w overrides.json (klucz: id OSM). Wszystkie pola opcjonalne. */
export interface Override {
  nazwa?: string; numer?: string; kolor?: string; cokol?: string; okap?: number; pietra?: number; okna?: boolean; duzeOkna?: boolean; lizeny?: string; /** true albo położenie 0–1 na elewacji od ulicy */ facjatka?: boolean | number; balkon?: boolean; pv?: boolean; szyld?: string;
  /** budynku już nie ma (widać na nowszym zdjęciu z ulicy) */ usuniety?: boolean; rynna?: string; rama?: string; pokrycie?: 'dachowka' | 'blacha'; czesc?: boolean; garaz?: boolean; /** wysokość podłogi nad terenem */ podloga?: number; kondygnacje?: number; /** okna: szerokość, wysokość, parapet nad podłogą */ okno?: [number, number, number];
  /** kolor dachu z oglądu, gdy bryła zostaje z pomiaru */ dachKolor?: string;
  /** okładzina ścian i osobno szczytu, z oglądu z ulicy */ mat?: Okladzina; szczyt?: [Okladzina, string];
  /** elewacja od ulicy: azymut, na który patrzy, i otwory od lewej: [rodzaj, środek 0–1, szerokość, dół nad podłogą, wysokość]; o okno, d drzwi, b balkon, r okno balkonowe z barierką, g brama, p okno piwnicy */
  przod?: number; front?: [('o' | 'd' | 'b' | 'r' | 'g' | 'p'), number, number, number, number][]; ganek?: boolean; /** kalenica prostopadła do ulicy */ szczytem?: boolean; /** skrzydła pod wspólnym okapem, bez osobnych pomiarów */ jedna?: boolean; /** jedna bryła na cały obrys: bez osobnych szczytów nad wykuszami */ bryla?: boolean; podbitka?: string; polaciowe?: number[]; lukarny?: (number | [number, number])[]; /** okładzina facjatki i lukarn */ lukMat?: [Okladzina, string]; /** pół szerokości facjatki w m */ facjatkaPol?: number; /** dom z osiedla: balkon facjatki na dwóch kolumnach, drewniana balustrada, okna z łukiem */ kolumny?: string; bramaKol?: string;
  /** dom w dwóch kolorach: [granica 0–1 od lewej, ściany, dach, pokrycie] dla lewej części */ podzial?: [number, string, string, string];
  /** pozostałe opisane ściany: [azymut, otwory od lewej jak w front] */ boki?: [number, NonNullable<Override['front']>][];
  /** balkon na elewacji od ulicy: [od, do] jako ułamek szerokości; listwy = pozioma balustrada */ balkonSzer?: [number, number]; listwy?: string;
  /** kominy: położenia 0–1 od lewej elewacji od ulicy i kolor */ kominy?: { poz: number[]; kolor: string }; /** cyfry numeru na ścianie: [środek 0–1, wysokość nad podłogą] */ cyfry?: [number, number];
  /** połać przedłużona nad taras: azymut ściany, szerokość, kolor szalunku */ zadaszenie?: [number, number, string];
  dach?: { typ?: RoofKind; kalenica?: 'u' | 'v'; pokrycie?: 'dachowka' | 'blacha'; kolor?: string; kat?: number; bryly?: Part[] };
}
export type Okladzina = 'tynk' | 'klinkier' | 'siding' | 'deski' | 'pustak' | 'eternit';
/** Pomiar z NMPT i ortofotomapy: okap nad cokołem, kąt, rodzaj (d/k/p), kalenica, kolor, błąd dopasowania. */
export type Pomiar = [number, number, string, string, string, number, (-1 | 0 | 1)?, ([number, number, string, string] | 0)[]?];
type Rect = { u0: number; u1: number; v0: number; v1: number };
/** Część prostokąta r poza wcześniejszymi prostokątami; null, gdy nie zostaje jeden prostokąt. */
export function trimRect(r: Rect, prev: Rect[]): Rect | null {
  const q = { ...r }, E = 0.05;
  for (const p of prev) {
    if (p.u1 <= q.u0 + E || p.u0 >= q.u1 - E || p.v1 <= q.v0 + E || p.v0 >= q.v1 - E) continue;
    if (p.v0 <= q.v0 + E && p.v1 >= q.v1 - E) { if (p.u0 <= q.u0 + E) q.u0 = p.u1; else if (p.u1 >= q.u1 - E) q.u1 = p.u0; else return null; }
    else if (p.u0 <= q.u0 + E && p.u1 >= q.u1 - E) { if (p.v0 <= q.v0 + E) q.v0 = p.v1; else if (p.v1 >= q.v1 - E) q.v1 = p.v0; else return null; }
    else return null;
  }
  return q.u1 - q.u0 > 0.5 && q.v1 - q.v0 > 0.5 ? q : null;
}
/** Obrys sumy prostokątów (największa pętla), przeciwnie do zegara. */
function outline(rs: Rect[]): Pt[] {
  const uq = (a: number[]) => [...new Set(a.map((v) => Math.round(v * 100) / 100))].sort((x, y) => x - y), U = uq(rs.flatMap((r) => [r.u0, r.u1])), V = uq(rs.flatMap((r) => [r.v0, r.v1])), f = (i: number, j: number) => i >= 0 && j >= 0 && i < U.length - 1 && j < V.length - 1 && rs.some((r) => { const u = (U[i]! + U[i + 1]!) / 2, v = (V[j]! + V[j + 1]!) / 2; return u > r.u0 && u < r.u1 && v > r.v0 && v < r.v1; });
  const nx = new Map<string, string>(); for (let i = 0; i < U.length - 1; i++) for (let j = 0; j < V.length - 1; j++) if (f(i, j)) { if (!f(i, j - 1)) nx.set(`${i},${j}`, `${i + 1},${j}`); if (!f(i + 1, j)) nx.set(`${i + 1},${j}`, `${i + 1},${j + 1}`); if (!f(i, j + 1)) nx.set(`${i + 1},${j + 1}`, `${i},${j + 1}`); if (!f(i - 1, j)) nx.set(`${i},${j + 1}`, `${i},${j}`); }
  let best: Pt[] = [], bA = 0; while (nx.size) { const o: Pt[] = []; let k = nx.keys().next().value!; while (nx.has(k)) { const [i, j] = k.split(',').map(Number); o.push([U[i!]!, V[j!]!]); const n = nx.get(k)!; nx.delete(k); k = n; } const A = o.reduce((s, p, i) => s + p[0] * o[(i + 1) % o.length]![1] - o[(i + 1) % o.length]![0] * p[1], 0) / 2; if (A > bA) { bA = A; best = o; } }
  return best.filter((p, i) => { const a = best[(i + best.length - 1) % best.length]!, b = best[(i + 1) % best.length]!; return Math.abs((p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0])) > 1e-6; });
}
/** Skrzydła o innej zmierzonej wysokości niż bryła główna stają się osobnymi bryłami (np. parterowy garaż przy piętrowym domu). */
export function splitHouse(h: House): House[] {
  const S = h.m?.[7]; if (!S || h.o.dach || h.o.okap || h.o.jedna) return [h];
  const n = h.ring.length, cx = h.ring.reduce((s, p) => s + p[0], 0) / n, cy = h.ring.reduce((s, p) => s + p[1], 0) / n, c = Math.cos(h.theta), s = Math.sin(h.theta), loc = h.ring.map(([x, y]): Pt => [(x - cx) * c + (y - cy) * s, -(x - cx) * s + (y - cy) * c]), back = (l: Pt[]) => l.map(([u, v]): Pt => [cx + u * c - v * s, cy + u * s + v * c]);
  const R = decompose(loc), T = R.map((r, i) => (i ? trimRect(r, R.slice(0, i)) : r)), k = rng(`kol${h.id}`), pick = <X,>(a: X[]) => a[Math.floor(k() * a.length)]!, o: Override = { ...h.o, kolor: h.o.kolor ?? pick(WALLS), cokol: h.o.cokol ?? '#8d8579', pokrycie: ((l) => h.o.pokrycie ?? l)(k() < 0.75 ? 'dachowka' as const : 'blacha' as const), rynna: ((l) => h.o.rynna ?? l)(k() < 0.5 ? '#5b3a2c' : '#4a4a4a'), rama: ((l) => h.o.rama ?? l)(k() < 0.55 ? '#efefec' : '#5a3c28') };
  const main = R.filter((_, i) => !i || !S[i - 1] || !T[i]), out: House[] = [{ ...h, ring: back(outline(main)), o }];
  R.forEach((_, i) => { const q = i && S[i - 1], t = T[i]; if (!q || !t) return; const a = (t.u1 - t.u0) * (t.v1 - t.v0); out.push({ id: `${h.id}#${i}`, tags: { building: 'yes' }, theta: h.theta, ring: back([[t.u0, t.v0], [t.u1, t.v0], [t.u1, t.v1], [t.u0, t.v1]]), o: { ...o, nazwa: undefined, numer: undefined, szyld: undefined, facjatka: false, balkon: false, front: undefined, ganek: false, polaciowe: undefined, lukarny: undefined, podzial: undefined, szczyt: undefined, szczytem: undefined, podloga: undefined, kondygnacje: undefined, boki: undefined, balkonSzer: undefined, cyfry: undefined, zadaszenie: undefined, kominy: undefined, czesc: true, pietra: 1, garaz: q[0] < 3.8 && a > 13 && a < 50 && k() < 0.6 }, m: [q[0], q[1], q[2], q[3], h.m![4], 0.5, 0] }); });
  return out;
}
export interface House { id: string; tags: Tags; ring: Pt[]; o: Override; theta: number; m?: Pomiar; /** nazwa sklepu lub instytucji z OSM */ napis?: string; /** witryna na parterze przy wejściu */ sklep?: boolean }
/** Szyld z samą nazwą, bez logo; kolor stały dla nazwy. */
export const szyldStyl = (n: string) => { const [bg, fg] = ([['#234f7d', '#ffffff'], ['#8c2f2a', '#ffffff'], ['#2f6246', '#ffffff'], ['#f1ede2', '#2a3238'], ['#e9b93a', '#2a2418'], ['#4a4e52', '#ffffff']] as const)[Math.floor(rng(`szyld${n}`)() * 6)]!; return { bg, fg, px: 40, pad: 22 }; };
/** Kolor dachu z ortofotomapy: odjęte zamglenie, nasycenie dobrane tak, żeby domy znane ze zdjęć wyszły zgodnie z nimi. */
export function roofColor(hex: string) {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), g = (v[0]! + v[1]! + v[2]!) / 3, q = v.map((c, i) => clamp(g * 0.76 + (c - g) * 1.65 - (i === 2 ? 4 : 0), 24, 205));
  return '#' + q.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('');
}
const WALLS = ['#e9dfc8', '#efe9dc', '#e6d3a8', '#dcc9a4', '#d9d5cc', '#ead9c0', '#d8c3b0', '#e3e0d6', '#cfd3cc', '#e8cfa0', '#c9bfae', '#f0ebe2'];
const ROOFS = ['#6b4034', '#7d4a39', '#4f3d38', '#3d3c3d', '#5b3a35', '#8a5442', '#434242', '#35373a', '#5d4a42', '#46474a'];

export function collectHouses(d: OsmData, extra: { id: string; obrys: Pt[]; zastepuje?: string }[], ov: Record<string, Override>): House[] {
  const gone = new Map(extra.filter((e) => e.zastepuje).map((e) => [e.zastepuje!, e.id]));
  const byId = new Map(d.buildings.map((b) => [b.id, b]));
  const src: OsmArea[] = [...d.buildings.filter((b) => !gone.has(b.id)), ...extra.map((e) => ({ id: e.id, tags: e.zastepuje ? byId.get(e.zastepuje)?.tags ?? {} : {}, rings: [e.obrys] }))];
  return src.map((b) => {
    let r = b.rings[0]!.slice();
    if (r[0]![0] === r.at(-1)![0] && r[0]![1] === r.at(-1)![1]) r.pop();
    const area = r.reduce((s, p, i) => s + p[0] * r[(i + 1) % r.length]![1] - r[(i + 1) % r.length]![0] * p[1], 0);
    if (area < 0) r = r.reverse();
    // Kierunek bryły: średnia ważona kątów ścian modulo 90°.
    let c = 0, s = 0;
    r.forEach((p, i) => { const q = r[(i + 1) % r.length]!, a = Math.atan2(q[1] - p[1], q[0] - p[0]) * 4, L = Math.hypot(q[0] - p[0], q[1] - p[1]); c += Math.cos(a) * L; s += Math.sin(a) * L; });
    return { id: b.id, tags: b.tags, ring: r, o: ov[b.id] ?? {}, theta: Math.atan2(s, c) / 4 };
  }).filter((h) => h.ring.length > 2);
}

/** Rozkłada obrys o ścianach prostopadłych na prostokąty: największy to bryła główna, reszta to skrzydła. */
export function decompose(r: Pt[]): { u0: number; u1: number; v0: number; v1: number }[] {
  const snap = (a: number[]) => { const s = [...a].sort((x, y) => x - y), o: number[] = []; for (const v of s) if (!o.length || v - o.at(-1)! > 0.9) o.push(v); if (s.at(-1)! - o.at(-1)! > 0.05) o[o.length - 1] = s.at(-1)!; return o; };
  const U = snap(r.map((p) => p[0])), V = snap(r.map((p) => p[1])), nu = U.length - 1, nv = V.length - 1;
  const inside = (x: number, y: number) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i]!, b = r[j]!; if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const full = Array.from({ length: nu }, (_, i) => Array.from({ length: nv }, (_, j) => inside((U[i]! + U[i + 1]!) / 2, (V[j]! + V[j + 1]!) / 2)));
  const used = full.map((c) => c.map(() => false)), out: { u0: number; u1: number; v0: number; v1: number }[] = [];
  for (let guard = 0; guard < 8; guard++) {
    let best = 0, b = [0, 0, 0, 0];
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) for (let k = i; k < nu; k++) for (let l = j; l < nv; l++) {
      let ok = true, gain = 0;
      for (let a = i; a <= k && ok; a++) for (let c = j; c <= l; c++) { if (!full[a]![c]) { ok = false; break; } if (!used[a]![c]) gain += (U[a + 1]! - U[a]!) * (V[c + 1]! - V[c]!); }
      if (!ok) break;
      if (gain > best + 0.01) { best = gain; b = [i, j, k, l]; }
    }
    if (best < 3) break;
    for (let a = b[0]!; a <= b[2]!; a++) for (let c = b[1]!; c <= b[3]!; c++) used[a]![c] = true;
    out.push({ u0: U[b[0]!]!, u1: U[b[2]! + 1]!, v0: V[b[1]!]!, v1: V[b[3]! + 1]! });
  }
  return out;
}
interface Open { kol?: string; u0: number; u1: number; z0: number; z1: number; door?: boolean; balkon?: boolean; brama?: boolean; rama?: boolean }

export function buildHouse(h: House, b: MeshBuilder, H: HeightFn, atlas: Atlas, road: readonly Pt[], detail: boolean, lite = false) {
  const M = h.o.dach || h.o.okap ? undefined : h.m, mOk = !!M && M[0] > 1.7 && M[5] < 1.9;
  const R = rng(h.id), o = h.o, t = h.tags, pick = <T,>(a: T[]) => a[Math.floor(R() * a.length)]!;
  const cx = h.ring.reduce((s, p) => s + p[0], 0) / h.ring.length, cy = h.ring.reduce((s, p) => s + p[1], 0) / h.ring.length;
  const c = Math.cos(h.theta), s = Math.sin(h.theta), L = (p: Pt): Pt => [(p[0] - cx) * c + (p[1] - cy) * s, -(p[0] - cx) * s + (p[1] - cy) * c];
  const W = (u: number, v: number, z: number): V3 => [cx + u * c - v * s, z, -(cy + u * s + v * c)];
  const loc = h.ring.map(L), g = h.ring.map((p) => H(p[0], p[1])), ground = Math.max(...g), low = Math.min(...g) - 0.6;
  const us = loc.map((p) => p[0]), vs = loc.map((p) => p[1]), bb = { u0: Math.min(...us), u1: Math.max(...us), v0: Math.min(...vs), v1: Math.max(...vs) };
  const area = Math.abs(loc.reduce((a, p, i) => a + p[0] * loc[(i + 1) % loc.length]![1] - loc[(i + 1) % loc.length]![0] * p[1], 0)) / 2;
  const aux = /garage|farm_auxiliary|outbuilding|shed|greenhouse/.test(t.building ?? '') || (area < 60 && !t['addr:housenumber'] && !o.pietra);
  const big = /retail|school|commercial/.test(t.building ?? '');
  const lv = o.pietra ?? (t['building:levels'] ? Number(t['building:levels']) : aux ? 1 : area > 90 && R() < 0.4 ? 2 : 1);
  const eave = ground + 0.35 + (o.okap ?? (mOk || (big && !!M && M[0] > 1.7) ? clamp(M![0] + (big && M![5] > 0.8 ? Math.tan((M![1] * Math.PI) / 180) * 3 : 0), 2, 16) : undefined) ?? (aux ? 2.4 + R() * 0.5 : big ? 3.4 * lv : 2.85 * Math.min(lv, 3) + (lv === 1 ? 0.7 : 0.1)));
  const wall = o.kolor ?? pick(WALLS), plinth = o.cokol ?? pick(['#8d8579', '#7c756c', '#9a8f80', '#6f6a64']), roofR = pick(ROOFS), roofC = o.dach?.kolor ?? o.dachKolor ?? (M?.[4] ? roofColor(M[4]) : roofR);
  const cover = (o.dach?.pokrycie ?? o.pokrycie ?? (aux ? 'blacha' : R() < 0.75 ? 'dachowka' : 'blacha')) === 'blacha' ? 'blacha' : 'dachowka';
  const base = ground + (o.podloga ?? 0.35), trim0 = R() < 0.55 ? '#efefec' : R() < 0.6 ? '#3d4144' : '#5a3c28', trim = o.rama ?? trim0, band0 = !aux && !big && R() < 0.55 ? (R() < 0.6 ? '#f3efe6' : '#a89a86') : null, band = o.front ? null : band0, balcony = o.balkon ?? (!o.pietra && !aux && !big && R() < 0.75), gut0 = pick(['#5b3a2c', '#4a4a4a', '#8a8d8f', '#5b3a2c']), gut = o.rynna ?? gut0;
  b.at(cx, -cy);
  b.firanki = !aux && !big;

  // Bryły dachu
  let parts: Part[];
  const kat = o.dach?.kat ?? (mOk && M![1] > 8 ? M![1] : undefined) ?? (aux ? 18 + R() * 10 : 32 + R() * 12);
  const hala = big && !o.dach && !!M && M[0] > 1.7 && M[5] > 0.8;
  const flat = o.dach?.typ === 'plaski' || hala || (mOk ? M![2] === 'p' : !o.dach && (t.building === 'greenhouse' || (big && !o.dach && area > 500)));
  // Krawędzie brył z overrides.json są dociągane do najbliższej ściany obrysu, żeby dach nie rozmijał się ze ścianą.
  const snapTo = (v: number, a: number[], sg: number) => { const n = a.reduce((m, q) => (Math.abs(q - v) < Math.abs(m - v) ? q : m), a[0]!), near = a.filter((q) => Math.abs(q - n) < 0.4); return Math.abs(n - v) < 1.3 ? (sg < 0 ? Math.min(...near) : Math.max(...near)) : v; };
  if (o.dach?.bryly) parts = o.dach.bryly.map((p) => ({ ...p, u0: snapTo(bb.u0 + p.u0 * (bb.u1 - bb.u0), us, -1), u1: snapTo(bb.u0 + p.u1 * (bb.u1 - bb.u0), us, 1), v0: snapTo(bb.v0 + p.v0 * (bb.v1 - bb.v0), vs, -1), v1: snapTo(bb.v0 + p.v1 * (bb.v1 - bb.v0), vs, 1) }));
  else {
    const typ: RoofKind = o.dach?.typ ?? (mOk ? (R(), M![2] === 'k' ? 'kopertowy' as const : 'dwuspadowy' as const) : aux || R() < 0.68 ? 'dwuspadowy' : 'kopertowy'), rects = o.bryla ? [{ ...bb }] : decompose(loc), m = rects[0] ?? bb;
    // Płytki ryzalit domu obejrzanego z ulicy zostaje pod wspólną połacią (inaczej okap miałby dziurę).
    if (o.przod !== undefined) for (let i = rects.length - 1; i > 0; i--) { const r = rects[i]!, G = 1.4; if (r.u0 > m.u0 - G && r.u1 < m.u1 + G && r.v0 > m.v0 - G && r.v1 < m.v1 + G) { m.u0 = Math.min(m.u0, r.u0); m.u1 = Math.max(m.u1, r.u1); m.v0 = Math.min(m.v0, r.v0); m.v1 = Math.max(m.v1, r.v1); rects.splice(i, 1); } }
    parts = rects.map((r, i) => {
      const e = { ...r }, w = r.u1 - r.u0, d = r.v1 - r.v0;
      if (i) { // skrzydło wchodzi pod połać bryły głównej
        const mw = (m.u1 - m.u0) / 2, md = (m.v1 - m.v0) / 2;
        if (Math.abs(r.u1 - m.u0) < 0.5) e.u1 += mw; else if (Math.abs(r.u0 - m.u1) < 0.5) e.u0 -= mw;
        if (Math.abs(r.v1 - m.v0) < 0.5) e.v1 += md; else if (Math.abs(r.v0 - m.v1) < 0.5) e.v0 -= md;
        const side = Math.abs(e.u1 - e.u0 - w) > 0.1;
        return { ...e, typ, kalenica: side ? 'u' as const : 'v' as const };
      }
      return { ...e, typ, kalenica: o.dach?.kalenica ?? (o.szczytem !== undefined && o.przod !== undefined ? ((Math.abs(Math.sin((o.przod * Math.PI) / 180) * c + Math.cos((o.przod * Math.PI) / 180) * s) > 0.7) === o.szczytem ? 'u' as const : 'v' as const) : undefined) ?? (mOk && M![2] === 'd' ? (M![3] as 'u' | 'v') : undefined) ?? (w >= d ? 'u' as const : 'v' as const) };
    });
  }

  // Jedna bryła dachu nad obrysem z uskokiem: podbitka zamyka okap od spodu.
  if (o.bryla && !flat) b.quad('drewnoL', W(bb.u0, bb.v1, eave - 0.02), W(bb.u1, bb.v1, eave - 0.02), W(bb.u1, bb.v0, eave - 0.02), W(bb.u0, bb.v0, eave - 0.02), o.podbitka ?? '#6e6052');
  // Ściany z otworami
  const floors = o.kondygnacje ?? Math.max(1, Math.round((eave - base) / 3.05)), story = (eave - base) / floors, winW = o.okno?.[0] ?? (o.duzeOkna ? 1.9 : 1.25), winH = o.okno?.[1] ?? (o.duzeOkna ? 1.75 : 1.35), sill = o.okno?.[2] ?? 0.9;
  let door = -1, bestD = Infinity;
  loc.forEach((p, i) => { const q = loc[(i + 1) % loc.length]!, len = Math.hypot(q[0] - p[0], q[1] - p[1]); if (len < 3.4) return; const A = h.ring[i]!, B = h.ring[(i + 1) % h.ring.length]!, d = distToLine([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], road as Pt[]) - Math.min(len, 8) * 0.25; if (d < bestD) { bestD = d; door = i; } });
  // Elewacja opisana z ulicy: kierunek w układzie domu i rozpiętość od lewej do prawej dla patrzącego.
  const wm = o.mat ?? 'tynk', strona = (deg: number) => {
    const az = (deg * Math.PI) / 180, fu = Math.sin(az) * c + Math.cos(az) * s, fv = -Math.sin(az) * s + Math.cos(az) * c, axisU = Math.abs(fu) > Math.abs(fv), FU = axisU ? Math.sign(fu) : 0, FV = axisU ? 0 : Math.sign(fv), along = (p: Pt) => -FV * p[0] + FU * p[1], fr = loc.map(along);
    return { FU, FV, axisU, along, f0: Math.min(...fr), f1: Math.max(...fr), depth: (p: Pt) => FU * p[0] + FV * p[1], jest: (i: number) => { const p = loc[i]!, q = loc[(i + 1) % loc.length]!, l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return ((q[1] - p[1]) / l) * FU - ((q[0] - p[0]) / l) * FV > 0.8; } };
  };
  const { FU, FV, along, f0, f1, depth, jest } = strona(o.przod ?? 0), isFront = (i: number) => o.przod !== undefined && jest(i);
  const opisy = [...(o.front && o.przod !== undefined ? [{ s: strona(o.przod), l: o.front }] : []), ...(o.boki ?? []).map(([a, l]) => ({ s: strona(a), l }))], opisana = (i: number) => opisy.some((e) => e.s.jest(i));
  const own = new Map<number, Open[]>();
  if (o.front && !opisy.some((e) => e.l.some((k) => k[0] === 'd'))) { let m = -Infinity; loc.forEach((p, i) => { const q = loc[(i + 1) % loc.length]!, l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 3 || opisana(i)) return; const e = l - (depth(p) + depth(q)) * 0.3; if (e > m) { m = e; door = i; } }); }
  for (const { s: { along, depth, jest, f0, f1, axisU }, l: lista } of opisy) for (const [k, pos, w0, z0, hh] of lista) {
    let w = w0;
    const gableFront = !flat && parts[0]?.typ === 'dwuspadowy' && (parts[0].kalenica === 'u') === axisU, x = f0 + pos * (f1 - f0); let best = -1, bd = -Infinity;
    loc.forEach((p, i) => { if (!jest(i)) return; const q = loc[(i + 1) % loc.length]!, a = along(p), e = along(q); if (x < a + 0.2 || x > e - 0.2) return; const d = depth(p); if (d > bd) { bd = d; best = i; } });
    if (best < 0) { let m = 1.5; loc.forEach((p, i) => { if (!jest(i)) return; const a = along(p), e = along(loc[(i + 1) % loc.length]!), d = Math.max(a - x, x - e, 0); if (e - a > 1.1 && d < m) { m = d; best = i; } }); } // na styku dwóch ścian: najbliższa
    if (best < 0) { ZGUBIONE.push([h.id, k, 'ściana']); continue; } const p = loc[best]!, len = along(loc[(best + 1) % loc.length]!) - along(p); if (len > 1.1) w = Math.min(w, len - 0.5); /* wykusz węższy niż okno */ const m = clamp(x - along(p), w / 2 + 0.12, Math.max(w / 2 + 0.12, len - w / 2 - 0.12)), l = own.get(best) ?? []; own.set(best, l);
    if (len < w + 0.2) ZGUBIONE.push([h.id, k, 'szerokość']); if (len < w + 0.2 || (gableFront && k !== 'd' && k !== 'g' && base + z0 + hh > eave - 0.1)) continue; const top = Math.min(base + z0 + hh, k === 'p' ? base - 0.12 : eave - 0.12); if (top - base - z0 < 0.25) { ZGUBIONE.push([h.id, k, 'okap']); continue; }
    l.push({ u0: m - w / 2, u1: m + w / 2, z0: base + z0, z1: top, door: k === 'd' || k === 'g', balkon: k === 'b', brama: k === 'g', rama: k === 'r', ...(k === 'g' ? { kol: o.bramaKol ?? kolorBramy(o.rama) } : {}) }); if (k === 'd') door = best;
  }
  const garage = !!o.garaz || /garage/.test(t.building ?? '') || (aux && R() < 0.5), dom = o.szyld === 'DOM LUDOWY';
  loc.forEach((p, i) => {
    const q = loc[(i + 1) % loc.length]!, len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (len < 0.05) return;
    const du = (q[0] - p[0]) / len, dv = (q[1] - p[1]) / len, nu = dv, nv = -du; // normalna na zewnątrz
    const P = (a: number, z: number, out = 0): V3 => W(p[0] + du * a + nu * out, p[1] + dv * a + nv * out, z);
    b.quad('cokol', P(0, low, 0.03), P(len, low, 0.03), P(len, base, 0.03), P(0, base, 0.03), plinth); b.quad('cokol', P(0, base, 0.03), P(len, base, 0.03), P(len, base, 0), P(0, base, 0), plinth);
    const ops: Open[] = own.get(i)?.filter((w) => w.z1 > base).map((w) => ({ ...w, z0: w.door ? base - 0.3 : Math.max(w.z0, base + 0.02) })) ?? [], cellar = own.get(i)?.filter((w) => w.z1 <= base) ?? [];
    if (!opisana(i) && (detail || lite) && o.okna !== false && t.building !== 'greenhouse') {
      if (i === door && garage && len > 2.8) ops.push({ u0: len / 2 - 1.25, u1: len / 2 + 1.25, z0: base - 0.3, z1: base + 2.1, door: true });
      else {
        const n = Math.floor((len - 0.9) / (winW + (o.duzeOkna ? 1.0 : 1.75)));
        for (let f = 0; f < floors; f++) for (let k = 0; k < n; k++) {
          const m = ((k + 0.5) / n) * len, isDoor = f === 0 && i === door && k === Math.floor(n / 2), z = base + f * story;
          if (h.sklep && f === 0 && i === door && !isDoor) { const w = Math.min(2.6, len / n - 0.4); ops.push({ u0: m - w / 2, u1: m + w / 2, z0: z + 0.35, z1: Math.min(z + 2.45, eave - 0.9) }); continue; }
          if (balcony && f === 1 && i === door && k === Math.floor(n / 2) && !dom) { ops.push({ u0: m - 0.85, u1: m + 0.85, z0: z + 0.05, z1: Math.min(z + 2.2, eave - 0.2), balkon: true }); continue; }
          if (isDoor) ops.push(dom ? { u0: m - 1.05, u1: m + 1.05, z0: z - 0.3, z1: z + 2.35, door: true } : { u0: m - 0.5, u1: m + 0.5, z0: z - 0.3, z1: z + 2.1, door: true });
          else if (aux ? R() < 0.45 : o.okno || o.duzeOkna || dom || R() < 0.86) { const w = aux ? 0.8 : winW * (o.okno || o.duzeOkna || dom || R() < 0.75 ? 1 : 0.62), hh = aux ? 0.7 : winH; ops.push({ u0: m - w / 2, u1: m + w / 2, z0: z + sill, z1: Math.min(z + sill + hh, eave - 0.25) }); }
        }
      }
    }
    if (lite) { b.quad(wm, P(0, base), P(len, base), P(len, eave), P(0, eave), wall); for (const w of [...ops, ...cellar]) b.quad(w.door ? 'plastik' : 'szyba', P(w.u0, Math.max(base, w.z0), 0.03), P(w.u1, Math.max(base, w.z0), 0.03), P(w.u1, w.z1, 0.03), P(w.u0, w.z1, 0.03), w.door ? trim : '#ffffff'); return; }
    const zs = [...new Set([base, eave, ...ops.flatMap((w) => [Math.max(base, w.z0), w.z1])])].sort((x, y) => x - y), as = [...new Set([0, len, ...ops.flatMap((w) => [w.u0, w.u1])])].sort((x, y) => x - y);
    for (let a = 0; a < as.length - 1; a++) for (let z = 0; z < zs.length - 1; z++) {
      const ma = (as[a]! + as[a + 1]!) / 2, mz = (zs[z]! + zs[z + 1]!) / 2;
      if (ops.some((w) => ma > w.u0 && ma < w.u1 && mz > w.z0 && mz < w.z1)) continue;
      const cut = o.podzial && isFront(i) ? clamp(f0 + o.podzial[0] * (f1 - f0) - along(p), as[a]!, as[a + 1]!) : as[a]!;
      if (cut > as[a]!) b.quad(wm, P(as[a]!, zs[z]!), P(cut, zs[z]!), P(cut, zs[z + 1]!), P(as[a]!, zs[z + 1]!), o.podzial![1], [as[a]!, zs[z]!]); if (cut < as[a + 1]!) b.quad(wm, P(cut, zs[z]!), P(as[a + 1]!, zs[z]!), P(as[a + 1]!, zs[z + 1]!), P(cut, zs[z + 1]!), wall, [cut, zs[z]!]);
    }
    for (const w of cellar) { // okna piwnicy w cokole
      const fq = (m: string, a: number, e: number, z: number, y: number, out: number, k: string) => b.quad(m, P(a, z, out), P(e, z, out), P(e, y, out), P(a, y, out), k); fq('plastik', w.u0, w.u1, w.z0, w.z1, 0.036, trim); const n = w.u1 - w.u0 > 1 ? 2 : 1, d = (w.u1 - w.u0) / n; for (let k = 0; k < n; k++) fq('szyba', w.u0 + d * k + 0.06, w.u0 + d * (k + 1) - 0.06, w.z0 + 0.06, w.z1 - 0.06, 0.04, '#ffffff');
    }
    for (const w of ops) {
      opening(b, P, w, trim, wall, R, dom && !!w.door);
      if (w.rama) { const z = w.z0, k = '#2d3032', a0 = w.u0 - 0.08, a1 = w.u1 + 0.08; for (const zz of [0.08, 1]) b.tube('metal', P(a0, z + zz, 0.09), P(a1, z + zz, 0.09), 0.018, 0.018, 6, k); const n = Math.round((a1 - a0) / 0.12); for (let j = 0; j <= n; j++) b.tube('metal', P(a0 + ((a1 - a0) * j) / n, z + 0.08, 0.09), P(a0 + ((a1 - a0) * j) / n, z + 1, 0.09), 0.008, 0.008, 4, k, false); }
      if (band && !w.door && !w.balkon) { const e = 0.13, Z = 0.018, q = (a0: number, a1: number, z0: number, z1: number) => (b.fine ? b.listwa('tynk', (a, z, u) => P(a, z, u), a0, a1, z0, z1, 0, 0.028, band) : b.quad('tynk', P(a0, z0, Z), P(a1, z0, Z), P(a1, z1, Z), P(a0, z1, Z), band)); q(w.u0 - e, w.u0, w.z0 - e, w.z1 + e); q(w.u1, w.u1 + e, w.z0 - e, w.z1 + e); q(w.u0, w.u1, w.z1, w.z1 + e); q(w.u0, w.u1, w.z0 - e, w.z0); }
      if (w.balkon) { // płyta, balustrada z prętów, donice
        const sz = isFront(i) ? o.balkonSzer : undefined, a0 = sz ? sz[0] * len : Math.max(0.2, w.u0 - 1), a1 = sz ? sz[1] * len : Math.min(len - 0.2, w.u1 + 1), D = 1.25, z = w.z0 - 0.05, rc = ((k) => o.listwy ?? k)(R() < 0.6 ? '#2d3032' : '#6b4a30');
        b.quad('beton', P(a0, z, D), P(a1, z, D), P(a1, z, 0), P(a0, z, 0), '#b7b2a8'); b.quad('beton', P(a0, z - 0.16, 0), P(a1, z - 0.16, 0), P(a1, z - 0.16, D), P(a0, z - 0.16, D), '#c9c5bb'); b.quad('beton', P(a0, z - 0.16, D), P(a1, z - 0.16, D), P(a1, z, D), P(a0, z, D), '#c2beb4'); b.quad('beton', P(a0, z - 0.16, 0), P(a0, z - 0.16, D), P(a0, z, D), P(a0, z, 0), '#c2beb4'); b.quad('beton', P(a1, z - 0.16, D), P(a1, z - 0.16, 0), P(a1, z, 0), P(a1, z, D), '#c2beb4');
        const run = (A: [number, number], B: [number, number]) => { const L2 = Math.hypot(B[0] - A[0], B[1] - A[1]), n2 = Math.round(L2 / 0.13);
          if (o.listwy) { for (let j = 0; j < 7; j++) { const A2 = P(A[0], z + 0.1 + j * 0.145, A[1]), B2 = P(B[0], z + 0.1 + j * 0.145, B[1]), up = (p: V3): V3 => [p[0], p[1] + 0.085, p[2]]; b.quad('plastik', A2, B2, up(B2), up(A2), rc); b.quad('plastik', B2, A2, up(A2), up(B2), rc); } const n3 = Math.max(1, Math.round(L2 / 1.3)); for (let j = 0; j <= n3; j++) { const x = A[0] + ((B[0] - A[0]) * j) / n3, y = A[1] + ((B[1] - A[1]) * j) / n3; b.tube('metal', P(x, z, y), P(x, z + 1.07, y), 0.02, 0.02, 6, rc); } return; }
          for (const zz of [0.1, 1.02]) b.tube('metal', P(A[0], z + zz, A[1]), P(B[0], z + zz, B[1]), zz > 1 ? 0.024 : 0.014, zz > 1 ? 0.024 : 0.014, 6, rc); for (let j = 0; j <= n2; j++) { const t2 = j / n2, x = A[0] + (B[0] - A[0]) * t2, y = A[1] + (B[1] - A[1]) * t2; b.tube('metal', P(x, z + 0.02, y), P(x, z + 1.02, y), 0.009, 0.009, 4, rc, false); } }, d1 = D - 0.05; run([a0 + 0.04, 0], [a0 + 0.04, d1]); run([a0 + 0.04, d1], [a1 - 0.04, d1]); run([a1 - 0.04, d1], [a1 - 0.04, 0]);
        if (R() < 0.6 && !o.listwy) for (let j = 0; j < 3; j++) { const x = a0 + 0.6 + j * 0.75, A = P(x, z + 0.8, D + 0.06), B = P(x + 0.55, z + 0.8, D + 0.06); b.tube('plastik', A, B, 0.075, 0.075, 7, '#8a4a34'); for (let g2 = 0; g2 < 5; g2++) { const f2 = P(x + 0.05 + g2 * 0.11, z + 0.86, D + 0.06), c2 = ['#c4263a', '#d9546a', '#f0e9ea'][Math.floor(R() * 3)]!; b.tube('mat', f2, [f2[0], f2[1] + 0.13, f2[2]], 0.075, 0.03, 6, g2 % 2 ? '#4c6b2c' : c2); } }
      }
    }
    if (detail && !aux && !o.szyld && len > 5 && R() < 0.22) { const a = 0.8 + R() * (len - 1.6), z = eave - 0.55 - R() * 0.5, c0 = P(a, z, 0.42), c1 = P(a + 0.04, z + 0.03, 0.48); b.tube('metal', P(a, z - 0.1, 0), c0, 0.018, 0.018, 6, '#8b8f91'); b.tube('plastik', c0, c1, 0.12, 0.36, 20, '#b9bcbc'); b.tube('plastik', c1, P(a + 0.1, z + 0.02, 0.8), 0.012, 0.012, 5, '#777'); }
    if (o.cyfry && isFront(i) && detail) { // cyfry z metalu na ścianie
      const nr = o.numer ?? t['addr:housenumber'] ?? '', wd = 0.26, hd = 0.42; let x = o.cyfry[0] * len - (nr.length * (wd + 0.1)) / 2;
      for (const ch of nr) { const K = CYFRY[ch]; if (K) for (let j = 1; j < K.length; j++) { const A = K[j - 1]!, B = K[j]!; b.tube('metal', P(x + A[0] * wd, base + o.cyfry[1] + A[1] * hd, 0.03), P(x + B[0] * wd, base + o.cyfry[1] + B[1] * hd, 0.03), 0.026, 0.026, 6, '#1f2123'); } x += wd + 0.1; }
    }
    if (o.lizeny && len > 8) for (const k0 of [0.32, 0.5, 0.68]) { let k = k0; for (let n = 0; n < 40 && ops.some((w) => len * k + 0.2 > w.u0 && len * k - 0.2 < w.u1); n++) k += 0.1 / len; b.quad('tynk', P(len * k - 0.14, base, 0.012), P(len * k + 0.14, base, 0.012), P(len * k + 0.14, eave - 0.3, 0.012), P(len * k - 0.14, eave - 0.3, 0.012), o.lizeny); }
    if (i === door && detail) {
      const right: V3 = [P(1, 0)[0] - P(0, 0)[0], 0, P(1, 0)[2] - P(0, 0)[2]], ad = o.numer ?? address(t);
      const w = ops.find((k) => k.door), at = w ? w.u1 + (dom ? 0.75 : 0.45) : Array.from({ length: Math.floor(len / 0.2) }, (_, k) => 0.3 + k * 0.2).find((a) => !ops.some((e) => a > e.u0 - 0.3 && a < e.u1 + 0.3)) ?? len / 2;
      if (h.napis && !o.szyld) { const T = atlas.text(h.napis, szyldStyl(h.napis)), sw = Math.min(len - 0.6, 0.62 * T.ratio), sh = sw / T.ratio, sz = Math.min(eave - 0.35 - sh / 2, base + 2.75 + sh / 2); if (len > 2.6) { b.quad('plastik', P(len / 2 - sw / 2 - 0.05, sz - sh / 2 - 0.05, 0.07), P(len / 2 + sw / 2 + 0.05, sz - sh / 2 - 0.05, 0.07), P(len / 2 + sw / 2 + 0.05, sz + sh / 2 + 0.05, 0.07), P(len / 2 - sw / 2 - 0.05, sz + sh / 2 + 0.05, 0.07), '#3b3f42'); atlas.panel(b, T.uv, P(len / 2, sz, 0.09), right, sw, sh); } }
      if (ad) atlas.plate(b, ad, P(at, base + 1.75, 0.03), right);
      if (w && !garage) {
        const m = (w.u0 + w.u1) / 2, hw = dom ? 1.9 : 0.85, Q = (a: number, z: number, out: number) => P(m + a, z, out);
        const slab = (a: number, z0: number, z1: number, d: number, mat: string, col: string) => { b.quad(mat, Q(-a, z0, d), Q(a, z0, d), Q(a, z1, d), Q(-a, z1, d), col); b.quad(mat, Q(-a, z1, d), Q(a, z1, d), Q(a, z1, 0), Q(-a, z1, 0), col); b.quad(mat, Q(a, z0, d), Q(a, z0, 0), Q(a, z1, 0), Q(a, z1, d), col); b.quad(mat, Q(-a, z0, 0), Q(-a, z0, d), Q(-a, z1, d), Q(-a, z1, 0), col); if (z0 > base) b.quad(mat, Q(-a, z0, 0), Q(a, z0, 0), Q(a, z0, d), Q(-a, z0, d), col); };
        slab(hw, low, base - 0.02, dom ? 1.7 : 1.1, 'beton', '#b9b4aa'); slab(hw + 0.3, low, base - 0.18, dom ? 2.05 : 1.45, 'beton', '#aca79d');
        const up0 = base - 0.2 - ground; // schody przy podniesionym parterze, z poręczą
        if (!dom && up0 > 0.35) { const n = Math.ceil(up0 / 0.17); for (let k = 0; k < n; k++) slab(hw, low, base - 0.2 - (up0 * k) / n, 1.45 + 0.28 * k, 'beton', '#a8a49b'); const zE = base - 0.2 - up0, dE = 1.45 + 0.28 * n; for (const sg of [-1, 1]) { b.tube('metal', Q(sg * hw, base + 0.85, 0.1), Q(sg * hw, base + 0.85, 1.4), 0.02, 0.02, 7, '#6b3f2f'); b.tube('metal', Q(sg * hw, base + 0.85, 1.4), Q(sg * hw, zE + 0.9, dE), 0.02, 0.02, 7, '#6b3f2f'); for (let k = 0; k <= n; k++) { const f = k / n; b.tube('metal', Q(sg * hw, base - 0.2 - up0 * f, 1.4 + (dE - 1.4) * f), Q(sg * hw, base + 0.85 - (up0 - 0.05) * f, 1.4 + (dE - 1.4) * f), 0.012, 0.012, 5, '#6b3f2f'); } } }
        if (o.ganek) { // daszek dwuspadowy na słupkach
          const D = 1.35, W2 = hw + 0.35, z = w.z1 + 0.3, y = z + 0.62; for (const sg of [-1, 1]) { b.tube('drewnoL', Q(sg * (hw + 0.05), base - 0.1, D - 0.12), Q(sg * (hw + 0.05), z, D - 0.12), 0.055, 0.055, 6, '#5b4030'); const A = Q(sg * W2, z - 0.05, 0), B = Q(sg * W2, z - 0.05, D), C = Q(0, y, D), E = Q(0, y, 0), up = (p: V3): V3 => [p[0], p[1] + 0.07, p[2]]; if (sg > 0) { b.quad(cover, up(B), up(A), up(E), up(C), roofC); b.quad('drewnoL', A, B, C, E, '#6d4d38'); } else { b.quad(cover, up(A), up(B), up(C), up(E), roofC); b.quad('drewnoL', B, A, E, C, '#6d4d38'); } b.tube('drewnoL', Q(sg * W2, z - 0.02, D), Q(0, y + 0.03, D), 0.05, 0.05, 6, '#5b4030'); }
          b.tri('drewnoL', Q(-hw, z, D - 0.06), Q(hw, z, D - 0.06), Q(0, y - 0.05, D - 0.06), [0, 0], [2, 0], [1, 0.6], '#6d4d38');
        } else if (wm !== 'deski' && w.z1 + 0.45 < eave - 0.3) slab(hw + 0.15, w.z1 + 0.3, w.z1 + 0.42, dom ? 1.9 : 1.2, 'plastik', dom ? '#7b3a28' : '#e4e2dc');
        if (dom) {
          for (const sg of [-1, 1]) b.tube('metal', Q(sg * (hw - 0.05), base, 1.6), Q(sg * (hw - 0.05), w.z1 + 0.3, 1.6), 0.05, 0.05, 10, '#d8d8d4');
          for (const [i, tx] of ['Biblioteka', 'Filia MBM w Śledziejowicach'].entries()) { const F = atlas.text(tx, { bg: '#f4f1e8', fg: '#23303a', px: i ? 48 : 64 }); atlas.panel(b, F.uv, P(w.u0 - 1.75, base + 1.8 - i * 0.2, 0.03), right, i ? 1.3 : 0.2 * F.ratio, i ? 1.3 / F.ratio : 0.2); } for (const sg of [-1, 1]) b.tube('metal', Q(sg * 0.42, base + 0.75, -0.06), Q(sg * 0.42, base + 1.35, -0.06), 0.014, 0.014, 8, '#c9cccd');
          // Podjazd dla wózków wzdłuż elewacji, z poręczą.
          const r0 = hw + 0.3, r1 = r0 + 5; b.quad('beton', Q(r0, base - 0.02, 1.5), Q(r1, ground + 0.02, 1.5), Q(r1, ground + 0.02, 0.15), Q(r0, base - 0.02, 0.15), '#b4afa5'); b.quad('beton', Q(r0, low, 1.5), Q(r1, low, 1.5), Q(r1, ground + 0.02, 1.5), Q(r0, base - 0.02, 1.5), '#a39e94');
          for (const hh of [0.5, 0.95]) b.tube('metal', Q(r0, base + hh, 1.45), Q(r1, ground + hh, 1.45), 0.022, 0.022, 8, '#c9cccd'); for (let k = 0; k <= 4; k++) { const f = k / 4, z = base + (ground - base) * f; b.tube('metal', Q(r0 + 5 * f, z, 1.45), Q(r0 + 5 * f, z + 0.95, 1.45), 0.022, 0.022, 8, '#c9cccd'); }
        }
      }
    }
  });

  if (flat) {
    const top = eave + 0.25;
    for (const r of decompose(loc)) { const e = 0.12; b.quad(o.dach?.pokrycie === 'blacha' || o.dach ? 'blacha' : 'beton', W(r.u0 - e, r.v0 - e, top), W(r.u1 + e, r.v0 - e, top), W(r.u1 + e, r.v1 + e, top + 0.12), W(r.u0 - e, r.v1 + e, top + 0.12), o.dach?.kolor ?? '#8f9294'); }
    loc.forEach((p, i) => { const q = loc[(i + 1) % loc.length]!, l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [((q[1] - p[1]) / l) * 0.14, (-(q[0] - p[0]) / l) * 0.14]; b.quad('plastik', W(p[0] + n[0]!, p[1] + n[1]!, eave - 0.05), W(q[0] + n[0]!, q[1] + n[1]!, eave - 0.05), W(q[0] + n[0]!, q[1] + n[1]!, top + 0.16), W(p[0] + n[0]!, p[1] + n[1]!, top + 0.16), gut); });
    return { eave, ridge: top, cx, cy };
  }
  let ridge = eave;
  const over = aux ? 0.3 : 0.55, th = 0.16;
  parts.forEach((r, pi) => {
    // Układ połaci: a wzdłuż kalenicy, k w poprzek.
    const alongU = r.kalenica === 'u', a0 = alongU ? r.u0 : r.v0, a1 = alongU ? r.u1 : r.v1, k0 = alongU ? r.v0 : r.u0, k1 = alongU ? r.v1 : r.u1;
    const half = (k1 - k0) / 2, mid = (k0 + k1) / 2, tan = Math.tan(((r.kat ?? kat) * Math.PI) / 180), top = eave + half * tan;
    ridge = Math.max(ridge, top);
    const Q = (a: number, k: number, z: number) => (alongU ? W(a, k, z) : W(k, a, z)), flip = !alongU;
    const quad = (m: string, A: V3, B: V3, C: V3, D: V3, col: string) => (flip ? b.quad(m, B, A, D, C, col) : b.quad(m, A, B, C, D, col));
    const tri = (m: string, A: V3, B: V3, C: V3, ua: [number, number], ub: [number, number], uc: [number, number], col: string) => (flip ? b.tri(m, B, A, C, ub, ua, uc, col) : b.tri(m, A, B, C, ua, ub, uc, col));
    const ze = eave - over * tan, hip = r.typ === 'kopertowy' && a1 - a0 > 2 * half - 0.5, hx = hip ? Math.min(half, (a1 - a0) / 2 - 0.02) : 0, e = over;
    const A0 = a0 - e, A1 = a1 + e, R0 = hip ? a0 + hx : A0, R1 = hip ? a1 - hx : A1, sl = Math.hypot(half, top - eave), so = Math.hypot(e, e * tan), up = th / Math.cos(Math.atan(tan));
    // Okap: pas poza ścianą, z podsufitką, deską i rynną – pomijany tam, gdzie wchodzi w niego inna bryła dachu.
    const covered = (p: [number, number]) => parts.some((o2, j) => { if (j === pi) return false; const x = o2.typ === 'kopertowy' ? (j < pi ? e : 0) : e + 0.4, y = o2.typ === 'kopertowy' && j > pi ? 0 : e, al = o2.kalenica === 'u', du = al ? x : y, dv = al ? y : x; return p[0] > o2.u0 - du && p[0] < o2.u1 + du && p[1] > o2.v0 - dv && p[1] < o2.v1 + dv; });
    const eaveSide = (E: (t: number, o: number, z: number) => V3, uv: (t: number, o: number) => [number, number], t0: number, t1: number, w0: number, w1: number, fwd: boolean, pipes: number[]) => {
      const n = Math.max(1, Math.round((t1 - t0) / 0.15)), T = (i: number) => t0 + ((t1 - t0) * i) / n, open = (t: number) => !covered(uv(t, 0.3)); let st = -1;
      const q4 = (m: string, A: V3, B: V3, C: V3, D: V3, c2: string, uvs?: [number, number][]) => { const [a, q, r2, d] = fwd !== flip ? [A, B, C, D] : [B, A, D, C]; if (uvs) { const k = fwd !== flip ? uvs : [uvs[1]!, uvs[0]!, uvs[3]!, uvs[2]!]; b.tri(m, a, q, r2, k[0]!, k[1]!, k[2]!, c2); b.tri(m, a, r2, d, k[0]!, k[2]!, k[3]!, c2); } else b.quad(m, a, q, r2, d, c2); };
      for (let i = 0; i <= n; i++) { const ok = i < n && open(T(i + 0.5)); if (ok && st < 0) st = i; if (!ok && st >= 0) {
        const p = T(st), r2 = T(i), pw = Math.max(p, w0), rw = Math.min(r2, w1); st = -1;
        q4(cover, E(p, e, ze + up), E(r2, e, ze + up), E(rw, 0, eave + up), E(pw, 0, eave + up), roofC, [[p, 0], [r2, 0], [rw, so], [pw, so]]); q4('drewnoL', E(r2, e, ze), E(p, e, ze), E(pw, 0, eave), E(rw, 0, eave), '#8a7a68');
        q4('plastik', E(p, e, ze), E(r2, e, ze), E(r2, e, ze + up), E(p, e, ze + up), gut); if (b.fine && cover === 'dachowka') { const n3 = Math.max(1, Math.round((r2 - p) / 0.3)); for (let j = 0; j < n3; j++) { const x = p + ((j + 0.5) * (r2 - p)) / n3; b.tube('dachowka', E(x, e + 0.03, ze + up - 0.03 * tan - 0.034), E(x, e - 0.2, ze + up + 0.2 * tan - 0.045), 0.06, 0.045, 10, roofC); } } if (detail) b.tube('plastik', E(p, e + 0.07, ze + up - 0.07), E(r2, e + 0.07, ze + up - 0.07), 0.07, 0.07, 7, gut);
      } }
      if (detail && !aux) for (const t of pipes) if (open(t)) { b.tube('plastik', E(t, e + 0.05, ze + up - 0.1), E(t, 0.07, ze - 0.35), 0.045, 0.045, 7, gut); b.tube('plastik', E(t, 0.07, ze - 0.35), E(t, 0.07, ground - 0.1), 0.045, 0.045, 7, gut); }
    };
    const loc2 = (a: number, k: number): [number, number] => (alongU ? [a, k] : [k, a]), w0 = hip ? a0 : A0, w1 = hip ? a1 : A1;
    for (const sg of [-1, 1]) {
      const K = mid + sg * half, pts: [V3, [number, number]][] = [[Q(w0, K, eave + up), [w0, so]], [Q(w1, K, eave + up), [w1, so]], [Q(R1, mid, top + up), [R1, so + sl]], [Q(R0, mid, top + up), [R0, so + sl]]], T = sg < 0 ? pts : [pts[1]!, pts[0]!, pts[3]!, pts[2]!];
      tri(cover, T[0]![0], T[1]![0], T[2]![0], T[0]![1], T[1]![1], T[2]![1], roofC); tri(cover, T[0]![0], T[2]![0], T[3]![0], T[0]![1], T[2]![1], T[3]![1], roofC);
      if (!hip) { const S = sg < 0 ? [Q(w1, K, eave), Q(w0, K, eave), Q(R0, mid, top), Q(R1, mid, top)] : [Q(w0, K, eave), Q(w1, K, eave), Q(R1, mid, top), Q(R0, mid, top)]; quad('drewnoL', S[0]!, S[1]!, S[2]!, S[3]!, '#8a7a68'); }
      eaveSide((t, o2, z) => Q(t, K + sg * o2, z), (t, o2) => loc2(t, K + sg * o2), A0, A1, w0, w1, sg < 0, [a0 + 0.15, a1 - 0.15]);
    }
    if (hip) for (const sg of [-1, 1]) {
      const A = sg < 0 ? A0 : A1, Aw = sg < 0 ? a0 : a1, X = sg < 0 ? R0 : R1, w = half + e, P1 = Q(Aw, mid + half, eave + up), P2 = Q(Aw, mid - half, eave + up), P3 = Q(X, mid, top + up);
      if (sg < 0) tri(cover, P1, P2, P3, [0, so], [2 * half, so], [half, so + sl], roofC); else tri(cover, P2, P1, P3, [0, so], [2 * half, so], [half, so + sl], roofC);
      eaveSide((t, o2, z) => Q(Aw + sg * o2, mid + t, z), (t, o2) => loc2(Aw + sg * o2, mid + t), -w, w, -half, half, sg > 0, []);
      if (!covered(loc2(A, mid)))
      for (const g2 of [-1, 1]) b.tube(cover === 'blacha' ? 'plastik' : 'gasior', Q(A, mid + g2 * w, ze + up + 0.02), P3, 0.09, 0.09, 7, roofC, false);
    } else for (const sg of [-1, 1]) {
      const A = sg < 0 ? a0 : a1, X = sg < 0 ? A0 : A1, l = Q(A, mid - half, eave), rr = Q(A, mid + half, eave), tt = Q(A, mid, top), li = Q(A - sg * 0.5, mid - half, eave), ri = Q(A - sg * 0.5, mid + half, eave);
      if (sg < 0) quad('tynk', ri, li, l, rr, wall); else quad('tynk', li, ri, rr, l, wall);
      const gm = o.szczyt?.[0] ?? wm, gc = o.szczyt?.[1] ?? wall; if (sg < 0) tri(gm, rr, l, tt, [0, 0], [2 * half, 0], [half, top - eave], gc); else tri(gm, l, rr, tt, [0, 0], [2 * half, 0], [half, top - eave], gc);
      for (const g2 of [-1, 1]) { // wiatrownice
        const K = mid + g2 * (half + e), F = [Q(X, K, ze - 0.02), Q(X, mid, top - 0.02), Q(X, mid, top + up + 0.03), Q(X, K, ze + up + 0.03)], fr = (sg < 0) === (g2 < 0); if (fr) quad('plastik', F[1]!, F[0]!, F[3]!, F[2]!, gut); else quad('plastik', F[0]!, F[1]!, F[2]!, F[3]!, gut);
      }
      const opis = opisy.find((e) => (alongU ? e.s.FU === sg : e.s.FV === sg));
      if (opis && !lite) for (const [k, pos, w, z0, hh] of opis.l) { // otwory w opisanym szczycie
        const { FU, FV, f0, f1 } = opis.s, zb = base + z0, zt = zb + hh, x = f0 + pos * (f1 - f0), k1 = alongU ? x * FU : -x * FV, zapas = half - (Math.min(hh, 1.5) + 0.35 + Math.max(0, zb - eave)) / tan - w / 2, kk = clamp(k1, mid - Math.max(0, zapas), mid + Math.max(0, zapas)), /* okno zsunięte pod połać */ sd = alongU ? FU : -FV; if (zt <= eave - 0.1 || k === 'd' || k === 'g') continue; const zc = zb, ze2 = Math.min(zt, top - 0.35 - (Math.abs(kk - mid) + w / 2) * tan); if (ze2 - zc < 0.35) { ZGUBIONE.push([h.id, k, 'szczyt']); continue; }
        const fq = (m: string, a: number, e: number, z: number, y: number, out: number, c2: string) => { const A = Q(A0s(a0, a1, sg) + sg * out, kk + sd * a, z), B = Q(A0s(a0, a1, sg) + sg * out, kk + sd * e, z), C = Q(A0s(a0, a1, sg) + sg * out, kk + sd * e, y), D = Q(A0s(a0, a1, sg) + sg * out, kk + sd * a, y); b.quad(m, A, B, C, D, c2); };
        fq('plastik', -w / 2 - 0.08, w / 2 + 0.08, zc - 0.08, ze2 + 0.08, 0.02, trim); const n = w > 1 ? 2 : 1; for (let j = 0; j < n; j++) fq('szyba', -w / 2 + (w * j) / n + 0.05, -w / 2 + (w * (j + 1)) / n - 0.05, zc + 0.04, ze2 - 0.04, 0.032, '#ffffff');
        if (k === 'r' || k === 'b') { const O = (a: number, z: number, out: number) => Q(A0s(a0, a1, sg) + sg * out, kk + sd * a, z), h2 = w / 2 + 0.1; for (const zz of [0.06, 1]) b.tube('metal', O(-h2, zc + zz, 0.14), O(h2, zc + zz, 0.14), 0.018, 0.018, 6, '#2d3032'); for (let j = 0; j <= 8; j++) b.tube('metal', O(-h2 + (2 * h2 * j) / 8, zc + 0.06, 0.14), O(-h2 + (2 * h2 * j) / 8, zc + 1, 0.14), 0.009, 0.009, 4, '#2d3032', false); }
      }
      if (detail && !opis && top - eave > 2.3 && !aux && o.okna !== false) { // okno w szczycie
        const outward = sg * 0.02, w = 0.55, z0 = eave + 0.35, z1 = z0 + 1.25, col = trim, D = (k: number, z: number, x = 0) => Q(A + outward + sg * x, mid + k * sg, z), fq = (m: string, a: V3, q: V3, c2: V3, d: V3, cc: string) => (flip ? b.quad(m, q, a, d, c2, cc) : b.quad(m, a, q, c2, d, cc));
        fq('plastik', D(-w - 0.09, z0 - 0.09), D(w + 0.09, z0 - 0.09), D(w + 0.09, z1 + 0.09), D(-w - 0.09, z1 + 0.09), col);
        fq('szyba', D(-w, z0, 0.012), D(-0.04, z0, 0.012), D(-0.04, z1, 0.012), D(-w, z1, 0.012), '#ffffff'); fq('szyba', D(0.04, z0, 0.012), D(w, z0, 0.012), D(w, z1, 0.012), D(0.04, z1, 0.012), '#ffffff');
        const S = P3s(D(0, z0 - 0.12, 0.06)); b.box('plastik', S[0], S[1], S[2], alongU ? 0.14 : 1.35, 0.05, alongU ? 1.35 : 0.14, h.theta, '#d9d6cf');
      }
    }
    if (pi === 0 && o.zadaszenie && !hip) { // przedłużona połać na słupkach, z szalowanym bokiem
      const [azZ, sz, kol] = o.zadaszenie, S = strona(azZ), sg = alongU ? S.FV : S.FU;
      if (sg) {
        const K = mid + sg * (half + e), K2 = mid + sg * (half + sz), z2 = eave - sz * tan, q2 = (m: string, A: V3, B: V3, C: V3, D: V3, c2: string) => { if (sg < 0) quad(m, A, B, C, D, c2); else quad(m, B, A, D, C, c2); };
        q2(cover, Q(A0, K2, z2 + up), Q(A1, K2, z2 + up), Q(A1, K, ze + up), Q(A0, K, ze + up), roofC); q2('drewnoL', Q(A1, K2, z2), Q(A0, K2, z2), Q(A0, K, ze), Q(A1, K, ze), '#4a4542'); q2('plastik', Q(A0, K2, z2), Q(A1, K2, z2), Q(A1, K2, z2 + up), Q(A0, K2, z2 + up), gut);
        for (const g2 of [-1, 1]) { const X = g2 < 0 ? A0 : A1, F = [Q(X, K2, z2), Q(X, K, ze), Q(X, K, ze + up), Q(X, K2, z2 + up)]; b.quad('plastik', F[0]!, F[1]!, F[2]!, F[3]!, gut); b.quad('plastik', F[1]!, F[0]!, F[3]!, F[2]!, gut); const X1 = g2 < 0 ? a0 : a1, A = Q(X1, mid + sg * half, z2), B = Q(X1, K2, z2), C = Q(X1, mid + sg * half, eave); b.tri('deski', A, B, C, [0, 0], [sz, 0], [0, eave - z2], kol); b.tri('deski', B, A, C, [sz, 0], [0, 0], [0, eave - z2], kol); }
        for (const f of [0.02, 0.5, 0.98]) { const a = a0 + (a1 - a0) * f, k = K2 - sg * 0.2; b.tube('drewnoL', Q(a, k, ground - 0.1), Q(a, k, z2 + 0.15), 0.07, 0.07, 6, '#3a3634'); }
      }
    }
    const sF = alongU ? FV : FU; // połać od ulicy
    if (pi === 0 && o.przod !== undefined && sF && detail) {
      const at = (pos: number) => { const x = f0 + pos * (f1 - f0); return alongU ? -FV * x : FU * x; }, S = (a: number, k: number, e2: number) => Q(a, mid + sF * k, top + up - k * tan + e2), dir = (alongU ? -FV : FU), face = (m: string, x0: number, x1: number, k0: number, k1: number, e2: number, c2: string) => b.quad(m, S(x0 * 1, k1, e2), S(x1, k1, e2), S(x1, k0, e2), S(x0, k0, e2), c2);
      for (const pos of o.polaciowe ?? []) { const x = at(pos), d2 = dir * 0.39, kc = half * 0.5, kh = 0.59 * Math.cos(Math.atan(tan)); face('plastik', x - d2, x + d2, kc - kh, kc + kh, 0.07, '#3a3b3c'); face('szyba', x - d2 * 0.82, x + d2 * 0.82, kc - kh * 0.86, kc + kh * 0.86, 0.085, '#ffffff'); }
      if (o.podzial && !hip) { const x0 = dir > 0 ? A0 : A1, x1 = at(o.podzial[0]); for (const s2 of [sF, -sF]) { const S2 = (a: number, k: number) => Q(a, mid + s2 * k, top + up - k * tan + 0.02), q4 = s2 === sF ? [S2(x0, half + e), S2(x1, half + e), S2(x1, 0), S2(x0, 0)] : [S2(x1, half + e), S2(x0, half + e), S2(x0, 0), S2(x1, 0)]; b.quad(o.podzial[3], q4[0]!, q4[1]!, q4[2]!, q4[3]!, o.podzial[2]); } }
      if (typeof o.facjatka === 'number') { const x = at(o.facjatka), rot = (u: number, v: number, z: number) => Q(x + dir * u, mid + sF * half - sF * v, z); dormer(b, rot, { u0: -1, u1: 1, v0: 0, v1: 1, typ: 'dwuspadowy', kalenica: 'u' }, eave, Math.atan(tan) * 57.2958, roofC, o.lukMat?.[1] ?? wall, cover, trim, 0, o.facjatkaPol ?? 1.7, o.balkon, o.lukMat?.[0], o.kolumny, base); }
      for (const l0 of o.lukarny ?? []) { const [pos, hw] = typeof l0 === 'number' ? [l0, 1.05] : l0, x = at(pos), rot = (u: number, v: number, z: number) => Q(x + dir * u, mid + sF * half - sF * v, z); dormer(b, rot, { u0: -1, u1: 1, v0: 0, v1: 1, typ: 'dwuspadowy', kalenica: 'u' }, eave, Math.atan(tan) * 57.2958, roofC, o.lukMat?.[1] ?? wall, cover, trim, 0, hw, false, o.lukMat?.[0]); }
    }
    // Dach kopertowy zwrócony do ulicy krótszą połacią: facjatka i lukarny na niej.
    const sE = alongU ? FU : FV;
    if (pi === 0 && hip && o.przod !== undefined && !sF && sE && detail) {
      const kon = sE > 0 ? a1 : a0, dir = alongU ? FU : -FV, at = (pos: number) => dir * (f0 + pos * (f1 - f0)), rot = (x: number) => (u: number, v: number, z: number) => Q(kon - sE * v, x + dir * u, z), r1: Part = { u0: -1, u1: 1, v0: 0, v1: 1, typ: 'dwuspadowy', kalenica: 'u' };
      if (typeof o.facjatka === 'number') dormer(b, rot(at(o.facjatka)), r1, eave, Math.atan(tan) * 57.2958, roofC, o.lukMat?.[1] ?? wall, cover, trim, 0, o.facjatkaPol ?? 1.7, o.balkon, o.lukMat?.[0], o.kolumny, base);
      for (const l0 of o.lukarny ?? []) dormer(b, rot(at(typeof l0 === 'number' ? l0 : l0[0])), r1, eave, Math.atan(tan) * 57.2958, roofC, o.lukMat?.[1] ?? wall, cover, trim, 0, typeof l0 === 'number' ? 1.05 : l0[1], false, o.lukMat?.[0]);
    }
    if (b.fine && cover === 'dachowka' && R1 - R0 > 0.6) { const n3 = Math.round((R1 - R0) / 0.36), g = (i: number) => R0 + ((R1 - R0) * i) / n3; for (let i = 0; i < n3; i++) b.tube('gasior', Q(g(i) - 0.02, mid, top + up + 0.028), Q(g(i + 1) + 0.02, mid, top + up + 0.028), 0.122, 0.1, 12, roofC); }
    else if (R1 - R0 > 0.2) b.tube(cover === 'blacha' ? 'plastik' : 'gasior', Q(R0, mid, top + up + 0.03), Q(R1, mid, top + up + 0.03), 0.1, 0.1, 8, roofC);
    if (!aux && !o.czesc && detail && (pi === 0 || (o.dach?.bryly && pi < 3))) {
      const n = pi === 0 ? 2 : 1, kom = o.przod !== undefined && sF ? o.kominy : undefined;
      if (kom) for (const f of kom.poz) { const x = f0 + f * (f1 - f0), p = Q(alongU ? -FV * x : FU * x, mid - sF * 0.2, top - 0.7); b.box('tynk', p[0], p[1], p[2], 0.6, 1.5, 0.6, h.theta, kom.kolor); b.box('beton', p[0], p[1] + 1.5, p[2], 0.72, 0.09, 0.72, h.theta, '#4a4b4c'); }
      else for (let i = 0; i < n; i++) { const f = R0 + (R1 - R0) * (i ? 0.72 : 0.26 + R() * 0.1), k = mid + (R() - 0.5) * half * 0.5, p = Q(f, k, top - 0.9), col = R() < 0.6 ? '#9c5a44' : '#cfc6b6'; b.box(col === '#9c5a44' ? 'klinkier' : 'tynk', p[0], p[1], p[2], 0.55, 1.75, 0.75, h.theta, col); b.box('beton', p[0], p[1] + 1.75, p[2], 0.7, 0.08, 0.9, h.theta, '#8f8b84'); b.tube('metal', [p[0], p[1] + 1.8, p[2]], [p[0], p[1] + 2.15, p[2]], 0.09, 0.09, 8, '#77706a'); }
    }
    if (detail && pi === 0 && (o.pv ?? (!o.dach && !!h.m?.[6])) && half > 2.5) pv(b, Q, mid, half, top, tan, up, (R0 + R1) / 2, Math.min(R1 - R0 - 0.6, 7), h.m?.[6] || -1, flip);
  });
  if (o.facjatka === true) dormer(b, W, parts[0]!, eave, kat, roofC, wall, cover, trim, h.theta);
  return { eave, ridge, cx, cy };
}
const P3s = (p: V3): V3 => p;
/** Otwory z opisu, na które zabrakło miejsca (do kontroli danych). */
export const ZGUBIONE: [string, string, string][] = [];
/** Kreski cyfr w polu 1×1 (od lewego dolnego rogu). */
const CYFRY: Record<string, [number, number][]> = {
  0: [[0.2, 0], [0.8, 0], [1, 0.25], [1, 0.75], [0.8, 1], [0.2, 1], [0, 0.75], [0, 0.25], [0.2, 0]], 1: [[0.2, 0.78], [0.6, 1], [0.6, 0]], 2: [[0, 0.78], [0.2, 1], [0.8, 1], [1, 0.75], [0, 0], [1, 0]], 3: [[0, 1], [1, 1], [0.45, 0.58], [0.85, 0.5], [1, 0.25], [0.8, 0], [0.2, 0], [0, 0.18]],
  4: [[0.75, 0], [0.75, 1], [0, 0.3], [1, 0.3]], 5: [[0.95, 1], [0.15, 1], [0.08, 0.55], [0.7, 0.6], [1, 0.32], [0.75, 0], [0.2, 0], [0, 0.15]], 6: [[0.85, 1], [0.2, 0.65], [0, 0.3], [0.2, 0], [0.8, 0], [1, 0.3], [0.8, 0.55], [0.1, 0.5]], 7: [[0, 1], [1, 1], [0.35, 0]],
  8: [[0.5, 0.53], [0.12, 0.72], [0.25, 1], [0.75, 1], [0.88, 0.72], [0.5, 0.53], [0, 0.25], [0.2, 0], [0.8, 0], [1, 0.25], [0.5, 0.53]], 9: [[0.15, 0], [0.8, 0.35], [1, 0.7], [0.8, 1], [0.2, 1], [0, 0.7], [0.2, 0.45], [0.9, 0.5]],
};
const A0s = (a0: number, a1: number, sg: number) => (sg < 0 ? a0 : a1);

/** Brama w kolorze stolarki: ciemna rama daje bramę nieco jaśniejszą, jasna albo nieznana – białą. */
function kolorBramy(rama?: string) { const v = [1, 3, 5].map((i) => parseInt((rama ?? '#ffffff').slice(i, i + 2), 16)); return v[0]! + v[1]! + v[2]! > 450 ? '#dcdcd8' : '#' + v.map((c) => Math.round(c * 0.62 + (v[0]! + v[1]! + v[2]!) / 3 * 0.38).toString(16).padStart(2, '0')).join(''); }
function opening(b: MeshBuilder, P: (a: number, z: number, out?: number) => V3, w: Open, trim: string, wall: string, R: () => number, dom: boolean) {
  const d = -0.15, q = (m: string, a0: number, a1: number, z0: number, z1: number, o: number, c: string) => b.quad(m, P(a0, z0, o), P(a1, z0, o), P(a1, z1, o), P(a0, z1, o), c);
  const r3 = (m: string, a0: number, a1: number, z0: number, z1: number, o: number, c: string) => (b.fine ? b.listwa(m, (a, z, u) => P(a, z, u), a0, a1, z0, z1, d, o + 0.012, c) : q(m, a0, a1, z0, z1, o, c));
  // Glify
  b.quad('tynk', P(w.u0, w.z0, 0), P(w.u0, w.z0, d), P(w.u0, w.z1, d), P(w.u0, w.z1, 0), wall); b.quad('tynk', P(w.u1, w.z0, d), P(w.u1, w.z0, 0), P(w.u1, w.z1, 0), P(w.u1, w.z1, d), wall);
  b.quad('tynk', P(w.u0, w.z1, d), P(w.u1, w.z1, d), P(w.u1, w.z1, 0), P(w.u0, w.z1, 0), wall); b.quad('tynk', P(w.u0, w.z0, 0), P(w.u1, w.z0, 0), P(w.u1, w.z0, d), P(w.u0, w.z0, d), wall);
  const W = w.u1 - w.u0, H = w.z1 - w.z0;
  if (w.door && W > 2.3) { const r0 = R(), c = w.kol ?? (r0 < 0.5 ? '#7a5a40' : '#dcdcd8'); for (let i = 0; i < 5; i++) { q('plastik', w.u0, w.u1, w.z0 + (H * i) / 5 + 0.015, w.z0 + (H * (i + 1)) / 5 - 0.015, d + 0.03, c); q('plastik', w.u0, w.u1, w.z0 + (H * i) / 5, w.z0 + (H * (i + 1)) / 5, d + 0.01, '#4a4640'); } return; }
  if (w.door && !dom) { const c = R() < 0.6 ? '#6b4128' : '#39424a'; q('drewnoL', w.u0, w.u1, w.z0, w.z1, d + 0.02, c); if (b.fine) { const t = 0.09; for (const [x0, x1, y0, y1] of [[w.u0, w.u0 + t, w.z0, w.z1], [w.u1 - t, w.u1, w.z0, w.z1], [w.u0 + t, w.u1 - t, w.z1 - t, w.z1], [w.u0 + t, w.u1 - t, w.z0 + H * 0.42, w.z0 + H * 0.47], [w.u0 + t, w.u1 - t, w.z0, w.z0 + 0.4]] as const) b.listwa('drewnoL', (a, z, u) => P(a, z, u), x0, x1, y0, y1, d, d + 0.045, c); } q('szyba', w.u0 + W * 0.3, w.u1 - W * 0.3, w.z0 + H * 0.5, w.z0 + H * 0.88, d + 0.03, '#ffffff'); const h = P(w.u1 - 0.12, w.z0 + 1.25, d + 0.07); b.box('metal', h[0], h[1], h[2], 0.05, 0.16, 0.05, 0, '#c8c8c4'); return; }
  const f = 0.065, c = dom ? '#7b4a30' : trim;
  r3('plastik', w.u0, w.u1, w.z0, w.z0 + f, d + 0.05, c); r3('plastik', w.u0, w.u1, w.z1 - f, w.z1, d + 0.05, c); r3('plastik', w.u0, w.u0 + f, w.z0, w.z1, d + 0.05, c); r3('plastik', w.u1 - f, w.u1, w.z0, w.z1, d + 0.05, c);
  const n = W > 1.6 ? 3 : W > 0.9 ? 2 : 1;
  if (b.fine && !dom) for (let i = 1; i < n; i++) { const h = P(w.u0 + (W * i) / n, w.z0 + H * 0.45, d + 0.085), g = P(w.u0 + (W * i) / n, w.z0 + H * 0.45 - 0.11, d + 0.095); b.tube('plastik', h, g, 0.009, 0.007, 8, '#e8e8e4'); }
  for (let i = 1; i < n; i++) r3('plastik', w.u0 + (W * i) / n - f * 0.7, w.u0 + (W * i) / n + f * 0.7, w.z0, w.z1, d + 0.055, c);
  if (dom) { q('plastik', w.u0, w.u1, w.z0, w.z0 + 0.35, d + 0.052, c); q('plastik', w.u0, w.u1, w.z0 + 1.15, w.z0 + 1.22, d + 0.053, c); }
  const shade = 0.75 + R() * 0.25, g = W > 2.2 || dom ? '#dbe3e8' : `rgb(${shade * 255 | 0},${shade * 255 | 0},${shade * 255 | 0})`;
  for (let i = 0; i < n; i++) { const a0 = w.u0 + (W * i) / n, a1 = a0 + W / n, ua = dom ? 0.35 : i / n, ub = dom ? 0.65 : (i + 1) / n, u: [number, number][] = [[ua, 0], [ub, 0], [ub, 1], [ua, 1]], A = P(a0, w.z0, d), B = P(a1, w.z0, d), C = P(a1, w.z1, d), D = P(a0, w.z1, d); b.tri('szyba', A, B, C, u[0]!, u[1]!, u[2]!, g); b.tri('szyba', A, C, D, u[0]!, u[2]!, u[3]!, g); }
  if (!w.door && b.fine) b.listwa('plastik', (a, z, u) => P(a, z, u), w.u0 - 0.06, w.u1 + 0.06, w.z0 - 0.045, w.z0 + 0.012, 0, 0.085, '#d5d2ca');
  if (!w.door) { b.quad('plastik', P(w.u0 - 0.06, w.z0 - 0.04, 0.07), P(w.u1 + 0.06, w.z0 - 0.04, 0.07), P(w.u1 + 0.06, w.z0, 0.07), P(w.u0 - 0.06, w.z0, 0.07), '#cfccc4'); b.quad('plastik', P(w.u0 - 0.06, w.z0, 0.07), P(w.u1 + 0.06, w.z0, 0.07), P(w.u1 + 0.06, w.z0 + 0.02, d + 0.05), P(w.u0 - 0.06, w.z0 + 0.02, d + 0.05), '#d5d2ca'); }
}
function pv(b: MeshBuilder, Q: (a: number, k: number, z: number) => V3, mid: number, half: number, top: number, tan: number, up: number, ac: number, len: number, sg: number, flip: boolean) {
  const n = clamp(Math.floor(len / 1.08), 1, 7); // sg: połać, na której widać panele na ortofotomapie
  for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) {
    const a0 = ac - (n / 2) * 1.08 + i * 1.08 + 0.02, k0 = 0.35 + r * 1.42, k1 = k0 + 1.38; if (k1 > half - 0.2) continue;
    const z = (k: number, e: number) => top + up - k * tan + e, K = (k: number) => mid + sg * k, A = Q(a0, K(k1), z(k1, 0.1)), B = Q(a0 + 1.03, K(k1), z(k1, 0.1)), C = Q(a0 + 1.03, K(k0), z(k0, 0.1)), D = Q(a0, K(k0), z(k0, 0.1));
    if (flip) b.quad('pv', B, A, D, C); else b.quad('pv', A, B, C, D);
  }
}
/** Facjatka na połaci od strony południowej (dach dwuspadowy z kalenicą wschód–zachód). */
function dormer(b: MeshBuilder, W: (u: number, v: number, z: number) => V3, r: Part, eave: number, kat: number, roofC: string, wall: string, cover: string, trim: string, th: number, hw = 1.7, balkon = false, mat: Okladzina = 'tynk', kolumny?: string, dol = 0) {
  const m = (r.u0 + r.u1) / 2, tan = Math.tan((kat * Math.PI) / 180), v = r.v0 - 0.02, z1 = eave + 1.15, zt = z1 + hw * 0.75, sw = Math.min(1.9, hw / 1.7), back = r.v0 + (zt - eave) / tan + 0.2;
  b.quad(mat, W(m - hw, v, eave - (mat === 'tynk' || balkon ? 0.6 : 0.05)), W(m + hw, v, eave - (mat === 'tynk' || balkon ? 0.6 : 0.05)), W(m + hw, v, z1), W(m - hw, v, z1), wall); b.tri(mat, W(m - hw, v, z1), W(m + hw, v, z1), W(m, v, zt), [0, 0], [3.4, 0], [1.7, 1.2], wall);
  for (const s of [-1, 1]) { const A = W(m + s * hw, v, eave - 0.4), B = W(m + s * hw, back, eave - 0.4), C = W(m + s * hw, back, z1), D = W(m + s * hw, v, z1); if (s > 0) b.quad(mat, A, B, C, D, wall); else b.quad(mat, B, A, D, C, wall);
    const e = 0.3, a = W(m + s * (hw + e), v - 0.4, z1 - e * 0.75), q = W(m + s * (hw + e), back, z1 - e * 0.75), c = W(m, back, zt), d = W(m, v - 0.4, zt), up = (p: V3): V3 => [p[0], p[1] + 0.12, p[2]]; if (s > 0) b.quad(cover, up(a), up(q), up(c), up(d), roofC); else b.quad(cover, up(q), up(a), up(d), up(c), roofC); if (s > 0) b.quad('drewnoL', q, a, d, c, '#8a7a68'); else b.quad('drewnoL', a, q, c, d, '#8a7a68'); }
  if (kolumny) { // dwa okna z łukiem
    for (const s of [-1, 1]) for (const [w, d, c, t] of [[0.4, 0.02, trim, 'plastik'], [0.32, 0.03, '#ffffff', 'szyba']] as const) { const x = m + s * 0.44, z1 = eave + 1.05; b.quad(t, W(x - w, v - d, eave - 0.3 + (0.4 - w)), W(x + w, v - d, eave - 0.3 + (0.4 - w)), W(x + w, v - d, z1), W(x - w, v - d, z1), c); for (let i = 0; i < 6; i++) { const p = (a: number) => W(x + Math.cos((a * Math.PI) / 6) * w, v - d, z1 + Math.sin((a * Math.PI) / 6) * w); b.tri(t, W(x, v - d, z1), p(i), p(i + 1), [0.5, 0.5], [1, 0.5], [0.5, 1], c); } }
  } else {
  b.quad('plastik', W(m - 0.72 * sw, v - 0.02, eave - 0.05), W(m + 0.72 * sw, v - 0.02, eave - 0.05), W(m + 0.72 * sw, v - 0.02, eave + 1.2), W(m - 0.72 * sw, v - 0.02, eave + 1.2), trim);
  for (const s of [-1, 1]) b.quad('szyba', W(m + (s * 0.34 - 0.3) * sw, v - 0.03, eave + 0.03), W(m + (s * 0.34 + 0.3) * sw, v - 0.03, eave + 0.03), W(m + (s * 0.34 + 0.3) * sw, v - 0.03, eave + 1.12), W(m + (s * 0.34 - 0.3) * sw, v - 0.03, eave + 1.12)); void th;
  }
  if (balkon) { // płyta i barierka przed facjatką
    if (kolumny) for (const s of [-1, 1]) { const a = W(m + s * (hw - 0.4), v - 0.85, dol), e = W(m + s * (hw - 0.4), v - 0.85, eave - 0.4); b.tube('tynk', a, e, 0.17, 0.15, 12, '#efeae0'); for (const z of [dol, eave - 0.6]) b.tube('tynk', W(m + s * (hw - 0.4), v - 0.85, z), W(m + s * (hw - 0.4), v - 0.85, z + 0.2), 0.24, 0.24, 12, '#efeae0'); }
    const w = hw - 0.15, d = v - 1.05, z0 = eave - 0.42, z = eave - 0.26, zr = eave + 0.68;
    b.quad('beton', W(m - w, d, z), W(m + w, d, z), W(m + w, v, z), W(m - w, v, z), '#cfcac0'); b.quad('beton', W(m - w, v, z0), W(m + w, v, z0), W(m + w, d, z0), W(m - w, d, z0), '#a8a39a'); b.quad('beton', W(m - w, d, z0), W(m + w, d, z0), W(m + w, d, z), W(m - w, d, z), '#cfcac0'); b.quad('beton', W(m - w, v, z0), W(m - w, d, z0), W(m - w, d, z), W(m - w, v, z), '#cfcac0'); b.quad('beton', W(m + w, d, z0), W(m + w, v, z0), W(m + w, v, z), W(m + w, d, z), '#cfcac0');
    const c = kolumny ?? '#2c2a28', pr = (u: number, k: number) => b.tube(kolumny ? 'drewnoL' : 'metal', W(u, k, z), W(u, k, zr), kolumny ? 0.045 : 0.012, kolumny ? 0.045 : 0.012, 4, c); b.tube('metal', W(m - w, d, zr), W(m + w, d, zr), 0.025, 0.025, 5, c); for (const s of [-1, 1]) b.tube('metal', W(m + s * w, d, zr), W(m + s * w, v, zr), 0.025, 0.025, 5, c);
    const ns = kolumny ? 24 : 16; for (let i = 0; i <= ns; i++) pr(m - w + (2 * w * i) / ns, d); for (const s of [-1, 1]) for (let i = 1; i < 5; i++) pr(m + s * w, d + (1.05 * i) / 5);
  }
}
