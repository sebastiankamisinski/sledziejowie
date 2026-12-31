import * as THREE from 'three';
import { rng } from '../core/util';
import { REGION } from './ground';

/** Dalekie wzgórza Pogórza Wielickiego (na południu wyższe) jako trzy zalesione grzbiety we mgle; pierścień jedzie razem z kamerą. */
export function buildHills(group: THREE.Group) {
  const p: number[] = [], c: number[] = [], R = rng(31), ph = Array.from({ length: 12 }, () => R() * 6.283), base = 0;
  for (const [ring, rr, hh, col] of [[0, 1290, 1, '#9fb5c8'], [1, 1120, 0.62, '#93a9b1'], [2, 900, 0.34, '#84998a']] as [number, number, number, string][]) {
    const k = new THREE.Color(col), n = 360, top = (i: number) => { const a = (i / n) * 6.283, south = 0.5 - 0.5 * Math.sin(a); let s = 0; for (let q = 0; q < 6; q++) s += Math.sin(a * (3 + q * 5 + ring) + ph[q + ring * 2]!) / (1.6 + q); return (16 + 62 * south ** 1.6 + s * (9 + 10 * south) + (ring === 2 ? Math.abs(Math.sin(i * 2.7) + Math.sin(i * 1.31)) * 3 : Math.abs(Math.sin(i * 1.9)) * 1.5)) * hh; };
    for (let i = 0; i < n; i++) { const P = (j: number, h: number) => { const a = (j / n) * 6.283; return [Math.cos(a) * rr, base + h, -Math.sin(a) * rr]; }, A = P(i, -30), B = P(i + 1, -30), C = P(i + 1, top(i + 1)), D = P(i, top(i)); for (const [v, s] of [[A, 0.94], [C, 1], [B, 0.94], [A, 0.94], [D, 1], [C, 1]] as [number[], number][]) { p.push(...v); c.push(k.r * s, k.g * s, k.b * s); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false })); m.frustumCulled = false; group.add(m); return m;
}

/** Równina za krawędzią mapy, widoczna tylko z lotu ptaka; ginie we mgle, bez udawanych domów i dróg. */
export function buildOkolica(group: THREE.Group, H: (x: number, y: number) => number) {
  let z = 1e9; for (let x = REGION.x0; x <= REGION.x1; x += 80) for (let y = REGION.y0; y <= REGION.y1; y += 80) z = Math.min(z, H(x, y));
  const m = new THREE.Mesh(new THREE.CircleGeometry(9000, 64), new THREE.MeshBasicMaterial({ color: '#6d7d50' })); m.rotation.x = -Math.PI / 2; m.position.set((REGION.x0 + REGION.x1) / 2, z - 3, -(REGION.y0 + REGION.y1) / 2); m.visible = false; group.add(m); return m;
}
