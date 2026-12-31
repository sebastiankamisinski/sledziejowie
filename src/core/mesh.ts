import * as THREE from 'three';
export type V3 = [number, number, number];
const CHUNK = 100;
const col = new THREE.Color();
/** Spakowana siatka do przesłania z workera: pozycje f32, normalne i8, uv f32, kolory liniowe u16. */
export interface Pack { mat: string; p: Float32Array; n: Int8Array; uv: Float32Array; c: Uint16Array }
export function unpack(b: Pack) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(b.n, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(b.uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(b.c, 4, true));
  return g;
}

/** Zbiera statyczne trójkąty i łączy je w siatki: materiał × kawałek świata 100 m. */
export class MeshBuilder {
  private bufs = new Map<string, { mat: string; k: [number, number]; p: number[]; n: number[]; uv: number[]; c: number[] }>();
  private cur: [number, number] | null = null;
  /** one: cały budowniczy tworzy jeden kawałek (komórka świata z workera). */
  constructor(private one = false) {}
  /** Tryb bliski: zaokrąglone krawędzie brył i gładsze rury. */
  fine = false;
  /** Okna domów mieszkalnych dostają firanki i rolety; w sklepach i kościołach zostaje czyste szkło. */
  firanki = false;
  /** Tryb daleki: pomija elementy cieńsze niż tyle metrów oraz siatki. */
  min = 0;
  /** Wymusza kawałek dla całego obiektu, żeby nie był dzielony między siatki. */
  at(x: number, z: number) { this.cur = [Math.floor(x / CHUNK), Math.floor(z / CHUNK)]; return this; }
  private buf(mat: string, p: V3) {
    const [i, j] = this.one ? [0, 0] : this.cur ?? [Math.floor(p[0] / CHUNK), Math.floor(p[2] / CHUNK)], k = `${mat}|${i}|${j}`;
    let b = this.bufs.get(k);
    if (!b) this.bufs.set(k, (b = { mat, k: [i, j], p: [], n: [], uv: [], c: [] }));
    return b;
  }
  tri(mat: string, a: V3, b: V3, c: V3, ua: [number, number], ub: [number, number], uc: [number, number], color = '#ffffff', normals?: [V3, V3, V3]) {
    if (this.min && (mat === 'siatka' || mat === 'panel' || mat === 'napisy')) return;
    const o = this.buf(mat, a);
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]] as V3, v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]] as V3;
    let n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const l = Math.hypot(...n);
    if (l < 1e-9) return;
    n = [n[0] / l, n[1] / l, n[2] / l];
    o.p.push(...a, ...b, ...c); o.uv.push(...ua, ...ub, ...uc);
    for (let i = 0; i < 3; i++) o.n.push(...(normals ? normals[i]! : n));
    col.set(color);
    for (let i = 0; i < 3; i++) o.c.push(col.r, col.g, col.b);
  }
  /** Czworokąt a-b-c-d przeciwnie do zegara; UV w metrach, u wzdłuż a→b. */
  quad(mat: string, a: V3, b: V3, c: V3, d: V3, color = '#ffffff', uv0: [number, number] = [0, 0]) {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(e[0]!, e[1]!, e[2]!) || 1, ex = e.map((q) => q / L);
    const uvOf = (p: V3): [number, number] => {
      const w = [p[0] - a[0], p[1] - a[1], p[2] - a[2]], u = w[0]! * ex[0]! + w[1]! * ex[1]! + w[2]! * ex[2]!;
      return [uv0[0] + u, uv0[1] + Math.sqrt(Math.max(0, w[0]! ** 2 + w[1]! ** 2 + w[2]! ** 2 - u * u))];
    };
    let [A, B, C, D] = [uvOf(a), uvOf(b), uvOf(c), uvOf(d)];
    // Szyba bez własnej barwy: UV 0–1 na całe okno, a odcień szarości jest numerem wystroju (firanka, roleta, pokój) dla shadera.
    if (mat === 'szyba' && color === '#ffffff') { [A, B, C, D] = [[0, 0], [1, 0], [1, 1], [0, 1]]; if (!this.firanki) color = '#dbe3e8'; else { const q = Math.sin(Math.floor(a[0] / 2.4) * 12.9 + Math.floor(a[1] / 1.6) * 78.2 + Math.floor(a[2] / 2.4) * 37.7) * 43758.5, g = (191 + Math.floor((q - Math.floor(q)) * 64)).toString(16); color = `#${g}${g}${g}`; } }
    this.tri(mat, a, b, c, A, B, C, color); this.tri(mat, a, c, d, A, C, D, color);
  }
  /** Prostopadłościan: środek podstawy, wymiary, obrót wokół Y. */
  box(mat: string, x: number, y: number, z: number, w: number, h: number, d: number, rot = 0, color = '#ffffff', bottom = false) {
    if (this.min && w + h + d - Math.max(w, h, d) - Math.min(w, h, d) < this.min) return;
    if (this.fine && Math.min(w, h, d) > 0.02) return this.obla(mat, x, y, z, w, h, d, rot, color, bottom);
    const c = Math.cos(rot), s = Math.sin(rot);
    const P = (i: number, j: number, k: number): V3 => { const lx = (i - 0.5) * w, lz = (k - 0.5) * d; return [x + lx * c + lz * s, y + j * h, z - lx * s + lz * c]; };
    this.quad(mat, P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1), color); this.quad(mat, P(1, 0, 0), P(0, 0, 0), P(0, 1, 0), P(1, 1, 0), color);
    this.quad(mat, P(1, 0, 1), P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), color); this.quad(mat, P(0, 0, 0), P(0, 0, 1), P(0, 1, 1), P(0, 1, 0), color);
    this.quad(mat, P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0), color);
    if (bottom) this.quad(mat, P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1), color);
  }
  /** Prostopadłościan z zaokrąglonymi krawędziami: ściany cofnięte o fazę, na fazach płynne przejście światła. */
  private obla(mat: string, x: number, y: number, z: number, w: number, h: number, d: number, rot: number, color: string, bottom: boolean) {
    const e = Math.min(0.02, Math.min(w, h, d) * 0.24), c = Math.cos(rot), s = Math.sin(rot), X = w / 2, Z = d / 2;
    const G = (p: V3): V3 => [x + p[0] * c + p[2] * s, y + p[1], z - p[0] * s + p[2] * c], N = (n: V3): V3 => [n[0] * c + n[2] * s, n[1], -n[0] * s + n[2] * c];
    const f = (axis: 0 | 1 | 2, ...v: [V3, V3][]) => { // wielokąt wypukły; pary punkt–normalna, kolejność poprawiana sama
      const uv = (p: V3): [number, number] => (axis === 0 ? [p[2], p[1]] : axis === 1 ? [p[0], p[2]] : [p[0], p[1]]);
      for (let i = 2; i < v.length; i++) { let A = v[0]!, B = v[i - 1]!, C = v[i]!; const a = B[0].map((q, k) => q - A[0][k]!), g = C[0].map((q, k) => q - A[0][k]!), n = [a[1]! * g[2]! - a[2]! * g[1]!, a[2]! * g[0]! - a[0]! * g[2]!, a[0]! * g[1]! - a[1]! * g[0]!]; if (n[0]! * (A[1][0] + B[1][0] + C[1][0]) + n[1]! * (A[1][1] + B[1][1] + C[1][1]) + n[2]! * (A[1][2] + B[1][2] + C[1][2]) < 0) [B, C] = [C, B]; this.tri(mat, G(A[0]), G(B[0]), G(C[0]), uv(A[0]), uv(B[0]), uv(C[0]), color, [N(A[1]), N(B[1]), N(C[1])]); }
    };
    const T = h - e, U: V3 = [0, 1, 0]; f(1, [[-X + e, h, -Z + e], U], [[X - e, h, -Z + e], U], [[X - e, h, Z - e], U], [[-X + e, h, Z - e], U]);
    if (bottom) f(1, [[-X, 0, -Z], [0, -1, 0]], [[X, 0, -Z], [0, -1, 0]], [[X, 0, Z], [0, -1, 0]], [[-X, 0, Z], [0, -1, 0]]);
    for (const q of [-1, 1]) {
      const nz: V3 = [0, 0, q], nx: V3 = [q, 0, 0];
      f(2, [[-X + e, 0, q * Z], nz], [[X - e, 0, q * Z], nz], [[X - e, T, q * Z], nz], [[-X + e, T, q * Z], nz]); f(0, [[q * X, 0, -Z + e], nx], [[q * X, 0, Z - e], nx], [[q * X, T, Z - e], nx], [[q * X, T, -Z + e], nx]);
      f(2, [[-X + e, T, q * Z], nz], [[X - e, T, q * Z], nz], [[X - e, h, q * (Z - e)], U], [[-X + e, h, q * (Z - e)], U]); f(0, [[q * X, T, -Z + e], nx], [[q * X, T, Z - e], nx], [[q * (X - e), h, Z - e], U], [[q * (X - e), h, -Z + e], U]);
      for (const r of [-1, 1]) { const nr: V3 = [0, 0, r]; f(2, [[q * X, 0, r * (Z - e)], nx], [[q * (X - e), 0, r * Z], nr], [[q * (X - e), T, r * Z], nr], [[q * X, T, r * (Z - e)], nx]); f(2, [[q * X, T, r * (Z - e)], nx], [[q * (X - e), T, r * Z], nr], [[q * (X - e), h, r * (Z - e)], U]); }
    }
  }
  /** Listwa na ścianie: P(a, z, wysunięcie). Ma grubość i sfazowany brzeg, więc łapie światło i cień. */
  listwa(mat: string, P: (a: number, z: number, o: number) => V3, a0: number, a1: number, z0: number, z1: number, o0: number, o1: number, color: string) {
    const e = Math.min(0.012, (a1 - a0) * 0.25, (z1 - z0) * 0.25, (o1 - o0) * 0.6), R = (k: number, o: number): V3[] => [P(a0 + k, z0 + k, o), P(a1 - k, z0 + k, o), P(a1 - k, z1 - k, o), P(a0 + k, z1 - k, o)], A = R(0, o0), B = R(0, o1 - e), C = R(e, o1);
    this.quad(mat, C[0]!, C[1]!, C[2]!, C[3]!, color); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(mat, A[i]!, A[j]!, B[j]!, B[i]!, color); this.quad(mat, B[i]!, B[j]!, C[j]!, C[i]!, color); }
  }
  /** Elipsoida. */
  kula(mat: string, c: V3, r: V3, color: string, n = 14, m = 9) {
    const P = (i: number, j: number): [V3, V3] => { const t = (i / n) * 6.28319, f = (j / m) * Math.PI, q: V3 = [Math.sin(f) * Math.cos(t), Math.cos(f), Math.sin(f) * Math.sin(t)], k: V3 = [q[0] / r[0], q[1] / r[1], q[2] / r[2]], l = Math.hypot(...k); return [[c[0] + q[0] * r[0], c[1] + q[1] * r[1], c[2] + q[2] * r[2]], [k[0] / l, k[1] / l, k[2] / l]]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const A = P(i, j), B = P(i + 1, j), C = P(i + 1, j + 1), D = P(i, j + 1); this.tri(mat, A[0], B[0], C[0], [0, 0], [1, 0], [1, 1], color, [A[1], B[1], C[1]]); this.tri(mat, A[0], C[0], D[0], [0, 0], [1, 1], [0, 1], color, [A[1], C[1], D[1]]); }
  }
  /** Rura między punktami (stożkowa, gładkie normalne). */
  tube(mat: string, a: V3, b: V3, r0: number, r1 = r0, seg = 8, color = '#ffffff', caps = true) {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length();
    if (L < 1e-6 || (this.min && Math.max(r0, r1) * 2 < this.min)) return;
    if (this.fine && mat !== 'kabel') seg = Math.max(seg, r0 > 0.1 ? 22 : r0 > 0.025 ? 14 : r0 > 0.013 ? 9 : seg); if (this.min) seg = Math.min(seg, 6);
    d.divideScalar(L);
    const u = new THREE.Vector3(Math.abs(d.y) > 0.9 ? 1 : 0, Math.abs(d.y) > 0.9 ? 0 : 1, 0).cross(d).normalize(), v = d.clone().cross(u);
    const N = (i: number): V3 => { const t = (i / seg) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); return [u.x * c + v.x * s, u.y * c + v.y * s, u.z * c + v.z * s]; };
    const at = (o: V3, n: V3, r: number): V3 => [o[0] + n[0] * r, o[1] + n[1] * r, o[2] + n[2] * r];
    for (let i = 0; i < seg; i++) {
      const n0 = N(i), n1 = N(i + 1), p = at(a, n0, r0), q = at(a, n1, r0), s = at(b, n1, r1), t = at(b, n0, r1);
      const u0 = i / seg, u1 = (i + 1) / seg;
      this.tri(mat, p, q, s, [u0, 0], [u1, 0], [u1, L], color, [n0, n1, n1]); this.tri(mat, p, s, t, [u0, 0], [u1, L], [u0, L], color, [n0, n1, n0]);
      if (caps) { this.tri(mat, b, t, s, [0, 0], [1, 0], [1, 1], color); this.tri(mat, a, q, p, [0, 0], [1, 0], [1, 1], color); }
    }
  }
  build(mats: Record<string, THREE.Material>, group: THREE.Object3D, opt: { noCast?: Set<string> } = {}) {
    let tris = 0;
    for (const b of this.bufs.values()) {
      const m = mats[b.mat];
      if (!m) throw new Error(`Brak materiału: ${b.mat}`);
      const mesh = new THREE.Mesh(this.geo(b), m);
      mesh.castShadow = !opt.noCast?.has(b.mat); mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; mesh.name = b.mat; mesh.userData.k = b.k;
      group.add(mesh); tris += b.p.length / 9;
    }
    this.bufs.clear();
    return tris;
  }
  /** Tablice do przesłania; remap łączy materiały (np. wszystko w jeden dla dalekich domów). */
  pack(remap?: (mat: string, r: number, g: number, b: number) => [string, number, number, number]): Pack[] {
    const by = new Map<string, { mat: string; n: number; src: { p: number[]; n: number[]; uv: number[]; c: number[] }[]; from: string[] }>();
    for (const b of this.bufs.values()) { const m = remap ? remap(b.mat, 1, 1, 1)[0] : b.mat, e = by.get(m) ?? { mat: m, n: 0, src: [], from: [] }; e.n += b.p.length / 3; e.src.push(b); e.from.push(b.mat); by.set(m, e); }
    this.bufs.clear();
    return [...by.values()].map((e) => {
      const o: Pack = { mat: e.mat, p: new Float32Array(e.n * 3), n: new Int8Array(e.n * 4), uv: new Float32Array(e.n * 2), c: new Uint16Array(e.n * 4) }; let v = 0;
      e.src.forEach((b, q) => {
        o.p.set(b.p, v * 3); o.uv.set(b.uv, v * 2); const [, r, g, l] = remap ? remap(e.from[q]!, 1, 1, 1) : ['', 1, 1, 1] as const;
        for (let i = 0; i < b.p.length / 3; i++, v++) { for (let k = 0; k < 3; k++) { o.n[v * 4 + k] = Math.round(b.n[i * 3 + k]! * 127); } o.c[v * 4] = Math.min(65535, b.c[i * 3]! * r * 65535); o.c[v * 4 + 1] = Math.min(65535, b.c[i * 3 + 1]! * g * 65535); o.c[v * 4 + 2] = Math.min(65535, b.c[i * 3 + 2]! * l * 65535); o.c[v * 4 + 3] = 65535; }
      });
      return o;
    });
  }
  private geo(b: { p: number[]; n: number[]; uv: number[]; c: number[] }) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
    return g;
  }
}
