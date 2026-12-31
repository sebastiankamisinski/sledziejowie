import * as THREE from 'three';
import podmiany from 'virtual:tekstury';
import { clamp, rng, smooth } from '../core/util';

/** Szum wartości, kafelkowalny: per = liczba komórek na bok. */
function noise(per: number, seed: number) {
  const r = rng(seed), g = new Float32Array(per * per).map(() => r());
  return (u: number, v: number) => {
    const x = ((u % 1) + 1) % 1 * per, y = ((v % 1) + 1) % 1 * per, i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j;
    const s = a * a * (3 - 2 * a), t = b * b * (3 - 2 * b), G = (p: number, q: number) => g[(q % per) * per + (p % per)]!;
    return (G(i, j) * (1 - s) + G(i + 1, j) * s) * (1 - t) + (G(i, j + 1) * (1 - s) + G(i + 1, j + 1) * s) * t;
  };
}
/** Szum rozciągnięty wzdłuż pnia, kafelkowalny. */
function wlokna(pu: number, pv: number, seed: number) { const r = rng(seed), g = new Float32Array(pu * pv).map(() => r()); return (u: number, v: number) => { const x = (((u % 1) + 1) % 1) * pu, y = (((v % 1) + 1) % 1) * pv, i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, s = a * a * (3 - 2 * a), t = b * b * (3 - 2 * b), G = (p: number, q: number) => g[(q % pv) * pu + (p % pu)]!; return (G(i, j) * (1 - s) + G(i + 1, j) * s) * (1 - t) + (G(i, j + 1) * (1 - s) + G(i + 1, j + 1) * s) * t; }; }
const fbm = (per: number, seed: number, oct = 4) => {
  const n = Array.from({ length: oct }, (_, i) => noise(per * 2 ** i, seed + i * 17));
  return (u: number, v: number) => { let s = 0, a = 0.5, t = 0; for (const f of n) { s += f(u, v) * a; t += a; a *= 0.5; } return s / t; };
};
/** Ziarna (Voronoi, kafelkowalne): odległość od brzegu ziarna 0–1 i losowa liczba ziarna. */
function grains(per: number, seed: number) {
  const r = rng(seed), P = new Float32Array(per * per * 3).map(() => r()), o = { d: 0, id: 0 };
  return (u: number, v: number) => {
    const x = u * per, y = v * per, i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9, id = 0;
    for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const k = ((((j + q) % per) + per) % per * per + (((i + p) % per) + per) % per) * 3, dx = i + p + P[k]! - x, dy = j + q + P[k + 1]! - y, d = dx * dx + dy * dy; if (d < a) { b = a; a = d; id = P[k + 2]!; } else if (d < b) b = d; }
    o.d = Math.min(1, (Math.sqrt(b) - Math.sqrt(a)) * 1.6); o.id = id; return o;
  };
}
type Px = (u: number, v: number) => { c: [number, number, number]; h: number; a?: number };
export interface Tex { map: THREE.Texture; normal: THREE.Texture; size: number }

function finish(t: THREE.Texture, srgb: boolean) {
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true;
  return t;
}
/** Mapa normalnych liczona z wysokości (tak samo dla tekstur wgranych – z jasności). */
function normalFrom(h: Float32Array, n: number, k: number) {
  const d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const H = (i: number, j: number) => h[((j + n) % n) * n + ((i + n) % n)]!;
    const dx = (H(x - 1, y) - H(x + 1, y)) * k, dy = (H(x, y - 1) - H(x, y + 1)) * k, l = Math.hypot(dx, dy, 1), o = (y * n + x) * 4;
    d[o] = (dx / l * 0.5 + 0.5) * 255; d[o + 1] = (dy / l * 0.5 + 0.5) * 255; d[o + 2] = (1 / l * 0.5 + 0.5) * 255; d[o + 3] = clamp(H(x, y), 0, 1) * 255;
  }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat);
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  return finish(t, false);
}
function make(name: string, n: number, size: number, bump: number, f: Px): Tex {
  const d = new Uint8Array(n * n * 4), h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const p = f((x + 0.5) / n, (y + 0.5) / n), o = (y * n + x) * 4;
    for (let i = 0; i < 3; i++) d[o + i] = clamp(p.c[i]!, 0, 1) * 255;
    d[o + 3] = 255; h[y * n + x] = p.h;
  }
  const map = new THREE.DataTexture(d, n, n, THREE.RGBAFormat);
  map.generateMipmaps = true; map.minFilter = THREE.LinearMipmapLinearFilter; map.magFilter = THREE.LinearFilter;
  const out: Tex = { map: finish(map, true), normal: normalFrom(h, n, bump), size };
  // Plik public/textures/<name>.(webp|png|jpg) zastępuje wersję proceduralną.
  const file = podmiany.find((p) => p.replace(/\.\w+$/, '') === name);
  if (file) new THREE.ImageLoader().load(`${import.meta.env.BASE_URL}textures/${file}`, (img) => {
    const c = document.createElement('canvas'); c.width = c.height = n;
    const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(img, 0, 0, n, n);
    const px = g.getImageData(0, 0, n, n).data, hh = new Float32Array(n * n);
    for (let i = 0; i < n * n; i++) hh[i] = (px[i * 4]! * 0.3 + px[i * 4 + 1]! * 0.6 + px[i * 4 + 2]! * 0.1) / 255;
    (out.map as THREE.DataTexture).image.data!.set(px); out.map.needsUpdate = true;
    (out.normal as THREE.DataTexture).image.data!.set((normalFrom(hh, n, bump) as THREE.DataTexture).image.data!); out.normal.needsUpdate = true;
  });
  if (podmiany.includes(`${name}_kolor.jpg`)) zdjecie(name, n, out);
  return out;
}
/** Zdjęcia materiałów (Poly Haven, CC0): kontrast i relief ze zdjęcia, średnia barwa z wersji rysowanej, więc kolory domów i dróg się nie zmieniają. */
const ZDJ: Record<string, { size: number; szare?: boolean; obrot?: boolean; k?: number; /** wyrównanie dużych plam 0–1 */ rowno?: number; /** usuwa ciemne rysy, które powtarzałyby się co kafel */ bezRys?: boolean }> = { asfalt: { size: 3, k: 0.8, rowno: 0.85, bezRys: true }, zwir: { size: 2.3 }, tynk: { size: 2, szare: true, k: 0.5, rowno: 1, bezRys: true }, klinkier: { size: 1.4, k: 0.9 }, deski: { size: 1.8, szare: true, obrot: true }, beton: { size: 1.8, szare: true, k: 0.8, rowno: 0.6 } };
export const zdjecia: Promise<void>[] = [];
function zdjecie(name: string, n: number, out: Tex) {
  const z = ZDJ[name]; if (!z) return; const data = (t: THREE.Texture) => (t as THREE.DataTexture).image.data as Uint8Array;
  out.size = z.size;
  const czytaj = (s: string) => new THREE.ImageLoader().loadAsync(`${import.meta.env.BASE_URL}textures/${name}_${s}.jpg`).then((img) => { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true })!; g.imageSmoothingQuality = 'high'; g.translate(0, n); g.scale(1, -1); if (z.obrot) { g.translate(n, 0); g.rotate(Math.PI / 2); } g.drawImage(img, 0, 0, n, n); return g.getImageData(0, 0, n, n).data; });
  zdjecia.push(Promise.all([czytaj('kolor'), czytaj('relief')]).then(([a, b]) => {
    if (z.bezRys) bezRys(a, b, n); if (z.rowno) rowno(a, n, z.rowno);
    const d = data(out.map), m = data(out.normal), N = n * n, sr = [0, 0, 0], ph = [0, 0, 0]; for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) { sr[k]! += d[i * 4 + k]! / N; ph[k]! += a[i * 4 + k]! / N; }
    const lum = ph[0]! * 0.3 + ph[1]! * 0.6 + ph[2]! * 0.1, moc = z.k ?? 1;
    for (let i = 0; i < N; i++) { const o = i * 4, l = (a[o]! * 0.3 + a[o + 1]! * 0.6 + a[o + 2]! * 0.1) / lum; for (let k = 0; k < 3; k++) d[o + k] = clamp(sr[k]! * (1 + ((z.szare ? l : a[o + k]! / ph[k]!) - 1) * moc), 0, 255); m[o] = z.obrot ? b[o + 1]! : b[o]!; m[o + 1] = z.obrot ? 255 - b[o]! : b[o + 1]!; m[o + 2] = b[o + 2]!; m[o + 3] = clamp((l - 0.5) * 255, 0, 255); }
    out.map.needsUpdate = out.normal.needsUpdate = true;
  }).catch((e) => console.warn('tekstura', name, e)));
}
type Dane = Uint8ClampedArray | Uint8Array; const lumA = (a: Dane, i: number) => a[i * 4]! * 0.3 + a[i * 4 + 1]! * 0.6 + a[i * 4 + 2]! * 0.1;
/** Średnia jasność w siatce g×g, odczyt dwuliniowy z zawijaniem. */
function siatka(a: Dane, n: number, g: number) { const s = new Float32Array(g * g), k = n / g; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) s[Math.floor(y / k) * g + Math.floor(x / k)]! += lumA(a, y * n + x) / (k * k); return (x: number, y: number) => { const u = x / k - 0.5 + g, v = y / k - 0.5 + g, i = Math.floor(u), j = Math.floor(v), p = u - i, q = v - j, G = (c: number, d: number) => s[(d % g) * g + (c % g)]!; return (G(i, j) * (1 - p) + G(i + 1, j) * p) * (1 - q) + (G(i, j + 1) * (1 - p) + G(i + 1, j + 1) * p) * q; }; }
function rowno(a: Dane, n: number, moc: number) { const f = siatka(a, n, 8); let sr = 0; for (let i = 0; i < n * n; i++) sr += lumA(a, i) / (n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const o = (y * n + x) * 4, k = 1 + (sr / f(x, y) - 1) * moc; for (let c = 0; c < 3; c++) a[o + c] = Math.min(255, a[o + c]! * k); } }
/** Rysa = miejsce wyraźnie ciemniejsze od otoczenia; wstawiam tam próbkę z innego miejsca tej samej tekstury. */
function bezRys(a: Dane, b: Dane, n: number) {
  const G = n >> 3, duze = siatka(a, n, 8), male = siatka(a, n, G), M = new Float32Array(n * n), A = Uint8Array.from(a), B = Uint8Array.from(b);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) M[y * n + x] = smooth(0.90, 0.80, male(x, y) / duze(x, y));
  const P = [[0.31, 0.47], [0.63, 0.19], [0.17, 0.71], [0.5, 0.5], [0.83, 0.37], [0.41, 0.87], [0.73, 0.67], [0.09, 0.29]].map(([u, v]) => [Math.round(u! * n), Math.round(v! * n)] as const);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, m = M[i]!; if (m < 0.02) continue; let best = i, bm = m; for (const [p, q] of P) { const j = ((y + q) % n) * n + ((x + p) % n); if (M[j]! < bm - 0.05) { bm = M[j]!; best = j; if (bm < 0.01) break; } } for (let c = 0; c < 3; c++) { a[i * 4 + c] = A[i * 4 + c]! * (1 - m) + A[best * 4 + c]! * m; b[i * 4 + c] = B[i * 4 + c]! * (1 - m) + B[best * 4 + c]! * m; } }
}
/** Darń rysowana źdźbło po źdźble (z zawijaniem na brzegach kafla): ciemny spód, jasne końce, suche źdźbła i listki koniczyny. */
function drawGrass(t: Tex, n: number) {
  const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true })!, r = rng(404), S = n / 1024;
  g.fillStyle = 'rgb(52,58,28)'; g.fillRect(0, 0, n, n); g.lineCap = 'round';
  const N = 26000;
  for (let i = 0; i < N; i++) {
    const k = i / N, x = r() * n, y = r() * n, a = r() * 6.283, L = (12 + r() * 22) * S, b = (r() - 0.5) * 0.9, dry = r() < 0.09, v = 0.5 + k * 0.55 + (r() - 0.5) * 0.25, clover = !dry && r() < 0.05;
    g.strokeStyle = g.fillStyle = dry ? `rgb(${168 * v},${150 * v},${88 * v})` : `rgb(${(96 + r() * 26) * v},${(122 + r() * 18) * v},${(48 + r() * 14) * v})`; g.lineWidth = (1.3 + r() * 1.5) * S;
    for (const ox of [0, x < 40 * S ? n : x > n - 40 * S ? -n : 0]) for (const oy of [0, y < 40 * S ? n : y > n - 40 * S ? -n : 0]) {
      const X = x + ox, Y = y + oy; g.beginPath();
      if (clover) { for (let q = 0; q < 3; q++) { const w = a + q * 2.094; g.moveTo(X, Y); g.arc(X + Math.cos(w) * 4 * S, Y + Math.sin(w) * 4 * S, 3.6 * S, 0, 6.283); } g.fill(); } else { g.moveTo(X, Y); g.quadraticCurveTo(X + Math.cos(a) * L * 0.6, Y + Math.sin(a) * L * 0.6, X + Math.cos(a + b) * L, Y + Math.sin(a + b) * L); g.stroke(); }
      if (!oy && y >= 40 * S && y <= n - 40 * S) break;
    }
  }
  const px = g.getImageData(0, 0, n, n).data, h = new Float32Array(n * n); for (let i = 0; i < n * n; i++) h[i] = (px[i * 4]! * 0.35 + px[i * 4 + 1]! * 0.65) / 190;
  (t.map as THREE.DataTexture).image.data!.set(px); t.map.needsUpdate = true; const nn = normalFrom(h, n, 2.2) as THREE.DataTexture; (t.normal as THREE.DataTexture).image.data!.set(nn.image.data!); t.normal.needsUpdate = true;
}
const grey = (v: number): [number, number, number] => [v, v, v];

export function buildTextures(n: number) {
  const A = fbm(8, 1), B = fbm(64, 2, 3), C = noise(128, 3), D = fbm(4, 9), W = noise(256, 5);
  const K1 = wlokna(18, 5, 61), K2 = wlokna(41, 9, 62);
  const crack = (u: number, v: number, s: number) => Math.abs(A(u + s, v) - 0.5) + Math.abs(D(u, v + s) - 0.5) * 0.25;
  const G1 = grains(Math.round(n / 3.4), 21), G2 = grains(Math.round(n / 2.2), 22), G3 = grains(56, 23);
  const asphalt = make('asfalt', n, 2.2, 1.1, (u, v) => {
    const g = W(u, v) * 0.55 + W(u * 2 + 0.31, v * 2 + 0.17) * 0.45, k = smooth(0.012, 0.0, crack(u, v, 0.13)) * smooth(0.45, 0.6, D(u + 0.4, v));
    // Kruszywo: jasne i ciemne kamyki ok. 1 cm w ciemnym lepiszczu, między nimi drobny grys.
    const q = G1(u, v), e = smooth(0.05, 0.45, q.d), id = q.id, q2 = G2(u, v), e2 = smooth(0.1, 0.5, q2.d), big = id > 0.45 ? e : 0, fine = e2 * (0.35 + q2.id * 0.45);
    const s = big ? 0.40 + id * id * 0.15 : 0.39 + fine * 0.08, b = 0.365 * (1 - Math.max(big, fine)) + s * Math.max(big, fine) + (g - 0.5) * 0.09 + (A(u, v) - 0.5) * 0.04 - k * 0.2, w = (id * 7.3) % 1;
    return { c: [b * (0.99 + w * 0.03), b * 0.995, b * (0.975 - w * 0.03)], h: big * 0.42 + fine * 0.2 + 0.25 + g * 0.12 - k * 0.5 };
  });
  // Kostka „holland” 20 × 10 cm, w jodełkę prostą co rząd przesuniętą o pół.
  const paving = make('kostka', n, 1.6, 3, (u, v) => {
    const ry = v * 16, row = Math.floor(ry), rx = u * 8 + (row % 2) * 0.5, fx = rx - Math.floor(rx), fy = ry - row;
    const id = noiseId(((Math.floor(rx) % 8) + 8) % 8, row), e = Math.min(fx * 2, (1 - fx) * 2, fy, 1 - fy), j = smooth(0.02, 0.11, e);
    const b = (0.7 + (id - 0.5) * 0.11 + (C(u, v) - 0.5) * 0.12 + (A(u, v) - 0.5) * 0.12) * (0.7 + 0.3 * j);
    return { c: grey(b), h: j * 0.8 + C(u, v) * 0.12 };
  });
  const grass = make('trawa', n, 2.5, 2.5, (u, v) => {
    const s = B(u * 1, v * 1), t = W(u, v), q = A(u, v), b = 0.55 + s * 0.35 + t * 0.35 + (q - 0.5) * 0.3, dry = smooth(0.55, 0.8, D(u, v)) * 0.35;
    return { c: [b * (0.36 + dry * 0.2), b * (0.47 + dry * 0.05), b * (0.2 + dry * 0.05)], h: t * 0.6 + s * 0.4 };
  });
  const concrete = make('beton', n >> 1, 2, 1.1, (u, v) => { const t = W(u, v), b = 0.9 + (t - 0.5) * 0.07 + (A(u, v) - 0.5) * 0.09; return { c: grey(b), h: t }; });
  if (!podmiany.some((p) => p.startsWith('trawa.'))) drawGrass(grass, n);
  const gravel = make('zwir', n, 1.5, 3, (u, v) => { const q = G3(u + (W(u, v) - 0.5) * 0.004, v), e = smooth(0.03, 0.4, q.d), t = W(u, v), w = (q.id * 9.1) % 1, b = (0.16 + e * (0.36 + q.id * 0.34)) * (0.88 + t * 0.24); return { c: [b, b * (0.93 + w * 0.05), b * (0.80 + w * 0.17)], h: e * (0.5 + q.id * 0.4) + t * 0.1 }; });
  // Kamień polny w zaprawie: obłe otoczaki w kilku odcieniach.
  const Ka = grains(13, 71), Kb = grains(29, 72);
  const stones = make('kamien', n, 1.5, 7, (u, v) => {
    const wu = u + (A(u, v) - 0.5) * 0.05, wv = v + (D(u, v) - 0.5) * 0.05, q = Ka(wu, wv), d = q.d, id = q.id, s = Kb(wu, wv), e = smooth(0.06, 0.3, d), e2 = smooth(0.1, 0.4, s.d) * (1 - smooth(0.02, 0.12, d)) * 0.6, kop = Math.sqrt(Math.min(1, d * 1.15)), t = (W(u, v) - 0.5) * 0.10 + (B(u, v) - 0.5) * 0.22;
    const kol: [number, number, number] = id < 0.3 ? [0.57, 0.51, 0.42] : id < 0.55 ? [0.50, 0.48, 0.45] : id < 0.78 ? [0.66, 0.60, 0.50] : id < 0.9 ? [0.46, 0.39, 0.33] : [0.72, 0.69, 0.63], m = 0.40 + t * 0.7 + e2 * 0.12, k = (0.62 + 0.38 * kop) * (1 + t);
    return { c: [m * (1 - e) + kol[0] * k * e, m * 0.97 * (1 - e) + kol[1] * k * e, m * 0.91 * (1 - e) + kol[2] * k * e], h: e * kop * 0.75 + e2 * 0.15 + W(u, v) * 0.06 };
  });
  const plaster = make('tynk', n >> 1, 2, 1.1, (u, v) => { const t = W(u, v), b = 0.9 + (t - 0.5) * 0.07 + (A(u, v) - 0.5) * 0.09; return { c: grey(b), h: t }; });
  // Dachówka: fala co 0,25 m, rząd co 0,35 m (kafel 2 × 2,8 m).
  const tile = make('dachowka', n, 2, 5, (u, v) => {
    const x = u * 8, y = v * 8, fx = x - Math.floor(x), fy = y - Math.floor(y), id = noiseId(Math.floor(x), Math.floor(y));
    const wave = 0.5 + 0.5 * Math.cos((fx - 0.4) * Math.PI * 2), step = 1 - fy;
    const b = (0.8 + (id - 0.5) * 0.13 + (A(u, v) - 0.5) * 0.2) * (0.72 + 0.28 * wave) * (0.62 + 0.38 * smooth(0, 0.12, fy)) ;
    return { c: grey(b), h: wave * 0.45 + step * 0.5 };
  });
  const sheet = make('blacha', n >> 1, 2, 5, (u, v) => {
    const x = u * 8, fx = x - Math.floor(x), rib = smooth(0.0, 0.08, fx) * smooth(0.3, 0.2, fx), b = 0.8 + (A(u, v) - 0.5) * 0.16 + (D(u, v) - 0.5) * 0.1 + rib * 0.05;
    return { c: grey(b), h: rib * 0.7 };
  });
  const brick = make('klinkier', n >> 1, 1, 3, (u, v) => {
    const ry = v * 13, row = Math.floor(ry), rx = u * 4 + (row % 2) * 0.5, fx = rx - Math.floor(rx), fy = ry - row, id = noiseId(((Math.floor(rx) % 4) + 4) % 4 + 9, row);
    const j = smooth(0.03, 0.09, Math.min(fx * 3.2, (1 - fx) * 3.2, fy, 1 - fy)), b = 0.75 + id * 0.35 + (C(u, v) - 0.5) * 0.15;
    return { c: j > 0.5 ? grey(b * 0.85) : grey(0.62), h: j };
  });
  const bark = make('kora', n >> 1, 1, 5, (u, v) => { const w = (A(u, v) - 0.5) * 0.07, f = 1 - Math.abs(K1(u + w, v) * 2 - 1), g = 1 - Math.abs(K2(u - w, v) * 2 - 1), r = clamp(f * 0.65 + g * 0.35, 0, 1), b = 0.17 + r * 0.30 + (C(u, v) - 0.5) * 0.09, m = smooth(0.52, 0.72, D(u + 0.2, v)) * 0.3; return { c: [b * (1 - m * 0.25), b * (0.93 + m * 0.05), b * (0.84 - m * 0.25)], h: r }; });
  const wood = make('drewno', n >> 1, 1, 2, (u, v) => { const r = B(u, v * 0.12), b = 0.72 + (r - 0.5) * 0.5 + (C(u, v) - 0.5) * 0.08; return { c: grey(b), h: r }; });
  // Okładziny widziane na domach we wsi: siding, deski pionowe, pustak bez tynku, eternit w romby.
  const siding = make('siding', n >> 1, 1.2, 3, (u, v) => { const f = v * 8 - Math.floor(v * 8), b = 0.86 + (A(u, v) - 0.5) * 0.07 + (C(u, v) - 0.5) * 0.03 - 0.34 * smooth(0.09, 0, f) - 0.05 * f; return { c: grey(b), h: (1 - f) * 0.6 * smooth(0, 0.06, f) }; });
  const boards = make('deski', n >> 1, 1.3, 4, (u, v) => { const x = u * 8, i = Math.floor(x), f = x - i, id = noiseId(i, 3), g = B(u * 2, v * 0.1 + id), k = smooth(0, 0.05, Math.min(f, 1 - f)), b = (0.62 + id * 0.24 + (g - 0.5) * 0.5 + (D(u, v) - 0.5) * 0.18) * (0.3 + 0.7 * k); return { c: [b, b * 0.985, b * 0.96], h: k * 0.6 + g * 0.35 }; });
  const block = make('pustak', n >> 1, 2, 4, (u, v) => { const ry = v * 8, row = Math.floor(ry), rx = u * 4 + (row % 2) * 0.5, fx = rx - Math.floor(rx), fy = ry - row, id = noiseId(((Math.floor(rx) % 4) + 4) % 4 + 31, row), j = smooth(0.02, 0.07, Math.min(fx * 2, (1 - fx) * 2, fy, 1 - fy)), b = j > 0.5 ? 0.62 + id * 0.24 + (W(u, v) - 0.5) * 0.24 + (C(u, v) - 0.5) * 0.14 : 0.82 + (W(u, v) - 0.5) * 0.12; return { c: [b, b * 0.965, b * 0.89], h: j * 0.5 + W(u, v) * 0.3 }; });
  const rhomb = make('eternit', n >> 1, 1.6, 3, (u, v) => { const p = (u + v) * 4, q = (u - v) * 4 + 16, fp = p - Math.floor(p), fq = q - Math.floor(q), id = noiseId((Math.floor(p) % 4) + 5, (Math.floor(q) % 4) + 11), e = Math.min(fp, 1 - fq), b = (0.82 + id * 0.1 + (A(u, v) - 0.5) * 0.12) * (0.62 + 0.38 * smooth(0, 0.06, e)); return { c: grey(b), h: smooth(0, 0.06, e) * 0.5 }; });
  const macro = make('_makro', 256, 60, 0, (u, v) => ({ c: [D(u, v), A(u, v), B(u, v)], h: 0 }));
  finish(macro.map, false);
  return { asphalt, paving, grass, gravel, plaster, tile, sheet, brick, bark, wood, concrete, siding, boards, block, rhomb, macro, stones };
}
export type Textures = ReturnType<typeof buildTextures>;
const ids = new Float32Array(4096).map(rng(77));
const noiseId = (x: number, y: number) => ids[(((x * 73 + y * 151) % 4096) + 4096) % 4096]!;

/** Karta z liśćmi/igłami (alfa) rysowana na canvasie. */
export function leafCard(kind: 'lisc' | 'igla' | 'zywoplot', seed: number, n = 512) {
  const c = document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d')!, r = rng(seed), S = n / 512, c2 = document.createElement('canvas'); c2.width = c2.height = n; const g2 = c2.getContext('2d')!, r2 = rng(seed + 50); g2.fillStyle = 'rgb(128,128,128)'; g2.fillRect(0, 0, n, n);
  if (kind === 'igla') {
    // Gałąź świerka: oś z opadającymi igłami.
    const branch = (x: number, y: number, a: number, L: number, w: number) => {
      const steps = Math.round(L / 5);
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, px = x + Math.cos(a) * L * t, py = y + Math.sin(a) * L * t;
        for (const s of [-1, 1]) {
          const l = (17 + r() * 9) * S * (1 - t * 0.35), b = a + s * (0.75 + r() * 0.5), v = 38 + r() * 46;
          g.strokeStyle = `rgb(${v * 0.62},${v * 1.0},${v * 0.62})`; g.lineWidth = 2.3 * S; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(b) * l, py + Math.sin(b) * l); g.stroke();
        }
      }
      if (w > 1) for (let i = 1; i < 9; i++) for (const s of [-1, 1]) { const t = i / 9; branch(x + Math.cos(a) * L * t, y + Math.sin(a) * L * t, a + s * 0.85, L * (0.46 - t * 0.33), 1); }
    };
    branch(6 * S, n / 2, 0, n * 0.95, 2);
  } else {
    const N = kind === 'lisc' ? 4300 : 3200, tw = Array.from({ length: 58 }, () => { const e = r() * 6.283, q = Math.sqrt(r()) * 0.36; return { x: 0.5 + Math.cos(e) * q, y: 0.5 + Math.sin(e) * q, s: 0.014 + r() * 0.024 }; }); // drobne kępki rozrzucone nieregularnie
    for (let i = 0; i < N; i++) {
      const a = r() * 6.283, d = Math.sqrt(r()) * (kind === 'lisc' ? 0.44 : 0.7) * n; let x = n / 2 + Math.cos(a) * d, y = n / 2 + Math.sin(a) * d;
      if (kind === 'lisc') { const t = tw[Math.floor(r() * tw.length)]!, s = Math.sqrt(-2 * Math.log(1 - r() * 0.995)) * t.s, e = r() * 6.283; x = n * Math.min(0.97, Math.max(0.03, t.x + Math.cos(e) * s)); y = n * Math.min(0.97, Math.max(0.03, t.y + Math.sin(e) * s)); }
      const L = (kind === 'lisc' ? 4.2 + r() * 4.4 : 5 + r() * 4.5) * S, v = 0.5 + r() * 0.45 + (i / N) * 0.35, rt = r() * 6.283, yel = r() < 0.04 ? 1.35 : 1;
      g2.save(); g2.translate(x, y); g2.rotate(rt); g2.fillStyle = `rgb(${40 + r2() * 176},${40 + r2() * 176},${40 + r2() * 176})`; g2.beginPath(); g2.moveTo(-L, 0); g2.quadraticCurveTo(0, -L * 0.75, L, 0); g2.quadraticCurveTo(0, L * 0.75, -L, 0); g2.fill(); g2.restore();
      g.save(); g.translate(x, y); g.rotate(rt);
      g.fillStyle = `rgb(${(66 + r() * 18) * v * yel},${(92 + r() * 10) * v},${(36 + r() * 8) * v})`; g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(0, -L * 0.75, L, 0); g.quadraticCurveTo(0, L * 0.75, -L, 0); g.fill();
      g.strokeStyle = `rgba(150,175,95,${0.25 * v})`; g.lineWidth = S; g.beginPath(); g.moveTo(-L, 0); g.lineTo(L, 0); g.stroke(); g.restore();
    }
  }
  // Rozlanie koloru pod przezroczyste piksele, żeby krawędzie liści nie były czarne.
  const im = g.getImageData(0, 0, n, n), avg = [0, 0, 0, 0];
  for (let i = 0; i < im.data.length; i += 4) if (im.data[i + 3]! > 200) { for (let k = 0; k < 3; k++) avg[k]! += im.data[i + k]!; avg[3]!++; }
  const d = new Uint8Array(im.data.length);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const s = ((n - 1 - y) * n + x) * 4, o = (y * n + x) * 4, al = im.data[s + 3]!;
    for (let k = 0; k < 3; k++) d[o + k] = al > 60 ? im.data[s + k]! : avg[k]! / avg[3]!;
    d[o + 3] = al;
  }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat);
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  const tilt = new THREE.CanvasTexture(c2); finish(tilt, false); tilt.anisotropy = 2; tilt.wrapS = tilt.wrapT = THREE.RepeatWrapping; t.userData.tilt = kind === 'igla' ? null : tilt;
  finish(t, true); t.wrapS = t.wrapT = kind === 'zywoplot' ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  return t;
}
