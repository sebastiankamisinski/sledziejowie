import * as THREE from 'three';
import type { AtlasInfo } from '../core/atlas';
import { unpack, type Pack } from '../core/mesh';
import type { ToWorker } from '../worker';
import { Colliders } from './collide';
import type { CellMsg, GenCfg, ReadyMsg, TileMsg } from './gen';
import { ACT, gridGeometry, groundMaterial, REGION, TILE, type GroundUniforms, type Shared } from './ground';
import type { Grass } from './plants';
import { CELL } from './plots';
import type { Textures } from './textures';

import { rzucaCien, widac } from './zasieg';
interface Slot { u: GroundUniforms; m: THREE.MeshStandardMaterial; used: boolean }
interface TileState { i: number; j: number; want: boolean; full: boolean | null; mesh?: THREE.Mesh; slot?: Slot; tex: THREE.Texture[]; grass?: () => void }
interface CellState { i: number; j: number; want: 1 | 2 | 3; d: number; g: [THREE.Object3D[] | null, THREE.Object3D[] | null, THREE.Object3D[] | null]; col: Colliders | null }
const bmp = (b: ImageBitmap, mip = true) => { const t = new THREE.Texture(b); t.flipY = false; t.premultiplyAlpha = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = mip; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t; };

/** Wczytywanie świata wokół rowerzysty: zlecenia dla workera, dawkowane wysyłanie do karty, zwalnianie pamięci. */
export class Stream {
  private wk: Worker; private tiles = new Map<string, TileState>(); private cells = new Map<string, CellState>(); private slots: Slot[] = []; private busy = 0; private inbox: (CellMsg | TileMsg)[] = []; private fresh: THREE.Object3D[] = []; private show: (() => void)[] = []; private act: THREE.DataTexture; private shared: Shared; private cx = 1e9; private cy = 1e9; readonly mats: THREE.Material[] = []; private farU: GroundUniforms; private far: THREE.Material; private lite: THREE.Material;
  /** Promienie w metrach: kafle pełne i połowiczne, komórki szczegółowe i proste. */
  constructor(private group: THREE.Group, private gl: THREE.WebGLRenderer, tex: Textures, private world: Record<string, THREE.Material>, private hedge: { mat: THREE.Material; core: THREE.Material }, private grass: Grass, private r: { full: number; half: number; blisko: number; near: number; far: number }, private onError: (m: string) => void) {
    const blank = new THREE.DataTexture(new Uint8Array(4), 1, 1); blank.needsUpdate = true; this.act = new THREE.DataTexture(new Uint8Array(ACT.n * ACT.n), ACT.n, ACT.n, THREE.RedFormat); this.act.needsUpdate = true; this.shared = { uLand: { value: blank }, uAct: { value: this.act } };
    const span = (R: number) => { let n = 0; const k = Math.ceil(R / TILE) + 1; for (let i = -k; i <= k; i++) for (let j = -k; j <= k; j++) if (Math.hypot(Math.max(0, Math.abs(i) - 1), Math.max(0, Math.abs(j) - 1)) * TILE < R) n++; return n; };
    for (let i = 0; i < span(r.half) + 6; i++) { const u: GroundUniforms = { uMask: { value: blank }, uPaint: { value: blank }, uRect: { value: new THREE.Vector4(0, 0, TILE, TILE) } }, m = groundMaterial(tex, u, this.shared, true); this.slots.push({ u, m, used: false }); this.mats.push(m); }
    this.farU = { uMask: { value: blank }, uPaint: { value: blank }, uRect: { value: new THREE.Vector4(REGION.x0, REGION.y0, REGION.x1 - REGION.x0, REGION.y1 - REGION.y0) } }; this.far = groundMaterial(tex, this.farU, this.shared, false); this.lite = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }); this.mats.push(this.far, this.lite);
    this.wk = new Worker(new URL('../worker.ts', import.meta.url), { type: 'module' });
  }
  init(base: string, info: AtlasInfo, q: GenCfg): Promise<Float32Array> {
    return new Promise((ok, bad) => {
      this.wk.onerror = (e) => bad(new Error(`worker: ${e.message}`));
      this.wk.onmessage = (e: MessageEvent<ReadyMsg | CellMsg | TileMsg | { t: 'blad'; msg: string }>) => {
        const m = e.data; if (m.t === 'blad') { this.busy = Math.max(0, this.busy - 1); this.onError(m.msg); bad(new Error(m.msg)); return; }
        if (m.t !== 'ready') { this.busy--; const k = m.t === 'tile' ? (m.full ? 'kafel' : 'kafel½') : `komórka${m.lvl}`, c = (this.czas[k] ??= [0, 0]); c[0]++; c[1] += (m as unknown as { ms: number }).ms; this.inbox.push(m); return; }
        this.farU.uMask.value = bmp(m.mask); this.shared.uLand.value = bmp(m.land);
        for (const b of m.blocks) { const q = new THREE.Mesh(gridGeometry(b.geo), this.far); q.receiveShadow = true; q.matrixAutoUpdate = false; this.group.add(q); }
        for (const p of m.far) this.group.add(this.mesh(p, this.world[p.mat]!, false)); ok(m.trees);
      };
      this.send({ t: 'init', base, info, q });
    });
  }
  private send(m: ToWorker) { this.wk.postMessage(m); }
  private mesh(p: Pack, m: THREE.Material, cast: boolean) { const q = new THREE.Mesh(unpack(p), m); q.castShadow = cast; q.receiveShadow = true; q.matrixAutoUpdate = false; q.name = p.mat; return q; }

  /** Wywoływane co klatkę. all = wczytaj wszystko od razu (ekran startowy). */
  update(x: number, y: number, all = false) {
    if (Math.hypot(x - this.cx, y - this.cy) > 8) { this.cx = x; this.cy = y; this.plan(x, y); }
    // Najwyżej jedna paczka i kilka siatek na klatkę, żeby nie zacinać jazdy.
    for (let n = all ? 1e9 : 1; n > 0 && this.inbox.length; n--) this.take(this.inbox.shift()!);
    for (const o of this.fresh) o.frustumCulled = true; this.fresh = [];
    let bytes = 0; while (this.show.length && (all || bytes++ < 3)) this.show.shift()!();
    if (this.busy < 2) this.order(x, y);
  }
  /** Ile zleceń danego rodzaju policzył worker i ile ms zajęły łącznie. */
  readonly czas: Record<string, [number, number]> = {};
  get idle() { return !this.busy && !this.inbox.length && !this.show.length && !this.next(this.cx, this.cy); }
  get stats() { return { kafle: this.tiles.size, komorki: this.cells.size, kolejka: this.busy + this.inbox.length + this.show.length }; }

  private plan(x: number, y: number) {
    const D = (i: number, j: number, s: number) => Math.hypot(Math.max(i * s - x, 0, x - (i + 1) * s), Math.max(j * s - y, 0, y - (j + 1) * s));
    const R = this.r, k = Math.ceil(R.half / TILE) + 1, ti = Math.floor(x / TILE), tj = Math.floor(y / TILE);
    for (let i = ti - k; i <= ti + k; i++) for (let j = tj - k; j <= tj + k; j++) if (D(i, j, TILE) < R.half) { const q = `${i}|${j}`, t = this.tiles.get(q); if (!t) this.tiles.set(q, { i, j, want: D(i, j, TILE) < R.full, full: null, tex: [] }); else if (D(i, j, TILE) < R.full) t.want = true; else if (D(i, j, TILE) > R.full + 40) t.want = false; }
    for (const [q, t] of this.tiles) if (D(t.i, t.j, TILE) > R.half + 40) { this.dropTile(t); this.tiles.delete(q); }
    const c = Math.ceil(R.far / CELL) + 1, ci = Math.floor(x / CELL), cj = Math.floor(y / CELL);
    for (let i = ci - c; i <= ci + c; i++) for (let j = cj - c; j <= cj + c; j++) { const e = D(i, j, CELL); if (e > R.far || i * CELL > REGION.x1 || (i + 1) * CELL < REGION.x0 || j * CELL > REGION.y1 || (j + 1) * CELL < REGION.y0) continue; const q = `${i}|${j}`; let s = this.cells.get(q); if (!s) this.cells.set(q, (s = { i, j, want: 1, d: e, g: [null, null, null], col: null })); s.d = e; s.want = e < R.blisko || (s.want === 3 && e < R.blisko + 14) ? 3 : e < R.near || (s.want > 1 && e < R.near + 30) ? 2 : 1; if (s.want < 3 && s.g[2] && s.g[1]) this.drop(s, 2); if (s.want === 1 && s.g[1] && s.g[0]) { this.drop(s, 2); this.drop(s, 1); } this.vis(s); }
    for (const [q, s] of this.cells) if (D(s.i, s.j, CELL) > R.far + 90) { this.drop(s, 0); this.drop(s, 1); this.drop(s, 2); this.cells.delete(q); }
  }
  /** Następne zlecenie: najbliższy kafel lub komórka, której jeszcze brakuje. */
  private asked = new Set<string>();
  private next(x: number, y: number): ToWorker | null {
    let m = Infinity, o: ToWorker | null = null; const D = (i: number, j: number, s: number) => Math.hypot((i + 0.5) * s - x, (j + 0.5) * s - y);
    for (const t of this.tiles.values()) { const full = t.want; if (t.full === full || (t.full && !full) || this.asked.has(`t${t.i}|${t.j}`)) continue; const d = D(t.i, t.j, TILE) + (t.full === null ? 0 : 60); if (d < m) { m = d; o = { t: 'tile', i: t.i, j: t.j, full }; } }
    for (const c of this.cells.values()) for (const l of [1, 2, 3] as const) { if (c.g[l - 1] || (l > 1 && c.want < l) || (l === 3 && !c.g[1]) || this.asked.has(`c${c.i}|${c.j}|${l}`)) continue; const d = D(c.i, c.j, CELL) + (l === 1 ? (c.g[1] ? 900 : 120) : l === 3 ? 30 : 0); if (d < m) { m = d; o = { t: 'cell', i: c.i, j: c.j, lvl: l }; } }
    return o;
  }
  private id(m: { t: string; i: number; j: number; lvl?: number }) { return m.t === 'tile' ? `t${m.i}|${m.j}` : `c${m.i}|${m.j}|${m.lvl}`; }
  private order(x: number, y: number) { while (this.busy < 2) { const m = this.next(x, y); if (!m || m.t === 'init') return; this.asked.add(this.id(m)); this.busy++; this.send(m); } }

  private take(m: CellMsg | TileMsg) {
    this.asked.delete(this.id(m));
    if (m.t === 'tile') {
      const t = this.tiles.get(`${m.i}|${m.j}`), s = this.slots.find((q) => !q.used); if (!t || !s) { m.mask.close(); m.paint.close(); return; }
      const a = bmp(m.mask), b = bmp(m.paint); s.used = true;
      // Tekstury wysyłane po jednej na klatkę, dopiero potem kafel zastępuje dalekie podłoże.
      this.show.push(() => { this.gl.initTexture(a); m.mask.close(); }, () => { this.gl.initTexture(b); m.paint.close(); }, () => {
        if (this.tiles.get(`${m.i}|${m.j}`) !== t) { a.dispose(); b.dispose(); s.used = false; return; }
        this.dropTile(t); s.u.uMask.value = a; s.u.uPaint.value = b; s.u.uRect.value.set(m.i * TILE, m.j * TILE, TILE, TILE); const g = new THREE.Mesh(gridGeometry(m.geo), s.m); g.receiveShadow = true; g.matrixAutoUpdate = false; this.group.add(g); t.mesh = g; t.slot = s; t.tex = [a, b]; t.full = m.full; if (m.grass.length) t.grass = this.grass.add(m.grass); this.mark(t, 255);
      }); return;
    }
    const s = this.cells.get(`${m.i}|${m.j}`); if (!s) return; const l = m.lvl - 1, list: THREE.Object3D[] = [];
    for (const p of m.packs) list.push(this.mesh(p, l ? this.world[p.mat] ?? this.fail(p.mat) : this.lite, false));
    if (m.hedges) for (const [p, q] of [[m.hedges.leaf, this.hedge.mat], [m.hedges.core, this.hedge.core]] as const) if (p) list.push(this.mesh(p, q, false));
    if (l === 1) s.col = Colliders.from(m.col); s.g[l] = list; for (const o of list) o.visible = false;
    for (const o of list) this.show.push(() => { if (s.g[l] !== list) return; if (l) { o.visible = true; o.frustumCulled = false; this.fresh.push(o); } this.group.add(o); }); this.show.push(() => { if (s.g[l] === list) this.vis(s); });
  }
  private fail(m: string): never { throw new Error(`Brak materiału: ${m}`); }
  private vis(s: CellState) { const m = s.g[2] ? 2 : s.g[1] ? 1 : 0; s.g.forEach((g, l) => g?.forEach((o) => { o.visible = l === m && (!l || widac(o.name, s.d)); o.castShadow = l > 0 && rzucaCien(o.name, s.d); })); }
  private mark(t: TileState, v: number) { const i = t.i - ACT.x0 / TILE, j = t.j - ACT.y0 / TILE; if (i < 0 || j < 0 || i >= ACT.n || j >= ACT.n) return; (this.act.image.data as Uint8Array)[j * ACT.n + i] = v; this.act.needsUpdate = true; }
  private dropTile(t: TileState) { if (!t.mesh) return; this.mark(t, 0); this.group.remove(t.mesh); t.mesh.geometry.dispose(); t.tex.forEach((q) => q.dispose()); t.grass?.(); t.grass = undefined; t.slot!.used = false; t.mesh = undefined; t.full = null; }
  private drop(s: CellState, l: 0 | 1 | 2) { for (const o of s.g[l] ?? []) { this.group.remove(o); (o as THREE.Mesh).geometry.dispose(); } s.g[l] = null; if (l === 1) s.col = null; }
  /** Kolizje z najbliższych komórek (szczegółowych). */
  hit(x: number, y: number, r: number) {
    let best: ReturnType<Colliders['hit']> = null; const ci = Math.floor(x / CELL), cj = Math.floor(y / CELL);
    for (let i = ci - 1; i <= ci + 1; i++) for (let j = cj - 1; j <= cj + 1; j++) { const c = this.cells.get(`${i}|${j}`)?.col?.hit(x, y, r); if (c && (!best || c.d > best.d)) best = c; }
    return best;
  }
}
