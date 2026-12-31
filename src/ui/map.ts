import type { OsmData } from '../osm/parser';
import { address } from '../osm/parser';
import { dist, lineLength, type Pt } from '../osm/projection';
import { inPoly } from '../core/util';
import type { Cel, Nav } from '../osm/nav';
import { densify, width } from '../world/surfaces';
import { REGION } from '../world/ground';

const K = 0.5; // piksele na metr w gotowym podkładzie
/** Minimapa i duża mapa z tych samych danych OSM: podkład rysowany raz, potem tylko przesuwany. */
export class Mapa {
  private base = document.createElement('canvas'); private g: CanvasRenderingContext2D; private big: CanvasRenderingContext2D; private view = { x: -100, y: -700, k: 0.3 };
  open = false;
  constructor(d: OsmData, granica: Pt[], private mini: HTMLCanvasElement, private full: HTMLCanvasElement, private pick: (p: Pt) => void) {
    const c = this.base, g = c.getContext('2d')!; c.width = (REGION.x1 - REGION.x0) * K; c.height = (REGION.y1 - REGION.y0) * K; g.setTransform(K, 0, 0, -K, -REGION.x0 * K, REGION.y1 * K);
    const path = (l: readonly Pt[]) => l.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))), area = (r: Pt[][], f: string) => { g.beginPath(); r.forEach((q) => { path(q); g.closePath(); }); g.fillStyle = f; g.fill('evenodd'); };
    g.fillStyle = '#dfe3d3'; g.fillRect(REGION.x0, REGION.y0, 9999, 9999);
    for (const a of d.areas) if (a.tags.landuse === 'forest' || a.tags.natural === 'wood') area(a.rings, '#b9cda4'); for (const a of d.areas) if (a.tags.natural === 'water') area(a.rings, '#9cc3d9');
    for (const l of d.lines) if (l.tags.waterway) { g.beginPath(); path(l.pts); g.strokeStyle = '#9cc3d9'; g.lineWidth = 4; g.stroke(); }
    g.beginPath(); path(granica); g.closePath(); g.fillStyle = '#ffffff55'; g.fill(); g.strokeStyle = '#7b6f86'; g.lineWidth = 7; g.setLineDash([26, 16]); g.stroke(); g.setLineDash([]);
    for (const b of d.buildings) area(b.rings, '#a99f94'); g.lineCap = g.lineJoin = 'round';
    for (const [e, col] of [[4, '#8d8d86'], [0, '#ffffff']] as const) for (const r of d.roads) { const h = r.tags.highway!; if (/construction/.test(h)) continue; const sv = /service|track/.test(h); g.beginPath(); path(r.pts); g.strokeStyle = e ? col : h === 'tertiary' ? '#f7dc8a' : /primary|motorway/.test(h) ? '#eda56b' : sv ? '#f4f2ea' : '#fff'; g.lineWidth = Math.max(sv ? 3.5 : 7, width(r) * (sv ? 1 : 1.5)) + e; g.stroke(); }
    // Nazwy ulic raz na ulicę, na najdłuższym odcinku.
    const best = new Map<string, { l: number; p: Pt; a: number }>(); for (const r of d.roads) { const n = r.tags.name; if (!n) continue; const L = lineLength(r.pts), q = densify(r.pts, 5), m = q.length >> 1, a = q[Math.max(0, m - 3)]!, b = q[Math.min(q.length - 1, m + 3)]!; if (L > 60 && L > (best.get(n)?.l ?? 0)) best.set(n, { l: L, p: q[m]!, a: Math.atan2(b[1] - a[1], b[0] - a[0]) }); }
    g.font = '600 24px "Segoe UI",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [n, { p, a }] of best) { g.save(); g.translate(p[0], p[1]); g.scale(1, -1); let t = -a; if (Math.cos(t) < 0) t += Math.PI; g.rotate(t); g.strokeStyle = '#ffffffd0'; g.lineWidth = 6; g.strokeText(n, 0, -15); g.fillStyle = '#2c3430'; g.fillText(n, 0, -15); g.restore(); }
    this.g = mini.getContext('2d')!; this.big = full.getContext('2d')!;
    let from: [number, number] | null = null, moved = 0; const at = (e: PointerEvent): Pt => [(e.clientX - full.clientWidth / 2) / this.view.k + this.view.x, -(e.clientY - full.clientHeight / 2) / this.view.k + this.view.y];
    // Dwa palce: przybliżanie. Po uszczypnięciu nic się nie wybiera.
    const pal = new Map<number, [number, number]>(), rozstaw = () => { const [a, b] = [...pal.values()]; return a && b ? Math.hypot(a[0] - b[0], a[1] - b[1]) : 0; }, pusc = (e: PointerEvent) => { pal.delete(e.pointerId); };
    full.addEventListener('pointercancel', (e) => { pusc(e); from = null; });
    full.addEventListener('pointerdown', (e) => { pal.set(e.pointerId, [e.clientX, e.clientY]); if (pal.size > 1) { from = null; moved = 99; return; } from = [e.clientX, e.clientY]; moved = 0; full.setPointerCapture(e.pointerId); });
    full.addEventListener('pointermove', (e) => { if (pal.size > 1 && pal.has(e.pointerId)) { const s0 = rozstaw(); pal.set(e.pointerId, [e.clientX, e.clientY]); if (s0 > 0) this.view.k = Math.max(0.15, Math.min(3, (this.view.k * rozstaw()) / s0)); return; } if (!from) return; this.view.x -= (e.clientX - from[0]) / this.view.k; this.view.y += (e.clientY - from[1]) / this.view.k; moved += Math.abs(e.clientX - from[0]) + Math.abs(e.clientY - from[1]); from = [e.clientX, e.clientY]; });
    full.addEventListener('pointerup', (e) => { pusc(e); const byl = from; from = null; if (byl && moved < 8) this.pick(at(e)); }); full.addEventListener('wheel', (e) => { e.preventDefault(); this.view.k = Math.max(0.15, Math.min(3, this.view.k * Math.exp(-e.deltaY * 0.0014))); }, { passive: false });
  }
  toggle(v = !this.open, x = 0, y = 0) { this.open = v; this.full.hidden = !v; if (v) this.view = { x, y, k: Math.max(0.3, Math.min(this.full.clientWidth, this.full.clientHeight) / 2300) }; }
  draw(x: number, y: number, head: number, route: readonly Pt[] | null, goal: Pt | null) {
    const dpr = Math.min(2, devicePixelRatio), scene = (g: CanvasRenderingContext2D, k: number) => {
      g.imageSmoothingQuality = 'high'; g.save(); g.scale(1 / K, -1 / K); g.drawImage(this.base, REGION.x0 * K, -REGION.y1 * K); g.restore();
      if (route && route.length > 1) { g.beginPath(); route.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = '#c8321f'; g.lineWidth = 4.5 / k; g.stroke(); }
      if (goal) { g.beginPath(); g.arc(goal[0], goal[1], 6 / k, 0, 7); g.fillStyle = '#c8321f'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2 / k; g.stroke(); }
      g.save(); g.translate(x, y); g.rotate(-head); g.scale(1 / k, 1 / k); g.beginPath(); g.moveTo(0, 11); g.lineTo(7, -8); g.lineTo(0, -4); g.lineTo(-7, -8); g.closePath(); g.fillStyle = '#13201b'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); g.restore();
    };
    if (this.open) { const c = this.full, g = this.big, W = c.clientWidth, H = c.clientHeight; if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); } g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#cfd5c6'; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); g.scale(this.view.k, -this.view.k); g.translate(-this.view.x, -this.view.y); scene(g, this.view.k); return; }
    const c = this.mini, S = c.clientWidth; if (!S) return; if (c.width !== Math.round(S * dpr)) c.width = c.height = Math.round(S * dpr); const g = this.g, k = S / 330; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#cfd5c6'; g.fillRect(0, 0, S, S); g.translate(S / 2, S * 0.64); g.scale(k, -k); g.rotate(head); g.translate(-x, -y); scene(g, k);
  }
}

/** Cele jazdy: ulice (jeden punkt na ulicę, w granicach wsi), miejsca z nazwą i wszystkie adresy. */
export function cele(d: OsmData, granica: Pt[], nav: Nav): Cel[] {
  const o: Cel[] = [], st = new Map<string, { p: Pt; l: number; w: boolean }>(), mid = (r: readonly Pt[]): Pt => [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length];
  for (const r of nav.roads) { const n = r.tags.name; if (!n) continue; const l = lineLength(r.pts), p = r.pts[r.pts.length >> 1]!, w = inPoly(p[0], p[1], granica), e = st.get(n); if (!e || (w && !e.w) || (w === e.w && l > e.l)) st.set(n, { p, l, w }); }
  for (const [n, e] of st) o.push({ nazwa: `ul. ${n}`, opis: e.w ? 'Śledziejowice' : 'sąsiednia wieś', p: e.p });
  const place = (t: Record<string, string>, p: Pt) => { const n = t.name; if (n && (t.shop || t.amenity || t.leisure || t.community_centre || t.historic || t.highway === 'bus_stop')) o.push({ nazwa: t.highway === 'bus_stop' ? `przystanek ${n}` : n, opis: inPoly(p[0], p[1], granica) ? 'Śledziejowice' : 'okolica', p }); };
  for (const b of [...d.buildings, ...d.areas]) place(b.tags, mid(b.rings[0]!)); for (const p of d.points) place(p.tags, p.p);
  for (const b of d.buildings) { const a = address(b.tags); if (a) o.push({ nazwa: a, opis: 'adres', p: mid(b.rings[0]!) }); } for (const p of d.points) { const a = address(p.tags); if (a) o.push({ nazwa: a, opis: 'adres', p: p.p }); }
  const seen = new Set<string>(); return o.filter((c) => !seen.has(c.nazwa) && seen.add(c.nazwa)).sort((a, b) => Number(a.opis === 'adres') - Number(b.opis === 'adres') || Number(b.opis === 'Śledziejowice') - Number(a.opis === 'Śledziejowice') || a.nazwa.localeCompare(b.nazwa, 'pl', { numeric: true }));
}
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ł/g, 'l').replace(/^(ul\.|ulica)\s*/, '').trim();
/** „623” → Śledziejowice 623; w pozostałych przypadkach najpierw dokładna nazwa, potem początek i fragment. */
export function findCel(l: Cel[], q: string, at: Pt): Cel | null {
  const n = norm(q); if (!n) return null; const k = /^\d+\s*[a-z]?$/.test(n) ? `sledziejowice ${n.replace(/\s/g, '')}` : n;
  for (const f of [(c: Cel) => norm(c.nazwa) === k, (c: Cel) => norm(c.nazwa).startsWith(k), (c: Cel) => norm(c.nazwa).includes(k)]) { const m = l.filter(f); if (m.length) return m.sort((a, b) => dist(a.p, at) - dist(b.p, at))[0]!; }
  return null;
}
