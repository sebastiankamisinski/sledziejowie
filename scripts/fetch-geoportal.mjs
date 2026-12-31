// Ortofotomapa (Geoportal/GUGiK) do porównania układu. Nie jest częścią gry.
import { writeFileSync } from 'node:fs';
import { toLat, toLon } from './geo.mjs';
const B = { x0: -260, y0: -180, x1: 220, y1: 420 }, S = 6;
const p = new URLSearchParams({ SERVICE: 'WMS', REQUEST: 'GetMap', VERSION: '1.3.0', LAYERS: 'Raster', STYLES: '', CRS: 'EPSG:4326',
  BBOX: [toLat(B.y0), toLon(B.x0), toLat(B.y1), toLon(B.x1)].join(','), WIDTH: (B.x1 - B.x0) * S, HEIGHT: (B.y1 - B.y0) * S, FORMAT: 'image/jpeg' });
const r = await fetch('https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMS/HighResolution?' + p);
if (!r.headers.get('content-type')?.includes('jpeg')) throw new Error(await r.text());
writeFileSync('public/data/orto.jpg', Buffer.from(await r.arrayBuffer()));
writeFileSync('public/data/orto.json', JSON.stringify(B));
console.log('orto.jpg zapisane');
