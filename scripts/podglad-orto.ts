// Zdjęcie GUGiK 10 cm z nałożonymi chodnikami (niebieskie), jezdniami (żółte) i ogrodzeniami (czerwone), bramami (zielone) i żywopłotami (fiolet) z gry: podgląd do kontroli.
// npm run dane:podglad -- <katalog arkuszy> <połowa boku m> x y plik.png …
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { loadWies } from '../src/world/data';
import { Plots, CELL } from '../src/world/plots';
import { roadAxis, width } from '../src/world/surfaces';
// @ts-ignore – skrypt JS
import { toLat, toLon, toPL1992 } from './geo.mjs';
// @ts-ignore – skrypt JS
import { mapa } from './arkusze.mjs';
globalThis.fetch = (async (u: string) => new Response(readFileSync(`public/${u}`))) as unknown as typeof fetch;
const w = await loadWies(''), HR = +process.argv[3]!, W = 1000, px = mapa(process.argv[2]!, true, 1500) as (e: number, n: number, l: number) => number[] | null;
const O = existsSync('public/data/ogrodzenia.json') ? JSON.parse(readFileSync('public/data/ogrodzenia.json', 'utf8')) as Record<string, (number[] | null)[]> : {};
const crc = (b: Buffer) => { let c = ~0; for (const q of b) { c ^= q; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; }, ch = (t: string, q: Buffer) => { const h = Buffer.alloc(4), e = Buffer.alloc(4), b = Buffer.concat([Buffer.from(t), q]); h.writeUInt32BE(q.length); e.writeUInt32BE(crc(b)); return Buffer.concat([h, b, e]); };
for (let a = 4; a + 2 < process.argv.length; a += 3) {
  const cx = +process.argv[a]!, cy = +process.argv[a + 1]!, g = Buffer.alloc(W * (W * 3 + 1)), en = (x: number, y: number) => toPL1992(toLat(y), toLon(x)) as [number, number];
  const [n0, e0] = en(cx, cy), [nx, ex] = en(cx + 100, cy), [ny, ey] = en(cx, cy + 100);
  const dot = (x: number, y: number, c: number[], r = 1) => { const u = Math.round(((x - cx) / HR / 2 + 0.5) * W), v = Math.round((0.5 - (y - cy) / HR / 2) * W); for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) if (u + i >= 0 && u + i < W && v + j >= 0 && v + j < W) g.set(c, (v + j) * (W * 3 + 1) + 1 + (u + i) * 3); };
  const seg = (l: readonly (readonly [number, number])[], c: number[], r = 1) => { for (let i = 1; i < l.length; i++) { const p = l[i - 1]!, q = l[i]!, m = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / HR * 250) + 1; if (Math.abs(p[0] - cx) > HR + 40 || Math.abs(p[1] - cy) > HR + 40) continue; for (let k = 0; k <= m; k++) dot(p[0] + (q[0] - p[0]) * k / m, p[1] + (q[1] - p[1]) * k / m, c, r); } };
  for (let v = 0; v < W; v++) for (let u = 0; u < W; u++) { const X = (u / W - 0.5) * 2 * HR / 100, Y = (0.5 - v / W) * 2 * HR / 100, e = e0 + (ex - e0) * X + (ey - e0) * Y, n = n0 + (nx - n0) * X + (ny - n0) * Y, q = px(e, n, 1) ?? px(e, n, 2); if (!q) continue; const B = q[1]! - 128, R = q[2]! - 128; g.set([q[0]! + 1.402 * R, q[0]! - 0.344 * B - 0.714 * R, q[0]! + 1.772 * B].map((z) => Math.max(0, Math.min(255, z))), v * (W * 3 + 1) + 1 + u * 3); }
  if (!process.env.CZYSTE) {
  for (const r of w.d.roads) { const ax = roadAxis(r, 2.5), f = (o: (i: number) => number) => ax.map((p, i) => { const A = ax[Math.max(0, i - 1)]!, B = ax[Math.min(ax.length - 1, i + 1)]!, L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [p[0] + (B[1] - A[1]) / L * o(i), p[1] - (B[0] - A[0]) / L * o(i)] as const; });
    if (!/service|track/.test(r.tags.highway!)) for (const s of [-1, 1]) seg(f(() => s * width(r) / 2), [255, 230, 0], 0);
  }
  // Kropki: nawierzchnia w grze (biała = podwórko z kostki, różowa = kostka, pomarańczowa = żwir), co 0,5 m.
  for (let x = -HR; x < HR; x += 0.5) for (let y = -HR; y < HR; y += 0.5) { const k = w.surf.at(cx + x, cy + y).kind, u = k === 'trawa' ? w.surf.grunt(cx + x, cy + y) : 0; if (u) dot(cx + x, cy + y, u === 2 ? [255, 140, 0] : u === 1 ? [255, 255, 255] : [0, 0, 0], 0); else if (k === 'kostka') dot(cx + x, cy + y, [255, 0, 220], 0); else if (k === 'zwir') dot(cx + x, cy + y, [255, 140, 0], 0); }
  const pl = new Plots(w.d, w.houses, w.surf, () => 0, null, O, JSON.parse(readFileSync('public/data/ploty.json', 'utf8'))); for (let i = Math.floor((cx - HR) / CELL) - 1; i <= (cx + HR) / CELL + 1; i++) for (let j = Math.floor((cy - HR) / CELL) - 1; j <= (cy + HR) / CELL + 1; j++) { const c = pl.cell(i, j); for (const q of c.ploty) seg(q.linia, [255, 40, 0]); for (const q of c.bramy) seg([q.a, q.b], [0, 230, 60]); for (const q of c.zywoploty) seg(q.linia, [170, 60, 255]); }
  for (const q of w.det.ploty) seg(q.linia, [255, 40, 0]); for (const q of w.det.bramy) seg([q.a, q.b], [0, 230, 60]); for (const q of w.det.zywoploty) seg(q.linia, [170, 60, 255]);
  for (const c of w.surf.walks) { seg(c.left, [0, 120, 255]); seg(c.right, [0, 220, 255]); }
  }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(W, 0); ih.writeUInt32BE(W, 4); ih[8] = 8; ih[9] = 2; writeFileSync(process.argv[a + 2]!, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), ch('IHDR', ih), ch('IDAT', deflateSync(g)), ch('IEND', Buffer.alloc(0))]));
}
