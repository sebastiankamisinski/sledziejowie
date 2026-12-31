import type { AtlasInfo } from './core/atlas';
import { Generator, type GenCfg } from './world/gen';
import { loadWies } from './world/data';

export type ToWorker = { t: 'init'; base: string; info: AtlasInfo; q: GenCfg } | { t: 'cell'; i: number; j: number; lvl: 1 | 2 | 3 } | { t: 'tile'; i: number; j: number; full: boolean };
let gen: Generator | null = null;
const buffers = (v: unknown, o: Transferable[] = []): Transferable[] => { if (v instanceof ImageBitmap) o.push(v); else if (ArrayBuffer.isView(v)) { if (v.byteLength) o.push(v.buffer as ArrayBuffer); } else if (v && typeof v === 'object') for (const e of Object.values(v)) buffers(e, o); return o; };
const send = (m: unknown) => (self as unknown as Worker).postMessage(m, [...new Set(buffers(m))]);
self.onmessage = async (e: MessageEvent<ToWorker>) => {
  const m = e.data;
  try {
    if (m.t === 'init') {
      const bin = (f: string) => fetch(m.base + f).then((r) => (r.ok && !/html/.test(r.headers.get('content-type') ?? '') ? r.arrayBuffer() : null)).catch(() => null), [w, veg, trees, zyw, ogr, ogl] = await Promise.all([loadWies(m.base), bin('data/roslinnosc.bin'), bin('data/drzewa.bin'), bin('data/zywoploty.bin'), bin('data/ogrodzenia.json'), bin('data/ploty.json')]);
      gen = new Generator(w, m.info, m.q, veg, trees, zyw, ogr && JSON.parse(new TextDecoder().decode(ogr)), ogl ? JSON.parse(new TextDecoder().decode(ogl)) : {}); send(gen.ready());
    } else { const t0 = performance.now(), o = m.t === 'cell' ? gen!.cell(m.i, m.j, m.lvl) : gen!.tile(m.i, m.j, m.full); send(Object.assign(o, { ms: performance.now() - t0 })); }
  } catch (x) { send({ t: 'blad', msg: `${m.t}: ${(x as Error).stack ?? x}` }); }
};
