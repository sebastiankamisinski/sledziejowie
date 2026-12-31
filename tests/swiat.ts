import { existsSync, readFileSync } from 'node:fs';
import { inPoly } from '../src/core/util';
import { Nav } from '../src/osm/nav';
import { loadWies, type Wies } from '../src/world/data';
import { Generator } from '../src/world/gen';

let w: Wies, nav: Nav, gen: Generator;
const bin = (f: string) => { const b = readFileSync(`public/data/${f}`); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer; };
export async function przygotuj() {
  globalThis.fetch = (async (u: string) => new Response(readFileSync(`public/${u}`))) as unknown as typeof fetch;
  w = await loadWies(''); nav = new Nav(w.d);
  const r = [0, 0, 1, 1] as never, any = new Proxy({}, { get: () => r, has: () => true }) as never;
  gen = new Generator(w, { glyphs: { bg: r, dig: any, names: any }, signs: new Proxy({}, { get: () => ({ uv: r, w: 0.6, h: 0.6 }) }), texts: new Proxy({}, { get: () => ({ uv: r, ratio: 2 }) }) } as never, { mask: 64, paint: 64, grass: 0, far: 1024 }, bin('roslinnosc.bin'), bin('drzewa.bin'), bin('zywoploty.bin'), existsSync('public/data/ogrodzenia.json') ? JSON.parse(readFileSync('public/data/ogrodzenia.json', 'utf8')) : null, JSON.parse(readFileSync('public/data/ploty.json', 'utf8')));
  return { w, nav, gen, publiczne };
}
const publiczne = () => nav.roads.filter((r) => !/service|track|primary/.test(r.tags.highway!) && r.pts.some((p) => inPoly(p[0], p[1], w.granica)));

