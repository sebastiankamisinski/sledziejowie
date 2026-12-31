import { buildOgrod, buildTablice } from './ogrod';
import { MeshBuilder, type Pack } from '../core/mesh';
import { remoteAtlas, type AtlasInfo } from '../core/atlas';
import { inPoly, rng } from '../core/util';
import { distToLine, type Pt } from '../osm/projection';
import { buildBoisko, buildPlac } from './boiska';
import { buildHouse, type House } from './buildings';
import { Colliders } from './collide';
import type { Wies } from './data';
import { buildWalks, groundGrid, REGION, TILE, type GridPack } from './ground';
import { buildShelter } from './junction';
import { buildKapliczka, KAPLICZKI } from './kapliczki';
import { hedgeBuffers, type HedgePack } from './plants';
import { CELL, cellKey, Grid, Plots, type Ogrodzenia, type Ogladane } from './plots';
import { buildCars, buildProps } from './props';
import { byHand, densify, paintMasks, ZE_SCIEKIEM, SCIEK, osScieku, offset } from './surfaces';
import { buildMyjnia, MYJNIE } from './myjnia';
import { AUTOMATY, buildAutomat, przyAutomacie } from './automaty';

export interface GenCfg { mask: number; paint: number; grass: number; far: number }
export interface CellMsg { t: 'cell'; i: number; j: number; lvl: 1 | 2 | 3; packs: Pack[]; hedges: HedgePack | null; col: Float64Array }
export interface GrassCell { x: number; y: number; m: Float32Array; c: Float32Array }
export interface TileMsg { t: 'tile'; i: number; j: number; full: boolean; mask: ImageBitmap; paint: ImageBitmap; geo: GridPack; grass: GrassCell[] }
export interface ReadyMsg { t: 'ready'; mask: ImageBitmap; land: ImageBitmap; blocks: { x: number; y: number; geo: GridPack }[]; trees: Float32Array; far: Pack[] }
export const TREE_N = 6; // x, y, h, gatunek, wariant+obrót, odcień

const AVG: Record<string, [number, number, number]> = { tynk: [0.78, 0.78, 0.78], cokol: [0.72, 0.72, 0.72], dachowka: [0.42, 0.42, 0.42], blacha: [0.58, 0.58, 0.58], klinkier: [0.55, 0.55, 0.55], beton: [0.72, 0.72, 0.72], szyba: [0.035, 0.045, 0.055], pv: [0.02, 0.03, 0.06], metal: [0.6, 0.6, 0.6] };

/** Generator kawałków świata. Działa w workerze; ta sama komórka zawsze wychodzi identyczna. */
export class Generator {
  private atlas; private plots: Plots; private byCell = new Map<number, House[]>(); private walks = new Map<number, Wies['surf']['walks']>(); private vegA: Uint8Array | null; private water = new Grid<{ a: Pt; b: Pt; r: number }>(16);
  constructor(private w: Wies, info: AtlasInfo, private q: GenCfg, veg: ArrayBuffer | null, private raw: ArrayBuffer | null, zyw: ArrayBuffer | null = null, ogr: Ogrodzenia | null = null, ogl: Ogladane = {}) {
    this.atlas = remoteAtlas(info); this.vegA = veg ? new Uint8Array(veg) : null;
    for (const h of w.houses) { if (w.hand(h)) continue; const p = h.ring[0]!, k = cellKey(Math.floor(p[0] / CELL), Math.floor(p[1] / CELL)), a = this.byCell.get(k); if (a) a.push(h); else this.byCell.set(k, [h]); }
    w.surf.walks.slice(w.surf.hand).forEach((e) => { const p = e.left[e.left.length >> 1]!, k = cellKey(Math.floor(p[0] / CELL), Math.floor(p[1] / CELL)), a = this.walks.get(k); if (a) a.push(e); else this.walks.set(k, [e]); });
    for (const l of w.d.lines) if (/stream|river|ditch/.test(l.tags.waterway ?? '') && !l.tags.tunnel) for (let i = 1; i < l.pts.length; i++) { const a = l.pts[i - 1]!, b = l.pts[i]!, r = l.tags.waterway === 'river' ? 3.2 : l.tags.waterway === 'stream' ? 1.2 : 0.85; this.water.add(Math.min(a[0], b[0]) - 4, Math.min(a[1], b[1]) - 4, Math.max(a[0], b[0]) + 4, Math.max(a[1], b[1]) + 4, { a, b, r }); }
    this.plots = new Plots(w.d, w.houses, w.surf, (x, y) => this.veg(x, y), zyw ? new Int16Array(zyw) : null, ogr, ogl);
  }
  /** Klasa wysokości roślin z NMPT: 0 brak, 1 do 1,5 m, 2 do 3 m, 3 wyżej. Poza zasięgiem pomiaru zwraca 0. */
  veg(x: number, y: number) { const a = this.vegA; if (!a) return 0; const i = Math.floor((x + 1750) / 2), j = Math.floor((y + 2150) / 2), W = 1680, k = j * W + i; if (i < 0 || j < 0 || i >= W || k >> 2 >= a.length) return 0; return (a[k >> 2]! >> ((k & 3) * 2)) & 3; }

  ready(): ReadyMsg {
    const { d, surf, det, H } = this.w, W = this.q.far, hh = Math.round((W * (REGION.y1 - REGION.y0)) / (REGION.x1 - REGION.x0)); void hh;
    const far = paintMasks(surf, det, REGION, W, false), L = W >> 1, lc = new OffscreenCanvas(L, Math.round((L * (REGION.y1 - REGION.y0)) / (REGION.x1 - REGION.x0))), g = lc.getContext('2d', { alpha: false })!, k = L / (REGION.x1 - REGION.x0);
    g.fillStyle = '#000'; g.fillRect(0, 0, lc.width, lc.height); g.setTransform(k, 0, 0, k, -REGION.x0 * k, -REGION.y0 * k); g.lineJoin = 'round';
    const poly = (rings: Pt[][], c: string) => { g.beginPath(); for (const r of rings) { r.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); } g.fillStyle = c; g.fill('evenodd'); };
    for (const a of d.areas) if (a.tags.landuse === 'farmland') { const r = rng(a.id)(); if (r < 0.75) poly(a.rings, r < 0.45 ? '#f00' : '#0c0'); }
    for (const a of d.areas) if (a.tags.landuse === 'forest' || a.tags.natural === 'wood') poly(a.rings, '#0f0'); else if (/meadow|grass|orchard|residential/.test(a.tags.landuse ?? '') || a.tags.natural === 'grassland') poly(a.rings, '#000');
    for (const a of d.areas) if (a.tags.natural === 'water' || a.tags.leisure === 'swimming_pool') poly(a.rings, '#00f');
    for (const l of d.lines) if (/stream|river|ditch/.test(l.tags.waterway ?? '') && !l.tags.tunnel) { g.beginPath(); l.pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.strokeStyle = '#00f'; g.lineWidth = l.tags.waterway === 'river' ? 6 : l.tags.waterway === 'stream' ? 2.2 : 1.5; g.stroke(); }
    const blocks: ReadyMsg['blocks'] = []; for (let x = -2560; x < 2560; x += 512) for (let y = -3072; y < 2048; y += 512) blocks.push({ x, y, geo: groundGrid(x, y, 512, 16, H, 3) });
    return { t: 'ready', mask: far.mask.transferToImageBitmap(), land: lc.transferToImageBitmap(), blocks, trees: this.trees(), far: this.towers() };
  }
  /** Kratownicowe słupy wysokiego napięcia i ich przewody, widoczne z całej wsi. */
  private towers(): Pack[] {
    const b = new MeshBuilder(true), { d, H } = this.w, T = new Set(d.points.filter((p) => p.tags.power === 'tower').map((p) => p.p.join())), C = '#9aa0a2';
    for (const l of d.lines) {
      if (l.tags.power !== 'line') continue; const tops = l.pts.map((p, i) => { const q = l.pts[Math.max(0, i - 1)]!, n = l.pts[Math.min(l.pts.length - 1, i + 1)]!, a = Math.atan2(n[1] - q[1], n[0] - q[0]) + Math.PI / 2, u: Pt = [Math.cos(a), Math.sin(a)], z = H(p[0], p[1]), h = 27; return { p, u, z, h, tower: T.has(p.join()) }; });
      for (const t of tops) {
        if (!t.tower) continue; const P = (o: number, f: number, y: number): [number, number, number] => [t.p[0] + t.u[0] * o - t.u[1] * f, t.z + y, -(t.p[1] + t.u[1] * o + t.u[0] * f)], r = (y: number) => 2.6 * (1 - y / 30) + 0.25;
        const lv = [0, 5, 9.5, 13.5, 17, 20, 23, 27]; for (let i = 1; i < lv.length; i++) { const a = lv[i - 1]!, e = lv[i]!, ra = r(a), re = r(e); for (const [s, f, s2, f2] of [[1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1], [-1, 1, 1, 1]] as const) { b.tube('metal', P(s * ra, f * ra, a - (i === 1 ? 0.5 : 0)), P(s * re, f * re, e), 0.09, 0.08, 4, C, false); b.tube('metal', P(s * ra, f * ra, a), P(s2 * re, f2 * re, e), 0.045, 0.045, 3, C, false); } }
        for (const [y, w] of [[18, 4.6], [22, 5.6], [26, 3.8]] as const) for (const s of [-1, 1]) { b.tube('metal', P(0, 0, y + 0.8), P(s * w, 0, y), 0.08, 0.05, 4, C, false); b.tube('metal', P(0, 0, y), P(s * w, 0, y), 0.08, 0.05, 4, C, false); b.tube('plastik', P(s * w, 0, y), P(s * w, 0, y - 1.5), 0.09, 0.09, 5, '#5d6b66', false); }
      }
      for (let i = 1; i < tops.length; i++) { const a = tops[i - 1]!, e = tops[i]!, L = Math.hypot(a.p[0] - e.p[0], a.p[1] - e.p[1]); for (const [y, w] of [[16.5, 4.6], [20.5, 5.6], [24.5, 3.8]] as const) for (const s of [-1, 1]) { let q: [number, number, number] | null = null; for (let k = 0; k <= 14; k++) { const t = k / 14, m: [number, number, number] = [a.p[0] + a.u[0] * s * w + (e.p[0] + e.u[0] * s * w - a.p[0] - a.u[0] * s * w) * t, a.z + (e.z - a.z) * t + y - L * 0.09 * t * (1 - t), -(a.p[1] + a.u[1] * s * w + (e.p[1] + e.u[1] * s * w - a.p[1] - a.u[1] * s * w) * t)]; if (q) b.tube('kabel', q, m, 0.02, 0.02, 3, '#2a2c2d', false); q = m; } } }
    }
    return b.pack();
  }
  /** Drzewa: pomiar z NMPT; poza jego zasięgiem lasy i szpalery z OSM. Kolumny jak w TREE_N. */
  private trees(): Float32Array {
    const o: number[] = [], { d, surf, det } = this.w, r = rng(2024), a = this.raw ? new Int16Array(this.raw) : null, seen = new Set<number>(), cov = new Set<number>(), kc = (x: number, y: number) => cellKey(Math.floor(x / 200), Math.floor(y / 200)), hg = this.plots;
    const add = (x: number, y: number, h: number, sp: number) => { const k = surf.at(x, y).kind; if (k !== 'trawa' || przyAutomacie([x, y], 5) || byHand(x, y) || hg.inside([x, y]) || hg.reczne.usunDrzewa?.some((u) => x > u[0] && x < u[2] && y > u[1] && y < u[3])) return; if (hg.reczne.drzewa?.some((q) => Math.abs(q[0] - x) < 1.6 && Math.abs(q[1] - y) < 1.6)) return; if (KAPLICZKI.some((q) => Math.hypot(q.p[0] - x, q.p[1] - y) < (q.typ === 'dom' ? 3.6 : 1.8))) return; for (const t of det.drzewa) if (Math.abs(t.p[0] - x) < 2.6 && Math.abs(t.p[1] - y) < 2.6) return; o.push(x, y, h, sp, Math.floor(r() * 3) + r() * 0.999, r()); };
    if (a) for (let i = 0; i < a.length; i += 3) { const x = a[i]! / 10, y = a[i + 1]! / 10, w = a[i + 2]!, v = Math.abs(w), t = v & 3, h = (v >> 2) / 10; cov.add(kc(x, y)); seen.add(cellKey(Math.floor(x / 4), Math.floor(y / 4))); add(x, y, h, w < 0 ? 4 : t === 0 ? 0 : t === 3 ? 1 : t === 1 ? 2 : 3); }
    for (const [x, y, h, sp] of hg.reczne.drzewa ?? []) o.push(x, y, h, sp, r() * 2.99, r());
    const out = (x: number, y: number) => !cov.has(kc(x, y));
    for (const t of d.points) if (t.tags.natural === 'tree' && !seen.has(cellKey(Math.floor(t.p[0] / 4), Math.floor(t.p[1] / 4)))) add(t.p[0], t.p[1], 5 + r() * 4, t.tags.leaf_type === 'needleleaved' ? 1 : 0);
    const inR = (x: number, y: number) => x > REGION.x0 && x < REGION.x1 && y > REGION.y0 && y < REGION.y1;
    for (const q of d.areas) { const f = q.tags.landuse === 'forest' || q.tags.natural === 'wood', sc = q.tags.natural === 'scrub', orc = q.tags.landuse === 'orchard'; if (!f && !sc && !orc) continue; const R = q.rings[0]!, xs = R.map((p) => p[0]), ys = R.map((p) => p[1]), g = f ? 7 : 6; for (let x = Math.min(...xs); x < Math.max(...xs); x += g) for (let y = Math.min(...ys); y < Math.max(...ys); y += g) { const X = x + (r() - 0.5) * g * 0.8, Y = y + (r() - 0.5) * g * 0.8; if (inR(X, Y) && out(X, Y) && inPoly(X, Y, R)) add(X, Y, f ? 11 + r() * 8 : orc ? 3.5 + r() : 2 + r() * 3, f ? (r() < 0.15 ? 1 : 0) : orc ? 0 : 3); } }
    for (const l of d.lines) if (l.tags.natural === 'tree_row') for (const p of densify(l.pts, 5)) if (inR(p[0], p[1]) && out(p[0], p[1])) add(p[0], p[1], 8 + r() * 4, 0);
    // Ogrody poza zasięgiem pomiaru: kilka drzew przy domu, stałe ziarno = id budynku.
    for (const h of this.w.houses) { const p = h.ring[0]!; if (!inR(p[0], p[1]) || !out(p[0], p[1]) || this.w.hand(h)) continue; const g = rng(`ogrod${h.id}`), n = Math.floor(g() * 6); for (let i = 0; i < n; i++) { const t = g() * 6.283, e = 8 + g() * 12, q: Pt = [p[0] + Math.cos(t) * e, p[1] + Math.sin(t) * e]; if (hg.clear(q, 2.4)) add(q[0], q[1], 3 + g() * 6, g() < 0.5 ? 0 : g() < 0.5 ? 1 : 3); } }
    return Float32Array.from(o);
  }

  cell(i: number, j: number, lvl: 1 | 2 | 3): CellMsg {
    const { H, surf, d } = this.w, b = new MeshBuilder(true), col = new Colliders(); col.log = []; b.fine = lvl === 3;
    for (const h of this.byCell.get(cellKey(i, j)) ?? []) { const c = h.ring[0]!, e = this.plots.near(c, false), road: Pt[] = e ? [e.a, e.b] : this.road(c); buildHouse(h, b, H, this.atlas, road, lvl > 1, lvl === 1); b.firanki = false; col.poly([...h.ring, h.ring[0]!]); }
    for (const k of KAPLICZKI) if (Math.floor(k.p[0] / CELL) === i && Math.floor(k.p[1] / CELL) === j && (lvl > 1 || k.typ === 'dom')) buildKapliczka(k, b, H, lvl > 1 ? col : null);
    for (const a of AUTOMATY) if (Math.floor(a.p[0] / CELL) === i && Math.floor(a.p[1] / CELL) === j) buildAutomat(a, b, H, this.atlas, lvl > 1 ? col : null);
    if (lvl === 1) this.daleko(i, j, b);
    if (lvl === 1) return { t: 'cell', i, j, lvl, packs: b.pack((m) => ['mat', ...(AVG[m] ?? [0.8, 0.8, 0.8])] as [string, number, number, number]), hedges: null, col: new Float64Array(0) };
    const c = this.plots.cell(i, j), h0 = (x: number, y: number) => surf.at(x, y).h, V = (p: Pt, h: number): [number, number, number] => [p[0], H(p[0], p[1]) + h, -p[1]];
    buildProps(c, b, H, this.atlas, col); buildCars(c, b, H, h0, col); buildWalks(this.walks.get(cellKey(i, j)) ?? [], H, b); buildOgrod(c.ogrod, b, H, col); buildTablice(c.tablice, b, H, this.atlas, col); for (const w of c.wiaty) buildShelter(b, V, this.atlas, col, w);
    for (const p of d.points) { if (Math.floor(p.p[0] / CELL) !== i || Math.floor(p.p[1] / CELL) !== j || byHand(p.p[0], p.p[1])) continue; if (/wayside_shrine|wayside_cross/.test(p.tags.historic ?? '') && !KAPLICZKI.some((k) => Math.hypot(k.p[0] - p.p[0], k.p[1] - p.p[1]) < 6)) this.shrine(b, col, p.p, p.id, p.tags.historic === 'wayside_cross'); }
    for (const r of d.roads) if (ZE_SCIEKIEM.has(r.id)) { // korytka 50 cm z fugami, z ciemną spoiną na styku z asfaltem i kratką co 40 m
      const l = osScieku(r, 0.5), L = offset(l, -SCIEK), R = offset(l, SCIEK), LO = offset(l, -SCIEK - 0.05), RO = offset(l, SCIEK + 0.05), M = l; for (let k = 0; k < l.length - 1; k++) { const p = l[k]!; if (Math.floor(p[0] / CELL) !== i || Math.floor(p[1] / CELL) !== j) continue; const g = 0.94, at = (z: Pt[], t: number): Pt => [z[k]![0] + (z[k + 1]![0] - z[k]![0]) * t, z[k]![1] + (z[k + 1]![1] - z[k]![1]) * t], Q = (m: string, A: Pt[], B: Pt[], t: number, a: number, e: number, c: string) => b.quad(m, V(at(A, 0), a), V(at(B, 0), e), V(at(B, t), e), V(at(A, t), a), c), c = ['#8f8c82', '#979388', '#86837a', '#928d80'][(k * 7 + (k >> 3)) % 4]!;
        Q('beton', LO, RO, 1, 0.012, 0.012, '#4a4946'); if (k % 80 === 40) { Q('zeliwo', L, R, g, 0.022, 0.022, '#3c3c3b'); continue; } Q('beton', L, M, g, 0.028, 0.017, c); Q('beton', M, R, g, 0.017, 0.028, c); } }
    for (const r of d.paths) if (r.tags.zatoka) { // krawężnik między zatoką a chodnikiem, przerwany na wjazdach
      const s = +r.tags.bok!, l = densify(r.pts, 1), w = parseFloat(r.tags.width!) / 2, A = offset(l, s * w), B = offset(l, s * (w + 0.15)), C = offset(l, s * (w + 0.7)), q = (...[m, n, o, p]: [number, number, number][]) => (s > 0 ? b.quad('beton', m!, n!, o!, p!, '#c4c2bc') : b.quad('beton', n!, m!, p!, o!, '#c4c2bc'));
      for (let k = 0; k < l.length - 1; k++) { const p = l[k]!; if (Math.floor(p[0] / CELL) !== i || Math.floor(p[1] / CELL) !== j || surf.flat(C[k]![0], C[k]![1]) === 'asfalt') continue; q(V(A[k]!, 0.11), V(B[k]!, 0.11), V(B[k + 1]!, 0.11), V(A[k + 1]!, 0.11)); q(V(A[k]!, -0.05), V(A[k]!, 0.11), V(A[k + 1]!, 0.11), V(A[k + 1]!, -0.05)); q(V(B[k]!, 0.11), V(B[k]!, -0.05), V(B[k + 1]!, -0.05), V(B[k + 1]!, 0.11)); } }
    const tu = (p: Pt) => Math.floor(p[0] / CELL) === i && Math.floor(p[1] / CELL) === j; for (const q of surf.boiska) if (tu(q.c)) buildBoisko(q, b, H, col); for (const a of d.areas) if (a.tags.leisure === 'playground' && !(a.rings[0]![0]![0] > 1090 && a.rings[0]![0]![0] < 1165 && a.rings[0]![0]![1] > 355 && a.rings[0]![0]![1] < 445) && tu(a.rings[0]![0]!)) buildPlac(a.rings[0]!, a.id, b, H, col);
    for (const m of MYJNIE) if (tu(m.c)) buildMyjnia(m, b, H, this.atlas, col);
    const hedges = hedgeBuffers([...c.zywoploty, ...MYJNIE.filter((m) => tu(m.c)).flatMap((m) => m.tuje.map((linia) => ({ linia: [...linia], h: 1.9, w: 0.7, typ: 'tuja' as const })))], H, col, rng(`zyw${i}|${j}`), lvl === 3 ? 2 : 1);
    return { t: 'cell', i, j, lvl, packs: b.pack(), hedges, col: Float64Array.from(col.log!) };
  }
  /** Z daleka zostają murki, słupki, słupy, zarys żywopłotów i aut; siatki, pręty i sztachety pomija budowniczy (min). */
  private daleko(i: number, j: number, b: MeshBuilder) {
    const { H, surf } = this.w, c = this.plots.cell(i, j), V = (p: Pt, h: number): [number, number, number] => [p[0], H(p[0], p[1]) + h, -p[1]]; b.min = 0.1;
    buildProps({ ...c, przewody: [], przylacza: [], znaki: [], studzienki: [], wiaty: [] }, b, H, this.atlas, new Colliders());
    for (const h of c.zywoploty) { const k = h.typ === 'bordo' ? '#5d2f35' : '#46682c'; for (let n = 1; n < h.linia.length; n++) { const p = h.linia[n - 1]!, q = h.linia[n]!, l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 0.3) continue; const v = V([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], -0.1), a = Math.atan2(q[1] - p[1], q[0] - p[0]); b.box('mat', v[0], v[1], v[2], l, h.h * 0.86, h.w, a, k); b.box('mat', v[0], v[1] + h.h * 0.86, v[2], l, h.h * 0.12, h.w * 0.66, a, k); } }
    for (const a of c.auta) { const z = surf.at(a.p[0], a.p[1]).h, v = V(a.p, z), g = Math.PI / 2 - (a.kat * Math.PI) / 180; b.box('mat', v[0], v[1] + 0.25, v[2], 4.1, 0.62, 1.75, g, a.kolor); b.box('mat', v[0], v[1] + 0.87, v[2], 2.2, 0.5, 1.5, g, '#23282c'); }
    b.min = 0;
  }
  private road(c: Pt): Pt[] { let m = Infinity, o: Pt[] = [[0, 0], [1, 0]]; for (const r of this.w.d.roads) { if (Math.abs(r.pts[0]![0] - c[0]) > 400 || Math.abs(r.pts[0]![1] - c[1]) > 400 || /motorway|track/.test(r.tags.highway!)) continue; const e = distToLine(c, r.pts); if (e < m) { m = e; o = r.pts; } } return o; }
  private dir(p: Pt) { const e = this.plots.near(p); return e ? { a: Math.atan2(e.b[0] - e.a[0], e.b[1] - e.a[1]), e } : null; }
  private shrine(b: MeshBuilder, col: Colliders, p: Pt, id: string, cross: boolean) {
    const R = rng(id), e = this.dir(p), a = e ? Math.atan2(e.e.q[0] - p[0], e.e.q[1] - p[1]) : 0, rot = -a + Math.PI, z = this.w.H(p[0], p[1]), X = (o: number, f: number, y: number): [number, number, number] => [p[0] + Math.cos(a) * o + Math.sin(a) * f, z + y, -(p[1] - Math.sin(a) * o + Math.cos(a) * f)], bx = (m: string, o: number, f: number, y: number, w: number, h: number, dd: number, c: string) => { const q = X(o, f, y); b.box(m, q[0], q[1], q[2], w, h, dd, rot, c, true); }; col.circle(p, 0.6);
    if (cross) { bx('beton', 0, 0, -0.2, 0.9, 0.5, 0.9, '#b3aea2'); bx('drewnoL', 0, 0, 0.3, 0.17, 3.6, 0.17, '#5a3f2a'); bx('drewnoL', 0, 0, 2.95, 1.5, 0.16, 0.15, '#5a3f2a'); return; }
    const wall = R() < 0.5 ? '#efe9dc' : '#e3d2ac'; bx('beton', 0, 0, -0.3, 1.2, 0.65, 1.2, '#aaa59a'); bx('tynk', 0, 0, 0.35, 0.8, 1.05, 0.8, wall); bx('beton', 0, 0, 1.4, 0.95, 0.08, 0.95, '#c9c4b8'); bx('tynk', -0.32, 0, 1.48, 0.14, 0.9, 0.74, wall); bx('tynk', 0.32, 0, 1.48, 0.14, 0.9, 0.74, wall); bx('tynk', 0, -0.32, 1.48, 0.6, 0.9, 0.1, '#7f9db5'); bx('tynk', 0, 0, 2.38, 0.86, 0.1, 0.86, wall);
    b.tube('tynk', X(0, 0, 1.48), X(0, 0, 2.05), 0.13, 0.07, 10, '#eef0ee'); b.tube('tynk', X(0, 0, 2.05), X(0, 0, 2.2), 0.07, 0.05, 8, '#f0e3d4'); const T = X(0, 0, 3.0), q = [X(-0.55, 0.55, 2.46), X(0.55, 0.55, 2.46), X(0.55, -0.55, 2.46), X(-0.55, -0.55, 2.46)]; q.forEach((v, k) => { const n = q[(k + 1) % 4]!; b.tri('blacha', v, n, T, [0, 0], [1, 0], [0.5, 1], '#6b3b30'); b.tri('blacha', n, v, T, [0, 0], [1, 0], [0.5, 1], '#6b3b30'); }); b.tube('metal', T, X(0, 0, 3.5), 0.016, 0.016, 6, '#2b2d2f'); const c0 = X(-0.13, 0, 3.32), c1 = X(0.13, 0, 3.32); b.tube('metal', c0, c1, 0.014, 0.014, 6, '#2b2d2f');
  }

  tile(i: number, j: number, full: boolean): TileMsg {
    const { surf, det, H } = this.w, r = { x0: i * TILE, y0: j * TILE, x1: (i + 1) * TILE, y1: (j + 1) * TILE }, busy = surf.boxes.some((b) => b[0]! < r.x1 && b[2]! > r.x0 && b[1]! < r.y1 && b[3]! > r.y0) || surf.boiska.some((b) => b.b[0]! < r.x1 && b.b[2]! > r.x0 && b.b[1]! < r.y1 && b.b[3]! > r.y0) || [...Array(289)].some((_, n) => surf.grunt(r.x0 + (n % 17) * 4, r.y0 + Math.floor(n / 17) * 4)), k = full ? 1 : 0.5, c = paintMasks(surf, det, r, busy ? this.q.mask * k : 32, true, busy ? this.q.paint * k : 32);
    return { t: 'tile', i, j, full, mask: c.mask.transferToImageBitmap(), paint: c.paint.transferToImageBitmap(), geo: groundGrid(r.x0, r.y0, TILE, 2, H, 1.6), grass: full && busy && this.q.grass ? this.grass(i, j, r) : [] };
  }
  /** Kępy trawy przy drogach w komórkach 16 m: macierze gotowe do instancji. */
  private grass(i: number, j: number, r: { x0: number; y0: number }): GrassCell[] {
    const R = rng(`trawa${i}|${j}`), { surf, H } = this.w, out: GrassCell[] = [], N = Math.round(256 * this.q.grass), m = new Float32Array(N * 16), c = new Float32Array(N * 3);
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
      const x0 = r.x0 + a * 16, y0 = r.y0 + b * 16; let road = false; for (let u = -8; u <= 24 && !road; u += 4) for (let v = -8; v <= 24; v += 4) if (surf.flat(x0 + u, y0 + v) !== 'trawa') { road = true; break; } if (!road) continue;
      let n = 0; for (let k = 0; k < N; k++) { const x = x0 + R() * 16, y = y0 + R() * 16, s = 0.7 + R() * 0.9, t = R() * 6.283, hh = s * (0.8 + R() * 0.5), cs = Math.cos(t) * s, sn = Math.sin(t) * s, q0 = 0.85 + R() * 0.5, q1 = 0.85 + R() * 0.3, q2 = 0.8 + R() * 0.4; if (surf.at(x, y).kind !== 'trawa' || surf.grunt(x, y) || surf.boiska.some((q) => x > q.b[0]! && x < q.b[2]! && y > q.b[1]! && y < q.b[3]!) || !this.plots.clear([x, y], 0.05) || this.water.at(x, y).some((e) => distToLine([x, y], [e.a, e.b]) < e.r)) continue; m.set([cs, 0, -sn, 0, 0, hh, 0, 0, sn, 0, cs, 0, x, H(x, y) - 0.01, -y, 1], n * 16); c.set([q0, q1, q2], n * 3); n++; }
      if (n) out.push({ x: x0 + 8, y: y0 + 8, m: m.slice(0, n * 16), c: c.slice(0, n * 3) });
    }
    return out;
  }
}
