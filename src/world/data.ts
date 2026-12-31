import { wMyjni } from './myjnia';
import type { OsmData, OsmGeoJson } from '../osm/parser';
import { parseOsm } from '../osm/parser';
import { distToLine, nearestOnSegment, type Pt } from '../osm/projection';
import { BIEDRONKA, computeRoute, type Route } from '../osm/route';
import { collectHouses, splitHouse, type House, type Override, type Pomiar } from './buildings';
import { inPoly } from '../core/util';
import { ALLADYN, GROTTGERA, ZLOBEK } from './miejsca';
import { CARREFOUR, DWOR, KAPLICA_ST, KAPLICA_ZA, KOSCIOL_CZ, KOSCIOL_ST, KROPKA, OSP_CZ, OSP_KO } from './obiekty';
import { PUBLICZNE } from './publiczne';
import { resolveDetale, type Detale, type DetaleRaw } from './detale';
import { buildSurfaces, densify, NIEDZIELSKICH, offset, roadAxis, setHand, setWidths, width, type Grunt, type Surfaces } from './surfaces';
import { makeHeight, nmtFrom, withBridges, type HeightFn } from './terrain';

const WLASNE = new Set([CARREFOUR, DWOR, KAPLICA_ST, KAPLICA_ZA, KOSCIOL_CZ, KOSCIOL_ST, KROPKA, OSP_CZ, OSP_KO, 'way/328490855', ALLADYN, ZLOBEK, GROTTGERA, ...PUBLICZNE]);
/** Wspólny model wsi: ten sam kod liczy go w wątku gry (fizyka, nawigacja) i w workerze (siatki). */
export interface Wies { d: OsmData; H: HeightFn; det: Detale; surf: Surfaces; houses: House[]; route: Route; granica: Pt[]; hand: (h: House) => boolean }
interface Poprawki { usun?: string[]; utnij: Record<string, [number, number]>; dodaj: { droga: string; bok: number; /** zakres y */ od?: number; do?: number; /** albo zakres w metrach od początku drogi */ s?: [number, number]; szer: number; xod?: number; /** odległość od krawędzi jezdni */ odsun?: number; /** płaska czerwona kostka, np. zatoka */ zatoka?: boolean; /** nawierzchnia zatoki, domyślnie czerwona kostka */ rodzaj?: 'szara' | 'asfalt'; /** przerywana linia między jezdnią a zatoką */ linia?: boolean }[] }
/** OSM ma miejscami chodnik po złej stronie jezdni; poprawki sprawdzone na ortofotomapie są w data/chodniki.json. */
function poprawChodniki(d: OsmData, p: Partial<Poprawki>) {
  for (const id of p.usun ?? []) { const i = d.paths.findIndex((r) => r.id === id); if (i >= 0) d.paths.splice(i, 1); }
  for (const r of d.paths) { const z = p.utnij?.[r.id]; if (z) r.pts = densify(r.pts, 2).filter((q) => q[1] >= z[0] && q[1] <= z[1]); }
  for (const c of p.dodaj ?? []) { const r = d.roads.find((e) => e.id === c.droga); if (!r) continue; const l = roadAxis(r, 3), m = [0]; l.forEach((p, i) => { if (i) m.push(m[i - 1]! + Math.hypot(p[0] - l[i - 1]![0], p[1] - l[i - 1]![1])); }); const pts = offset(l, c.bok * (width(r) / 2 + (c.odsun ?? 0) + c.szer / 2)).filter((_, i) => (c.s ? m[i]! >= c.s[0] && m[i]! <= c.s[1] : l[i]![1] >= (c.od ?? -1e9) && l[i]![1] <= (c.do ?? 1e9)) && l[i]![0] >= (c.xod ?? -1e9)); if (pts.length > 1) d.paths.push({ ...r, id: `${r.id}/chodnik`, tags: { highway: 'footway', footway: 'sidewalk', surface: c.rodzaj === 'asfalt' ? 'asphalt' : 'paving_stones', width: String(c.szer), ...(c.zatoka ? { zatoka: c.rodzaj ?? '1', bok: String(c.bok), ...(c.linia ? { linia: String(-c.bok) } : {}) } : {}) }, pts }); }
}
export async function loadWies(base: string): Promise<Wies> {
  const get = async (f: string) => { const r = await fetch(base + f); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r; }, json = async (f: string) => (await get(f)).json(), opt = (f: string) => json(f).catch(() => ({}));
  const [osm, ti, tb, raw, ov, domy, wid, auto, gi, ga] = await Promise.all([json('data/osm.geojson') as Promise<OsmGeoJson & { granica: Pt[] }>, json('data/teren.json'), get('data/teren.bin').then((r) => r.arrayBuffer()), json('data/detale.json') as Promise<DetaleRaw>, json('overrides.json') as Promise<Record<string, Override>>, opt('data/domy.json') as Promise<Record<string, Pomiar>>, opt('data/szerokosci.json') as Promise<Record<string, number>>, opt('data/budynki.json') as Promise<{ id: string; obrys: Pt[] }[]>, opt('data/grunt.json') as Promise<Omit<Grunt, 'a'>>, get('data/grunt.bin').then(async (r) => new Uint8Array(await new Response(r.body!.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())).catch(() => null)]);
  const d = parseOsm(osm); setWidths(wid); poprawChodniki(d, await opt('data/chodniki.json') as Partial<Poprawki>);
  setHand([...raw.chodniki.map((c) => c.droga), ...raw.oznakowanie.map((o) => ('droga' in o ? o.droga : undefined))].filter((x): x is string => !!x));
  const H = withBridges(makeHeight(nmtFrom(ti, tb)), [...d.roads, ...d.paths].filter((r) => r.tags.bridge && r.pts.length > 1).map((r) => ({ pts: r.pts, w: width(r) })));
  const [a, b] = NIEDZIELSKICH.map((id) => d.roads.find((r) => r.id === id)!), axis = densify([...a!.pts, ...b!.pts.slice(1)], 1);
  const det = resolveDetale(raw, ([u, v, o]) => offset(axis.filter((p) => p[1] >= u - 0.5 && p[1] <= v + 0.5), o)), route = computeRoute(d), surf = buildSurfaces(d, det, ga && gi.w ? { ...gi, a: ga } : null), jezdnie = d.roads.filter((r) => !/track|construction/.test(r.tags.highway!)),
    // Obrysy z ortofotomapy mają dokładność ok. 0,5 m: budynek zachodzący na jezdnię odsuwam od niej w całości.
    dodane = (Array.isArray(auto) ? auto : []).map((h) => { let m = 0, v: Pt = [0, 0]; for (const r of jezdnie) for (let i = 1; i < r.pts.length; i++) for (const p of h.obrys) { const q = nearestOnSegment(p, r.pts[i - 1]!, r.pts[i]!), D = Math.hypot(p[0] - q[0], p[1] - q[1]), k = width(r) / 2 + 0.5 - D; if (k > m && D > 0.2) { m = k; v = [((p[0] - q[0]) / D) * k, ((p[1] - q[1]) / D) * k]; } } return m ? { ...h, obrys: h.obrys.map((p): Pt => [p[0] + v[0], p[1] + v[1]]) } : h; }), src = collectHouses(d, [...det.budynki, ...dodane], ov);
  // Kolory elewacji i dachów obejrzane z ulicy (data/elewacje.json): [ściany, dach, pokrycie?, cokół?].
  const elew = await opt('data/elewacje.json') as Record<string, [string | null, string | null, ('dachowka' | 'blacha')?, string?, Override?]>;
  for (const h of src) { if (h.id === ALLADYN && h.ring.length === 14) h.ring.splice(3, 4); h.m = domy[h.id]; const e = elew[h.id]; if (e) h.o = { ...h.o, kolor: e[0] ?? h.o.kolor, dachKolor: e[1] ?? undefined, pokrycie: e[2] ?? h.o.pokrycie, cokol: e[3] ?? h.o.cokol, ...e[4] }; } const houses = src.filter((h) => !h.o.usuniety).flatMap(splitHouse).filter((h) => !wMyjni([h.ring.reduce((s, p) => s + p[0], 0) / h.ring.length, h.ring.reduce((s, p) => s + p[1], 0) / h.ring.length]));
  // Szyldy: nazwy sklepów i instytucji z OSM trafiają na budynek, w którym (albo przy którym) stoi punkt.
  const RODZAJ: Record<string, string> = { convenience: 'Sklep spożywczy', supermarket: 'Sklep spożywczy', florist: 'Kwiaciarnia', alcohol: 'Alkohole', antiques: 'Antyki', bakery: 'Piekarnia', butcher: 'Sklep mięsny', hairdresser: 'Fryzjer' }, nazwa = (t: Record<string, string>) => t.name ?? RODZAJ[t.shop ?? ''];
  const publ = (t: Record<string, string>) => !!nazwa(t) && (!!t.shop || /kindergarten|fire_station|community_centre|restaurant|cafe|fast_food|pharmacy|post_office|library|bank|doctors|clinic|dentist|veterinary|car_wash/.test(t.amenity ?? '')), dostaje = (h: House) => !WLASNE.has(h.id) && !h.napis && !h.o.szyld && !h.o.czesc && h.id !== BIEDRONKA, wall = (p: Pt, h: House) => (inPoly(p[0], p[1], h.ring) ? 0 : distToLine(p, [...h.ring, h.ring[0]!]));
  for (const h of houses) if (publ(h.tags) && dostaje(h)) { h.napis = nazwa(h.tags); h.sklep = !!h.tags.shop; }
  for (const q of d.points) if (publ(q.tags)) { let m = 18, b: House | null = null; for (const h of houses) { if (Math.abs(h.ring[0]![0] - q.p[0]) > 70 || Math.abs(h.ring[0]![1] - q.p[1]) > 70 || h.o.czesc) continue; const e = wall(q.p, h); if (e < m) { m = e; b = h; } } if (b && dostaje(b)) { b.napis = nazwa(q.tags); b.sklep = !!q.tags.shop; } }
  for (const a of d.areas) if (publ(a.tags) && !a.tags.building) { let m = 60, b: House | null = null; for (const h of houses) { const p = h.ring[0]!; if (h.o.czesc || !inPoly(p[0], p[1], a.rings[0]!)) continue; const s = Math.abs(h.ring.reduce((t, e, i) => { const n = h.ring[(i + 1) % h.ring.length]!; return t + e[0] * n[1] - n[0] * e[1]; }, 0)) / 2; if (s > m) { m = s; b = h; } } if (b && dostaje(b)) { b.napis = nazwa(a.tags); b.sklep = !!a.tags.shop; } }
  // Domy przy odcinku opisanym ręcznie oraz te z overrides.json są budowane raz, na stałe.
  const own = new Set(houses.filter((h) => h.id === BIEDRONKA || h.id in ov || h.id.startsWith('dod/') || h.ring.some((p) => distToLine(p, route.pts) < 60)).map((h) => h.id));
  return { d, H, det, surf, houses, route, granica: osm.granica, hand: (h) => own.has(h.id) };
}
