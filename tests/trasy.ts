import { beforeAll, expect, it } from 'vitest';
import { jazda } from '../src/bike/bot';
import { Bike } from '../src/bike/physics';
import { Trasa } from '../src/osm/nav';
import { cele, findCel } from '../src/ui/map';
import { Colliders } from '../src/world/collide';
import { CELL } from '../src/world/plots';
import { przygotuj } from './swiat';

/** Całe przejazdy spod Domu Ludowego do podanych celów, z fizyką i kolizjami jak w grze. */
export function trasy(nazwy: string[]) {
  let { w, nav, gen } = {} as Awaited<ReturnType<typeof przygotuj>>; beforeAll(async () => { ({ w, nav, gen } = await przygotuj()); }, 60000);
  it.each(nazwy)('dojazd: %s', (nazwa) => {
    const cells = new Map<string, Colliders>(), at = (i: number, j: number) => { const q = `${i}|${j}`; let c = cells.get(q); if (!c) cells.set(q, (c = Colliders.from(gen.cell(i, j, 2).col))); return c; };
    const bike = new Bike({ height: w.H, surface: w.surf.at, collide: (x, y, r) => { const i = Math.floor(x / CELL), j = Math.floor(y / CELL); let o: ReturnType<Colliders['hit']> = null; for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) { const h = at(a, b).hit(x, y, r); if (h && (!o || h.d > o.d)) o = h; } return o; } });
    const c = findCel(cele(w.d, w.granica, nav), nazwa, w.route.start)!; expect(c, nazwa).toBeTruthy(); const t = new Trasa(nav.path(w.route.start, c.p)!), a = t.point(0), b = t.point(3); bike.reset(a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]));
    let s = 0, hits = 0, T = 0, was = 0, far = 0; for (; T < t.len / 2 + 60 && t.len - s > 5; T += 1 / 60) { bike.step({ power: 0, front: 0, rear: 0, steer: 0, back: 0, ...jazda(t, s, bike, 18, 1.1) }, 1 / 60); const p = t.at([bike.x, bike.y], s); s = p.s; far = Math.max(far, p.d); if (bike.hit > 0.3 && was <= 0.3) hits++; was = bike.hit; }
    expect(t.len - s, `${nazwa}: stanął na ${s.toFixed(0)} z ${t.len.toFixed(0)} m przy ${bike.x.toFixed(0)},${bike.y.toFixed(0)}`).toBeLessThan(5.1); expect(hits, `${nazwa}: uderzenia`).toBe(0); expect(far).toBeLessThan(5);
  }, 60000);
}
