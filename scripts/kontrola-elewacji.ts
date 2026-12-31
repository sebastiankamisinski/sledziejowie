// Buduje wszystkie domy i wypisuje opisane okna, drzwi i bramy, na które zabrakło miejsca w bryle.
// npm run dane:elewacje
import { readFileSync } from 'node:fs';
import { loadWies } from '../src/world/data';
import { buildHouse, ZGUBIONE } from '../src/world/buildings';
import { MeshBuilder } from '../src/core/mesh';
import type { Atlas } from '../src/core/atlas';
globalThis.fetch = (async (u: string) => new Response(readFileSync(`public/${u}`))) as unknown as typeof fetch;
const w = await loadWies(''), T = { uv: [0, 0, 1, 1], ratio: 3 }, atlas = { text: () => T, panel() {}, plate() {}, sign: () => null } as unknown as Atlas;
let otw = 0; for (const h of w.houses) { otw += (h.o.front?.length ?? 0) + (h.o.boki ?? []).reduce((s, e) => s + e[1].length, 0); if (h.o.front || h.o.boki) buildHouse(h, new MeshBuilder(true), w.H, atlas, [[0, 0], [1, 0]], true); }
const n: Record<string, number> = {}; for (const [, k, p] of ZGUBIONE) n[`${k} ${p}`] = (n[`${k} ${p}`] ?? 0) + 1;
console.log('opisanych otworów', otw, 'bez miejsca', ZGUBIONE.length, n); console.log(ZGUBIONE.map((z) => `${z[0].slice(4)}:${z[1]}:${z[2]}`).join('  '));
