// Czy chodnik z OSM leży po właściwej stronie: porównanie obu stron jezdni na zdjęciu 10 cm. vite build --ssr jak dane:podglad; argument: katalog arkuszy
import { readFileSync } from 'node:fs';
import type { Pt } from '../src/osm/projection';
import { loadWies } from '../src/world/data';
import { roadAxis, width } from '../src/world/surfaces';
// @ts-ignore – skrypt JS
import { toLat, toLon, toPL1992 } from './geo.mjs';
// @ts-ignore – skrypt JS
import { mapa } from './arkusze.mjs';
globalThis.fetch = (async (u: string) => new Response(readFileSync(`public/${u}`))) as unknown as typeof fetch;
const w = await loadWies(''), px = mapa(process.argv[2]!, true, 1500) as (e: number, n: number, l: number) => number[] | null;
// Udział nawierzchni (jasna, niezielona) w pasie 0,6–1,8 m za krawędzią jezdni; NaN = brak zdjęcia, cień nie liczy się wcale.
const barwa = (p: Pt) => { const [n, e] = toPL1992(toLat(p[1]), toLon(p[0])) as [number, number], q = px(e, n, 1); if (!q) return null; const B = q[1]! - 128, R = q[2]! - 128, r = q[0]! + 1.402 * R, g = q[0]! - 0.344 * B - 0.714 * R, b = q[0]! + 1.772 * B; return q[0]! < 95 ? null : g - (r + b) / 2 < 5 && q[0]! > 135 ? 1 : 0; };
for (const r of w.d.roads) { if (!/tertiary|secondary|residential|unclassified|living_street/.test(r.tags.highway!)) continue; const ax = roadAxis(r, 2), W = width(r) / 2; const K: string[] = [];
  for (let i = 0; i < ax.length; i++) { const a = ax[Math.max(0, i - 1)]!, b = ax[Math.min(ax.length - 1, i + 1)]!, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, at = (o: number): Pt => [ax[i]![0] + ((b[1] - a[1]) / L) * o, ax[i]![1] - ((b[0] - a[0]) / L) * o]; const f = [-1, 1].map((s) => { let c = 0, m = 0; for (const o of [0.6, 0.9, 1.2, 1.5, 1.8]) { const v = barwa(at(s * (W + o))); if (v !== null) { m++; c += v; } } return m < 3 ? 0.5 : c / m; }), gra = [-1, 1].map((s) => [0.4, 1, 1.6, 2.2, 3].some((o) => { const p = at(s * (W + o)); return w.surf.at(p[0], p[1]).h > 0; })); K.push(gra[0] && !gra[1] ? (f[0]! < 0.4 && f[1]! > 0.7 ? 'Z' : '+') : gra[1] && !gra[0] ? (f[1]! < 0.4 && f[0]! > 0.7 ? 'Z' : '+') : gra[0] && gra[1] ? '=' : f[0]! > 0.9 !== f[1]! > 0.9 && Math.min(f[0]!, f[1]!) < 0.3 ? (f[0]! > 0.9 ? 'l' : 'p') : '.'); }
  const s = K.join(''), z = (s.match(/Z/g) ?? []).length, d = (s.match(/\+/g) ?? []).length, lp = Math.max((s.match(/l/g) ?? []).length, (s.match(/p/g) ?? []).length); if (z > 5 || lp > 25) console.log(r.id, r.tags.name ?? '-', r.tags.highway, 'odwrotnie', z, 'zgodnie', d, 'brak chodnika', lp, 'od', ax[0]!.map(Math.round).join(), 'do', ax.at(-1)!.map(Math.round).join(), '\n ', s); }
