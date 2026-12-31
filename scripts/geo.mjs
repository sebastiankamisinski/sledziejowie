// Lokalny układ metryczny: x = wschód, y = północ, początek w węźle startu trasy.
// Te same stałe co w src/osm/projection.ts (test pilnuje zgodności).
export const ORIGIN = { lat: 50.00964, lon: 20.08478 };
const f = (ORIGIN.lat * Math.PI) / 180;
export const KY = 111132.92 - 559.82 * Math.cos(2 * f) + 1.175 * Math.cos(4 * f);
export const KX = 111412.84 * Math.cos(f) - 93.5 * Math.cos(3 * f);
export const toLat = (y) => ORIGIN.lat + y / KY;
export const toLon = (x) => ORIGIN.lon + x / KX;

/** WGS84 → PL-1992 (EPSG:2180): [północ, wschód] w metrach. */
export function toPL1992(lat, lon) {
  const a = 6378137, e2 = 0.00669438002290, k0 = 0.9993;
  const p = (lat * Math.PI) / 180, l = ((lon - 19) * Math.PI) / 180;
  const n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), t = Math.tan(p) ** 2;
  const c = (e2 / (1 - e2)) * Math.cos(p) ** 2, A = l * Math.cos(p);
  const m = a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * p
    - ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * p)
    + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * p)
    - ((35 * e2 ** 3) / 3072) * Math.sin(6 * p));
  const north = k0 * (m + n * Math.tan(p) * (A ** 2 / 2 + ((5 - t + 9 * c + 4 * c * c) * A ** 4) / 24)) - 5300000;
  const east = k0 * n * (A + ((1 - t + c) * A ** 3) / 6) + 500000;
  return [north, east];
}
