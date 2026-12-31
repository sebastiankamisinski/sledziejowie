import { parseOsm } from './osm/parser';
import { buildReport } from './osm/report';
import { computeRoute } from './osm/route';
import { createPlan } from './ui/plan';

const base = import.meta.env.BASE_URL;
const json = async (f: string) => { const r = await fetch(base + f); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.json(); };
const loadOrto = async () => {
  const [b, img] = await Promise.all([json('data/orto.json'), new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = base + 'data/orto.jpg'; })]);
  return { b, img };
};
try {
  const [osm, orto] = await Promise.all([json('data/osm.geojson'), loadOrto().catch(() => undefined)]);
  const d = parseOsm(osm), route = computeRoute(d);
  createPlan(document.querySelector('canvas')!, document.getElementById('panel')!, d, route, buildReport(d, route), orto);
} catch (e) {
  document.getElementById('panel')!.textContent = `Nie udało się wczytać danych: ${(e as Error).message}`;
  throw e;
}
