import { project, type Pt } from './projection';

export type Tags = Record<string, string>;
export interface OsmLine { id: string; tags: Tags; pts: Pt[]; /** klucz węzła = współrzędne */ nodes: string[] }
export interface OsmArea { id: string; tags: Tags; rings: Pt[][] }
export interface OsmPoint { id: string; tags: Tags; p: Pt }
export interface OsmData {
  timestamp: string;
  roads: OsmLine[]; paths: OsmLine[]; lines: OsmLine[];
  buildings: OsmArea[]; areas: OsmArea[]; points: OsmPoint[];
}
interface Feature {
  id: string;
  properties: { tags: Tags };
  geometry: { type: string; coordinates: unknown };
}
export interface OsmGeoJson { osmTimestamp: string; features: Feature[] }

const PATHS = new Set(['footway', 'path', 'steps', 'cycleway', 'pedestrian']);

export function parseOsm(json: OsmGeoJson): OsmData {
  const out: OsmData = { timestamp: json.osmTimestamp, roads: [], paths: [], lines: [], buildings: [], areas: [], points: [] };
  const conv = (c: unknown) => (c as [number, number][]).map(([lon, lat]) => project(lon, lat));
  for (const f of json.features) {
    const { tags } = f.properties, g = f.geometry;
    if (g.type === 'Point') {
      const [lon, lat] = g.coordinates as [number, number];
      out.points.push({ id: f.id, tags, p: project(lon, lat) });
    } else if (g.type === 'LineString') {
      const l: OsmLine = { id: f.id, tags, pts: conv(g.coordinates), nodes: (g.coordinates as [number, number][]).map((c) => c.join()) };
      (tags.highway ? (PATHS.has(tags.highway) ? out.paths : out.roads) : out.lines).push(l);
    } else {
      const polys = (g.type === 'Polygon' ? [g.coordinates] : g.coordinates) as unknown[][];
      for (const poly of polys) {
        const a: OsmArea = { id: f.id, tags, rings: poly.map(conv) };
        (tags.building ? out.buildings : out.areas).push(a);
      }
    }
  }
  return out;
}

/** Adres dokładnie jak w OSM: „Śledziejowice 623” albo „ulica numer”. */
export function address(t: Tags): string | undefined {
  const n = t['addr:housenumber'];
  if (!n) return undefined;
  return `${t['addr:street'] ?? t['addr:place'] ?? ''} ${n}`.trim();
}
export const centroid = (r: readonly Pt[]): Pt => {
  let a = 0, x = 0, y = 0;
  const o = r[0]!;
  for (let i = 1; i < r.length; i++) {
    const p = r[i - 1]!, q = r[i]!;
    const c = (p[0] - o[0]) * (q[1] - o[1]) - (q[0] - o[0]) * (p[1] - o[1]);
    a += c; x += (p[0] + q[0] - 2 * o[0]) * c; y += (p[1] + q[1] - 2 * o[1]) * c;
  }
  return a ? [o[0] + x / (3 * a), o[1] + y / (3 * a)] : o;
};
