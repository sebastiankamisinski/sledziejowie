// Kontrolny wycinek z Overpass, tylko do porównania. Gra używa data/export.geojson (npm run dane:przygotuj).
import { writeFileSync } from 'node:fs';
import { toLat, toLon } from './geo.mjs';

const B = { x0: -650, y0: -500, x1: 650, y1: 850 };
const bbox = [toLat(B.y0), toLon(B.x0), toLat(B.y1), toLon(B.x1)].map((v) => v.toFixed(6)).join(',');
const q = `[out:json][timeout:60];(way(${bbox});node(${bbox})[~"."~"."];rel(${bbox})[type=multipolygon];way(around:2500,50.0055,20.083)[name="Dworska"];);out body geom;`;
const res = await fetch('https://overpass-api.de/api/interpreter', {
  method: 'POST', body: new URLSearchParams({ data: q }), headers: { 'User-Agent': 'osm-route-tool/1.0' },
});
if (!res.ok) throw new Error(`Overpass: ${res.status}`);
const raw = await res.json();
const ll = (p) => [p.lon, p.lat];
const closed = (g) => g.length > 3 && g[0].lat === g.at(-1).lat && g[0].lon === g.at(-1).lon;
const isArea = (t) => !t.highway && !t.barrier && !t.power && !t.waterway && t.natural !== 'tree_row' && t.area !== 'no';

/** Skleja odcinki relacji w zamknięte pierścienie. */
function rings(members, role) {
  const parts = members.filter((m) => m.type === 'way' && m.role === role && m.geometry?.every(Boolean)).map((m) => m.geometry.map(ll));
  const out = [];
  const eq = (a, b) => a[0] === b[0] && a[1] === b[1];
  while (parts.length) {
    let r = parts.shift();
    for (let go = true; go && !eq(r[0], r.at(-1)); ) {
      go = false;
      for (let i = 0; i < parts.length; i++) {
        const p = eq(parts[i][0], r.at(-1)) ? parts[i] : eq(parts[i].at(-1), r.at(-1)) ? [...parts[i]].reverse() : null;
        if (p) { r = r.concat(p.slice(1)); parts.splice(i, 1); go = true; break; }
      }
    }
    if (eq(r[0], r.at(-1)) && r.length > 3) out.push(r);
  }
  return out;
}

const features = [];
for (const e of raw.elements) {
  if (!e.tags) continue;
  let geometry;
  if (e.type === 'node') geometry = { type: 'Point', coordinates: ll(e) };
  else if (e.type === 'way') {
    const c = e.geometry.map(ll);
    geometry = closed(e.geometry) && isArea(e.tags) ? { type: 'Polygon', coordinates: [c] } : { type: 'LineString', coordinates: c };
  } else {
    const outer = rings(e.members, 'outer'), inner = rings(e.members, 'inner');
    if (!outer.length) continue;
    // Otwory przypisujemy do jedynego pierścienia zewnętrznego; przy kilku pomijamy je i zgłaszamy.
    if (outer.length > 1 && inner.length) console.warn('relacja z wieloma outer i inner:', e.id);
    geometry = outer.length === 1 ? { type: 'Polygon', coordinates: [outer[0], ...inner] } : { type: 'MultiPolygon', coordinates: outer.map((o) => [o]) };
  }
  features.push({ type: 'Feature', id: `${e.type}/${e.id}`, properties: { tags: e.tags, ...(e.nodes ? { nodes: e.nodes } : {}) }, geometry });
}
writeFileSync('data/overpass-porownanie.geojson', JSON.stringify({
  type: 'FeatureCollection', attribution: '© autorzy OpenStreetMap, ODbL', osmTimestamp: raw.osm3s.timestamp_osm_base, features,
}));
console.log('obiektów:', features.length, 'stan OSM:', raw.osm3s.timestamp_osm_base);
