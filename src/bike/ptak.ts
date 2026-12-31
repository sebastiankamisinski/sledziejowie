import * as THREE from 'three';
/** Lot nad ziemią: najniżej nad trawą, najwyżej tyle, żeby widać było całą wieś. */
export const LOT = { min: 1.8, max: 600 };
/** Wysokość dachów nad ziemią w siatce 3 m (z zapasem na okap i komin), żeby nisko lecący ptak przeskakiwał domy. */
export function dachy(houses: readonly { ring: (readonly [number, number])[]; tags: Record<string, string | undefined>; m?: readonly unknown[] }[]) {
  const g = new Map<string, number>(), Z = 1.2, S = 3;
  for (const h of houses) {
    const X = h.ring.map((p) => p[0]), Y = h.ring.map((p) => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), okap = Number(h.m?.[0] ?? 5), kat = Number(h.m?.[1] ?? 35);
    const top = /church|chapel|tower/.test(h.tags.building ?? '') || h.tags.amenity === 'place_of_worship' ? 30 : okap + Math.min(7, Math.tan((Math.min(kat, 55) * Math.PI) / 180) * Math.min(x1 - x0, y1 - y0) / 2) + 1.8;
    for (let i = Math.floor((x0 - Z) / S); i <= Math.floor((x1 + Z) / S); i++) for (let j = Math.floor((y0 - Z) / S); j <= Math.floor((y1 + Z) / S); j++) { const k = `${i},${j}`; g.set(k, Math.max(g.get(k) ?? 0, top)); }
  }
  return (x: number, y: number) => g.get(`${Math.floor(x / S)},${Math.floor(y / S)}`) ?? 0;
}
/** Lot ptaka: prosty model szybowania, ster jak w rowerze. Kurs 0 = północ, zgodnie z zegarem. */
export class Ptak {
  x = 0; y = 0; h = 40; v = 12; kurs = 0; wznos = 0; przechyl = 0; dist = 0; macha = 0;
  constructor(private H: (x: number, y: number) => number, private dach: (x: number, y: number) => number = () => 0) {}
  /** Najniższy dozwolony pułap: teren i dachy pod ptakiem oraz do 1,4 s lotu przed nim. */
  dno() { let d = -1e9; for (let t = 0; t <= 1.4; t += 0.2) { const x = this.x + Math.sin(this.kurs) * this.v * t, y = this.y + Math.cos(this.kurs) * this.v * t; d = Math.max(d, this.H(x, y) + this.dach(x, y) + LOT.min); } return d; }
  start(x: number, y: number, kurs: number, nad = 28) { this.x = x; this.y = y; this.kurs = kurs; this.h = this.H(x, y) + nad; this.v = 12; this.wznos = this.przechyl = 0; }
  krok(dt: number, c: { gaz: number; skret: number; gora: number }) {
    const k = (t: number) => 1 - Math.exp(-dt * t), nad = Math.max(0, this.h - this.H(this.x, this.y)), cel = (c.gaz > 0 ? 28 : c.gaz < 0 ? 4 : 13) * (1 + nad / 500); this.v += (cel - this.v) * k(0.9);
    this.przechyl += (c.skret * 0.75 - this.przechyl) * k(3.2); this.kurs += this.przechyl * dt * (1.15 - this.v * 0.012); this.wznos += (c.gora * (6 + this.v * 0.25) * Math.min(4, 1 + nad / 90) - this.wznos) * k(2.6);
    this.x += Math.sin(this.kurs) * this.v * dt; this.y += Math.cos(this.kurs) * this.v * dt; this.dist += this.v * dt;
    const g = this.H(this.x, this.y); this.h += this.wznos * dt; const dno = this.dno(); if (this.wznos < 0) this.wznos = Math.max(this.wznos, -Math.max(0, this.h - dno) * 2.2); if (this.h < dno) { this.h += (dno - this.h) * k(5); this.wznos = Math.max(0, this.wznos); } if (this.h > g + LOT.max) { this.h = g + LOT.max; this.wznos = Math.min(0, this.wznos); }
    this.macha += dt * (this.wznos > 0.8 || c.gaz > 0 ? 9 : 2.2);
  }
}
/** Bocian: tułów, szyja, dziób, nogi i skrzydła w dwóch członach z czarnymi lotkami. */
export class Bocian {
  root = new THREE.Group(); private skrz: [THREE.Group, THREE.Group, number][] = []; mats: THREE.Material[] = [];
  constructor() {
    const M = (c: string, side: THREE.Side = THREE.FrontSide) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, side }); this.mats.push(m); return m; }, bialy = M('#f1efe8'), biale2 = M('#f1efe8', THREE.DoubleSide), czarny = M('#1d1e20', THREE.DoubleSide), czerw = M('#c4401f');
    const kula = (m: THREE.Material, x: number, y: number, z: number, a: number, b: number, c: number) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), m); o.position.set(x, y, z); o.scale.set(a, b, c); o.castShadow = true; this.root.add(o); return o; };
    const rura = (m: THREE.Material, p: [number, number, number], q: [number, number, number], r0: number, r1: number) => { const a = new THREE.Vector3(...p), b = new THREE.Vector3(...q), o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, a.distanceTo(b), 10), m); o.position.copy(a).lerp(b, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); this.root.add(o); };
    kula(bialy, 0, 0, 0, 0.12, 0.115, 0.3); rura(bialy, [0, 0.03, -0.22], [0, 0.07, -0.56], 0.065, 0.034); kula(bialy, 0, 0.075, -0.6, 0.043, 0.043, 0.065); rura(czerw, [0, 0.07, -0.64], [0, 0.045, -0.86], 0.017, 0.004); for (const s of [-1, 1]) { rura(czerw, [s * 0.035, -0.05, 0.2], [s * 0.03, -0.03, 0.78], 0.011, 0.009); kula(czarny, s * 0.03, 0.085, -0.625, 0.008, 0.008, 0.008); }
    // Płat o zadanym zarysie: x wzdłuż skrzydła, z ku ogonowi; lekko wysklepiony.
    const plat = (m: THREE.Material, s: number, pts: [number, number, number][]) => { const g = new THREE.BufferGeometry(), v: number[] = []; for (let i = 0; i < pts.length - 1; i++) { const [x0, a0, b0] = pts[i]!, [x1, a1, b1] = pts[i + 1]!, P = (x: number, a: number, b: number, t: number) => [s * x, 0.035 * Math.sin(t * Math.PI) - 0.02 * t, a + (b - a) * t]; for (let k = 0; k < 4; k++) { const t = k / 4, u = (k + 1) / 4, q = [P(x0, a0, b0, t), P(x1, a1, b1, t), P(x1, a1, b1, u), P(x0, a0, b0, u)]; for (const j of s > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) v.push(...q[j]!); } } g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); const o = new THREE.Mesh(g, m); o.castShadow = true; return o; };
    const ogon = plat(biale2, 1, [[-0.09, 0.2, 0.44], [0, 0.2, 0.49], [0.09, 0.2, 0.44]]); this.root.add(ogon);
    for (const s of [-1, 1]) { const A = new THREE.Group(), B = new THREE.Group(); A.position.set(s * 0.08, 0.05, -0.06); B.position.x = s * 0.45; A.add(plat(biale2, s, [[0, -0.13, 0.09], [0.45, -0.19, 0.05]]), plat(czarny, s, [[0, 0.09, 0.22], [0.45, 0.05, 0.2]]), B); B.add(plat(biale2, s, [[0, -0.19, 0.05], [0.3, -0.14, -0.05]])); B.add(plat(czarny, s, [[0, 0.05, 0.2], [0.3, -0.05, 0.19]]));
      for (let i = 0; i < 6; i++) { const f = plat(czarny, s, [[0, -0.028, 0.028], [0.36 - i * 0.012, -0.012, 0.012]]); f.position.set(s * 0.27, 0.005 * i, -0.115 + i * 0.05); f.rotation.y = -s * (0.05 + i * 0.13); B.add(f); } this.root.add(A); this.skrz.push([A, B, s]); }
    this.root.visible = false; this.root.scale.setScalar(1.15);
  }
  update(p: Ptak, widac: boolean) { this.root.visible = widac; if (!widac) return; const f = Math.sin(p.macha), sila = p.wznos > 0.8 || p.v > 15 ? 0.5 : 0.07; for (const [A, B, s] of this.skrz) { A.rotation.z = s * (0.1 + f * sila); B.rotation.z = s * (-0.06 + Math.sin(p.macha - 0.9) * sila * 0.7); } this.root.position.set(p.x, p.h, -p.y); this.root.rotation.set(Math.atan2(p.wznos, p.v) * 0.6, -p.kurs, -p.przechyl * 0.9, 'YXZ'); }
}
