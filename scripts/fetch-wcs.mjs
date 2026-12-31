// Siatki wysokości GUGiK 1 m dla całej wsi, w kaflach → data/gugik/<rodzaj>_<i>_<j>.bin (Float32, układ PL-1992). Kafle pobrane wcześniej są pomijane.
// node scripts/fetch-wcs.mjs nmt|nmpt
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { toLat, toLon, toPL1992 } from './geo.mjs';
export const AREA = { x0: -1800, y0: -2200, x1: 1660, y1: 950 };
const cs = [[AREA.x0, AREA.y0], [AREA.x1, AREA.y0], [AREA.x0, AREA.y1], [AREA.x1, AREA.y1]].map(([x, y]) => toPL1992(toLat(y), toLon(x)));
export const SIZE = 500, E0 = Math.floor(Math.min(...cs.map((c) => c[1])) / 100) * 100, N0 = Math.floor(Math.min(...cs.map((c) => c[0])) / 100) * 100;
export const NX = Math.ceil((Math.max(...cs.map((c) => c[1])) - E0) / SIZE), NY = Math.ceil((Math.max(...cs.map((c) => c[0])) - N0) / SIZE);
const SRC = {
  nmt: ['https://mapy.geoportal.gov.pl/wss/service/PZGIK/NMT/GRID1/WCS/DigitalTerrainModelFormatTIFF', 'DTM_PL-KRON86-NH_TIFF'],
  nmpt: ['https://mapy.geoportal.gov.pl/wss/service/PZGIK/NMPT/GRID1/WCS/DigitalSurfaceModel', 'DSM_PL-KRON86-NH'],
};
export function readTiff(buf) {
  const le = buf.toString('latin1', 0, 2) === 'II'; if (!le && buf.toString('latin1', 0, 2) !== 'MM') throw new Error(buf.toString('utf8', 0, 400));
  const u16 = (o) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o)), u32 = (o) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o)), ifd = u32(4), tag = {};
  for (let i = 0; i < u16(ifd); i++) { const o = ifd + 2 + i * 12, type = u16(o + 2), cnt = u32(o + 4), size = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 12: 8 }[type] ?? 4, at = size * cnt > 4 ? u32(o + 8) : o + 8; if (type === 3 || type === 4) tag[u16(o)] = Array.from({ length: cnt }, (_, k) => (type === 3 ? u16(at + 2 * k) : u32(at + 4 * k))); }
  const w = tag[256][0], h = tag[257][0], comp = tag[259]?.[0] ?? 1, bits = tag[258][0]; if (comp !== 1 || bits !== 32) throw new Error(`TIFF: kompresja ${comp}, bity ${bits}`);
  const f32 = (o) => (le ? buf.readFloatLE(o) : buf.readFloatBE(o)), data = new Float32Array(w * h);
  if (tag[324]) { const tw = tag[322][0], th = tag[323][0], nx = Math.ceil(w / tw); tag[324].forEach((off, t) => { for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) { const X = (t % nx) * tw + x, Y = Math.floor(t / nx) * th + y; if (X < w && Y < h) data[Y * w + X] = f32(off + (y * tw + x) * 4); } }); }
  else { const rps = tag[278]?.[0] ?? h; tag[273].forEach((off, s) => { for (let k = 0; k < rps * w && s * rps * w + k < w * h; k++) data[s * rps * w + k] = f32(off + k * 4); }); }
  return { w, h, data };
}
if (process.argv[1]?.endsWith('fetch-wcs.mjs')) {
  const kind = process.argv[2], [url, id] = SRC[kind]; mkdirSync('data/gugik', { recursive: true }); const jobs = []; let bad = 0;
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) if (!existsSync(`data/gugik/${kind}_${i}_${j}.bin`)) jobs.push([i, j]);
  const t0 = Date.now(); console.log(`${kind}: ${NX}×${NY} kafli, do pobrania ${jobs.length}`);
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let q; (q = jobs.shift()); ) {
      if (Date.now() - t0 > 50000) { bad++; continue; } const [i, j] = q, e = E0 + i * SIZE, n = N0 + j * SIZE;
      try { const r = await fetch(`${url}?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=${id}&FORMAT=image/tiff&SUBSET=x(${e},${e + SIZE})&SUBSET=y(${n},${n + SIZE})`, { signal: AbortSignal.timeout(45000) }), t = readTiff(Buffer.from(await r.arrayBuffer())); if (t.w !== SIZE || t.h !== SIZE) throw new Error(`rozmiar ${t.w}×${t.h}`); writeFileSync(`data/gugik/${kind}_${i}_${j}.bin`, Buffer.from(t.data.buffer)); } catch (x) { bad++; console.log(i, j, String(x.message).slice(0, 200)); }
    }
  })); console.log(`brakuje ${bad}, czas ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
