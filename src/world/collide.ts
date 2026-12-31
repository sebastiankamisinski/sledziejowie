import { nearestOnSegment, type Pt } from '../osm/projection';
import { inPoly } from '../core/util';
/** Kolizje: odcinki (płoty, żywopłoty, ściany) i koła (słupy, drzewa) w siatce 8 m. */
export class Colliders {
  private seg = new Map<string, { a: Pt; b: Pt; r: number }[]>();
  private polys: Pt[][] = [];
  line(l: readonly Pt[], r = 0.05) {
    for (let i = 1; i < l.length; i++) this.put(l[i - 1]!, l[i]!, r);
  }
  circle(p: Pt, r: number) { this.put(p, p, r); }
  poly(r: Pt[]) { this.line(r, 0.02); this.polys.push(r); }
  static from(a: Float64Array) { const c = new Colliders(); for (let i = 0; i < a.length; i += 5) c.put([a[i]!, a[i + 1]!], [a[i + 2]!, a[i + 3]!], a[i + 4]!); return c; }
  /** Zapis do przesłania z workera: ax, ay, bx, by, r. */
  log: number[] | null = null;
  put(a: Pt, b: Pt, r: number) {
    if (this.log) { this.log.push(a[0], a[1], b[0], b[1], r); return; }
    const s = { a, b, r }, m = r + 0.6;
    for (let i = Math.floor((Math.min(a[0], b[0]) - m) / 8); i <= Math.floor((Math.max(a[0], b[0]) + m) / 8); i++)
      for (let j = Math.floor((Math.min(a[1], b[1]) - m) / 8); j <= Math.floor((Math.max(a[1], b[1]) + m) / 8); j++) { const k = `${i},${j}`, l = this.seg.get(k); if (l) l.push(s); else this.seg.set(k, [s]); }
  }
  inside(x: number, y: number) { return this.polys.some((p) => inPoly(x, y, p)); }
  hit(x: number, y: number, r: number) {
    let best: { nx: number; ny: number; d: number } | null = null;
    for (const s of this.seg.get(`${Math.floor(x / 8)},${Math.floor(y / 8)}`) ?? []) {
      const q = nearestOnSegment([x, y], s.a, s.b), dx = x - q[0], dy = y - q[1], L = Math.hypot(dx, dy), d = r + s.r - L;
      if (d > 0 && (!best || d > best.d)) best = { nx: dx / (L || 1), ny: dy / (L || 1), d };
    }
    return best;
  }
}
