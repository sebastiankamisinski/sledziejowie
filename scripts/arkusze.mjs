// Czytnik arkuszy ortofotomapy (GeoTIFF, JPEG w kaflach 256 px) z opendata.geoportal.gov.pl. Bez bibliotek: podstawowy dekoder JPEG.
import { openSync, readSync, readdirSync } from 'node:fs';
const ZZ = [0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63];
const COS = new Float32Array(64); for (let x = 0; x < 8; x++) for (let u = 0; u < 8; u++) COS[x * 8 + u] = Math.cos(((2 * x + 1) * u * Math.PI) / 16) * (u ? 0.5 : Math.SQRT1_2 / 2);
function tables(b, st) {
  let p = 2; while (p < b.length - 1) {
    const m = b[p + 1]; if (m === 0xd9) return null; const L = b.readUInt16BE(p + 2), e = p + 2 + L; let q = p + 4;
    if (m === 0xdb) while (q < e) { const t = b[q] & 15, w = b[q++] >> 4, a = new Float32Array(64); for (let i = 0; i < 64; i++) { a[ZZ[i]] = w ? b.readUInt16BE(q) : b[q]; q += w ? 2 : 1; } st.q[t] = a; }
    else if (m === 0xc4) while (q < e) { const id = b[q++], cnt = b.subarray(q, q + 16); q += 16; const lut = new Uint16Array(65536); let code = 0; for (let l = 1; l <= 16; l++) { for (let i = 0; i < cnt[l - 1]; i++) { lut.fill((l << 8) | b[q++], code << (16 - l), (code + 1) << (16 - l)); code++; } code <<= 1; } st.h[id] = lut; }
    else if (m === 0xc0 || m === 0xc1) { st.H = b.readUInt16BE(q + 1); st.W = b.readUInt16BE(q + 3); st.c = Array.from({ length: b[q + 5] }, (_, i) => ({ id: b[q + 6 + i * 3], h: b[q + 7 + i * 3] >> 4, v: b[q + 7 + i * 3] & 15, t: b[q + 8 + i * 3], dc: 0 })); }
    else if (m === 0xc2) throw new Error('JPEG progresywny'); else if (m === 0xdd) st.ri = b.readUInt16BE(q);
    else if (m === 0xda) { for (let i = 0; i < b[q]; i++) { const c = st.c.find((z) => z.id === b[q + 1 + i * 2]); c.hd = b[q + 2 + i * 2] >> 4; c.ha = 16 | (b[q + 2 + i * 2] & 15); } return e; }
    p = e;
  } return null;
}
/** Kafel JPEG → płaszczyzny Y, Cb, Cr (Cb/Cr w rozdzielczości podpróbkowanej; chroma=false pomija ich przeliczanie). */
export function jpeg(tab, b, chroma = true) {
  if (b[0] !== 0xff) return null; // kafel spoza pobranego pasa
  const st = { q: [], h: [], ri: 0 }; if (tab) tables(tab, st); let p = tables(b, st), acc = 0, n = 0; const hm = Math.max(...st.c.map((c) => c.h)), vm = Math.max(...st.c.map((c) => c.v)), mx = Math.ceil(st.W / 8 / hm), my = Math.ceil(st.H / 8 / vm);
  for (const c of st.c) { c.s = mx * c.h * 8; c.o = new Uint8Array(c.s * my * c.v * 8); }
  const fill = () => { while (n <= 16) { let v = p < b.length ? b[p] : 0; if (v === 0xff) { if (b[p + 1] === 0) p += 2; else v = 0; } else p++; acc = ((acc << 8) | v) & 0xffffff; n += 8; if (n > 24) break; } }, bits = (k) => { if (!k) return 0; if (n < k) fill(); n -= k; return (acc >> n) & ((1 << k) - 1); };
  const huff = (t) => { if (n < 16) fill(); const e = t[(acc >> (n - 16)) & 0xffff]; n -= e >> 8; return e & 255; }, ext = (v, k) => (k && v < 1 << (k - 1) ? v - (1 << k) + 1 : v), F = new Float32Array(64), G = new Float32Array(64); let cnt = 0;
  for (let y = 0; y < my; y++) for (let x = 0; x < mx; x++) {
    if (st.ri && cnt && cnt % st.ri === 0) { n = 0; acc = 0; while (!(b[p] === 0xff && b[p + 1] >= 0xd0 && b[p + 1] <= 0xd7) && p < b.length) p++; p += 2; for (const c of st.c) c.dc = 0; } cnt++;
    for (const c of st.c) for (let v = 0; v < c.v; v++) for (let h = 0; h < c.h; h++) {
      const q = st.q[c.t], k0 = huff(st.h[c.hd]); c.dc += ext(bits(k0), k0); F.fill(0); F[0] = c.dc * q[0]; let ac = 0;
      for (let k = 1; k < 64; k++) { const rs = huff(st.h[c.ha]), s = rs & 15, r = rs >> 4; if (!s) { if (r < 15) break; k += 15; continue; } k += r; const z = ZZ[k]; F[z] = ext(bits(s), s) * q[z]; ac = 1; }
      if (!chroma && c !== st.c[0]) continue; const ox = (x * c.h + h) * 8, oy = (y * c.v + v) * 8, put = (a, val) => { c.o[a] = val < -128 ? 0 : val > 127 ? 255 : val + 128.5; };
      if (!ac) { const d = F[0] / 8; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) put((oy + j) * c.s + ox + i, d); continue; }
      for (let r = 0; r < 8; r++) for (let i = 0; i < 8; i++) { let s = 0; for (let u = 0; u < 8; u++) s += COS[i * 8 + u] * F[r * 8 + u]; G[r * 8 + i] = s; }
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { let s = 0; for (let u = 0; u < 8; u++) s += COS[j * 8 + u] * G[u * 8 + i]; put((oy + j) * c.s + ox + i, s); }
    }
  }
  return { W: st.W, H: st.H, c: st.c, hm, vm };
}
export function arkusz(path) {
  const f = openSync(path, 'r'), g = (a, n) => { const b = Buffer.alloc(n); readSync(f, b, 0, n, a); return b; }, h = g(0, 8); if (h.toString('latin1', 0, 2) !== 'II' || h.readUInt16LE(2) !== 42) throw new Error('Nieznany TIFF');
  const L = []; let geo, o = h.readUInt32LE(4); while (o) { const n = g(o, 2).readUInt16LE(0), b = g(o + 2, n * 12 + 4), t = {}; for (let i = 0; i < n; i++) { const p = i * 12, ty = b.readUInt16LE(p + 2), c = b.readUInt32LE(p + 4), z = { 1: 1, 2: 1, 3: 2, 4: 4, 7: 1, 12: 8 }[ty]; if (!z) continue; const v = z * c <= 4 ? b.subarray(p + 8, p + 12) : g(b.readUInt32LE(p + 8), z * c); t[b.readUInt16LE(p)] = z === 1 ? v.subarray(0, c) : Array.from({ length: c }, (_, k) => (z === 2 ? v.readUInt16LE(k * 2) : z === 4 ? v.readUInt32LE(k * 4) : v.readDoubleLE(k * 8))); }
    if (t[33550]) geo = { r: t[33550][0], e: t[33922][3], n: t[33922][4], W: t[256][0] }; const r = geo.r * Math.round(geo.W / t[256][0]); L.push({ W: t[256][0], H: t[257][0], r, nx: Math.ceil(t[256][0] / 256), off: t[324], len: t[325], tab: t[347] }); o = b.readUInt32LE(n * 12); }
  return { ...geo, L, tile: (l, i, j, chroma) => { const q = L[l], k = j * q.nx + i; return q.len[k] > 4 ? jpeg(q.tab, g(q.off[k], q.len[k]), chroma) : null; } };
}
/** Wszystkie arkusze z katalogu; px(e, n, poziom) zwraca [Y, Cb, Cr] albo null poza zasięgiem. */
export function mapa(dir, chroma = true, max = 6000) {
  const A = readdirSync(dir).filter((f) => /\.tif$/i.test(f)).map((f) => arkusz(`${dir}/${f}`)), C = new Map();
  return (e, n, l) => { for (let a = 0; a < A.length; a++) { const s = A[a], q = s.L[l], x = Math.floor((e - s.e) / q.r), y = Math.floor((s.n - n) / q.r); if (x < 0 || y < 0 || x >= q.W || y >= q.H) continue; const i = x >> 8, j = y >> 8, k = ((a * 8 + l) * 1024 + j) * 1024 + i; let t = C.get(k); if (t === undefined) { if (C.size > max) C.clear(); C.set(k, (t = s.tile(l, i, j, chroma))); } if (!t) continue; const u = x & 255, v = y & 255, Y = t.c[0].o[v * t.c[0].s + u]; if (!chroma) return Y; const cx = u >> (t.hm > 1 ? 1 : 0), cy = v >> (t.vm > 1 ? 1 : 0), z = cy * t.c[1].s + cx; return [Y, t.c[1].o[z], t.c[2].o[z]]; } return null; };
}
