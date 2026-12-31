// data/osm/wies.json (Overpass) + data/export.geojson (plik użytkownika) → public/data/osm.geojson dla całej wsi i dróg dojazdowych.
// Obiekty obecne w pliku użytkownika zachowują jego geometrię, żeby ręczne detale przy ul. Niedzielskich dalej pasowały.
import { readFileSync, writeFileSync } from 'node:fs';
import { toLat, toLon, ORIGIN, KX, KY } from './geo.mjs';
const B = { x0: -1700, y0: -2100, x1: 1560, y1: 850 }, OLD = { x0: -650, y0: -500, x1: 650, y1: 850 };
const inside = (b) => { const [s, w, n, e] = [toLat(b.y0), toLon(b.x0), toLat(b.y1), toLon(b.x1)]; return ([x, y]) => x > w && x < e && y > s && y < n; };
const inB = inside(B), inOld = inside(OLD), pts = (c) => (typeof c[0] === 'number' ? [c] : c.flatMap(pts));
const KEEP = /^(highway|building|landuse|natural|leisure|amenity|barrier|railway|waterway|power|shop|historic|public_transport|name|ref|unsigned_ref|surface|service|width|lanes|sidewalk.*|bridge|tunnel|layer|leaf_type|crossing.*|junction|oneway|maxspeed|addr:(housenumber|street|place|city)|building:levels|roof:.*|building:colour|brand|community_centre|religion|height|direction|traffic_sign|man_made|access|parking|segregated|bicycle|foot|material|emergency|sport|shelter|kerb|lit|tracktype|area|location|traffic_signals.*|unisex|operator:type|crop|water|generator:source|entrance|start_date|smoothness|covered|bench|bin)$/;
const clean = (t) => Object.fromEntries(Object.entries(t).filter(([k]) => KEEP.test(k)));
const out = new Map(), put = (id, tags, geometry) => { if (Object.keys(tags).length) out.set(id, { type: 'Feature', id, properties: { tags }, geometry }); };
const user = JSON.parse(readFileSync('data/export.geojson', 'utf8'));
for (const f of user.features) {
  if (f.geometry.type === 'MultiLineString' || (f.id.startsWith('relation/') && f.geometry.type === 'LineString')) continue;
  const tags = Object.fromEntries(Object.entries(f.properties).filter(([k]) => !k.startsWith('@')));
  if (tags.boundary || !pts(f.geometry.coordinates).some(inOld)) continue;
  put(f.id, tags, f.geometry);
}
const kept = out.size, src = JSON.parse(readFileSync('data/osm/wies.json', 'utf8'));
const AREA = (t) => t.building || t.landuse || t.leisure || (t.natural && t.natural !== 'tree_row') || (t.amenity && !t.highway) || t.area === 'yes' || t.man_made || t.shop || t.historic || (t.power && !/line|cable/.test(t.power)) || t.public_transport === 'platform';
const r7 = (v) => +v.toFixed(7), line = (g) => g.map((p) => [r7(p.lon), r7(p.lat)]);
for (const e of src.elements) {
  const id = `${e.type}/${e.id}`, t = e.tags; if (!t || out.has(id) || t.boundary) continue;
  if (/mountain_range|ridge/.test(t.natural ?? '') || t.landuse === 'construction' && t.building) continue;
  if (e.type === 'node') { const c = [r7(e.lon), r7(e.lat)]; if (inB(c)) put(id, clean(t), { type: 'Point', coordinates: c }); }
  else if (e.type === 'way') {
    if (!e.geometry?.length) continue; const c = line(e.geometry); if (!c.some(inB)) continue;
    const closed = c.length > 3 && c[0].join() === c.at(-1).join();
    put(id, clean(t), closed && AREA(t) && !(t.highway && t.area !== 'yes') && !(t.barrier && !t.building && !t.landuse && !t.leisure && !t.amenity) ? { type: 'Polygon', coordinates: [c] } : { type: 'LineString', coordinates: c });
  } else {
    // Relacja wielokąta: sklejamy pierścienie zewnętrzne i dopisujemy wewnętrzne.
    const rings = (role) => { const s = (e.members ?? []).filter((m) => m.type === 'way' && (m.role || 'outer') === role && m.geometry).map((m) => line(m.geometry)), o = []; while (s.length) { const r = s.shift(); for (let go = true; go && r[0].join() !== r.at(-1).join(); ) { const k = s.findIndex((q) => q[0].join() === r.at(-1).join() || q.at(-1).join() === r.at(-1).join()); if (k < 0) go = false; else { const q = s.splice(k, 1)[0]; if (q[0].join() !== r.at(-1).join()) q.reverse(); r.push(...q.slice(1)); } } if (r.length > 3 && r[0].join() === r.at(-1).join()) o.push(r); } return o; };
    const o = rings('outer'), i = rings('inner'); if (!o.length || !o.flat().some(inB)) continue;
    put(id, clean(t), { type: 'MultiPolygon', coordinates: o.map((r, k) => (k ? [r] : [r, ...i])) });
  }
}
// Granica Śledziejowic w metrach: do minimapy, komunikatów i testów.
const g = JSON.parse(readFileSync('data/osm/granice.json', 'utf8')).elements.find((x) => x.id === 3328847), segs = g.members.filter((m) => m.role === 'outer').map((m) => m.geometry.map((p) => [(p.lon - ORIGIN.lon) * KX, (p.lat - ORIGIN.lat) * KY]));
const ring = segs.shift(); while (segs.length) { const e = ring.at(-1), k = segs.findIndex((s) => [s[0], s.at(-1)].some((q) => Math.hypot(q[0] - e[0], q[1] - e[1]) < 0.5)); if (k < 0) throw new Error('Granica niedomknięta'); const s = segs.splice(k, 1)[0]; if (Math.hypot(s[0][0] - e[0], s[0][1] - e[1]) > 0.5) s.reverse(); ring.push(...s.slice(1)); }
const features = [...out.values()];
writeFileSync('public/data/osm.geojson', JSON.stringify({ type: 'FeatureCollection', attribution: '© autorzy OpenStreetMap, ODbL', osmTimestamp: src.osm3s.timestamp_osm_base, obszar: B, granica: ring.map((p) => p.map((v) => +v.toFixed(1))), features }));
console.log(`obiektów ${features.length}, w tym ${kept} z pliku użytkownika; budynków ${features.filter((f) => f.properties.tags.building).length}`);
