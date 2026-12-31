import { beforeAll, expect, it } from 'vitest';
import { jazda } from '../src/bike/bot';
import { Bike } from '../src/bike/physics';
import { Trasa } from '../src/osm/nav';
import type { Pt } from '../src/osm/projection';
import { Colliders } from '../src/world/collide';
import { CELL } from '../src/world/plots';
import { offset, roadAxis, width } from '../src/world/surfaces';
import { przygotuj } from './swiat';

/** Część n z k dróg; każda część jest osobnym plikiem, więc vitest liczy je równolegle. */
export function jezdnie(n: number, k: number) {
  let { w, gen, publiczne } = {} as Awaited<ReturnType<typeof przygotuj>>; beforeAll(async () => { ({ w, gen, publiczne } = await przygotuj()); }, 60000);
  it(`nic nie stoi na jezdni, część ${n + 1} z ${k}`, () => {
    const cells = new Map<string, Colliders>(), at = (i: number, j: number) => { const q = i + '|' + j; let c = cells.get(q); if (!c) cells.set(q, (c = Colliders.from(gen.cell(i, j, 2).col))); return c; }, bad = new Map<string, Pt[]>();
    for (const r of publiczne().sort((a, b) => a.pts[0]![1] - b.pts[0]![1]).filter((_, q, l) => Math.floor((q * k) / l.length) === n)) for (let e = -width(r) / 2 + 0.3; e <= width(r) / 2 - 0.29; e += (width(r) - 0.6) / 8) for (const p of offset(roadAxis(r, 1), e)) {
      const i = Math.floor(p[0] / CELL), j = Math.floor(p[1] / CELL); let on = false; for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) on ||= !!at(a, b).hit(p[0], p[1], 0.3);
      if (on) { const l = bad.get(r.id); if (l) l.push(p); else bad.set(r.id, [p]); }
    }
    const o = [...bad].map(([k, l]) => `${k} ${w.d.roads.find((r) => r.id === k)!.tags.name ?? ''} ×${l.length} przy ${l[0]!.map((v) => v.toFixed(0))}`); if (o.length) console.log(o.join('\n')); console.log('komórek', cells.size);
    expect(o.length).toBe(0);
  }, 120000);
  it(`rower z pełną fizyką przejeżdża każdą ulicę tam i z powrotem, część ${n + 1} z ${k}`, () => {
    const cells = new Map<string, Colliders>(), at = (i: number, j: number) => { const q = `${i}|${j}`; let c = cells.get(q); if (!c) cells.set(q, (c = Colliders.from(gen.cell(i, j, 2).col))); return c; }, bad: string[] = [];
    const bike = new Bike({ height: w.H, surface: w.surf.at, collide: (x, y, r) => { const i = Math.floor(x / CELL), j = Math.floor(y / CELL); let o: ReturnType<Colliders['hit']> = null; for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) { const h = at(a, b).hit(x, y, r); if (h && (!o || h.d > o.d)) o = h; } return o; } });
    for (const r of publiczne().sort((a, b) => a.pts[0]![1] - b.pts[0]![1]).filter((_, q, l) => Math.floor((q * k) / l.length) === n)) for (const pts of [r.pts, [...r.pts].reverse()]) {
      const t = new Trasa(pts); if (t.len < 15) continue; const a = t.point(0), b = t.point(2); bike.reset(a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1])); let s = 0, off = 0, T = 0; const max = t.len / 1.6 + 25;
      for (; T < max && t.len - s > 5; T += 1 / 60) { bike.step({ power: 0, front: 0, rear: 0, steer: 0, back: 0, ...jazda(t, s, bike, 18, Math.min(1.2, width(r) / 4)) }, 1 / 60); const p = t.at([bike.x, bike.y], s); s = p.s; if (p.d > width(r) / 2 + 0.4) off += 1 / 60; }
      if (t.len - s > 5 || off > 1.5) bad.push(`${r.id} ${r.tags.name ?? ''} ${t.len.toFixed(0)} m: stanął na ${s.toFixed(0)}, poza jezdnią ${off.toFixed(1)} s, ${bike.x.toFixed(0)},${bike.y.toFixed(0)}`);
    }
    if (bad.length) console.log(bad.join('\n')); expect(bad.length).toBe(0);
  }, 120000);
}
