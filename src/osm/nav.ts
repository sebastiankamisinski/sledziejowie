import type { OsmData, OsmLine } from './parser';
import { dist, nearestOnSegment, type Pt } from './projection';

export interface Near { p: Pt; d: number; r: OsmLine; i: number }
export interface Cel { nazwa: string; opis: string; p: Pt }
interface Edge { to: number; w: number; r: OsmLine }
/** Sieć dróg do jazdy rowerem: najbliższa droga, nazwa ulicy i najkrótsza trasa (Dijkstra na węzłach OSM). */
export class Nav {
  readonly pos: Pt[] = []; readonly edges: Edge[][] = []; private id = new Map<string, number>(); private grid = new Map<number, [OsmLine, number][]>(); readonly roads: OsmLine[];
  constructor(d: OsmData) {
    this.roads = d.roads.filter((r) => !/motorway|construction|proposed/.test(r.tags.highway!) && r.tags.access !== 'private');
    const node = (k: string, p: Pt) => { let n = this.id.get(k); if (n === undefined) { n = this.pos.length; this.id.set(k, n); this.pos.push(p); this.edges.push([]); } return n; };
    for (const r of this.roads) for (let i = 0; i < r.pts.length; i++) {
      const b = node(r.nodes[i]!, r.pts[i]!); if (!i) continue; const a = node(r.nodes[i - 1]!, r.pts[i - 1]!), w = dist(r.pts[i - 1]!, r.pts[i]!) * (r.tags.highway === 'service' ? 1.6 : r.tags.highway === 'track' ? 1.5 : r.tags.highway === 'primary' ? 1.4 : 1); this.edges[a]!.push({ to: b, w, r }); this.edges[b]!.push({ to: a, w, r });
      const p = r.pts[i - 1]!, q = r.pts[i]!; for (let x = Math.floor(Math.min(p[0], q[0]) / 32); x <= Math.floor(Math.max(p[0], q[0]) / 32); x++) for (let y = Math.floor(Math.min(p[1], q[1]) / 32); y <= Math.floor(Math.max(p[1], q[1]) / 32); y++) { const k = (x + 4096) * 8192 + y + 4096, l = this.grid.get(k); if (l) l.push([r, i]); else this.grid.set(k, [[r, i]]); }
    }
  }
  near(p: Pt, max = 400, ok: (r: OsmLine) => boolean = () => true): Near | null {
    let best = null as Near | null; const x = Math.floor(p[0] / 32), y = Math.floor(p[1] / 32);
    for (let k = 0; k * 32 <= max + 32; k++) {
      for (let i = -k; i <= k; i++) for (let j = -k; j <= k; j++) if (Math.max(Math.abs(i), Math.abs(j)) === k) for (const [r, n] of this.grid.get((x + i + 4096) * 8192 + y + j + 4096) ?? []) { if (!ok(r)) continue; const q = nearestOnSegment(p, r.pts[n - 1]!, r.pts[n]!), d = dist(p, q); if (d < (best?.d ?? max)) best = { p: q, d, r, i: n }; }
      if (best && best.d < k * 32) break;
    }
    return best;
  }
  street(p: Pt) {
    const a = this.near(p, 9), n = this.near(p, 7.5, (r) => !!r.tags.name), r = n && (!a || n.d < a.d + 1.5) ? n.r : a?.r; if (!r) return 'poza drogą';
    const t = r.tags; return t.name ? `ul. ${t.name}` : t.unsigned_ref ? `droga ${t.unsigned_ref}` : t.ref ? `droga ${t.ref}` : t.service === 'parking_aisle' ? 'parking' : t.service === 'driveway' ? 'dojazd do posesji' : t.highway === 'track' ? 'droga polna' : 'droga bez nazwy';
  }
  /** Najkrótsza droga po osiach OSM; null, gdy nie da się dojechać. */
  path(from: Pt, to: Pt): Pt[] | null {
    const a = this.near(from), b = this.near(to); if (!a || !b) return null; if (a.r === b.r && a.i === b.i) return [a.p, b.p];
    const ends = (n: Near) => [n.i - 1, n.i].map((k) => [this.id.get(n.r.nodes[k]!)!, dist(n.p, n.r.pts[k]!)] as const), cost = new Float64Array(this.pos.length).fill(Infinity), prev = new Int32Array(this.pos.length).fill(-1), heap: [number, number][] = [];
    const push = (c: number, n: number) => { let i = heap.push([c, n]) - 1; while (i) { const q = (i - 1) >> 1; if (heap[q]![0] <= heap[i]![0]) break; [heap[q], heap[i]] = [heap[i]!, heap[q]!]; i = q; } }, pop = () => { const o = heap[0]!, l = heap.pop()!; if (heap.length) { heap[0] = l; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && heap[c]![0] < heap[m]![0]) m = c; if (m === i) break; [heap[m], heap[i]] = [heap[i]!, heap[m]!]; i = m; } } return o; };
    for (const [n, c] of ends(a)) if (c < cost[n]!) { cost[n] = c; push(c, n); } const goal = new Map(ends(b)); let best = Infinity, end = -1;
    while (heap.length) { const [c, n] = pop(); if (c > best) break; if (c > cost[n]!) continue; const g = goal.get(n); if (g !== undefined && c + g < best) { best = c + g; end = n; } for (const e of this.edges[n]!) if (c + e.w < cost[e.to]!) { cost[e.to] = c + e.w; prev[e.to] = n; push(c + e.w, e.to); } }
    if (end < 0) return null; const o: Pt[] = [b.p]; for (let n = end; n >= 0; n = prev[n]!) o.unshift(this.pos[n]!); o.unshift(a.p); return o.filter((p, i) => !i || dist(p, o[i - 1]!) > 0.05);
  }
}
/** Trasa z długością narastającą: postęp, pozostałe metry i punkt do śledzenia. */
export class Trasa {
  readonly cum = [0]; readonly len: number; constructor(readonly pts: Pt[]) { pts.forEach((p, i) => { if (i) this.cum.push(this.cum[i - 1]! + dist(pts[i - 1]!, p)); }); this.len = this.cum.at(-1)!; }
  at(p: Pt, from = 0) { let m = Infinity, s = 0, k = 1, q = this.pts[0]!; for (let i = 1; i < this.pts.length; i++) { if (this.cum[i]! < from - 40) continue; const n = nearestOnSegment(p, this.pts[i - 1]!, this.pts[i]!), e = dist(n, p); if (e < m) { m = e; s = this.cum[i - 1]! + dist(this.pts[i - 1]!, n); k = i; q = n; } } return { s, d: m, i: k, at: q }; }
  point(s: number): Pt { if (s >= this.len) return this.pts.at(-1)!; let i = 1; while (i < this.cum.length - 1 && this.cum[i]! < s) i++; const t = Math.max(0, (s - this.cum[i - 1]!) / (this.cum[i]! - this.cum[i - 1]! || 1)), a = this.pts[i - 1]!, b = this.pts[i]!; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
}
