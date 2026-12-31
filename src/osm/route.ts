import type { OsmArea, OsmData, OsmLine } from './parser';
import { dist, nearestOnSegment, type Pt } from './projection';

export const DOM_LUDOWY = 'way/328490855';
export const BIEDRONKA = 'way/328491162';

export interface RouteLeg { wayId: string; name?: string; ref?: string; highway: string; from: number; to: number }
export interface Route { pts: Pt[]; length: number; legs: RouteLeg[]; start: Pt; finish: Pt }

const find = (d: OsmData, id: string): OsmArea => {
  const b = d.buildings.find((x) => x.id === id);
  if (!b) throw new Error(`Brak budynku ${id} w danych OSM`);
  return b;
};
/** Środek zachodniej elewacji Domu Ludowego (od strony parkingu i drogi). */
export function startAnchor(d: OsmData): Pt {
  const r = find(d, DOM_LUDOWY).rings[0]!;
  return [(r[2]![0] + r[3]![0]) / 2, (r[2]![1] + r[3]![1]) / 2];
}
/** Wewnętrzny narożnik obrysu Biedronki, od strony parkingu. */
export const finishAnchor = (d: OsmData): Pt => find(d, BIEDRONKA).rings[0]![4]!;

function snap(p: Pt, roads: OsmLine[]) {
  let best = { d: Infinity, road: roads[0]!, i: 0, q: p };
  for (const road of roads) for (let i = 1; i < road.pts.length; i++) {
    const q = nearestOnSegment(p, road.pts[i - 1]!, road.pts[i]!), d = dist(p, q);
    if (d < best.d) best = { d, road, i, q };
  }
  return best;
}

/** Najkrótsza droga po osiach OSM: łączymy wyłącznie odcinki o wspólnym węźle (identyczne współrzędne). */
export function computeRoute(d: OsmData): Route {
  type Edge = { to: string; w: number; road: OsmLine };
  const pos = new Map<string, Pt>(), g = new Map<string, Edge[]>();
  const link = (a: string, b: string, road: OsmLine) => {
    const w = dist(pos.get(a)!, pos.get(b)!);
    for (const [u, v] of [[a, b], [b, a]] as const) g.set(u, [...(g.get(u) ?? []), { to: v, w, road }]);
  };
  for (const r of d.roads) r.pts.forEach((p, i) => {
    pos.set(r.nodes[i]!, p);
    if (i) link(r.nodes[i - 1]!, r.nodes[i]!, r);
  });
  const S = 'start', F = 'meta';
  for (const [id, a] of [[S, startAnchor(d)], [F, finishAnchor(d)]] as const) {
    const s = snap(a, d.roads);
    pos.set(id, s.q);
    link(id, s.road.nodes[s.i - 1]!, s.road);
    link(id, s.road.nodes[s.i]!, s.road);
  }
  const best = new Map<string, number>([[S, 0]]), prev = new Map<string, { from: string; road: OsmLine }>(), open = new Set<string>([S]);
  while (open.size) {
    let u = '', bu = Infinity;
    for (const n of open) if (best.get(n)! < bu) { bu = best.get(n)!; u = n; }
    if (u === F) break;
    open.delete(u);
    for (const e of g.get(u) ?? []) if (bu + e.w < (best.get(e.to) ?? Infinity)) {
      best.set(e.to, bu + e.w); prev.set(e.to, { from: u, road: e.road }); open.add(e.to);
    }
  }
  if (!prev.has(F)) throw new Error('Drogi OSM nie łączą Domu Ludowego z Biedronką');
  const chain: { n: string; road?: OsmLine }[] = [];
  for (let n: string = F; ; ) { const p = prev.get(n); chain.unshift({ n, road: p?.road }); if (!p) break; n = p.from; }
  const pts = chain.map((c) => pos.get(c.n)!), legs: RouteLeg[] = [];
  let s = 0;
  chain.forEach((c, i) => {
    if (!i) return;
    const from = s, last = legs.at(-1), r = c.road!;
    s += dist(pts[i - 1]!, pts[i]!);
    if (last?.wayId === r.id) last.to = s;
    else legs.push({ wayId: r.id, name: r.tags.name, ref: r.tags.unsigned_ref, highway: r.tags.highway!, from, to: s });
  });
  return { pts, length: s, legs, start: pts[0]!, finish: pts.at(-1)! };
}
