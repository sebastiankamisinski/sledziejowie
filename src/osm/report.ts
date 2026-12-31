import { address, centroid, type OsmArea, type OsmData, type OsmLine, type OsmPoint } from './parser';
import { distToLine, nearestOnSegment, dist, type Pt } from './projection';
import type { Route } from './route';

export const NEAR = 60;
export interface Junction { at: Pt; s: number; road: OsmLine; side: 'lewo' | 'prawo'; label: string }
export interface Report {
  near: OsmArea[]; numbered: number; withLevels: number; withRoof: number; withColour: number;
  shops: { name: string; kind: string; d: number }[];
  junctions: Junction[]; dworska?: { d: number; p: Pt };
  stops: OsmPoint[]; signals: OsmPoint[]; crossings: OsmPoint[]; poles: number; trees: number; fences: number; widths: number;
}

function along(route: Route, p: Pt) {
  let s = 0, best = { d: Infinity, s: 0, i: 1 };
  for (let i = 1; i < route.pts.length; i++) {
    const a = route.pts[i - 1]!, q = nearestOnSegment(p, a, route.pts[i]!), d = dist(p, q);
    if (d < best.d) best = { d, s: s + dist(a, q), i };
    s += dist(a, route.pts[i]!);
  }
  return best;
}

export function buildReport(d: OsmData, route: Route): Report {
  const toRoute = (p: Pt) => distToLine(p, route.pts);
  const areaD = (b: OsmArea) => Math.min(...b.rings[0]!.map(toRoute));
  const near = d.buildings.filter((b) => areaD(b) <= NEAR);
  const nearPts = d.points.filter((p) => toRoute(p.p) <= NEAR);
  const has = (k: string) => near.filter((b) => b.tags[k]).length;

  const commercial = (t: Record<string, string>) => t.shop ?? t.amenity?.match(/^(pharmacy|restaurant|cafe|fast_food|car_wash|community_centre|library|school|parcel_locker)$/)?.[0] ?? t.craft ?? t.office;
  const shops = [
    ...d.points.map((p) => ({ t: p.tags, d: toRoute(p.p) })),
    ...d.buildings.map((b) => ({ t: b.tags, d: areaD(b) })),
    ...d.areas.map((b) => ({ t: b.tags, d: Math.min(areaD(b), toRoute(centroid(b.rings[0]!))) })),
  ].filter((o) => o.d <= NEAR && commercial(o.t))
    .map((o) => ({ name: o.t.name ?? o.t.brand ?? '(bez nazwy w OSM)', kind: commercial(o.t)!, d: o.d }))
    .sort((a, b) => a.d - b.d);

  const onRoute = new Set(route.legs.map((l) => l.wayId)), junctions: Junction[] = [];
  for (const road of d.roads) {
    if (onRoute.has(road.id) || road.tags.service === 'parking_aisle') continue;
    road.pts.forEach((p, i) => {
      if (toRoute(p) > 0.05) return;
      for (const j of [i - 1, i + 1]) {
        const q = road.pts[j];
        if (!q) continue;
        const a = along(route, p), u = route.pts[a.i - 1]!, v = route.pts[a.i]!;
        const left = (v[0] - u[0]) * (q[1] - p[1]) - (v[1] - u[1]) * (q[0] - p[0]) > 0;
        const label = road.tags.name ?? (road.tags.unsigned_ref ? `droga ${road.tags.unsigned_ref} (bez nazwy)` : road.tags.service === 'driveway' ? 'wjazd' : 'droga bez nazwy');
        junctions.push({ at: p, s: a.s, road, side: left ? 'lewo' : 'prawo', label });
      }
    });
  }
  junctions.sort((a, b) => a.s - b.s);
  const dw = d.roads.filter((r) => r.tags.name === 'Dworska').flatMap((r) => r.pts).map((p) => ({ p, d: toRoute(p) })).sort((a, b) => a.d - b.d)[0];
  return {
    near, numbered: near.filter((b) => address(b.tags)).length,
    withLevels: has('building:levels'), withRoof: has('roof:shape'), withColour: has('building:colour'),
    shops, junctions, dworska: dw,
    stops: nearPts.filter((p) => p.tags.highway === 'bus_stop'),
    signals: nearPts.filter((p) => p.tags.highway === 'traffic_signals'),
    crossings: nearPts.filter((p) => p.tags.highway === 'crossing'),
    poles: nearPts.filter((p) => p.tags.power === 'pole').length,
    trees: nearPts.filter((p) => p.tags.natural === 'tree').length,
    fences: d.lines.filter((l) => l.tags.barrier && l.pts.some((p) => toRoute(p) <= NEAR)).length,
    widths: d.roads.filter((r) => onRoute.has(r.id) && r.tags.width).length,
  };
}
