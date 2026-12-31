import { describe, expect, it } from 'vitest';
import { Bike, type Input } from '../src/bike/physics';
import { Colliders } from '../src/world/collide';
import { CYCLE, signal, walkSignal } from '../src/world/junction';
const flat = (slope = 0) => ({ height: (_: number, y: number) => y * slope, surface: () => ({ kind: 'asfalt', h: 0 }), collide: () => null });
const run = (b: Bike, i: Partial<Input>, t: number) => { for (let k = 0; k < t * 120; k++) b.step({ power: 0, front: 0, rear: 0, steer: 0, ...i }, 1 / 120); };
describe('fizyka roweru', () => {
  it('rozpędza się do realnych prędkości i nie przekracza ok. 40 km/h', () => {
    const b = new Bike(flat()); b.reset(0, 0, 0); run(b, { power: 0.45 }, 40); expect(b.v * 3.6).toBeGreaterThan(18); expect(b.v * 3.6).toBeLessThan(33);
    run(b, { power: 1 }, 60); expect(b.v * 3.6).toBeGreaterThan(32); expect(b.v * 3.6).toBeLessThan(42);
  });
  it('hamulec przedni skraca drogę bardziej niż tylny', () => {
    const d = (i: Partial<Input>) => { const b = new Bike(flat()); b.reset(0, 0, 0); b.v = 7; run(b, i, 6); expect(b.v).toBe(0); return b.dist; };
    const f = d({ front: 1 }), r = d({ rear: 1 }), both = d({ front: 1, rear: 1 }); expect(both).toBeLessThan(f); expect(f).toBeLessThan(r); expect(both).toBeGreaterThan(2.5);
  });
  it('kładzie się w zakręt, a promień rośnie z prędkością', () => {
    const R = (v: number) => { const b = new Bike(flat()); b.reset(0, 0, 0); let h = 0; for (let k = 0; k < 360; k++) { b.v = v; if (k === 240) h = b.heading; b.step({ power: 0, front: 0, rear: 0, steer: 1 }, 1 / 120); } expect(b.lean).toBeGreaterThan(0.05); return v / (b.heading - h); };
    expect(R(9)).toBeGreaterThan(R(4) * 1.5);
  });
  it('stoi na równym, zwalnia pod górę', () => {
    const b = new Bike(flat()); b.reset(0, 0, 0); run(b, {}, 2); expect(b.dist).toBe(0);
    const u = new Bike(flat(0.05)); u.reset(0, 0, 0); run(u, { power: 0.45 }, 40); expect(u.v * 3.6).toBeLessThan(18);
  });
  it('nie przejeżdża przez płot nawet przy 40 km/h', () => {
    const c = new Colliders(); c.line([[-5, 10], [5, 10]]);
    const b = new Bike({ ...flat(), collide: (x, y, r) => c.hit(x, y, r) }); b.reset(0, 0, 0); b.v = 11; run(b, { power: 1 }, 5); expect(b.y).toBeLessThan(10);
  });
  it('przy małej prędkości skręca ciasno: 90° mieści się na skrzyżowaniu', () => {
    for (const [v, max] of [[1.5, 2], [2.5, 2.6], [3.3, 4], [4.2, 7.5]] as const) { const b = new Bike(flat()); b.reset(0, 0, 0); let t = 0; while (b.heading < Math.PI / 2 && t < 6) { b.v = v; b.step({ power: 0, front: 0, rear: 0, steer: 1 }, 1 / 120); t += 1 / 120; } expect(b.y, `v=${v}`).toBeLessThan(max); }
  });
  it('cofa się tylko na żądanie i powoli', () => {
    const b = new Bike(flat()); b.reset(0, 0, 0); run(b, { back: 1 }, 3); expect(b.v).toBeLessThan(-0.5); expect(b.v).toBeGreaterThan(-1.2); expect(b.y).toBeLessThan(-1); run(b, {}, 5); expect(b.v).toBe(0);
  });
});
describe('sygnalizacja', () => {
  it('nigdy nie daje kolidujących zielonych, także pieszym', () => {
    const go = (q: string) => q !== 'czerwone'; let a = 0, z = 0, p = 0;
    for (let t = 0; t < CYCLE * 2; t += 0.1) { const A = signal('A', t), B = signal('B', t); expect(go(A) && go(B) && !(A === 'czerwono-zolte' || B === 'czerwono-zolte')).toBe(false); expect(A === 'zielone' && B === 'zielone').toBe(false); if (A === 'zielone') a++; if (B === 'zielone') z++;
      for (const [g, o] of [['A', 'B'], ['B', 'A']] as const) if (walkSignal(g, t) === 'zielone') { p++; expect(signal(o, t)).toBe('czerwone'); } }
    expect(a).toBeGreaterThan(100); expect(z).toBeGreaterThan(100); expect(p).toBeGreaterThan(50);
  });
});
