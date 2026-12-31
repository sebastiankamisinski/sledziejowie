// Wycinek ortofotomapy GUGiK z obrysami OSM do porównań: node scripts/wycinek.mjs x y promień plik.png
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { E0, N0, NX, NY, SIZE } from './fetch-wcs.mjs';
import { ORIGIN, KX, KY, toLat, toLon, toPL1992 } from './geo.mjs';
const [cx, cy, R, out] = [+process.argv[2], +process.argv[3], +process.argv[4], process.argv[5]], N = +(process.argv[6] ?? 1000), T = new Map(), M = SIZE * 2;
const tile = (i, j) => { const k = `${i}_${j}`; if (!T.has(k)) T.set(k, i >= 0 && j >= 0 && i < NX && j < NY && existsSync(`data/gugik/orto_${k}.bin`) ? readFileSync(`data/gugik/orto_${k}.bin`) : null); return T.get(k); };
const px = Buffer.alloc(N * N * 3), u8 = tile(0, 0).length;
if (u8 !== M * M * 3) throw new Error(`kafel ma ${u8} B, spodziewane ${M * M * 3}`);
for (let v = 0; v < N; v++) for (let u = 0; u < N; u++) { const x = cx + ((u + 0.5) / N * 2 - 1) * R, y = cy - ((v + 0.5) / N * 2 - 1) * R, [n, e] = toPL1992(toLat(y), toLon(x)), i = Math.floor((e - E0) / SIZE), j = Math.floor((n - N0) / SIZE), t = tile(i, j); if (!t) continue; const a = Math.min(M - 1, Math.floor((e - E0 - i * SIZE) * 2)), b = M - 1 - Math.min(M - 1, Math.floor((n - N0 - j * SIZE) * 2)); for (let k = 0; k < 3; k++) px[(v * N + u) * 3 + k] = t[(b * M + a) * 3 + k]; }
const dot = (x, y, c) => { const u = Math.round(((x - cx) / R + 1) * N / 2), v = Math.round((1 - (y - cy) / R) * N / 2); if (u >= 0 && v >= 0 && u < N && v < N) px.set(c, (v * N + u) * 3); };
const g = JSON.parse(readFileSync('public/data/osm.geojson'));
for (const f of g.features) { const t = f.properties.tags ?? f.properties, c = t.building ? [255, 0, 60] : t.highway ? [255, 230, 0] : t.barrier ? [0, 230, 255] : null; if (!c) continue; const L = []; (function w(a) { if (typeof a[0]?.[0] === 'number') L.push(a); else if (Array.isArray(a[0])) a.forEach(w); })(f.geometry.coordinates); for (const l of L) for (let i = 1; i < l.length; i++) { const [a, b] = [l[i - 1], l[i]].map((p) => [(p[0] - ORIGIN.lon) * KX, (p[1] - ORIGIN.lat) * KY]), n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / R * N / 2) + 1; if (Math.hypot(a[0] - cx, a[1] - cy) > R * 4) continue; for (let k = 0; k <= n; k++) dot(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, c); } }
const crc = (b) => { let c = ~0; for (const q of b) { c ^= q; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; }, chunk = (t, d) => { const h = Buffer.alloc(4), e = Buffer.alloc(4), b = Buffer.concat([Buffer.from(t), d]); h.writeUInt32BE(d.length); e.writeUInt32BE(crc(b)); return Buffer.concat([h, b, e]); };
const raw = Buffer.alloc(N * (N * 3 + 1)); for (let v = 0; v < N; v++) px.copy(raw, v * (N * 3 + 1) + 1, v * N * 3, (v + 1) * N * 3); const ih = Buffer.alloc(13); ih.writeUInt32BE(N, 0); ih.writeUInt32BE(N, 4); ih.set([8, 2, 0, 0, 0], 8);
writeFileSync(out, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
