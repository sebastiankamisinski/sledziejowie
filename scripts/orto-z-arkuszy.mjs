// Obraz 0,5 m do pomiarów kolorów (data/gugik/orto_*.bin) z arkuszy opendata.geoportal.gov.pl: średnia z podglądu 20 cm. node scripts/orto-z-arkuszy.mjs <katalog arkuszy>
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { E0, N0, NX, NY, SIZE } from './fetch-wcs.mjs';
import { mapa } from './arkusze.mjs';
const px = mapa(process.argv[2], true, 1500), M = SIZE * 2; let diff = 0, nd = 0, ok = 0, brak = 0;
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const p = `data/gugik/orto_${i}_${j}.bin`; if (!existsSync(p)) continue; const o = readFileSync(p);
  for (let v = 0; v < M; v++) for (let u = 0; u < M; u++) { const e = E0 + i * SIZE + (u + 0.5) / 2, n = N0 + (j + 1) * SIZE - (v + 0.5) / 2; let Y = 0, B = 0, R = 0, c = 0; for (const a of [-0.12, 0.12]) for (const b of [-0.12, 0.12]) { const q = px(e + a, n + b, 2); if (q) { Y += q[0]; B += q[1]; R += q[2]; c++; } } if (c < 4) { brak++; continue; } ok++; Y /= 4; B = B / 4 - 128; R = R / 4 - 128; const k = (v * M + u) * 3, rgb = [Y + 1.402 * R, Y - 0.344 * B - 0.714 * R, Y + 1.772 * B]; for (let z = 0; z < 3; z++) { const w = Math.max(0, Math.min(255, Math.round(rgb[z]))); diff += Math.abs(w - o[k + z]); nd++; o[k + z] = w; } }
  writeFileSync(p, o); }
console.log('z arkuszy', (ok / (ok + brak) * 100).toFixed(0) + '%', 'średnia różnica wobec starego obrazu', (diff / nd).toFixed(1));
