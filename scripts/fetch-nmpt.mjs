// Numeryczny model pokrycia terenu 0,5 m z 28.04.2025 (GUGiK, otwarte dane) → siatka 1 m w tych samych kaflach co NMT.
// Pobiera tylko potrzebne wiersze arkuszy, zakresami bajtów po 4 MB; przerwane pobieranie można wznowić (kawałki w katalogu tymczasowym).
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { E0, N0, NX, NY, SIZE } from './fetch-wcs.mjs';
const S = [['83136_1729501_M-34-65-C-c-4-3', 0.13, 1], ['83136_1729525_M-34-77-A-a-2-1', 0, 0.4]]; // nazwa, od–do wysokości arkusza od góry
const DIR = join(tmpdir(), 'nmpt-arkusze'), PART = 4e6, W = NX * SIZE, H = NY * SIZE, t0 = Date.now(), LIMIT = Number(process.argv[2] ?? 3000) * 1000; mkdirSync(DIR, { recursive: true });
const jobs = [];
for (const s of S) { const u = `https://opendata.geoportal.gov.pl/NumDaneWys/NMPT/83136/${s[0]}.asc`, len = +(await fetch(u, { method: 'HEAD' })).headers.get('content-length'); s.push(len); for (let k = 0; k * PART < len; k++) if (!k || ((k + 1) * PART > s[1] * len && k * PART < s[2] * len)) jobs.push({ u, k, len, f: join(DIR, `${s[0]}_${k}.part`) }); }
const todo = jobs.filter((j) => !existsSync(j.f)); console.log(`kawałków ${jobs.length}, do pobrania ${todo.length}`);
await Promise.all(Array.from({ length: 5 }, async () => { for (let j; (j = todo.shift()); ) { if (Date.now() - t0 > LIMIT) return; for (let a = 0; a < 4; a++) try { const r = await fetch(j.u, { headers: { Range: `bytes=${j.k * PART}-${Math.min(j.len, (j.k + 1) * PART) - 1}` }, signal: AbortSignal.timeout(240000) }); if (r.status !== 206) throw new Error(String(r.status)); writeFileSync(j.f + '.tmp', Buffer.from(await r.arrayBuffer())); renameSync(j.f + '.tmp', j.f); console.log(((Date.now() - t0) / 1000).toFixed(0) + ' s', j.k); break; } catch (e) { console.log(j.k, e.message); } } }));
if (jobs.some((j) => !existsSync(j.f))) { console.log('niepełne – uruchom ponownie'); process.exit(1); }
const sum = new Float32Array(W * H), cnt = new Uint8Array(W * H);
for (const [name, , , len] of S) {
  const file = (k) => join(DIR, `${name}_${k}.part`), h = Object.fromEntries(readFileSync(file(0)).toString('latin1', 0, 300).split(/\r?\n/).slice(0, 6).map((l) => l.trim().toLowerCase().split(/\s+/))), d = +h.cellsize, nc = +h.ncols, nr = +h.nrows, x0 = +h.xllcenter, top = +h.yllcenter + (nr - 1) * d; let lines = 0;
  // Numer wiersza ustalamy od tyłu lub przodu ciągłego bloku kawałków: liczba wierszy = nr, plik kończy się ostatnim wierszem.
  const ks = []; for (let k = 0; k * PART < len; k++) if (existsSync(file(k))) ks.push(k); const from = ks.findIndex((k, i) => i > 0 && k !== ks[i - 1] + 1), run = from < 0 ? ks : ks.slice(from), buf = Buffer.concat(run.map((k) => readFileSync(file(k)))).toString('latin1'), L = buf.split(/\r?\n/), toEnd = (run.at(-1) + 1) * PART >= len; if (L.at(-1) === '') L.pop();
  const first = from < 0 ? L.findIndex((l) => /^\s*-?[\d.]+\s/.test(l)) : 0, row0 = toEnd ? nr - L.length : -first; // bez nagłówka
  L.forEach((l, i) => { const r = row0 + i, v = l.trim().split(/\s+/); if (i < first || v.length !== nc || r < 0) return; const n = top - r * d, j = Math.floor(n - N0); if (j < 0 || j >= H) return; lines++; for (let c = 0; c < nc; c++) { const q = +v[c], e = Math.floor(x0 + c * d - E0); if (q < -500 || e < 0 || e >= W) continue; const k = (H - 1 - j) * W + e; sum[k] += q; cnt[k]++; } });
  console.log(name, 'wierszy', lines, 'pierwszy', row0, 'z', nr);
}
let have = 0;
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const o = new Float32Array(SIZE * SIZE); let q = 0; for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) { const k = (H - (j + 1) * SIZE + y) * W + i * SIZE + x; if (cnt[k]) { o[y * SIZE + x] = sum[k] / cnt[k]; q++; } else o[y * SIZE + x] = NaN; } have += q; if (q) writeFileSync(`data/gugik/nmpt_${i}_${j}.bin`, Buffer.from(o.buffer)); }
console.log('pokrycie', (have / (W * H) * 100).toFixed(1) + '%');
