// NIE URUCHAMIAĆ: regulamin usługi podglądu wyklucza automatyczne pobieranie. Zastąpić arkuszami z opendata.geoportal.gov.pl.
// Ortofotomapa 0,5 m/px dla całej wsi (GUGiK, WMS, BMP) → data/gugik/orto_<i>_<j>.bin (RGB, te same kafle co wysokości). Tylko do pomiaru kolorów, nie trafia do gry.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { E0, N0, NX, NY, SIZE } from './fetch-wcs.mjs';
const P = SIZE * 2, jobs = [], t0 = Date.now(); let bad = 0;
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const p = `data/gugik/orto_${i}_${j}.bin`; if (!existsSync(p)) jobs.push([i, j, 'HighResolution']); else if (!existsSync(p + '.std')) { const d = readFileSync(p); let w = 0, c = 0; for (let k = 0; k < d.length; k += 3003) { c++; if (d[k] > 253 && d[k + 1] > 253 && d[k + 2] > 253) w++; } if (w / c > 0.3) jobs.push([i, j, 'StandardResolution']); } } // puste (białe) kafle warstwy szczegółowej uzupełnia warstwa standardowa
console.log('brakuje', jobs.length); if (jobs.length) throw new Error('Pobieranie przez usługę podglądu wyłączone: użyj arkuszy z opendata.geoportal.gov.pl');
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let q; (q = jobs.shift()); ) {
    if (Date.now() - t0 > 45000) { bad++; continue; } const [i, j, L] = q, e = E0 + i * SIZE, n = N0 + j * SIZE;
    try {
      const r = await fetch(`https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMS/${L}?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Raster&STYLES=&CRS=EPSG:2180&BBOX=${n},${e},${n + SIZE},${e + SIZE}&WIDTH=${P}&HEIGHT=${P}&FORMAT=image/bmp`, { signal: AbortSignal.timeout(20000) }), b = Buffer.from(await r.arrayBuffer());
      if (b.toString('latin1', 0, 2) !== 'BM') throw new Error(b.toString('utf8', 0, 200)); const off = b.readUInt32LE(10), w = b.readInt32LE(18), h = b.readInt32LE(22), bpp = b.readUInt16LE(28) / 8, st = Math.ceil((w * bpp) / 4) * 4; if (w !== P || Math.abs(h) !== P || bpp < 3) throw new Error(`BMP ${w}×${h}×${bpp * 8}`);
      const o = Buffer.alloc(P * P * 3); for (let y = 0; y < P; y++) { const s = off + (h > 0 ? P - 1 - y : y) * st; for (let x = 0; x < P; x++) for (let c = 0; c < 3; c++) o[(y * P + x) * 3 + c] = b[s + x * bpp + 2 - c]; } const p = `data/gugik/orto_${i}_${j}.bin`; if (L === 'StandardResolution') { const d = readFileSync(p); for (let k = 0; k < d.length; k += 3) if (!(d[k] > 253 && d[k + 1] > 253 && d[k + 2] > 253)) { o[k] = d[k]; o[k + 1] = d[k + 1]; o[k + 2] = d[k + 2]; } writeFileSync(p + '.std', ''); } writeFileSync(p, o);
    } catch (x) { bad++; console.log(i, j, String(x.message).slice(0, 200)); }
  }
})); console.log('brakuje', bad, ((Date.now() - t0) / 1000).toFixed(0) + ' s');
