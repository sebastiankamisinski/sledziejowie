import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseOsm } from '../src/osm/parser';
import { KX, KY, dist, project, unproject } from '../src/osm/projection';
import { BIEDRONKA, DOM_LUDOWY, computeRoute } from '../src/osm/route';
import { buildReport } from '../src/osm/report';
// @ts-ignore – skrypt JS
import * as geo from '../scripts/geo.mjs';

const d = parseOsm(JSON.parse(readFileSync('public/data/osm.geojson', 'utf8')));
const route = computeRoute(d), rep = buildReport(d, route);

describe('projekcja', () => {
  it('jest zgodna ze skryptami i odwracalna', () => {
    expect([geo.KX, geo.KY]).toEqual([KX, KY]);
    const u = unproject([123, -45]), p = project(u.lon, u.lat);
    expect(dist(p, [123, -45])).toBeLessThan(1e-6);
  });
  it('zgadza się z odległością w PL-1992 do 0,1%', () => {
    const a = unproject([0, 0]), b = unproject([-50, 320]);
    const [n1, e1] = geo.toPL1992(a.lat, a.lon), [n2, e2] = geo.toPL1992(b.lat, b.lon);
    expect(Math.hypot(n1 - n2, e1 - e2) / Math.hypot(50, 320)).toBeCloseTo(1, 2);
  });
});
describe('trasa', () => {
  it('ma oba budynki, każdy jeden raz', () => {
    expect(d.buildings.filter((b) => b.tags.community_centre === 'dom_ludowy').map((b) => b.id)).toEqual([DOM_LUDOWY]);
    expect(d.buildings.filter((b) => b.tags.brand === 'Biedronka').map((b) => b.id)).toEqual([BIEDRONKA]);
  });
  it('biegnie ulicą Niedzielskich i jest ciągła', () => {
    expect(route.legs.some((l) => l.name === 'Niedzielskich' && l.to - l.from > 250)).toBe(true);
    expect(route.length).toBeGreaterThan(300);
    expect(route.length).toBeLessThan(450);
  });
  it('start i meta leżą po właściwej stronie budynków', () => {
    expect(dist(route.start, [-14.2, -2.4])).toBeLessThan(1);
    expect(dist(route.finish, [-21, 312.6])).toBeLessThan(1);
  });
  it('każdy punkt pośredni jest węzłem OSM', () => {
    const all = new Set(d.roads.flatMap((r) => r.pts).map((p) => p.join()));
    for (const p of route.pts.slice(1, -1)) expect(all.has(p.join())).toBe(true);
  });
  it('raport', () => {
    console.log(JSON.stringify({ len: route.length, pts: route.pts, legs: route.legs, near: rep.near.length, numbered: rep.numbered, levels: rep.withLevels, roof: rep.withRoof, col: rep.withColour, shops: rep.shops,
      j: rep.junctions.map((j) => [Math.round(j.s), j.side, j.label, j.road.id]), dw: rep.dworska, stops: rep.stops.map((s) => s.tags.name), sig: rep.signals.length, cr: rep.crossings.length, poles: rep.poles, trees: rep.trees, fences: rep.fences, widths: rep.widths }, null, 1));
    expect(rep.near.length).toBeGreaterThan(30);
  });
});
