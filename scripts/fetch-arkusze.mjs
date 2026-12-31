// Potrzebne fragmenty dwóch arkuszy ortofotomapy 2025 (otwarte dane GUGiK, opendata.geoportal.gov.pl): podglądy 20 cm i mniejsze w całości, 10 cm tylko w pasach przy ulicach.
// node scripts/fetch-arkusze.mjs <katalog>; wznawialne. Plik zachowuje układ oryginału, a pominięte części są puste.
import { existsSync, mkdirSync, openSync, readFileSync, writeFileSync, writeSync, readSync, ftruncateSync } from 'node:fs';
import { ORIGIN, KX, KY, toPL1992 } from './geo.mjs';
const dir = process.argv[2]; mkdirSync(dir, { recursive: true });
const PLIKI = ['83139/83139_1483405_M-34-77-A-a-2-1', '83139/83139_1483381_M-34-65-C-c-4-3'], g = JSON.parse(readFileSync('public/data/osm.geojson')), pas = [];
for (const f of g.features) { const h = (f.properties.tags ?? f.properties).highway; if (!/^(tertiary|residential|unclassified|living_street)$/.test(h ?? '') || f.geometry.type !== 'LineString') continue; const c = f.geometry.coordinates; for (let i = 1; i < c.length; i++) { const [a, b] = [toPL1992(c[i - 1][1], c[i - 1][0]), toPL1992(c[i][1], c[i][0])], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 6); for (let k = 0; k <= n; k++) for (const o of [-15, 0, 15]) pas.push([a[1] + (b[1] - a[1]) * k / n + (b[0] - a[0]) / L * o, a[0] + (b[0] - a[0]) * k / n - (b[1] - a[1]) / L * o]); } }
void ORIGIN; void KX; void KY;
for (const p of PLIKI) {
  const u = `https://opendata.geoportal.gov.pl/ortofotomapa/${p}.tif`, path = `${dir}/${p.split('/')[1]}.tif`, size = +(await fetch(u, { method: 'HEAD' })).headers.get('content-length'), log = path + '.json', done = existsSync(log) ? JSON.parse(readFileSync(log)) : [], f = openSync(path, existsSync(path) ? 'r+' : 'w+'); ftruncateSync(f, size);
  const get = async (a, b) => { for (let q = a; q < b; q += 4e6) { const e = Math.min(b, q + 4e6), k = `${q}-${e}`; if (done.includes(k)) continue; for (let t = 0; ; t++) try { const r = await fetch(u, { headers: { Range: `bytes=${q}-${e - 1}` }, signal: AbortSignal.timeout(90000) }), d = Buffer.from(await r.arrayBuffer()); if (r.status !== 206 || d.length !== e - q) throw new Error('HTTP ' + r.status); writeSync(f, d, 0, d.length, q); break; } catch (x) { if (t > 4) throw x; await new Promise((o) => setTimeout(o, 5000)); } done.push(k); writeFileSync(log, JSON.stringify(done)); } };
  const rd = (a, n) => { const b = Buffer.alloc(n); readSync(f, b, 0, n, a); return b; };
  await get(0, 65536); const l1 = p.includes('77-A') ? 1131951682 : 1132464388; await get(l1, size); // indeksy i podglądy od 20 cm
  const ifd = (o) => { const n = rd(o, 2).readUInt16LE(0), b = rd(o + 2, n * 12 + 4), t = {}; for (let i = 0; i < n; i++) t[b.readUInt16LE(i * 12)] = [b.readUInt32LE(i * 12 + 4), b.readUInt32LE(i * 12 + 8)]; return [t, b.readUInt32LE(n * 12)]; };
  const [t0, o1] = ifd(rd(4, 4).readUInt32LE(0)), [t] = ifd(o1), tie = rd(t0[33922][1], 48), E = tie.readDoubleLE(24), N = tie.readDoubleLE(32), nx = Math.ceil(t[256][1] / 256), ny = Math.ceil(t[257][1] / 256), off = rd(t[324][1], t[324][0] * 4), len = rd(t[325][1], t[325][0] * 4), need = new Set();
  for (const [e, n] of pas) { const i = Math.floor((e - E) / 25.6), j = Math.floor((N - n) / 25.6); if (i >= 0 && j >= 0 && i < nx && j < ny) need.add(j * nx + i); }
  const R = [...need].map((k) => [off.readUInt32LE(k * 4), len.readUInt32LE(k * 4)]).filter((r) => r[1] > 4).sort((a, b) => a[0] - b[0]).map(([a, n]) => [a - 8, a + n]), M = []; for (const r of R) { const q = M.at(-1); if (q && r[0] - q[1] < 60000) q[1] = r[1]; else M.push([...r]); }
  console.log(p, 'kafli', need.size, 'zakresów', M.length, 'MB', (M.reduce((s, r) => s + r[1] - r[0], 0) / 1e6).toFixed(0)); for (const r of M) await get(...r); console.log('gotowe', p);
}
