import { beforeAll, describe, expect, it } from 'vitest';
import { inPoly } from '../src/core/util';
import { Trasa } from '../src/osm/nav';
import { distToLine, lineLength } from '../src/osm/projection';
import { cele, findCel } from '../src/ui/map';
import type { Wies } from '../src/world/data';
import { roadAxis } from '../src/world/surfaces';
import { przygotuj } from './swiat';

let { w, nav, gen, publiczne } = {} as Awaited<ReturnType<typeof przygotuj>>; beforeAll(async () => { ({ w, nav, gen, publiczne } = await przygotuj()); }, 60000);

describe('cała wieś', () => {
  it('na każdą publiczną ulicę da się dojechać spod Domu Ludowego', () => {
    const l = publiczne(); expect(l.length).toBeGreaterThan(50); let km = 0;
    for (const r of l) { const p = nav.path(w.route.start, r.pts[r.pts.length >> 1]!); expect(p, r.id).not.toBeNull(); expect(new Trasa(p!).len).toBeLessThan(6000); km += lineLength(r.pts) / 1000; }
    console.log(`ulic ${l.length}, ${km.toFixed(1)} km`);
  });
  it('jezdnie leżą na liniach OSM', () => {
    let m = 0; for (const r of w.d.roads) { const l = roadAxis(r, 2), e = Math.max(...r.pts.map((p) => distToLine(p, l)), ...l.map((p) => distToLine(p, r.pts))); if (!w.surf.shapes.length || e > (publiczne().includes(r) ? 0.85 : 1.2)) m = Math.max(m, e); if (e > 1.2) console.log(r.id, r.tags.name, e.toFixed(2)); } expect(m).toBeLessThan(1.5);
  }, 30000);
  it('cel można podać numerem domu, ulicą i nazwą miejsca', () => {
    const l = cele(w.d, w.granica, nav); expect(findCel(l, '623', [0, 0])?.nazwa).toMatch(/623/); expect(findCel(l, 'luranc', [0, 0])?.nazwa).toBe('ul. Lurańce'); expect(findCel(l, 'biedronka', [0, 0])?.nazwa).toMatch(/Biedronka/); expect(findCel(l, 'nie ma takiej', [0, 0])).toBeNull();
  });
  it('żadne drzewo nie rośnie w domu', () => {
    const t = gen.ready === undefined ? null : (gen as unknown as { trees(): Float32Array }).trees(); let n = 0; const g = new Map<string, Wies['houses']>(); for (const h of w.houses) { const p = h.ring[0]!, k = `${Math.floor(p[0] / 60)}|${Math.floor(p[1] / 60)}`; g.set(k, [...(g.get(k) ?? []), h]); }
    for (let i = 0; i < t!.length; i += 6) { const x = t![i]!, y = t![i + 1]!; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const h of g.get(`${Math.floor(x / 60) + a}|${Math.floor(y / 60) + b}`) ?? []) if (inPoly(x, y, h.ring)) { n++; console.log('drzewo w domu', h.id, x.toFixed(1), y.toFixed(1), t![i + 3]); } } console.log('drzew', t!.length / 6, 'w domach', n); expect(n).toBe(0);
  }, 60000);
});
