import { address, centroid, type OsmArea, type OsmData, type Tags } from '../osm/parser';
import type { Pt } from '../osm/projection';
import type { Report } from '../osm/report';
import { BIEDRONKA, DOM_LUDOWY, type Route } from '../osm/route';

const roadWidth = (t: Tags) => (t.highway === 'tertiary' ? (t.lanes ? 6.5 : 6) : t.highway === 'service' || t.highway === 'track' ? 3 : 4.5);
const AREA: [string, string, string][] = [
  ['landuse', 'forest', '#b9d3a4'], ['natural', 'scrub', '#c8d9b0'], ['landuse', 'grass', '#d3e3ba'], ['landuse', 'meadow', '#d8e6bf'],
  ['natural', 'grassland', '#d8e6bf'], ['landuse', 'farmland', '#ece4c4'], ['leisure', 'pitch', '#a9d1a0'], ['leisure', 'garden', '#d3e3ba'],
  ['amenity', 'parking', '#dcdcd8'], ['landuse', 'commercial', '#eadfdb'], ['landuse', 'retail', '#eadfdb'], ['landuse', 'construction', '#ddd2b8'],
];
const near = 60;

export function createPlan(canvas: HTMLCanvasElement, panel: HTMLElement, d: OsmData, route: Route, rep: Report, orto?: { img: HTMLImageElement; b: { x0: number; y0: number; x1: number; y1: number } }) {
  const ctx = canvas.getContext('2d')!;
  const view = { x: 0, y: 0, k: 2 }; // środek widoku [m], px na metr
  const show = { orto: orto ? 60 : 0, fill: true, addr: true, route: true };
  const nearIds = new Set(rep.near.map((b) => b.id));
  let W = 0, H = 0, off = { x: 0, y: 0 }, queued = false;
  const sx = (p: Pt): [number, number] => [W / 2 + off.x + (p[0] - view.x) * view.k, H / 2 + off.y - (p[1] - view.y) * view.k];
  const path = (l: readonly Pt[]) => l.forEach((p, i) => (i ? ctx.lineTo(...sx(p)) : ctx.moveTo(...sx(p))));
  const poly = (a: OsmArea) => { ctx.beginPath(); a.rings.forEach((r) => { path(r); ctx.closePath(); }); };
  const stroke = (l: readonly Pt[], w: number, c: string, dash: number[] = []) => {
    ctx.beginPath(); path(l); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
  };
  const boxes: [number, number, number, number][] = [];
  function text(s: string, p: Pt, o: { size?: number; bg?: string; c?: string; dx?: number; dy?: number; force?: boolean; angle?: number } = {}) {
    const size = o.size ?? 12;
    ctx.font = `600 ${size}px "Segoe UI",system-ui,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const [x0, y0] = sx(p), x = x0 + (o.dx ?? 0), y = y0 + (o.dy ?? 0), w = ctx.measureText(s).width + 10, h = size + 7;
    const vert = Math.abs(o.angle ?? 0) > 0.8, bw = vert ? h : w, bh = vert ? w : h;
    const b: [number, number, number, number] = [x - bw / 2, y - bh / 2, x + bw / 2, y + bh / 2];
    if (!o.force && boxes.some((q) => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1])) return;
    boxes.push(b);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.angle ?? 0);
    if (o.bg) { ctx.fillStyle = o.bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 4); ctx.fill(); }
    else { ctx.lineWidth = 3; ctx.strokeStyle = '#fffd'; ctx.lineJoin = 'round'; ctx.strokeText(s, 0, 0); }
    ctx.fillStyle = o.c ?? '#1d2622'; ctx.fillText(s, 0, 0.5); ctx.restore();
  }
  const dot = (p: Pt, r: number, c: string) => { ctx.beginPath(); ctx.arc(...sx(p), r, 0, 7); ctx.fillStyle = c; ctx.fill(); };

  function draw() {
    queued = false; boxes.length = 0;
    const dpr = devicePixelRatio || 1;
    W = innerWidth; H = innerHeight;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
    off = W > 720 ? { x: 170, y: 0 } : { x: 0, y: -H * 0.21 };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.lineCap = ctx.lineJoin = 'round';
    ctx.fillStyle = '#e9ebe2'; ctx.fillRect(0, 0, W, H);
    if (show.fill) for (const [k, v, c] of AREA) for (const a of d.areas) if (a.tags[k] === v) { poly(a); ctx.fillStyle = c; ctx.fill('evenodd'); }
    if (orto && show.orto) {
      const [x0, y1] = sx([orto.b.x0, orto.b.y0]), [x1, y0] = sx([orto.b.x1, orto.b.y1]);
      ctx.globalAlpha = show.orto / 100; ctx.drawImage(orto.img, x0, y0, x1 - x0, y1 - y0); ctx.globalAlpha = 1;
    }
    const over = !!orto && show.orto > 30;
    if (show.fill) {
      ctx.globalAlpha = over ? 0.45 : 1;
      for (const r of d.roads) stroke(r.pts, roadWidth(r.tags) * view.k + (over ? 0 : 1.5), '#a9aaa4');
      if (!over) for (const r of d.roads) stroke(r.pts, roadWidth(r.tags) * view.k, r.tags.highway === 'track' ? '#e4d9bd' : '#fff');
      ctx.globalAlpha = 1;
    }
    for (const p of d.paths) stroke(p.pts, Math.max(1.2, 1.5 * view.k * 0.5), '#b0673c', [5, 4]);
    for (const b of d.buildings) {
      poly(b);
      const key = b.id === DOM_LUDOWY || b.id === BIEDRONKA, isNear = nearIds.has(b.id);
      if (show.fill) { ctx.globalAlpha = over ? 0.3 : 1; ctx.fillStyle = key ? '#f0a24a' : isNear ? '#c9b8a6' : '#dcd6cc'; ctx.fill('evenodd'); ctx.globalAlpha = 1; }
      ctx.lineWidth = key ? 2.5 : isNear ? 1.6 : 1; ctx.strokeStyle = key ? '#b35400' : over ? '#ffe94d' : '#8a7c6c'; ctx.stroke();
    }
    for (const p of d.points) {
      if (p.tags.natural === 'tree') dot(p.p, Math.max(1.5, 1.2 * view.k * 0.6), '#4d8b45');
      else if (p.tags.power === 'pole') dot(p.p, 2.5, '#222');
      else if (p.tags.highway === 'crossing' && view.k > 1.5) dot(p.p, 4, '#1d6fb8');
    }
    if (show.route) { stroke(route.pts, 8, '#fff'); stroke(route.pts, 4.5, '#d6261c'); }
    text('START · Dom Ludowy', route.start, { size: 13, bg: '#d6261c', c: '#fff', dx: 78, dy: 22, force: true });
    text('META · Biedronka', route.finish, { size: 13, bg: '#d6261c', c: '#fff', dx: 72, dy: -22, force: true });
    for (const p of [route.start, route.finish]) { dot(p, 8, '#fff'); dot(p, 5.5, '#d6261c'); }
    if (view.k > 1.2) {
      for (const [p, s, a] of [[[-37, 105], 'Niedzielskich', -1.545], [[18, 304], '2012K', -0.3], [[-90, 286], '2012K', 0], [[-66, 345], '2039K', 1.4]] as [Pt, string, number][]) text(s, p, { bg: '#fffe', angle: a });
      for (const s of rep.stops) { dot(s.p, 4.5, '#1c4fa3'); if (view.k > 2) text(s.tags.name ?? 'przystanek', s.p, { size: 11, c: '#1c4fa3', dy: 13 }); }
    }
    for (const j of rep.junctions) if (j.label === 'droga bez nazwy') { dot(j.at, 5, '#7a2ea0'); text('? droga bez nazwy w OSM', j.at, { c: '#fff', bg: '#7a2ea0', dx: -92, dy: 16 }); }
    if (show.addr && view.k > 2.2) for (const b of rep.near) { const n = address(b.tags); if (n) text(b.tags['addr:housenumber']!, centroid(b.rings[0]!), { size: 11 }); }
    const m = view.k > 4 ? 20 : view.k > 1.3 ? 50 : 200, bx = W - 24, by = (W > 720 ? H : H * 0.58) - 44;
    ctx.fillStyle = '#fffd'; ctx.fillRect(bx - m * view.k - 8, by - 20, m * view.k + 16, 30); ctx.fillStyle = '#1d2622'; ctx.fillRect(bx - m * view.k, by, m * view.k, 3);
    ctx.font = '600 12px "Segoe UI"'; ctx.textAlign = 'right'; ctx.fillText(`${m} m`, bx, by - 9);
    ctx.textAlign = 'center'; ctx.font = '700 14px "Segoe UI"'; ctx.beginPath(); ctx.arc(W - 34, 62, 18, 0, 7); ctx.fillStyle = '#fffd'; ctx.fill(); ctx.fillStyle = '#1d2622'; ctx.fillText('N ↑', W - 34, 63);
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  const look = (x: number, y: number, k: number) => { Object.assign(view, { x, y, k }); queue(); };
  const all = () => look(-35, 155, Math.min((innerHeight * (innerWidth > 720 ? 1 : 0.58)) / 390, 4));

  const li = (a: string, b: string) => `<li><span>${a}</span><span>${b}</span></li>`;
  panel.innerHTML = `<h1>Plan trasy</h1><p>Dom Ludowy → Niedzielskich → Biedronka</p>
  <div class="row"><button data-v="all">Cała trasa</button><button data-v="start">Start</button><button data-v="meta">Meta</button></div>
  ${orto ? `<label>Ortofotomapa <input id="orto" type="range" min="0" max="100" value="${show.orto}"></label>` : ''}
  <label><input id="fill" type="checkbox" checked>Wypełnienia z OSM</label><label><input id="addr" type="checkbox" checked>Numery domów</label><label><input id="route" type="checkbox" checked>Trasa</label>
  <h2>Dane</h2><dl><dt>Długość trasy</dt><dd>${Math.round(route.length)} m</dd><dt>Budynki do ${near} m od trasy</dt><dd>${rep.near.length}</dd><dt>z numerem</dt><dd>${rep.numbered}</dd><dt>z liczbą pięter</dt><dd>${rep.withLevels}</dd><dt>z kształtem dachu</dt><dd>${rep.withRoof}</dd><dt>Sygnalizatory</dt><dd>${rep.signals.length}</dd><dt>Przejścia</dt><dd>${rep.crossings.length}</dd><dt>Przystanki (tabliczki)</dt><dd>${rep.stops.length}</dd><dt>Słupy / drzewa</dt><dd>${rep.poles} / ${rep.trees}</dd><dt>Odcinki płotów</dt><dd>${rep.fences}</dd></dl>
  <h2>Przecznice i wjazdy</h2><ul>${rep.junctions.map((j) => li(j.label, `${Math.round(j.s)} m, ${j.side}`)).join('')}</ul>
  <h2>Sklepy i obiekty</h2><ul>${rep.shops.map((s) => li(`${s.name}`, KIND[s.kind] ?? s.kind)).join('')}</ul>
  <p style="margin-top:14px">Stan OSM: ${d.timestamp.slice(0, 10)}</p>`;
  panel.addEventListener('click', (e) => {
    const v = (e.target as HTMLElement).dataset.v;
    if (v === 'all') all(); if (v === 'start') look(-18, 0, 9); if (v === 'meta') look(-32, 300, 8);
  });
  panel.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.id === 'orto') show.orto = +t.value; else if (t.id === 'fill' || t.id === 'addr' || t.id === 'route') show[t.id] = t.checked;
    document.getElementById('attr-orto')!.hidden = !show.orto; queue();
  });
  const ptr = new Map<number, [number, number]>();
  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); });
  for (const n of ['pointerup', 'pointercancel'] as const) canvas.addEventListener(n, (e) => ptr.delete(e.pointerId));
  const zoom = (f: number, cx: number, cy: number) => {
    const k = Math.max(0.4, Math.min(25, view.k * f)), dx = cx - W / 2 - off.x, dy = cy - H / 2 - off.y;
    look(view.x + dx / view.k - dx / k, view.y - dy / view.k + dy / k, k);
  };
  canvas.addEventListener('pointermove', (e) => {
    const p = ptr.get(e.pointerId); if (!p) return;
    const other = [...ptr].find(([id]) => id !== e.pointerId)?.[1];
    if (other) zoom(Math.hypot(e.clientX - other[0], e.clientY - other[1]) / Math.max(1, Math.hypot(p[0] - other[0], p[1] - other[1])), (e.clientX + other[0]) / 2, (e.clientY + other[1]) / 2);
    else look(view.x - (e.clientX - p[0]) / view.k, view.y + (e.clientY - p[1]) / view.k, view.k);
    ptr.set(e.pointerId, [e.clientX, e.clientY]);
  });
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY); }, { passive: false });
  addEventListener('resize', queue);
  all();
}
const KIND: Record<string, string> = { supermarket: 'sklep', community_centre: 'dom ludowy', school: 'szkoła', library: 'biblioteka', alcohol: 'sklep z alkoholem', pharmacy: 'apteka', parcel_locker: 'paczkomat' };
