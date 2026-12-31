import { expect, test } from 'vitest';
import { dachy, LOT, Ptak } from '../src/bike/ptak';
const C = (gora: number, gaz = 0) => ({ gaz, skret: 0, gora }), H = () => 200;
test('ptak schodzi tuż nad ziemię i wznosi się na 600 m', () => {
  const p = new Ptak(H); p.start(0, 0, 0); let min = 1e9; for (let i = 0; i < 900; i++) { p.krok(1 / 60, C(-1)); min = Math.min(min, p.h); }
  expect(min).toBeGreaterThan(201); expect(p.h).toBeLessThan(202.5); let s = 0; while (p.h < 200 + LOT.max - 1 && s < 90) { p.krok(1 / 60, C(1)); s += 1 / 60; } expect(p.h).toBeGreaterThan(798); expect(s).toBeLessThan(45);
});
test('nisko lecący ptak przeskakuje dom także przy pełnej prędkości', () => {
  const d = dachy([{ ring: [[-6, 100], [6, 100], [6, 110], [-6, 110]], tags: { building: 'yes' }, m: [6, 35] }]), p = new Ptak(H, d); p.start(0, 0, 0, 3); let nad = 1e9;
  for (let i = 0; i < 900; i++) { p.krok(1 / 60, C(-1, 1)); if (p.y > 99 && p.y < 111) nad = Math.min(nad, p.h - 200); } expect(nad).toBeGreaterThan(9.5); expect(p.h).toBeLessThan(203);
});
