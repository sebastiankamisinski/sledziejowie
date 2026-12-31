import { Bocian, dachy, Ptak } from './bike/ptak';
import { MYJNIA_NAPISY, myjniaStyl } from './world/myjnia';
import { nazwaUlicy, tablicaStyl } from './world/ogrod';
import * as THREE from 'three';
import { CSM } from 'three/addons/csm/CSM.js';
import { Atlas } from './core/atlas';
import { MeshBuilder } from './core/mesh';
import { clamp, lerp } from './core/util';
import { Post } from './lighting/post';
import { buildSky, HORIZON, sunAt, sunDirection } from './lighting/sky';
import { address } from './osm/parser';
import { distToLine, type Pt } from './osm/projection';
import { Nav, Trasa, type Cel } from './osm/nav';
import { BIEDRONKA } from './osm/route';
import { Bike, type Input } from './bike/physics';
import { jazda } from './bike/bot';
import { BikeModel } from './bike/model';
import { cele, findCel, Mapa } from './ui/map';
import { buildHouse, szyldStyl } from './world/buildings';
import { buildObiekt } from './world/obiekty';
import { AUTOMAT_ZNAKI } from './world/automaty';
import { buildKosciol, KOSCIOLY } from './world/koscioly';
import { buildMiejsce, dodatkiMiejsca, MIEJSCA } from './world/miejsca';
import { buildPubliczne, PUBLICZNE } from './world/publiczne';
import { buildBiedronka } from './world/biedronka';
import { Colliders } from './world/collide';
import { loadWies } from './world/data';
import { buildHills, buildOkolica } from './world/hills';
import { buildJunction } from './world/junction';
import { buildWalks } from './world/ground';
import { buildMaterials } from './world/materials';
import { buildHedges, collectTrees, Forest, Grass, hedgeMaterials, leafAA, treesFrom, wind } from './world/plants';
import { buildCars, buildProps } from './world/props';
import { dotyk, palce } from './ui/dotyk';
import { Stream } from './world/stream';
import { rzucaCien, widac } from './world/zasieg';
import { NIEDZIELSKICH, densify } from './world/surfaces';
import { buildTextures, zdjecia } from './world/textures';

const Q = {
  niski: { px: 1.6, mask: 768, tex: 256, sky: 512, chm: 24, casc: 2, shadow: 1024, far: 70, near: 14, grass: 0, grassFar: 0, aa: true, ao: 0, ms: 0, cap: 5e6, r: { full: 40, half: 90, blisko: -1, near: 70, far: 380 }, ground: 2048 },
  sredni: { px: 1, mask: 1536, tex: 512, sky: 1024, chm: 48, casc: 3, shadow: 1536, far: 130, near: 18, grass: 16, grassFar: 26, aa: true, ao: 8, ms: 2, cap: 2.1e6, r: { full: 50, half: 110, blisko: 14, near: 75, far: 560 }, ground: 4096 },
  wysoki: { px: 1.5, mask: 2048, tex: 1024, sky: 2048, chm: 120, casc: 3, shadow: 3072, far: 260, near: 34, grass: 30, grassFar: 40, aa: true, ao: 16, ms: 4, cap: 5e6, r: { full: 80, half: 160, blisko: 40, near: 140, far: 740 }, ground: 4096 },
};
const param = new URLSearchParams(location.search), mobile = matchMedia('(pointer:coarse)').matches;
/** Mocna karta graficzna dostaje od razu tryb Wysoki; zintegrowana zostaje w Średnim. */
const karta = (() => { try { const c = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' })!, e = c.getExtension('WEBGL_debug_renderer_info'), n = String(c.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : c.RENDERER)); c.getExtension('WEBGL_lose_context')?.loseContext(); return n; } catch { return ''; } })();
const mocna = /\bRTX|GTX 1[06]\d\d|Radeon RX|Arc\(TM\) [AB]\d|Apple M\d (Pro|Max|Ultra)/i.test(karta);
const qn = (param.get('jakosc') as keyof typeof Q) || (mobile ? 'niski' : mocna ? 'wysoki' : 'sredni'), q = Q[qn] ?? Q.sredni;
const $ = (id: string) => document.getElementById(id)!;
const MGLA = 0.00092;
const pause = () => new Promise((r) => setTimeout(r, 0));

async function main() {
  const base = new URL(import.meta.env.BASE_URL, location.href).href, wies = await loadWies(base), { d, H, det, surf, houses, route } = wies, T0 = performance.now();
  const nav = new Nav(d), lista = cele(d, wies.granica, nav), axis = densify(NIEDZIELSKICH.flatMap((id, i) => d.roads.find((r) => r.id === id)!.pts.slice(i)), 1);

  const gl = new THREE.WebGLRenderer({ canvas: $('gl') as HTMLCanvasElement, antialias: q.aa && !q.ao, powerPreference: 'high-performance' });
  leafAA.on = q.ms > 0; leafAA.dense = q.ms > 2 ? 2.2 : 1.15;
  gl.setPixelRatio(Math.min(devicePixelRatio, q.px)); gl.setSize(gl.domElement.clientWidth, gl.domElement.clientHeight, false); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.08;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(70, gl.domElement.clientWidth / gl.domElement.clientHeight, 0.06, 1400);
  const s = sunAt(Number(param.get('godzina') ?? 16)), sun = sunDirection(s.alt, s.az), sky = buildSky(gl, sun, q.sky, q.chm);
  scene.background = sky.background; scene.environment = sky.env; scene.environmentIntensity = 0.95; scene.fog = new THREE.FogExp2(HORIZON.clone().multiplyScalar(0.95), MGLA);
  const csm = new CSM({ camera: cam, parent: scene, cascades: q.casc, maxFar: q.far, mode: 'custom', customSplitsCallback: (n: number, _a: number, _f: number, t: number[]) => { t.push(...(n === 2 ? [0.22, 1] : q.far > 200 ? [0.055, 0.22, 1] : [0.09, 0.33, 1])); }, shadowMapSize: q.shadow, lightDirection: sun.clone().negate(), lightIntensity: 5.2, lightNear: 1, lightFar: 420, lightMargin: 160, shadowBias: -0.00012 });
  csm.fade = true; csm.lights.forEach((l) => { l.color.set('#fff0d9'); l.shadow.normalBias = 0.035; l.shadow.radius = 2; });
  await pause();

  const tex = buildTextures(q.tex); await Promise.all(zdjecia); await pause();
  const atlas = new Atlas(4096, 3584), mats = buildMaterials(tex, atlas), world = new THREE.Group(); scene.add(world);
  const lit: THREE.Material[] = [...Object.values(mats)], col = new Colliders(), b = new MeshBuilder();
  const stala = new THREE.Group(); world.add(stala); const dom = (bb: MeshBuilder, k: Colliders) => { buildWalks(surf.walks.slice(0, surf.hand), H, bb);
  const najblizsza = (p: Pt) => d.roads.reduce((a, r) => { if (!/tertiary|residential|unclassified|primary/.test(r.tags.highway!)) return a; const e = distToLine(p, r.pts); return e < a.e ? { e, r: r.pts } : a; }, { e: Infinity, r: axis as readonly Pt[] }).r;
    for (const h of houses) { if (!wies.hand(h)) continue; if (h.id === BIEDRONKA) { buildBiedronka(h, bb, H, atlas, k); continue; } if (KOSCIOLY.has(h.id)) { buildKosciol(h, bb, H, k); k.poly([...h.ring, h.ring[0]!]); continue; } if (PUBLICZNE.has(h.id)) { buildPubliczne(h, bb, H, atlas, k); k.poly([...h.ring, h.ring[0]!]); continue; } if (MIEJSCA.has(h.id)) { buildMiejsce(h, bb, H, atlas, k); k.poly([...h.ring, h.ring[0]!]); continue; } atlas.makeGlyphsOnce(d); const br = distToLine(h.ring[0]!, axis) > 90 ? najblizsza(h.ring[0]!) : axis, e = buildHouse(h, bb, H, atlas, br, true); bb.firanki = false; buildObiekt(h, bb, H, atlas, k, e.eave, e.ridge); dodatkiMiejsca(h, bb, H, atlas, k); k.poly([...h.ring, h.ring[0]!]); } }; dom(b, col);
  await pause();
  const hills = buildHills(world), okolica = buildOkolica(world, H), pb = new MeshBuilder(), lights = (det.sygnalizacja.maszty.push(...surf.stopy.map((z) => { const n = [Math.cos(z.a), -Math.sin(z.a)], o = z.w + 0.9; return { p: [z.p[0] + n[0]! * o, z.p[1] + n[1]! * o] as [number, number], auto: { patrzy: (z.a * 180) / Math.PI + 180, grupa: z.main ? 'A' as const : 'B' as const, ...(z.main ? { ramie: -(z.w - 0.6) } : {}) } }; })), buildJunction)(det, pb, H, (x, y) => surf.at(x, y).h, atlas, col, stala); const pw = new MeshBuilder(), auta = (bb: MeshBuilder, k: Colliders) => { buildProps(det, bb, H, atlas, k); buildCars(det, bb, H, (x, y) => surf.at(x, y).h, k); }; auta(pw, col);
  const noCast = new Set(['napisy', 'chodnik', 'krawez', 'zeliwo', 'siatka', 'panel', 'reflektor', 'swiatlo', 'przezr']);
  const poziomy = (bs: MeshBuilder[], lod: number) => { const g = new THREE.Group(); let n = 0; for (const x of bs) n += x.build(mats, g, { noCast }); for (const m of [...g.children]) { m.userData.lod = lod; stala.add(m); } return n; };
  // Okolica opisana ręcznie też ma wersję bliską, podmienianą kawałkami 100 m.
  if (q.r.blisko > 0) { const f1 = new MeshBuilder(), f2 = new MeshBuilder(), k = new Colliders(); f1.fine = f2.fine = true; dom(f1, k); auta(f2, k); poziomy([f1, f2], 2); await pause(); }
  const tris = poziomy([b, pw], 1) + pb.build(mats, stala, { noCast }), hedge = hedgeMaterials(q.tex), trees = collectTrees(det, surf, col); buildHedges(det, H, stala, col, trees, hedge); const kawalki = stala.children.flatMap((m) => { if (!(m instanceof THREE.Mesh) || m.name.includes('|')) return []; m.geometry.computeBoundingSphere(); return [[m, m.geometry.boundingSphere!] as const]; }); lit.push(hedge.mat, hedge.core);
  const grass = new Grass(world, q.grassFar), stream = new Stream(world, gl, tex, mats, hedge, grass, q.r, (m) => console.error(m)); lit.push(...stream.mats, grass.mat);
  $('msg').textContent = 'Układam wieś z mapy…';
  const far = treesFrom(await stream.init(base, atlas.info([...AUTOMAT_ZNAKI, 'U-3', 'D-15', 'B-20', 'A-7', 'D-6s', 'D-6', 'D-18'], ['Rozkład jazdy'], [...new Set([...MYJNIA_NAPISY, ...houses.flatMap((h) => h.napis ?? []), ...d.roads.filter((r) => r.tags.name && /tertiary|secondary|residential|unclassified|living_street/.test(r.tags.highway!)).map((r) => nazwaUlicy(r.tags.name!))])], (n) => (MYJNIA_NAPISY.includes(n) ? myjniaStyl : n.startsWith('ul. ') || /^(al|pl|os|rondo)/i.test(n) ? tablicaStyl : szyldStyl(n))), { mask: q.mask >> 1, paint: Math.round(q.mask * 0.8), grass: q.grass, far: q.ground }));
  for (const t of far) if (t.h > 4.5) col.circle([t.x, t.y], Math.min(0.32, t.h * 0.02)); trees.push(...far);
  const forest = new Forest(trees, H, world, mats.kora!, q.near, q.tex, gl, sun); lit.push(...forest.mats);
  const model = new BikeModel(), bocian = new Bocian(); scene.add(model.root, bocian.root); lit.push(...model.mats, ...bocian.mats);
  for (const m of new Set(lit)) { const own = m.onBeforeCompile; csm.setupMaterial(m); const c = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { own.call(m, sh, r); c.call(m, sh, r); }; }

  const bike = new Bike({ height: H, surface: surf.at, collide: (x, y, r) => { const a = col.hit(x, y, r), c = stream.hit(x, y, r); return a && c ? (a.d > c.d ? a : c) : a ?? c; } });
  const head = (a: Pt, c: Pt) => Math.atan2(c[0] - a[0], c[1] - a[1]), start = () => bike.reset(route.start[0], route.start[1], head(route.pts[0]!, route.pts[1]!)); start();
  // Cel jazdy i trasa po sieci dróg OSM; po zjechaniu z trasy liczona od nowa.
  let cel: Cel | null = null, trasa = new Trasa(route.pts), from = 0, pauza = 0, done = false, t0 = 0, time = 0;
  const wyznacz = () => { from = 0; done = false; if (!cel) return; const p = nav.path([bike.x, bike.y], cel.p); if (p && p.length > 1) trasa = new Trasa(p); else cel = null; };
  const ustawCel = (c: Cel | null) => { cel = c; wyznacz(); }, progress = () => trasa.at([bike.x, bike.y], from), total = () => trasa.len;
  const street = () => nav.street(gdzie());
  const naDroge = (p: Pt = [bike.x, bike.y]) => { const n = nav.near(p, 900, (r) => r.tags.service !== 'driveway'); if (!n) return start(); const a = n.r.pts[n.i - 1]!, c = n.r.pts[n.i]!; let h = head(a, c); if (Math.cos(h - bike.heading) < 0) h += Math.PI; const o = Math.min(1.7, 1.2); bike.reset(n.p[0] + Math.cos(h) * o, n.p[1] - Math.sin(h) * o, h); snap = true; };
  const mapa = new Mapa(d, wies.granica, $('mini') as HTMLCanvasElement, $('mapa') as HTMLCanvasElement, (p) => { pokazMape(false); if (lot) { ptak.start(p[0], p[1], ptak.kurs, Math.max(28, ptak.h - H(ptak.x, ptak.y))); snap = true; } else naDroge(p); });
  // Lot ptaka: L startuje znad roweru, drugie L ląduje rowerem na najbliższej drodze.
  const ptak = new Ptak(H, dachy(wies.houses)); let lot = false, okiem = false; const gdzie = (): Pt => (lot ? [ptak.x, ptak.y] : [bike.x, bike.y]);
  // Legenda klawiszy: stale widoczna, H zwija ją do jednego wiersza.
  const LEGENDA: Record<'rower' | 'ptak', [string, string][]> = {
    rower: [['W', 'pedałuj'], ['Shift + W', 'pedałuj mocniej'], ['A D', 'skręcaj'], ['S', 'hamuj tyłem, na postoju cofaj'], ['Spacja', 'hamuj oboma hamulcami'], ['R', 'wróć na drogę'], ['L', 'zamień się w ptaka']],
    ptak: [['W', 'leć szybciej'], ['S', 'leć wolniej'], ['A D', 'skręcaj'], ['Spacja', 'w górę'], ['Shift', 'w dół'], ['L', 'wyląduj i wsiądź na rower']],
  };
  let legenda = true; const opis = () => {
    const w: [string, string][] = legenda ? [...LEGENDA[lot ? 'ptak' : 'rower'], ['C', 'zmień widok'], ['Mysz', 'przeciągnij, żeby się rozejrzeć'], ['M', 'mapa i przenoszenie'], ['H', 'ukryj legendę']] : [['H', 'pokaż klawisze']];
    $('keys').innerHTML = w.map(([k, t]) => `<dt>${k === 'A D' ? '<kbd>A</kbd><kbd>D</kbd>' : k.split(' + ').map((x) => `<kbd>${x}</kbd>`).join('')}</dt><dd>${t}</dd>`).join('');
    for (const [k, t] of [['gaz', lot ? 'Szybciej' : 'Przyspiesz'], ['ham', lot ? 'Wolniej' : 'Hamuj']]) $('przyciski').querySelector(`[data-d=${k}]`)!.textContent = t!; $('polecenia').querySelector('[data-k=KeyL]')!.textContent = lot ? 'Rower' : 'Ptak'; ($('polecenia').querySelector('[data-k=KeyR]') as HTMLButtonElement).hidden = lot;
  };
  const lec = (v: boolean) => { if (v === lot) return; if (v) { ptak.start(bike.x, bike.y, bike.heading); ptak.dist = 0; } else { bike.heading = ptak.kurs; naDroge([ptak.x, ptak.y]); } lot = v; snap = true; opis(); };
  const pokazMape = (v: boolean) => { mapa.toggle(v, ...gdzie()); $('mapaOpis').hidden = !v; $('mapaOpis').firstElementChild!.textContent = mobile ? 'Dotknij miejsca, żeby się tam przenieść. Dwa palce przybliżają.' : 'Kliknij miejsce, żeby się tam przenieść. Kółko myszy przybliża, przeciąganie przesuwa, M zamyka.'; };

  // Sterowanie
  const key = new Set<string>(); let first = true, playing = false, yaw = 0, pit = 0, drag = false, shake = true;
  const polecenie = (k: string) => { if (k === 'KeyC') { if (lot) okiem = !okiem; else first = !first; snap = true; } if (k === 'KeyL' && playing && !mapa.open) lec(!lot); if (k === 'KeyR' && playing && !lot) naDroge(); if (k === 'KeyM' && playing) pokazMape(!mapa.open); };
  for (const p of document.querySelectorAll<HTMLButtonElement>('#polecenia button')) p.onclick = () => { polecenie(p.dataset.k!); p.blur(); }; $('mapaZamknij').onclick = () => pokazMape(false);
  dotyk(() => { if (Math.abs(bike.v) < 0.2) reverse = true; });
  addEventListener('keydown', (e) => { if ((e.target as HTMLElement).tagName === 'INPUT') return; if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault(); if (e.repeat) return; key.add(e.code); if ((e.code === 'KeyS' || e.code === 'ArrowDown') && Math.abs(bike.v) < 0.2) reverse = true; polecenie(e.code); if (e.code === 'KeyH' && playing) { legenda = !legenda; opis(); } if (e.code === 'KeyV') shake = !shake; if (e.code === 'Escape' && mapa.open) pokazMape(false); });
  addEventListener('keyup', (e) => key.delete(e.code)); addEventListener('blur', () => key.clear());
  const cv = gl.domElement; cv.addEventListener('pointerdown', (e) => { drag = true; cv.setPointerCapture(e.pointerId); }); cv.addEventListener('pointerup', () => (drag = false)); cv.addEventListener('pointermove', (e) => { if (drag) { yaw = clamp(yaw - e.movementX * 0.004, -2.7, 2.7); pit = clamp(pit - e.movementY * 0.003, -0.7, 0.6); } });
  const input: Input = { power: 0, front: 0, rear: 0, steer: 0, back: 0 }; let reverse = false; let bot: ((b: Bike) => Partial<Input>) | null = null;
  const on = (...k: string[]) => (k.some((c) => key.has(c)) ? 1 : 0);
  const read = (dt: number) => {
    let st = clamp(on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft') + palce.x, -1, 1), pw = Math.max(on('KeyW', 'ArrowUp') * (key.has('ShiftLeft') ? 1 : 0.72), palce.gaz, -palce.y * 0.72), re = Math.max(on('KeyS', 'ArrowDown') * 0.8, on('Space'), palce.ham * 0.85, palce.y * 0.8), fr = Math.max(on('Space') * 0.75, palce.ham * 0.35);
    const p = navigator.getGamepads?.().find((g) => g?.connected); if (p) { const x = p.axes[0] ?? 0; if (Math.abs(x) > 0.12) st = x; pw = Math.max(pw, p.buttons[7]?.value ?? 0); re = Math.max(re, p.buttons[6]?.value ?? 0); fr = Math.max(fr, p.buttons[0]?.value ?? 0); }
    const k = 1 - Math.exp(-dt * 9); input.steer += (st - input.steer) * (1 - Math.exp(-dt * (st ? 6.5 : 9))); const down = on('KeyS', 'ArrowDown') || palce.ham || palce.y > 0; if (!down) reverse = false; if (reverse) re = fr = 0; input.back = reverse ? 1 : 0; input.power += (pw - input.power) * k; input.rear += (re - input.rear) * k; input.front += (fr - input.front) * k; if (bot) Object.assign(input, { power: 0, front: 0, rear: 0, steer: 0 }, bot(bike));
  };
  const eye = new THREE.Vector3(), chase = new THREE.Vector3(), look = new THREE.Vector3(), euler = new THREE.Euler(0, 0, 0, 'YXZ'); let cy = 0, sway = 0, lead = 0, snap = true;
  // Kąt widzenia trzymany w poziomie (ok. 80°): przy szerszym domy na brzegach robią się płaskie i rozciągnięte podczas obracania.
  const kat = (poziom: number, max = 62) => clamp((Math.atan(Math.tan((poziom * Math.PI) / 360) / cam.aspect) * 360) / Math.PI, 46, max);
  function camera(dt: number) {
    if (!drag) { const k = Math.exp(-dt * (Math.abs(bike.v) > 1 ? 1.6 : 0.2)); yaw *= k; pit *= k; }
    // W zakręcie wzrok wyprzedza koło: im ciaśniej, tym dalej patrzymy w bok.
    if (lot) { const a = ptak.kurs - yaw, D = okiem ? -0.9 : 4.2, wDol = Math.min(0.42, Math.max(0, ptak.h - H(ptak.x, ptak.y) - 60) / 900), hh = okiem ? 0.12 : 1.25 - pit * 3 + 4.4 * Math.tan(wDol); chase.set(ptak.x - Math.sin(a) * D, ptak.h + hh, -(ptak.y - Math.cos(a) * D)); chase.y = Math.max(chase.y, H(chase.x, -chase.z) + 1); if (snap || okiem) cam.position.copy(chase); else cam.position.lerp(chase, 1 - Math.exp(-dt * 14)); cam.quaternion.setFromEuler(euler.set(-0.2 - wDol + pit + Math.atan2(ptak.wznos, ptak.v) * 0.45, -a, -ptak.przechyl * (okiem ? 0.6 : 0.25))); cam.fov = kat(78); if (snap) snapShadow = true; snap = false; cam.updateProjectionMatrix(); return; }
    lead = snap ? 0 : lead + (clamp(bike.yaw * 0.2, -0.3, 0.3) - lead) * (1 - Math.exp(-dt * 5));
    if (first) {
      const c = Math.sin(-bike.heading), h = Math.cos(-bike.heading); sway += (bike.lean - sway) * (1 - Math.exp(-dt * 7)); const bob = shake ? Math.sin(bike.crank * 2) * 0.007 * bike.pedalling + bike.bump * 0.45 : 0, sx = Math.sin(sway) * 1.62 + (shake ? Math.sin(bike.crank) * 0.006 * bike.pedalling : 0), up = 1.6 * Math.cos(sway) + bob, bk = 0.2;
      eye.set(bike.x + h * sx + c * bk, bike.z + up, -bike.y - c * sx + h * bk); cam.position.copy(eye); cam.quaternion.setFromEuler(euler.set(-0.28 + pit + bike.pitch * 0.7, -bike.heading + yaw - lead, -sway * 0.55)); cam.fov = kat(82, cam.aspect < 1 ? 74 : 64);
    } else {
      cy = snap ? bike.heading : cy + Math.atan2(Math.sin(bike.heading - cy), Math.cos(bike.heading - cy)) * (1 - Math.exp(-dt * 3.2)); const a = cy - yaw, D = 3.5, x = bike.x - Math.sin(a) * D, y = bike.y - Math.cos(a) * D; chase.set(x, Math.max(bike.z, H(x, y)) + 1.75 - pit, -y); if (snap) cam.position.copy(chase); else cam.position.lerp(chase, 1 - Math.exp(-dt * 10)); look.set(bike.x + Math.sin(cy) * 1.4, bike.z + 1.05, -bike.y - Math.cos(cy) * 1.4); cam.lookAt(look); cam.fov = kat(lerp(70, 77, clamp(bike.v / 11, 0, 1)), 58);
    }
    if (snap) snapShadow = true; snap = false; cam.updateProjectionMatrix();
  }
  const spd = $('speed').firstElementChild!, hs = $('street'), hl = $('left'); const co = q.ms > 2 ? [1, 2, 5] : [1, 3, 7]; let snapShadow = true, hudT = 0, acc = 0, free: { p: THREE.Vector3; t: THREE.Vector3; f: number } | null = null;
  const V = (x: number, y: number, h: number) => new THREE.Vector3(x, H(x, y) + h, -y); const intro = { p: V(-19.6, 2.2, 1.7), t: V(-6, 2.2, 3.0), f: 74 };
  function frame(dt: number) {
    dopasuj();
    wind.value += dt; clock += dt; lights(clock); const run = playing && !mapa.open; if (run && lot) { ptak.krok(dt, { gaz: on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown') + palce.gaz - palce.ham, skret: on('KeyD', 'ArrowRight') - on('KeyA', 'ArrowLeft') + palce.x, gora: on('Space') - on('ShiftLeft', 'ShiftRight') + palce.y }); } else if (run) { time += dt; read(dt); acc = Math.min(acc + dt, 0.1); while (acc >= 1 / 120) { bike.step(input, 1 / 120); acc -= 1 / 120; } }
    const o = free ?? (playing ? null : intro), fp = first && !o && !lot; model.update(bike, fp, bike.dist); bocian.update(ptak, lot && !okiem);
    if (o) { cam.position.copy(o.p); cam.fov = o.f; cam.lookAt(o.t); cam.updateProjectionMatrix(); snap = true; } else camera(dt);
    // Z góry widać dalej: rzadsza mgła, szerszy pierścień wzgórz i dalsza płaszczyzna obcinania.
    const wys = lot && !o ? Math.max(0, ptak.h - H(ptak.x, ptak.y) - 40) : 0; (scene.fog as THREE.FogExp2).density = MGLA / (1 + wys / 200); hills.scale.y = Math.max(0.01, 1 - wys / 90); hills.visible = wys < 88; okolica.visible = wys > 0; const dal = 1400 * (1 + wys / 170); if (Math.abs(cam.far - dal) > 20) { cam.far = dal; cam.near = wys > 20 ? 0.4 : 0.06; cam.updateProjectionMatrix(); lastFov = 0; } const cz = Math.min(q.far * (1 + wys / 45), Math.max(q.far, 620)); if (Math.abs(csm.maxFar - cz) > 15) { csm.maxFar = cz; lastFov = 0; }
    stream.update(o ? o.p.x : gdzie()[0], o ? -o.p.z : gdzie()[1]); hills.position.set(cam.position.x, hy += (H(cam.position.x, -cam.position.z) - 4 - hy) * (snap ? 1 : 0.01), cam.position.z); for (const [m, s] of kawalki) { const r = Math.hypot(cam.position.x - s.center.x, cam.position.z - s.center.z), k = m.userData.k as [number, number] | undefined, lod = m.userData.lod as number | undefined; let v = r < 900 + 3 * wys + s.radius && widac(m.name, r - s.radius); if (lod && k && q.r.blisko > 0) { const near = Math.hypot(Math.max(k[0] * 100 - cam.position.x, 0, cam.position.x - k[0] * 100 - 100), Math.max(k[1] * 100 - cam.position.z, 0, cam.position.z - k[1] * 100 - 100)) < q.r.blisko && wys < 5; v &&= near === (lod === 2); } m.visible = v; m.castShadow = rzucaCien(m.name || 'c', r - s.radius); }
    cam.updateMatrixWorld(); if (cam.fov !== lastFov || cam.aspect !== lastAsp) { csm.updateFrustums(); lastFov = cam.fov; lastAsp = cam.aspect; } csm.update(); tick++; csm.lights.forEach((l, i) => { l.shadow.autoUpdate = false; if (snapShadow || tick % co[i]! === [0, 1, 3][i]! % co[i]!) l.shadow.needsUpdate = true; }); snapShadow = false; forest.update(cam); grass.update(cam.position);
    if ((hudT -= dt) < 0) { hudT = 0.12; spd.textContent = String(Math.round(Math.abs(lot ? ptak.v : bike.v) * 3.6)); hs.textContent = street(); let txt = lot ? `${Math.round(ptak.h - H(ptak.x, ptak.y))} m nad ziemią` : `${fmt(bike.dist)} przejechane`;
      if (cel) { let p = progress(); from = p.s; if (p.d > 45 && (pauza -= 0.12) < 0 && playing) { pauza = 1.5; wyznacz(); if (cel) p = progress(); } if (cel) { const l = Math.max(0, total() - p.s); if (l < 9 && p.d < 12 && !done && playing) { done = true; $('meta').textContent = `Cel osiągnięty: ${cel.nazwa}. ${fmt(bike.dist)} w ${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}, średnio ${((bike.dist / Math.max(1, time)) * 3.6).toFixed(1).replace('.', ',')} km/h. Naciśnij M, żeby wybrać następny.`; $('meta').hidden = false; t0 = time; } txt += done ? '' : ` · ${fmt(l)} do: ${cel.nazwa}`; } } if (done && time - t0 > 9) { $('meta').hidden = true; done = false; cel = null; }
      hl.textContent = txt; mapa.draw(...gdzie(), lot ? ptak.kurs : bike.heading, cel ? trasa.pts : null, cel?.p ?? null); }
    if (post) post.render(scene, cam); else gl.render(scene, cam);
  }
  const fmt = (m: number) => (m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(2).replace('.', ',')} km`); let hy = 0;
  let clock = 6; const post = q.ao ? new Post(gl, q.ms, q.ao, q.cap) : null; post?.resize(); let lastFov = 0, lastAsp = 0, tick = 0;
  // Rozmiar sprawdzany w każdej klatce: panel, obrót ekranu, inny monitor albo zmiana okna w trakcie wczytywania nie zawsze dają zdarzenie resize.
  let sc = 1, rozmiar = '';
  const dopasuj = () => { const W = cv.clientWidth, h = cv.clientHeight, r = `${W} ${h} ${devicePixelRatio}`; if (!W || !h || r === rozmiar) return; rozmiar = r; gl.setPixelRatio(Math.min(devicePixelRatio, q.px) * (post ? 1 : sc)); gl.setSize(W, h, false); cam.aspect = W / h; cam.updateProjectionMatrix(); post?.resize(); snapShadow = true; };
  const go = $('go') as HTMLButtonElement;
  go.onclick = () => { start(); snap = true; bike.dist = 0; time = 0; ustawCel(null); go.blur(); $('start').hidden = true; $('hud').classList.add('on'); playing = true; lot = false; opis(); };
  ($('lec') as HTMLButtonElement).onclick = () => { go.click(); lec(true); };
  // Okolica startu musi być gotowa przed pierwszą klatką.
  for (let n = 0; n < 4000; n++) { stream.update(route.start[0], route.start[1], true); if (stream.idle) break; await new Promise((r) => setTimeout(r, 8)); if (n % 20 === 0) $('msg').textContent = `Buduję domy i ulice: ${stream.stats.kafle + stream.stats.komorki}…`; }
  cam.updateMatrixWorld(); forest.update(cam, true);
  { // Rozgrzewka: jedna klatka z całym światem naraz, żeby wczytywanie siatek i shaderów nie zacinało jazdy.
    const old: [THREE.Mesh, boolean, boolean, number][] = []; scene.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; const i = o as THREE.InstancedMesh; old.push([m, m.frustumCulled, m.visible, i.isInstancedMesh ? i.count : -1]); m.frustumCulled = false; m.visible = true; if (i.isInstancedMesh && !i.count) i.count = 1; });
    if (post) post.render(scene, cam); else gl.render(scene, cam); for (const [m, f, v, n] of old) { m.frustumCulled = f; m.visible = v; if (n >= 0) (m as THREE.InstancedMesh).count = n; } snapShadow = true;
  }
  frame(0.016);
  $('msg').textContent = 'Ruszasz spod Domu Ludowego. Wybierz, jak zwiedzasz.'; go.disabled = false; ($('lec') as HTMLButtonElement).disabled = false; go.focus(); opis();
  // Rozdzielczość dopasowuje się do sprzętu: w dół po sekundzie za wolnych klatek, w górę ostrożnie po dłuższym spokoju.
  let sumT = 0, cnt = 0, calm = 0, wait = 6, proba = 0, spokoj = 0; const setScale = (v: number) => { sc = clamp(v, 0.8, 1); if (post) { post.scale = sc; post.resize(); } else gl.setPixelRatio(Math.min(devicePixelRatio, q.px) * sc); };
  const adapt = (ms: number) => { if (ms > 90 || !playing) { sumT = cnt = 0; return; } sumT += ms; if (++cnt < 60) return; const a = sumT / cnt; sumT = cnt = 0;
    // Mniej pikseli ma sens tylko wtedy, gdy naprawdę przyspiesza; inaczej wraca pełna ostrość.
    if (proba) { if (a > proba * 0.95) { setScale(1); spokoj = 45; } proba = 0; return; } if (spokoj > 0) { spokoj--; return; }
    if (a > 17.8 && sc > 0.8) { if (calm < 3) wait = Math.min(wait * 2, 60); proba = a; setScale(sc - 0.1); calm = 0; } else if (a < 17.1) { if (++calm >= wait && sc < 1) { setScale(sc + 0.05); calm = 0; } } };
  let last = performance.now(), manual = false; const loop = (t: number) => { if (!manual) { adapt(t - last); frame(clamp((t - last) / 1000, 0, 0.1)); last = t; } requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  // Narzędzie testowe: krok ręczny, bot jadący trasą, dowolna kamera.
  const pix = new Uint8Array(4), ctx = gl.getContext();
  (window as unknown as { gra: unknown }).gra = {
    bike, ptak, lec, przenies: (x: number, y: number) => naDroge([x, y]), gl, scene, cam, col, houses, trees, tris, ms: Math.round(performance.now() - T0), jakosc: qn, sun: s, nav, lista, stream, wies, mapa, cel: (t: string) => { const c = findCel(lista, t, [bike.x, bike.y]); ustawCel(c); return c && [c.nazwa, Math.round(total())]; }, trasa: () => trasa, forest,
    manual: (v = true) => { manual = v; last = performance.now(); }, play: () => go.click(), view: (f: boolean) => { first = f; snap = true; }, zegar: (t: number) => { clock = t; }, input: (f: typeof bot) => { bot = f; }, progress, address, skala: (v?: number) => { if (v) setScale(v); return sc; }, post,
    kroki: (n: number, dt = 1 / 60) => { const a = performance.now(); for (let i = 0; i < n; i++) frame(dt); ctx.readPixels(0, 0, 1, 1, ctx.RGBA, ctx.UNSIGNED_BYTE, pix); return +((performance.now() - a) / n).toFixed(2); },
    postaw: (x: number, y: number, h: number, v = 0) => { bike.reset(x, y, (h * Math.PI) / 180); bike.v = v; snap = true; },
    kamera: (p: [number, number, number] | null, t?: [number, number, number], f = 60) => { snapShadow = true; free = p && t ? { p: V(...p), t: V(...t), f } : null; },
    bot: (kmh = 18, off = 1.2) => (k: Bike) => jazda(trasa, progress().s, k, kmh, off),
  };
}
main().catch((e) => { $('msg').textContent = `Nie udało się uruchomić: ${(e as Error).message}`; console.error(e); });
