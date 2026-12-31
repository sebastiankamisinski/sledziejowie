import * as THREE from 'three';
import type { MeshBuilder, V3 } from './mesh';
import { rysujAutomat } from '../world/automaty';
type UV = [number, number, number, number];
export interface Glify { bg: UV; dig: Record<string, UV>; names: Record<string, UV> }
type Sign = NonNullable<ReturnType<Atlas['sign']>>;
/** To, co worker musi wiedzieć o atlasie: gotowe położenia cyfr, nazw, znaków i napisów. */
export interface AtlasInfo { glyphs: Glify; signs: Record<string, Sign>; texts: Record<string, { uv: UV; ratio: number }> }
/** Atlas bez płótna, tylko do odczytu, dla workera. */
export function remoteAtlas(i: AtlasInfo): Atlas {
  return Object.assign(Object.create(Atlas.prototype), { glyphs: i.glyphs, sign: (k: string) => i.signs[k] ?? null, text: (t: string) => { const q = i.texts[t]; if (!q) throw new Error(`Brak napisu ${t}`); return q; }, address: () => { throw new Error('Tabliczka rysowana poza atlasem'); } }) as Atlas;
}
/** Jeden canvas na wszystkie napisy i znaki; teksty zawsze z fontu, z polskimi literami. */
export class Atlas {
  readonly cv = document.createElement('canvas'); private g: CanvasRenderingContext2D; private x = 4; private y = 4; private row = 0; private cache = new Map<string, [number, number, number, number]>();
  readonly mat: THREE.MeshStandardMaterial; readonly tex: THREE.CanvasTexture;
  constructor(readonly n = 2048, readonly m = n) {
    this.cv.width = n; this.cv.height = m; this.g = this.cv.getContext('2d')!;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.mat = new THREE.MeshStandardMaterial({ map: this.tex, roughness: 0.45, vertexColors: true, alphaTest: 0.5 });
  }
  cell(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
    const c = this.cache.get(key); if (c) return c;
    if (this.x + w + 4 > this.n) { this.x = 4; this.y += this.row + 6; this.row = 0; }
    if (this.y + h > this.m) throw new Error('Atlas napisów jest pełny');
    this.g.save(); this.g.translate(this.x, this.y); draw(this.g); this.g.restore();
    const r: [number, number, number, number] = [this.x / this.n, 1 - (this.y + h) / this.m, (this.x + w) / this.n, 1 - this.y / this.m];
    this.x += w + 6; this.row = Math.max(this.row, h); this.cache.set(key, r); this.tex.needsUpdate = true;
    return r;
  }
  /** Tablica: środek c, prawa strona r (w prawo z punktu widzenia patrzącego), wymiary w metrach. */
  panel(b: MeshBuilder, uv: [number, number, number, number], c: V3, r: V3, w: number, h: number) {
    const P = (i: number, j: number): V3 => [c[0] + r[0] * w * i, c[1] + h * j, c[2] + r[2] * w * i], [u0, v0, u1, v1] = uv, a = P(-0.5, -0.5), q = P(0.5, -0.5), s = P(0.5, 0.5), t = P(-0.5, 0.5);
    b.tri('napisy', a, q, s, [u0, v0], [u1, v0], [u1, v1]); b.tri('napisy', a, s, t, [u0, v0], [u1, v1], [u0, v1]);
  }
  text(s: string, o: { bg: string; fg: string; px?: number; pad?: number; border?: string; weight?: number }) {
    const px = o.px ?? 64, pad = o.pad ?? px * 0.35, font = `${o.weight ?? 700} ${px}px "Segoe UI",Arial,sans-serif`;
    this.g.font = font; const w = Math.ceil(this.g.measureText(s).width + pad * 2), h = Math.ceil(px * 1.35 + pad * 0.4);
    const uv = this.cell(`t|${s}|${JSON.stringify(o)}`, w, h, (g) => { g.fillStyle = o.bg; g.fillRect(0, 0, w, h); if (o.border) { g.strokeStyle = o.border; g.lineWidth = px * 0.07; g.strokeRect(px * 0.1, px * 0.1, w - px * 0.2, h - px * 0.2); } g.font = font; g.fillStyle = o.fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, w / 2, h / 2 + px * 0.04); });
    return { uv, ratio: w / h };
  }
  /** Tabliczka z cyfr gotowych w atlasie: tło, nazwa miejscowości albo ulicy i numer. Nic nie jest dorysowywane w czasie jazdy. */
  plate(b: MeshBuilder, full: string, c: V3, r: V3) {
    const i = full.lastIndexOf(' '), place = full.slice(0, i), nr = full.slice(i + 1).slice(0, 7), W = 0.42, H = 0.273, n: V3 = [-r[2], 0, r[0]], at = (x: number, y: number, z: number): V3 => [c[0] + r[0] * x + n[0] * z, c[1] + y, c[2] + r[2] * x + n[2] * z], g = this.glyphs;
    if (!g) return; this.panel(b, g.bg, at(0, 0, 0), r, W, H); const p = g.names[place]; if (p) this.panel(b, p, at(0, 0.075, 0.003), r, W * 0.9, 0.056);
    const w = Math.min(0.088, 0.36 / nr.length); [...nr].forEach((q, k) => { const u = g.dig[q.toLowerCase()]; if (u) this.panel(b, u, at((k - (nr.length - 1) / 2) * w, -0.036, 0.003), r, w, 0.14); });
  }
  glyphs?: Glify;
  makeGlyphsOnce(d: { buildings: { tags: Record<string, string> }[] }) { if (!this.glyphs) this.makeGlyphs([...new Set(d.buildings.filter((b) => b.tags['addr:housenumber']).map((b) => b.tags['addr:street'] ?? b.tags['addr:place'] ?? ''))].filter(Boolean)); }
  info(signs: string[], texts: string[], names: string[], styl: (n: string) => { bg: string; fg: string; px: number; pad: number }): AtlasInfo { return { glyphs: this.glyphs!, signs: Object.fromEntries(signs.map((k) => [k, this.sign(k)!])), texts: Object.fromEntries([...texts.map((t) => [t, this.text(t, { bg: '#f4f3ec', fg: '#1d2a33', px: 30, pad: 70 })]), ...names.map((t) => [t, this.text(t, styl(t))])]) }; }
  /** Rysuje raz cyfry, litery numerów i nazwy miejscowości z danych OSM. */
  makeGlyphs(names: string[]): Glify {
    const F = '"Segoe UI",Arial', bg = this.cell('nr|tlo', 200, 130, (g) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, 200, 130); g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(6, 6, 188, 118); }), txt = (k: string, t: string, w: number, h: number, font: string) => this.cell(k, w, h, (g) => { g.fillStyle = '#fff'; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h * 0.54, w - 2); });
    return (this.glyphs = { bg, dig: Object.fromEntries([...'0123456789abcdefghijklmnop/-.'].map((q) => [q, txt(`nr|${q}`, q, 42, 67, `700 58px ${F}`)])), names: Object.fromEntries(names.map((q) => [q, txt(`nm|${q}`, q, 180, 27, `600 23px ${F}`)])) });
  }
  /** Tabliczka adresowa: miejscowość (lub ulica) i numer dokładnie jak w OSM. */
  address(full: string) {
    const i = full.lastIndexOf(' '), place = full.slice(0, i), nr = full.slice(i + 1);
    return this.cell(`a|${full}`, 200, 130, (g) => {
      g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, 200, 130); g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(6, 6, 188, 118); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = '600 24px "Segoe UI",Arial'; g.fillText(place, 100, 28, 176); g.font = '700 66px "Segoe UI",Arial'; g.fillText(nr, 100, 82, 176);
    });
  }
  /** Baner reklamowy: kilka wierszy tekstu, lekko pofałdowany materiał. */
  banner(t: string[], bg: string, fg: string, ratio: number) {
    const h = 150, w = Math.min(900, Math.round(h * ratio));
    return this.cell(`b|${t.join('|')}|${bg}|${w}`, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const x = (i * 137) % w, l = g.createLinearGradient(x, 0, x + 60, 0); l.addColorStop(0, '#0000'); l.addColorStop(0.5, i % 2 ? '#0000001c' : '#ffffff1c'); l.addColorStop(1, '#0000'); g.fillStyle = l; g.fillRect(x, 0, 60, h); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = fg; const px = Math.min(74, (h * 0.84) / t.length); t.forEach((s, i) => { g.font = `800 ${px * (i ? 0.72 : 0.92)}px "Segoe UI",Arial,sans-serif`; g.fillText(s, w / 2, h / 2 + (i - (t.length - 1) / 2) * px * 0.98, w * 0.92); }); });
  }
  sign(kod: string): { uv: [number, number, number, number]; w: number; h: number; under?: ReturnType<Atlas['sign']> } | null {
    const N = 256;
    const man = (g: CanvasRenderingContext2D) => { // sylwetka pieszego
      g.fillStyle = g.strokeStyle = '#111'; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.arc(134, 92, 9, 0, 7); g.fill(); g.lineWidth = 15; g.beginPath(); g.moveTo(131, 112); g.lineTo(126, 142); g.stroke();
      g.lineWidth = 9; g.beginPath(); g.moveTo(126, 142); g.lineTo(143, 164); g.lineTo(148, 188); g.moveTo(126, 142); g.lineTo(116, 166); g.lineTo(100, 184); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(132, 112); g.lineTo(150, 130); g.lineTo(160, 128); g.moveTo(129, 112); g.lineTo(110, 126); g.lineTo(108, 140); g.stroke();
    };
    const blue = (g: CanvasRenderingContext2D) => { g.beginPath(); g.roundRect(0, 0, N, N, 16); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.roundRect(7, 7, N - 14, N - 14, 12); g.fillStyle = '#0b4ea2'; g.fill(); };
    if (/^(skrytki|ekran|pas)\|/.test(kod)) { const pas = kod.startsWith('pas'), w = pas ? 520 : 96, h = pas ? 50 : 440; return { w: 1, h: 1, uv: this.cell(kod, w, h, (g) => rysujAutomat(g, kod, w, h)) }; }
    if (kod === 'U-3') return { w: 0.62, h: 0.62, uv: this.cell(kod, N, N, (g) => { g.fillStyle = '#c21d1a'; g.fillRect(0, 0, N, N); g.fillStyle = '#f4f3ef'; for (const x of [-30, 130]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 62, 0); g.lineTo(x + 146, 128); g.lineTo(x + 62, 256); g.lineTo(x, 256); g.lineTo(x + 84, 128); g.fill(); } }) };
    if (kod === 'D-6') return { w: 0.6, h: 0.6, uv: this.cell(kod, N, N, (g) => { blue(g); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(128, 34); g.lineTo(226, 206); g.lineTo(30, 206); g.fill(); g.fillStyle = '#111'; for (let i = 0; i < 5; i++) g.fillRect(62 + i * 28, 190, 15, 8); man(g); }), under: this.sign('T-27')! };
    if (kod === 'D-6s') { const d = this.sign('D-6')!; return { w: d.w, h: d.h, uv: d.uv }; }
    if (kod === 'A-7') return { w: 0.75, h: 0.66, uv: this.cell(kod, 256, 224, (g) => { const tri = (m: number, c: string) => { g.beginPath(); g.moveTo(m * 1.75, m); g.lineTo(256 - m * 1.75, m); g.lineTo(128, 222 - m * 2); g.closePath(); g.fillStyle = c; g.fill(); }; tri(0, '#fff'); tri(5, '#b8141b'); tri(28, '#f2c21a'); }) };
    if (kod === 'T-27') return { w: 0.6, h: 0.6, uv: this.cell(kod, N, N, (g) => { // „Agatka”: dziewczynka z lizakiem
      g.beginPath(); g.roundRect(0, 0, N, N, 16); g.fillStyle = '#111'; g.fill(); g.beginPath(); g.roundRect(7, 7, N - 14, N - 14, 12); g.fillStyle = '#f0a31a'; g.fill();
      g.fillStyle = g.strokeStyle = '#111'; g.lineCap = 'round'; g.beginPath(); g.arc(140, 72, 24, 0, 7); g.fill(); g.lineWidth = 9; g.beginPath(); g.moveTo(160, 62); g.lineTo(184, 54); g.moveTo(160, 78); g.lineTo(184, 88); g.stroke();
      g.beginPath(); g.moveTo(138, 98); g.lineTo(176, 168); g.lineTo(104, 168); g.fill(); g.lineWidth = 11; g.beginPath(); g.moveTo(128, 168); g.lineTo(112, 222); g.moveTo(154, 168); g.lineTo(180, 216); g.moveTo(134, 112); g.lineTo(86, 104); g.moveTo(144, 112); g.lineTo(190, 136); g.stroke();
      g.lineWidth = 6; g.beginPath(); g.moveTo(86, 118); g.lineTo(74, 62); g.stroke(); g.fillStyle = '#c8161d'; g.beginPath(); g.arc(70, 46, 24, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(70, 46, 12, 0, 7); g.fill(); }) };
    if (kod === 'D-15') return { w: 0.6, h: 0.6, uv: this.cell(kod, N, N, (g) => { blue(g); g.fillStyle = '#fff'; g.fillRect(40, 56, 176, 144); g.fillStyle = '#111'; g.beginPath(); g.roundRect(56, 92, 144, 62, 8); g.fill(); g.fillStyle = '#fff'; for (let i = 0; i < 5; i++) g.fillRect(64 + i * 27, 100, 21, 22); g.fillStyle = '#111'; for (const x of [84, 170]) { g.beginPath(); g.arc(x, 156, 13, 0, 7); g.fill(); } }) };
    const F = '"Segoe UI",Arial,sans-serif', put = (g: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, col: string, max = 999, w = 700) => { g.font = `${w} ${px}px ${F}`; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y, max); };
    if (kod === 'B-20') return { w: 0.75, h: 0.75, uv: this.cell(kod, N, N, (g) => { const oct = (r: number, c: string) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * 6.2832; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.closePath(); g.fillStyle = c; g.fill(); }; oct(137, '#fff'); oct(129, '#b8141b'); put(g, 'STOP', 128, 133, 82, '#fff', 210); }) };
    if (kod === 'B-33-40') return { w: 0.7, h: 0.7, uv: this.cell(kod, N, N, (g) => { for (const [r, c] of [[127, '#fff'], [122, '#b8141b'], [90, '#fff']] as [number, string][]) { g.beginPath(); g.arc(128, 128, r, 0, 7); g.fillStyle = c; g.fill(); } put(g, '40', 128, 135, 112, '#111'); }) };
    if (kod === 'D-18') return { w: 0.6, h: 0.6, uv: this.cell(kod, N, N, (g) => { blue(g); put(g, 'P', 128, 138, 190, '#fff'); }) };
    if (kod === 'F-14') return { w: 0.9, h: 1.3, uv: this.cell(kod, 180, 260, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 180, 260); g.fillStyle = '#0b4ea2'; g.fillRect(5, 5, 170, 250); g.strokeStyle = '#fff'; g.lineWidth = 12; g.beginPath(); g.moveTo(90, 208); g.lineTo(90, 20); g.stroke(); for (const [y, t] of [[78, '3,5m'], [160, '3,5t']] as [number, string][]) { for (const [r, c] of [[40, '#b8141b'], [29, '#fff']] as [number, string][]) { g.beginPath(); g.arc(90, y, r, 0, 7); g.fillStyle = c; g.fill(); } put(g, t, 90, y + 2, 25, '#111', 54); } put(g, '650 m', 90, 233, 27, '#fff', 110); }) };
    if (kod === 'zwolnij') return { w: 0.9, h: 1.2, uv: this.cell(kod, 210, 280, (g) => { g.fillStyle = '#111'; g.fillRect(0, 0, 210, 280); g.fillStyle = '#d6e21c'; g.fillRect(4, 4, 202, 272); put(g, 'Kierowco', 105, 34, 40, '#111', 190); put(g, 'zwolnij!', 105, 244, 40, '#111', 190); g.beginPath(); g.moveTo(105, 64); g.lineTo(190, 212); g.lineTo(20, 212); g.closePath(); g.fillStyle = '#e88a1a'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#a3331a'; g.stroke(); g.save(); g.translate(26, 74); g.scale(0.52, 0.62); man(g); g.translate(56, 12); g.scale(0.9, 0.9); man(g); g.restore(); }) };
    if (kod.startsWith('E-17a|')) { const t = kod.slice(6); return { w: 1.9, h: 1.05, uv: this.cell(kod, 380, 210, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(0, 0, 380, 104, 10); g.fill(); g.fillStyle = '#0f7a45'; g.beginPath(); g.roundRect(5, 5, 370, 94, 7); g.fill(); put(g, t, 190, 54, 50, '#fff', 350, 600); g.fillStyle = '#111'; g.beginPath(); g.roundRect(46, 108, 288, 102, 8); g.fill(); g.fillStyle = '#fff'; g.fillRect(51, 113, 278, 92); g.fillStyle = '#111'; g.beginPath(); g.moveTo(64, 196); for (const [x, y] of [[64, 172], [80, 160], [96, 172], [96, 164], [122, 164], [122, 150], [130, 126], [138, 150], [138, 168], [158, 168], [158, 152], [184, 152], [184, 170], [206, 158], [228, 170], [228, 146], [250, 146], [250, 166], [278, 166], [278, 176], [316, 176], [316, 196]] as [number, number][]) g.lineTo(x, y); g.fill(); }) }; }
    return null;
  }
}
