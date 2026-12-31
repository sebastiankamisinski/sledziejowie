import type { Atlas } from '../core/atlas';
import type { MeshBuilder, V3 } from '../core/mesh';
import type { Pt } from '../osm/projection';
import { rng } from '../core/util';
import type { Colliders } from './collide';
import type { Detale } from './detale';
import type { Czesc } from './plots';
import { OWN } from './junction';
import type { HeightFn } from './terrain';

const walk = (l: readonly Pt[], step: number, f: (p: Pt, q: Pt, i: number, last: boolean) => void) => {
  for (let i = 1; i < l.length; i++) {
    const a = l[i - 1]!, b = l[i]!, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / step));
    for (let k = 0; k < n; k++) f([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n], [a[0] + ((b[0] - a[0]) * (k + 1)) / n, a[1] + ((b[1] - a[1]) * (k + 1)) / n], k, i === l.length - 1 && k === n - 1);
  }
};
/** Rozrzedza gęstą linię „od osi” do odcinków ok. d m, żeby przęsła były proste. */
const thin = (l: readonly Pt[], d: number): Pt[] => { const o = [l[0]!]; for (const p of l) if (Math.hypot(p[0] - o.at(-1)![0], p[1] - o.at(-1)![1]) >= d) o.push(p); const e = l.at(-1)!; if (Math.hypot(e[0] - o.at(-1)![0], e[1] - o.at(-1)![1]) > 0.4) o.push(e); return o; };

export function buildProps(d: Omit<Czesc, "ogrod" | "tablice">, b: MeshBuilder, H: HeightFn, atlas: Atlas, col: Colliders) {
  const R = rng(42), V = (p: Pt, h: number): V3 => [p[0], H(p[0], p[1]) + h, -p[1]];
  const both = (m: string, A: V3, B: V3, C: V3, D: V3, c: string) => { b.quad(m, A, B, C, D, c); b.quad(m, B, A, D, C, c); };
  // Murowany słupek z czapką; kolor i materiał z oglądu.
  const MUR = { cegla: ['klinkier', '#9c5b45', '#8d8880'], bialy: ['tynk', '#e9e6de', '#b9b5ab'], szary: ['tynk', '#a39f97', '#6f6d69'], kamien: ['kamienieD', '#efe6cf', '#8d8576'], grafit: ['beton', '#9b9d9f', '#6a6c6e'], roz: ['tynk', '#e0bcae', '#7d3a33'], stal: ['metal', '#3a3d40', '#3a3d40'], bloczek: ['beton', '#e2e1dc', '#8f8e8a'], jasna: ['beton', '#ded8cb', '#9a958a'], zolta: ['beton', '#e0c680', '#9a4a34'] } as const;
  const mur = (p: Pt, h: number, w: number, rot: number, s: keyof typeof MUR) => { const v = V(p, -0.2), [m, c, k] = MUR[s]; b.box(m, v[0], v[1], v[2], w, h + 0.2, w, rot, c); if (s === 'jasna' || s === 'zolta') for (let z = 0.08; z < h; z += 0.085) b.box('beton', v[0], v[1] + z + 0.2, v[2], w + 0.008, 0.01, w + 0.008, rot, '#a39c8c'); if (s === 'bloczek' || s === 'grafit') for (let z = 0.35; z < h; z += 0.22) b.box('beton', v[0], v[1] + z, v[2], w + 0.012, 0.012, w + 0.012, rot, s === 'grafit' ? '#5f6163' : '#a5a49f'); b.box('beton', v[0], v[1] + h + 0.2, v[2], w + 0.08, 0.07, w + 0.08, rot, k); };
  // Gabion: kosz z siatki wypełniony kamieniem.
  const gabion = (p: Pt, q: Pt, h: number) => { const a = V(p, 0), e = V(q, 0), rot = Math.atan2(q[1] - p[1], q[0] - p[0]), L = Math.hypot(q[0] - p[0], q[1] - p[1]); b.box('kamienie', (a[0] + e[0]) / 2, Math.min(a[1], e[1]) - 0.2, (a[2] + e[2]) / 2, L, h + 0.2, 0.34, rot, '#d8cfba'); for (const s of [-1, 1]) { const n: Pt = [(-(q[1] - p[1]) / L) * 0.18 * s, ((q[0] - p[0]) / L) * 0.18 * s], P: Pt = [p[0] + n[0], p[1] + n[1]], Q: Pt = [q[0] + n[0], q[1] + n[1]]; both('panel', V(P, 0), V(Q, 0), V(Q, h), V(P, h), '#8d9194'); } };
  for (const f of d.ploty) {
    const c = f.kolor ?? '#777', L = thin(f.linia, 2.45); col.line(L, 0.08);
    walk(L, f.typ === 'klinkier' ? 2.6 : 2.5, (p, q, i, last) => {
      const len = Math.hypot(q[0] - p[0], q[1] - p[1]), rot = Math.atan2(q[1] - p[1], q[0] - p[0]), post = (at: Pt, h: number, w: number, m: string, k: string) => { const v = V(at, -0.2); b.box(m, v[0], v[1], v[2], w, h + 0.2, w, rot, k); };
      const at = (t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      const rail = (z: number, h: number, w: number, m: string, k: string) => { const v = V(at(0.5), z), dz = H(q[0], q[1]) - H(p[0], p[1]); void dz; b.box(m, v[0], v[1], v[2], len, h, w, rot, k); };
      if (f.typ === 'gabion') return gabion(p, q, f.h);
      const muro = f.slupek && /sztachety|panel|prety|siatka/.test(f.typ) ? f.slupek : undefined; if (muro) { rail(-0.25, 0.5, 0.22, MUR[muro][0], MUR[muro][1]); mur(p, f.h + 0.08, 0.4, rot, muro); if (last) mur(q, f.h + 0.08, 0.4, rot, muro); }
      if (f.typ === 'mata') { post(p, f.h + 0.05, 0.06, 'metal', '#4a4f4c'); if (last) post(q, f.h + 0.05, 0.06, 'metal', '#4a4f4c'); rail(0.05, f.h - 0.12, 0.012, 'mat', c); return; }
      if (f.typ === 'prety') { post(p, f.h + 0.04, 0.06, 'metal', c); if (last) post(q, f.h + 0.04, 0.06, 'metal', c); if (!muro) rail(-0.2, 0.32, 0.16, 'beton', '#aba79d'); for (const z of [0.3, f.h - 0.16]) rail(z, 0.035, 0.03, 'metal', c); const n = Math.floor(len / 0.125); for (let k = 0; k < n; k++) { const v = V(at((k + 0.5) / n), 0.2); b.box('metal', v[0], v[1], v[2], 0.02, f.h - 0.2, 0.02, rot, c); } return; }
      if (f.typ === 'panel' || f.typ === 'siatka') {
        post(p, f.h + 0.08, 0.06, 'metal', c); if (last) post(q, f.h + 0.08, 0.06, 'metal', c);
        const m = f.typ === 'panel' ? 'panel' : 'siatka', A = V(p, 0.12), B = V(q, 0.12), C = V(q, f.h), D = V(p, f.h);
        both(m, A, B, C, D, c); if (f.typ === 'panel') { rail(-0.12, 0.24, 0.05, 'beton', '#b5b2aa'); for (const z of [0.3, 0.85, f.h - 0.1]) rail(z, 0.035, 0.035, 'metal', c); } else for (const z of [0.15, f.h - 0.03]) b.tube('metal', V(p, z), V(q, z), 0.012, 0.012, 5, c);
      } else if (f.typ === 'sztachety') {
        post(p, f.h, 0.1, 'drewnoL', c); for (const z of [0.35, f.h - 0.35]) rail(z, 0.07, 0.04, 'drewnoL', c);
        const n = Math.floor(len / 0.14); for (let k = 0; k < n; k++) { const v = V(at((k + 0.5) / n), 0.08); b.box('drewnoL', v[0], v[1], v[2], 0.09, f.h - 0.12 + (k % 2) * 0.02, 0.022, rot, c); }
      } else if (f.typ === 'klinkier') {
        const S = f.slupek ?? 'cegla'; rail(-0.25, 0.65, 0.24, MUR[S][0], MUR[S][1]); rail(0.4, 0.05, 0.3, 'beton', '#a9a49a'); mur(p, f.h + 0.1, 0.38, rot, S); if (last) mur(q, f.h + 0.1, 0.38, rot, S);
        for (const z of [0.55, f.h - 0.12]) rail(z, 0.035, 0.03, 'metal', c); const n = Math.floor((len - 0.4) / 0.13); for (let k = 0; k < n; k++) { const u = V(at((0.24 + (k + 0.5) * 0.13) / len), 0.5); b.box('metal', u[0], u[1], u[2], 0.018, f.h - 0.42 - 0.1 * Math.abs(((k + 0.5) / n) * 2 - 1), 0.018, rot, c); }
      } else if (f.typ === 'zolty') {
        for (const e of last ? [p, q] : [p]) b.tube('metal', V(e, -0.1), V(e, f.h), 0.03, 0.03, 8, f.kolor ?? '#e0b414'); for (const z of [f.h - 0.03, f.h * 0.5]) b.tube('metal', V(p, z), V(q, z), 0.028, 0.028, 8, f.kolor ?? '#e0b414');
      } else if (f.typ === 'lamele') { // tynkowane słupki, niski murek i poziome lamele
        const S = f.slupek ?? 'szary'; if (S === 'stal') { for (const e of last ? [p, q] : [p]) post(e, f.h + 0.04, 0.07, 'metal', c); const n = Math.floor((f.h - 0.1) / 0.165); for (let k = 0; k < n; k++) rail(0.08 + k * 0.165, 0.135, 0.028, 'plastik', c); return; } rail(-0.25, 0.6, 0.2, MUR[S][0], MUR[S][1]); rail(0.35, 0.04, 0.26, 'beton', '#8d8a84'); for (const e of last ? [p, q] : [p]) mur(e, f.h + 0.06, 0.36, rot, S);
        const n = Math.floor((f.h - 0.5) / 0.165); for (let k = 0; k < n; k++) rail(0.46 + k * 0.165, 0.135, 0.028, 'plastik', c);
      } else if (f.kolor && f.slupek === undefined && f.typ === 'beton' && f.h > 1.3 && f.h < 1.8) { // prefabrykaty: słupki, gładkie płyty i ażurowa góra
        post(p, f.h + 0.05, 0.13, 'beton', c); if (last) post(q, f.h + 0.05, 0.13, 'beton', c); rail(-0.3, f.h - 0.12, 0.05, 'beton', c); for (const z of [0.42, 0.84]) rail(z, 0.02, 0.062, 'beton', '#6f665e'); rail(f.h - 0.08, 0.08, 0.06, 'beton', c);
        const n = Math.max(2, Math.floor(len / 0.2)); for (let k = 0; k < n; k++) { const v = V(at((k + 0.5) / n), f.h - 0.42); b.box('beton', v[0], v[1], v[2], 0.055, 0.36, 0.045, rot, c); } rail(f.h - 0.26, 0.04, 0.045, 'beton', c);
      } else rail(-0.3, f.h + 0.3, 0.2, 'beton', '#a7a49c');
      void i;
    });
  }
  for (const g of d.bramy) {
    const typ = g.typ === 'gabion' ? 'lamele' : g.typ ?? 'panel', L = Math.hypot(g.b[0] - g.a[0], g.b[1] - g.a[1]), rot = Math.atan2(g.b[1] - g.a[1], g.b[0] - g.a[0]), S = g.slupek === 'stal' ? undefined : g.slupek ?? (typ === 'klinkier' ? 'cegla' as const : typ === 'lamele' ? 'szary' as const : undefined), drewno = typ === 'sztachety', hp = drewno ? g.h : g.h + 0.12, o = (g.otwarta ?? 0) * L; if (!o) col.line([g.a, g.b], 0.08);
    // Słupki takie jak w płocie: murowane tylko przy murowanym ogrodzeniu, inaczej stalowe albo drewniane.
    for (const p of [g.a, g.b]) { if (S) { mur(p, g.h + 0.25, 0.42, rot, S); col.circle(p, 0.25); } else { const v = V(p, -0.2); b.box(drewno ? 'drewnoL' : typ === 'beton' ? 'beton' : 'metal', v[0], v[1], v[2], drewno ? 0.14 : 0.1, hp + 0.2, drewno ? 0.14 : 0.1, rot, g.kolor); } }
    const g0 = S ? 0.25 : 0.09, at = (t: number): Pt => [g.a[0] + ((g.b[0] - g.a[0]) * (t + o)) / L, g.a[1] + ((g.b[1] - g.a[1]) * (t + o)) / L], W = L - 2 * g0, bar = (z: number, h: number, w: number, m: string, x0 = 0, x1 = W) => { const v = V(at(g0 + (x0 + x1) / 2), z); b.box(m, v[0], v[1], v[2], x1 - x0, h, w, rot, g.kolor); }, pion = (x: number, m: string, w: number, z0: number, z1: number, d2: number) => { const v = V(at(g0 + x), z0); b.box(m, v[0], v[1], v[2], w, z1 - z0, d2, rot, g.kolor); };
    // Furtka przy szerokiej bramie, dwa skrzydła przy bramie do 5 m.
    const cz = typ === 'lamele' ? [0, W] : W > 2.6 ? [0, W / 2, W] : [0, W];
    for (let k = 1; k < cz.length; k++) {
      const x0 = cz[k - 1]! + 0.02, x1 = cz[k]! - 0.02, m = drewno ? 'drewnoL' : 'metal'; for (const x of [x0 + 0.025, x1 - 0.025]) pion(x, m, 0.05, 0.08, g.h - 0.02, 0.045); bar(0.08, 0.05, 0.045, m, x0, x1); bar(g.h - 0.07, 0.05, 0.045, m, x0, x1);
      if (typ === 'lamele') { const n = Math.floor((g.h - 0.2) / 0.165); for (let j = 0; j < n; j++) bar(0.15 + j * 0.165, 0.135, 0.028, 'plastik', x0, x1); }
      else if (drewno) { bar(g.h * 0.72, 0.07, 0.035, m, x0, x1); const n = Math.floor((x1 - x0) / 0.13); for (let j = 0; j < n; j++) pion(x0 + ((j + 0.5) / n) * (x1 - x0), m, 0.09, 0.1, g.h + (j % 2) * 0.02, 0.022); }
      else if (typ === 'siatka') { const A = at(g0 + x0), B = at(g0 + x1); both('siatka', V(A, 0.1), V(B, 0.1), V(B, g.h - 0.05), V(A, g.h - 0.05), g.kolor); bar(g.h * 0.5, 0.03, 0.03, m, x0, x1); }
      else { bar(g.h * 0.55, 0.035, 0.035, m, x0, x1); const n = Math.floor((x1 - x0) / 0.12); for (let j = 1; j < n; j++) pion(x0 + (j / n) * (x1 - x0), m, 0.02, 0.1, g.h - 0.04, 0.02); }
    }
    const s = V(g.a, 1.0); if (typ !== 'siatka') b.box('metal', s[0] + 0.24, s[1], s[2], 0.12, 0.34, 0.28, rot, '#3b4046'); // skrzynka na listy
  }
  // Słupy z poprzecznikami i lampami.
  const tops = d.slupy.map((s) => {
    const base = V(s.p, 0); if (s.typ === 'duch') return [-0.68, -0.25, 0.25, 0.68].map((o) => [base[0] + o, base[1] + s.h - 0.27, base[2]] as V3);
    const c = s.typ === 'beton' ? '#a5a29a' : '#84715d', mat = s.typ === 'beton' ? 'beton' : 'drewnoL'; col.circle(s.p, 0.2);
    b.tube(mat, V(s.p, -0.3), V(s.p, s.h), 0.15, 0.1, 10, c);
    if (s.typ === 'trafo') { // podwójny słup odłącznikowy linii 15 kV
      const q: Pt = [s.p[0] + 1.7, s.p[1] + 0.3]; col.circle(q, 0.2); b.tube(mat, V(q, -0.3), V(q, s.h), 0.15, 0.1, 10, c); const A = V(s.p, s.h - 0.25), B = V(q, s.h - 0.25); b.tube('metal', [A[0] - 0.7, A[1], A[2]], [B[0] + 0.7, A[1], B[2]], 0.06, 0.06, 8, '#5d6163'); b.tube('metal', V(s.p, s.h - 1.6), V(q, s.h - 1.6), 0.05, 0.05, 8, '#5d6163'); b.tube(mat, V(s.p, 2.5), V(q, s.h - 1.8), 0.05, 0.05, 6, c); for (const o of [-0.5, 0.85, 2.2]) b.tube('plastik', [A[0] + o, A[1], A[2] - o * 0.17], [A[0] + o, A[1] + 0.38, A[2] - o * 0.17], 0.07, 0.04, 8, '#7a3b26'); return [0, 1, 2, 3].map(() => [A[0], A[1], A[2]] as V3);
    }
    if (s.typ === 'A') { const f: Pt = [s.p[0] + 0.2, s.p[1] + 1.9]; b.tube(mat, V(f, -0.3), V(s.p, s.h - 0.15), 0.14, 0.09, 10, c); col.circle(f, 0.2); b.tube(mat, V([s.p[0] + 0.08, s.p[1] + 0.95], s.h * 0.45), V(s.p, s.h * 0.45), 0.05, 0.05, 6, c); }
    b.box('metal', base[0], base[1] + s.h - 0.5, base[2], 1.5, 0.09, 0.09, 0, '#6c6f70'); const ins = [-0.68, -0.25, 0.25, 0.68].map((o) => { b.tube('plastik', [base[0] + o, base[1] + s.h - 0.42, base[2]], [base[0] + o, base[1] + s.h - 0.26, base[2]], 0.045, 0.03, 7, '#e9e6df'); return [base[0] + o, base[1] + s.h - 0.27, base[2]] as V3; });
    if (s.lampa !== undefined) {
      const a = (s.lampa * Math.PI) / 180, dx = Math.sin(a), dz = -Math.cos(a), P = (r: number, h: number): V3 => [base[0] + dx * r, base[1] + h, base[2] + dz * r], h = s.h - 1.5;
      b.tube('metal', P(0.05, h - 0.5), P(1.5, h + 0.35), 0.03, 0.025, 8, '#8c9092'); b.tube('metal', P(1.45, h + 0.33), P(2.15, h + 0.44), 0.075, 0.11, 10, '#aab0b2'); b.tube('szklo', P(1.6, h + 0.28), P(2.1, h + 0.36), 0.06, 0.08, 10, '#e8ecea');
    }
    if (R() < 0.3) b.box('metal', base[0] - 0.02, base[1] + 1.3, base[2] + 0.2, 0.28, 0.4, 0.18, 0, '#b9bdbd');
    return ins;
  });
  const wire = (A: V3, B: V3, sag: number, r = 0.011) => { const n = 12; let p = A; for (let i = 1; i <= n; i++) { const t = i / n, q: V3 = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t - sag * 4 * t * (1 - t), A[2] + (B[2] - A[2]) * t]; b.tube('kabel', p, q, r, r, 4, '#1c1c1c', false); p = q; } };
  for (const l of d.przewody) for (let i = 1; i < l.length; i++) for (let k = 0; k < 4; k++) { const A = tops[l[i - 1]!]![k]!, B = tops[l[i]!]![k]!; wire(A, B, 0.35 + Math.hypot(A[0] - B[0], A[2] - B[2]) * 0.014 + k * 0.03); }
  for (const [s, x, y, h] of d.przylacza) wire(tops[s]![1]!, [x, H(x, y) + h, -y], 0.5, 0.016);

  for (const z of d.znaki) {
    if (OWN.test(z.kod)) continue;
    const a = (z.patrzy * Math.PI) / 180, n: V3 = [Math.sin(a), 0, -Math.cos(a)], r: V3 = [n[2], 0, -n[0]], base = V(z.p, 0); col.circle(z.p, 0.05);
    if (z.kod === 'lustro') { b.tube('metal', V(z.p, -0.1), V(z.p, 2.6), 0.03, 0.03, 10, '#9a9d9e'); const c: V3 = [base[0] + n[0] * 0.06, base[1] + 2.75, base[2] + n[2] * 0.06], e: V3 = [c[0] + n[0] * 0.05, c[1], c[2] + n[2] * 0.05]; b.tube('plastik', c, e, 0.42, 0.42, 28, '#e8e8e6'); b.tube('lustro', e, [e[0] + n[0] * 0.012, e[1], e[2] + n[2] * 0.012], 0.37, 0.37, 28); continue; }
    const S = atlas.sign(z.kod); if (!S) throw new Error(`Nieznany znak ${z.kod}`);
    b.tube('metal', V(z.p, -0.1), V(z.p, 3.05), 0.03, 0.03, 10, '#a5a8a9');
    for (const sd of z.kod === 'D-6' ? [1, -1] : [1]) { let y = base[1] + 2.75; for (let s: typeof S | null | undefined = S; s; s = s.under) { atlas.panel(b, s.uv, [base[0] + n[0] * 0.045 * sd, y, base[2] + n[2] * 0.045 * sd], [r[0] * sd, 0, r[2] * sd], s.w, s.h); y -= 0.62; } }
    if (z.kod !== 'D-6') { const q = (u: number, h: number): V3 => [base[0] + n[0] * 0.04 + r[0] * u, base[1] + h, base[2] + n[2] * 0.04 + r[2] * u]; b.quad('metal', q(0.3, 2.45), q(-0.3, 2.45), q(-0.3, 3.05), q(0.3, 3.05), '#8d9091'); b.box('metal', base[0] + n[0] * 0.05, base[1] + 1.35, base[2] + n[2] * 0.05, 0.3, 0.42, 0.02, a, '#e9e9e6'); }
  }
  for (const k of d.kosze) {
    const v = V(k.p, 0.02); col.circle(k.p, k.typ === 'kubel' ? 0.33 : 0.6); const r = (R() - 0.5) * 0.3;
    if (k.typ === 'kubel') { b.box('plastik', v[0], v[1] + 0.06, v[2], 0.5, 0.92, 0.55, r, k.kolor); b.box('plastik', v[0], v[1] + 0.98, v[2], 0.58, 0.07, 0.62, r, k.kolor); for (const s of [-1, 1]) b.tube('guma', [v[0] + 0.2 * s, v[1] + 0.09, v[2] + 0.25], [v[0] + 0.26 * s, v[1] + 0.09, v[2] + 0.25], 0.1, 0.1, 10, '#222'); }
    else { b.box('plastik', v[0], v[1] + 0.15, v[2], 1.3, 0.95, 1.0, 0, k.kolor); b.box('plastik', v[0], v[1] + 1.1, v[2], 1.38, 0.1, 1.08, 0, k.kolor); }
  }
  for (const p of d.studzienki) { const n = 24, v = V(p, 0.002); for (const [r, h, c] of [[0.36, 0, '#77746d'], [0.305, 0.0015, '#3d3c3a'], [0.295, 0.003, '#6b6964'], [0.21, 0.0045, '#54524e'], [0.195, 0.006, '#6b6964'], [0.09, 0.0075, '#54524e'], [0.075, 0.009, '#6b6964']] as const) b.tube('zeliwo', [v[0], v[1] - 0.02, v[2]], [v[0], v[1] + h, v[2]], r, r, n, c); }
}

/** Samochód: nadwozie z przekrojów, szyby jako osobny materiał, koła, światła. Bez znaczków marek. */
interface CarSpec { L: number; W: number; H: number; ws: number; rf: number; rr: number; rb: number; belt: number; nose: number; wb: number; fo: number; wr: number; sill: number; win: [number, number][]; lean: number }
/** Wymiary nadwozi: ws/rf/rr/rb = odległość od przodu do podstawy szyby, początku dachu, końca dachu i dołu szyby tylnej. */
const CAR: Record<'hatch' | 'suv' | 'kombi' | 'van', CarSpec> = {
  hatch: { L: 4.1, W: 1.77, H: 1.47, ws: 1.02, rf: 1.78, rr: 3.5, rb: 3.98, belt: 0.95, nose: 0.74, wb: 2.56, fo: 0.82, wr: 0.315, sill: 0.2, win: [[0.09, 0.475], [0.505, 0.83]], lean: 0.17 },
  suv: { L: 4.42, W: 1.85, H: 1.66, ws: 1.12, rf: 1.8, rr: 3.92, rb: 4.32, belt: 1.07, nose: 0.88, wb: 2.67, fo: 0.88, wr: 0.355, sill: 0.27, win: [[0.08, 0.41], [0.435, 0.735], [0.765, 0.925]], lean: 0.17 },
  kombi: { L: 4.68, W: 1.82, H: 1.47, ws: 1.2, rf: 1.96, rr: 4.16, rb: 4.56, belt: 0.95, nose: 0.74, wb: 2.7, fo: 0.92, wr: 0.325, sill: 0.19, win: [[0.08, 0.41], [0.435, 0.735], [0.765, 0.93]], lean: 0.17 },
  van: { L: 5.4, W: 1.98, H: 2.32, ws: 0.62, rf: 1.5, rr: 5.22, rb: 5.36, belt: 1.2, nose: 0.98, wb: 3.3, fo: 0.95, wr: 0.345, sill: 0.24, win: [[0.05, 0.27]], lean: 0.1 },
};
export type CarType = keyof typeof CAR;
/** Samochód bez znaków marki: burta z wyciętymi nadkolami owinięta wokół obrysu, maska, kabina z szybami, lampy i koła. */
export function buildCar(b: MeshBuilder, type: CarType, x: number, y: number, z: number, heading: number, color: string, pitch = 0) {
  type P3 = [number, number, number]; const c = CAR[type], s = Math.sin(heading), k = Math.cos(heading), F = c.L / 2, hw = c.W / 2, van = type === 'van';
  const W = (p: P3): V3 => [x + s * p[0] + k * p[1], y + p[2] + p[0] * pitch, z - k * p[0] + s * p[1]], D = (n: P3): V3 => [s * n[0] + k * n[1], n[2], -k * n[0] + s * n[1]];
  const mix = (a: number, q: number, t: number) => a + (q - a) * t, cl = (t: number) => Math.min(1, Math.max(0, t)), sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
  const wheels = [F - c.fo, F - c.fo - c.wb], ra = c.wr + 0.065;
  /** Gładka siatka z normalnymi z różnic, zwrócona na zewnątrz auta. */
  const grid = (mat: string, col: string, nu: number, nv: number, f: (u: number, v: number) => P3) => {
    const P: P3[][] = [], Nn: P3[][] = []; for (let i = 0; i <= nu; i++) { P.push([]); for (let j = 0; j <= nv; j++) P[i]!.push(f(i / nu, j / nv)); }
    for (let i = 0; i <= nu; i++) { Nn.push([]); for (let j = 0; j <= nv; j++) { const a = P[Math.max(0, i - 1)]![j]!, q = P[Math.min(nu, i + 1)]![j]!, g = P[i]![Math.max(0, j - 1)]!, h = P[i]![Math.min(nv, j + 1)]!, e = [q[0] - a[0], q[1] - a[1], q[2] - a[2]], w = [h[0] - g[0], h[1] - g[1], h[2] - g[2]], p = P[i]![j]!; let n: P3 = [e[1]! * w[2]! - e[2]! * w[1]!, e[2]! * w[0]! - e[0]! * w[2]!, e[0]! * w[1]! - e[1]! * w[0]!]; const l = Math.hypot(...n); if (l < 1e-9) n = [Math.sign(p[0]) * 0.7, Math.sign(p[1]) * 0.7, 0.3]; else n = [n[0] / l, n[1] / l, n[2] / l]; if (n[0] * p[0] * 0.45 + n[1] * p[1] + n[2] * (p[2] - 0.45) < 0) n = [-n[0], -n[1], -n[2]]; Nn[i]!.push(n); } }
    const T = (A: P3, B: P3, C: P3, na: P3, nb: P3, nc: P3) => { const e = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], g = [e[1]! * w[2]! - e[2]! * w[1]!, e[2]! * w[0]! - e[0]! * w[2]!, e[0]! * w[1]! - e[1]! * w[0]!], z0: [number, number] = [0, 0], flip = g[0]! * (na[0] + nb[0] + nc[0]) + g[1]! * (na[1] + nb[1] + nc[1]) + g[2]! * (na[2] + nb[2] + nc[2]) > 0; // układ (f, r, h) jest lewoskrętny
      if (flip) b.tri(mat, W(A), W(C), W(B), z0, z0, z0, col, [D(na), D(nc), D(nb)]); else b.tri(mat, W(A), W(B), W(C), z0, z0, z0, col, [D(na), D(nb), D(nc)]); };
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { T(P[i]![j]!, P[i + 1]![j]!, P[i + 1]![j + 1]!, Nn[i]![j]!, Nn[i + 1]![j]!, Nn[i + 1]![j + 1]!); T(P[i]![j]!, P[i + 1]![j + 1]!, P[i]![j + 1]!, Nn[i]![j]!, Nn[i + 1]![j + 1]!, Nn[i]![j + 1]!); }
  };
  const cf = 0.62, cr = van ? 0.22 : 0.42, f1 = F - cf, r1 = -F + cr;
  /** Obrys: 0–1 przedni róg, 1–2 bok, 2–3 tylny róg. */
  const plan = (t: number): [number, number, number, number] => { // f, r, waga przodu, waga tyłu
    if (t < 1) { const a = (cl(t) * Math.PI) / 2, e = 0.68; return [f1 + cf * Math.cos(a) ** e, hw * Math.sin(a) ** e, Math.cos(a) ** 0.8, 0]; }
    if (t <= 2) return [mix(f1, r1, t - 1), hw, 0, 0]; const a = ((3 - t) * Math.PI) / 2, e = 0.52; return [r1 - cr * Math.max(0, Math.cos(a)) ** e, hw * Math.max(0, Math.sin(a)) ** e, 0, Math.max(0, Math.cos(a)) ** 0.8];
  };
  const S = (f: number) => 1 + (f1 - f) / (f1 - r1), top = (f: number) => { const t = cl((F - f) / c.ws); return mix(c.nose, c.belt, sm(t * 0.92 + 0.04) * 0.6 + t * 0.4) - (f < -F + 0.12 ? 0.02 : 0); };
  const body = (t: number, h: number, o = 0): P3 => { const [f, r, wf, wr] = plan(t), tuck = 0.06 * sm((0.42 - h) / 0.25) + 0.05 * sm((h - c.belt + 0.2) / 0.22) - 0.012 * Math.exp(-(((h - c.belt + 0.2) / 0.05) ** 2)), q = (hw - tuck + o) / hw; return [f * (1 + (o * (wf + wr)) / F) + wf * (h > 0.5 ? -(h - 0.5) * 0.42 : -(0.5 - h) * 0.12) - wr * (h > 0.55 ? -(h - 0.55) * (van ? 0.02 : 0.16) : -(0.55 - h) * 0.14), r * q, h]; };
  const low = (f: number) => { let m = c.sill; for (const w of wheels) { const d = Math.abs(f - w); if (d < ra) m = Math.max(m, c.wr + Math.sqrt(ra * ra - d * d)); } return m; };
  // Podział wzdłuż boku zagęszczony w nadkolach.
  const st: number[] = []; for (let i = 0; i <= 9; i++) st.push(i / 9); for (const w of wheels) for (let i = 0; i <= 12; i++) st.push(S(w + ra * 0.999 * Math.cos((i / 12) * Math.PI))); for (let i = 1; i < 8; i++) st.push(1 + i / 8); for (let i = 0; i <= 7; i++) st.push(2 + i / 7);
  const ss = [...new Set(st.map((q) => +q.toFixed(4)))].sort((p, q) => p - q), at = (u: number) => ss[Math.round(u * (ss.length - 1))]!;
  for (const m of [1, -1]) {
    const M = (p: P3): P3 => [p[0], p[1] * m, p[2]]; grid('lakier', color, ss.length - 1, 7, (u, v) => { const t = at(u), f = plan(t)[0], lo = low(f); return M(body(t, mix(lo, top(f), v))); });
    const patch = (mat: string, col: string, t0: number, t1: number, h0: number | ((t: number) => number), h1: number | ((t: number) => number), o: number, nu = 6, nv = 1) => grid(mat, col, nu, nv, (u, v) => { const t = mix(t0, t1, u); return M(body(t, mix(typeof h0 === 'number' ? h0 : h0(t), typeof h1 === 'number' ? h1 : h1(t), v), o)); });
    const blk = '#1b1d1f', clad = type === 'suv' ? 0.17 : 0.07;
    // Progi, nadkola, listwy, szczeliny drzwi.
    patch('plastik', blk, S(wheels[0]! - ra - 0.01), S(wheels[1]! + ra + 0.01), c.sill - 0.03, c.sill + clad, 0.012, 6); patch('plastik', blk, 0, 0.62, c.sill - 0.02, 0.32, 0.012, 7); patch('plastik', blk, 2.4, 3, c.sill - 0.02, van ? 0.42 : 0.37, 0.014, 6);
    for (const w of wheels) { const n = 12; for (let i = 0; i < n; i++) { const e = (j: number, r: number, o: number): V3 => { const a = (j / n) * Math.PI, f = w + r * Math.cos(a), h = Math.max(c.sill, c.wr + r * Math.sin(a)), p = body(S(f), h, o); return W([p[0], p[1] * m, h]); }, A = e(i, ra, 0.004), B = e(i + 1, ra, 0.004), C = e(i + 1, ra, -0.3), G = e(i, ra, -0.3); if (m < 0) b.quad('guma', A, G, C, B, '#0b0b0c'); else b.quad('guma', A, B, C, G, '#0b0b0c'); if (type === 'suv' || van) { const a1 = e(i, ra + 0.05, 0.008), b1 = e(i + 1, ra + 0.05, 0.008); if (m < 0) b.quad('plastik', a1, A, B, b1, blk); else b.quad('plastik', A, a1, b1, B, blk); } } const q = body(S(w), c.wr), inner = q[1] - 0.29, d = 0.34; const Q = ([[w + d, c.sill], [w - d, c.sill], [w - d, c.wr + d], [w + d, c.wr + d]] as [number, number][]).map(([f, h]) => W([f, inner * m, h])) as [V3, V3, V3, V3]; if (m < 0) b.quad('guma', Q[0], Q[1], Q[2], Q[3], '#070707'); else b.quad('guma', Q[1], Q[0], Q[3], Q[2], '#070707'); }
    const seam = (f: number, h0: number) => patch('plastik', '#0d0e0f', S(f), S(f - 0.011), h0, top(f) - 0.01, 0.003, 1, 5), fB = van ? F - 2.15 : F - mix(c.ws, c.rb, 0.49), fA = F - c.ws - (van ? 0.42 : 0.12), fC = wheels[1]! + (van ? -0.6 : 0.33); seam(fA, c.sill + clad); seam(fB, c.sill + clad); if (!van) seam(fC, Math.max(c.sill + clad, 0.62));
    for (const f of van ? [fB + 0.22] : [fB + 0.2, fC + 0.2]) { const h = W(M(body(S(f), c.belt - 0.13, 0.012))); b.box('lakier', h[0], h[1], h[2], 0.03, 0.03, 0.19, -heading, color); patch('plastik', '#141516', S(f + 0.1), S(f - 0.06), c.belt - 0.15, c.belt - 0.09, 0.002, 1); }
    // Lampy zachodzące na błotnik.
    const nh = c.nose; patch('plastik', '#15171a', 0.3, 0.86, nh - 0.2, (t) => nh - 0.055 + 0.05 * (t - 0.3), 0.004, 6); patch('reflektor', '#eef4f7', 0.36, 0.8, nh - 0.175, (t) => nh - 0.075 + 0.045 * (t - 0.3), 0.009, 6); patch('plastik', '#101113', 0.3, 0.52, 0.36, 0.45, 0.006, 3); patch('reflektor', '#dfe6ea', 0.36, 0.47, 0.375, 0.435, 0.011, 2);
    patch('swiatlo', '#8e0f0e', van ? 2.62 : 2.32, van ? 2.78 : 2.72, c.belt - (van ? 0.35 : 0.23), c.belt - (van ? -0.05 : 0.07), 0.006, 5); if (!van) patch('swiatlo', '#d9d4cf', 2.52, 2.7, c.belt - 0.19, c.belt - 0.145, 0.01, 2);
    // Lusterko.
    const mf = F - c.ws - 0.2, e0 = body(S(mf), c.belt), mr = e0[1]; b.tube('plastik', W([mf, (mr - 0.03) * m, c.belt + 0.03]), W([mf, (mr + 0.1) * m, c.belt + 0.08]), 0.022, 0.022, 6, blk); b.tube('lakier', W([mf + 0.05, (mr + 0.15) * m, c.belt + 0.11]), W([mf - 0.01, (mr + 0.15) * m, c.belt + 0.11]), 0.05, 0.088, 12, color); b.tube('plastik', W([mf - 0.01, (mr + 0.15) * m, c.belt + 0.11]), W([mf - 0.03, (mr + 0.15) * m, c.belt + 0.11]), 0.088, 0.08, 12, '#23272a');
    // Kabina: boki i szyby boczne.
    const g0 = F - c.ws, g1 = F - c.rf, g2 = F - c.rr, g3 = F - c.rb, wt = hw - 0.05 - c.lean, side = (u: number, v: number, o = 0): P3 => { const f = mix(mix(g0, g3, u), mix(g1, g2, u), v), w = Math.min(hw - 0.045, body(S(Math.min(f1, Math.max(r1, f))), c.belt)[1]) - (van && f < r1 ? 0.02 : 0); return [f, (mix(w, wt, v ** 1.25) + 0.02 * Math.sin(v * Math.PI) + o) * m, mix(top(mix(g0, g3, u)) - 0.015, c.H - 0.075 - 0.05 * (2 * u - 0.75) ** 2, v)]; };
    grid('lakier', color, 12, 5, (u, v) => side(u, v)); const w0 = c.win[0]![0], w1 = c.win.at(-1)![1]; grid('plastik', '#0f1113', 10, 4, (u, v) => side(mix(w0 - 0.025, w1 + 0.02, u), mix(0.03, 0.9, v), 0.004)); for (const [p, q] of c.win) grid('autoszyba', '#ffffff', 5, 4, (u, v) => side(mix(p, q, u), mix(0.085, 0.85, v), 0.008));
  }
  // Maska, dach, szyby czołowa i tylna.
  const strip = (mat: string, col: string, t0: number, t1: number, n: number, crown: number, d = 0, half = 1) => grid(mat, col, n, 8, (u, v) => { const t = mix(t0, t1, u), f = plan(t)[0], e = body(t, top(f)), q = (v * 2 - 1) * half; return [e[0], e[1] * q, e[2] + crown * (1 - q * q) * sm(e[1] / hw + 0.15) + d]; });
  strip('lakier', color, 0, S(F - c.ws - 0.03), 11, 0.055); strip('lakier', color, S(Math.max(r1, F - c.rb + 0.05)), 3, 5, 0.015);
  const g0 = F - c.ws, g1 = F - c.rf, g2 = F - c.rr, g3 = F - c.rb, wt = hw - 0.05 - c.lean, wb = (f: number) => body(S(Math.min(f1, Math.max(r1, f))), c.belt)[1] - 0.005, zf = c.H - 0.075 - 0.05 * 0.5625, zr = c.H - 0.075 - 0.05 * 1.5625;
  const glassy = (a: number, q: number, wa: number, za: number, zq: number, bulge: number, sg: number) => { const f = (u: number, v: number, o: number): P3 => { const w = mix(wa, wt, u ** 1.25), r = v * 2 - 1, B = 1 - r * r; return [mix(a, q, u) + sg * (bulge * B + o * 0.7), r * w, mix(za, zq, u) + (0.05 * u + 0.03 * (1 - u)) * B + o * 0.7]; }; grid('lakier', color, 6, 10, (u, v) => f(u, v, 0)); grid('plastik', '#0d0f10', 6, 10, (u, v) => f(mix(0.02, 0.96, u), mix(0.045, 0.955, v), 0.004)); grid('autoszyba', '#ffffff', 6, 10, (u, v) => f(mix(sg > 0 ? 0.05 : 0.1, 0.92, u), mix(0.065, 0.935, v), 0.009)); };
  glassy(g0, g1, wb(g0), top(g0) - 0.015, zf, 0.1, 1); if (van) grid('lakier', color, 3, 8, (u, v) => [mix(g3, g2, u), (v * 2 - 1) * mix(wb(g3) - 0.02, wt, u ** 1.25), mix(top(g3) - 0.015, zr, u) + 0.05 * u * (1 - (v * 2 - 1) ** 2)]); else glassy(g3, g2, wb(g3), top(g3) - 0.015, zr, 0.05, -1);
  grid('lakier', color, 8, 10, (u, v) => { const r = v * 2 - 1; return [mix(g1, g2, u) + (1 - u) * 0.1 * (1 - r * r) - (van ? 0 : u * 0.05 * (1 - r * r)), r * wt, c.H - 0.075 - 0.05 * (2 * u - 0.75) ** 2 + 0.05 * (1 - r * r) + 0.02 * (1 - r ** 6)]; });
  if (type === 'suv' || type === 'kombi') for (const m of [1, -1]) b.tube('metal', W([g1 - 0.25, (wt - 0.05) * m, c.H - 0.02]), W([g2 + 0.2, (wt - 0.05) * m, c.H - 0.05]), 0.016, 0.016, 6, '#3a3d3f');
  // Spód, wlot, tablice bez numerów.
  b.quad('guma', W([F - 0.3, -hw + 0.12, c.sill]), W([-F + 0.2, -hw + 0.12, c.sill]), W([-F + 0.2, hw - 0.12, c.sill]), W([F - 0.3, hw - 0.12, c.sill]), '#0c0c0c'); b.quad('guma', W([F - 0.3, hw - 0.12, c.sill]), W([-F + 0.2, hw - 0.12, c.sill]), W([-F + 0.2, -hw + 0.12, c.sill]), W([F - 0.3, -hw + 0.12, c.sill]), '#0c0c0c');
  const face = (mat: string, col: string, t0: number, t1: number, w: number, h0: number, h1: number, o: number, n = 6) => grid(mat, col, n, 1, (u, v) => { const r = mix(-w, w, u), t = mix(t0, t1, Math.abs(r) / w), h = mix(h0, h1, v), p = body(t, h, o); return [p[0], p[1] * Math.sign(r || 1), h]; });
  face('plastik', '#121315', 0, 0.27, 1, c.nose - 0.18, c.nose - 0.085, 0.006, 8); face('plastik', '#121315', 0, 0.26, 1, 0.33, 0.47, 0.006, 8); face('metal', '#aeb3b5', 0, 0.26, 1, c.nose - 0.14, c.nose - 0.125, 0.011, 8);
  const plate = (sg: number, h: number) => { const p = body(sg > 0 ? 0 : 3, h, 0.03)[0], q = body(sg > 0 ? 0 : 3, h + 0.11, 0.03)[0], w = 0.26 * sg; const A = W([p, w, h]), B = W([p, -w, h]), C = W([q, -w, h + 0.11]), G = W([q, w, h + 0.11]); b.quad('plastik', B, A, G, C, '#eceded'); b.quad('plastik', A, B, C, G, '#eceded'); }; plate(1, 0.42); plate(-1, van ? 0.62 : 0.58);
  // Koła: opona, ciemne wnętrze, felga z pięcioma podwójnymi ramionami.
  const seed = Math.floor(Math.abs(x * 13.7 + z * 7.3)) % 2, rim = seed ? '#b9bdc0' : '#8b9094';
  for (const m of [1, -1]) for (const w of wheels) {
    const R0 = hw - 0.045, q = (r: number, a: number, d: number): V3 => W([w + Math.cos(a) * r, (R0 + d) * m, c.wr + Math.sin(a) * r]), Q = (mat: string, A: V3, B: V3, C: V3, G: V3, col: string) => (m < 0 ? b.quad(mat, B, A, G, C, col) : b.quad(mat, A, B, C, G, col)), n = 24;
    b.tube('guma', W([w, (R0 - 0.2) * m, c.wr]), W([w, R0 * m, c.wr]), c.wr, c.wr * 0.985, n, '#191a1b');
    for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, e = ((i + 1) / n) * 6.2832; Q('guma', q(c.wr * 0.72, a, 0.004), q(c.wr * 0.985, a, 0.001), q(c.wr * 0.985, e, 0.001), q(c.wr * 0.72, e, 0.004), '#1e1f20'); Q('metal', q(c.wr * 0.655, a, 0.006), q(c.wr * 0.73, a, 0.01), q(c.wr * 0.73, e, 0.01), q(c.wr * 0.655, e, 0.006), rim); Q('guma', q(0.001, a, 0.002), q(c.wr * 0.66, a, 0.002), q(c.wr * 0.66, e, 0.002), q(0.001, e, 0.002), '#060606'); }
    for (let i = 0; i < 5; i++) for (const o of seed ? [-0.15, 0.15] : [0]) { const a = (i / 5) * 6.2832 + 0.3, wd = seed ? 0.05 : 0.15; Q('metal', q(c.wr * 0.12, a + o * 2.2 - wd * 2.4, 0.016), q(c.wr * 0.68, a + o - wd, 0.011), q(c.wr * 0.68, a + o + wd, 0.011), q(c.wr * 0.12, a + o * 2.2 + wd * 2.4, 0.016), rim); }
    for (let i = 0; i < 10; i++) Q('metal', q(0.001, (i / 10) * 6.2832, 0.02), q(c.wr * 0.19, (i / 10) * 6.2832, 0.017), q(c.wr * 0.19, ((i + 1) / 10) * 6.2832, 0.017), q(0.001, ((i + 1) / 10) * 6.2832, 0.02), '#7d8285');
  }
}
export function buildCars(d: Pick<Detale, 'auta'>, b: MeshBuilder, H: HeightFn, at: (x: number, y: number) => number, col: Colliders) {
  for (const a of d.auta) {
    const h = (a.kat * Math.PI) / 180, c = CAR[a.typ ?? 'hatch'], fx = Math.sin(h), fy = Math.cos(h), rx = fy, ry = -fx, z0 = H(a.p[0], a.p[1]) + at(a.p[0], a.p[1]);
    b.at(a.p[0], -a.p[1]); buildCar(b, a.typ ?? 'hatch', a.p[0], z0, -a.p[1], h, a.kolor, (H(a.p[0] + fx, a.p[1] + fy) - H(a.p[0] - fx, a.p[1] - fy)) / 2);
    const P = (f: number, r: number): Pt => [a.p[0] + fx * f + rx * r, a.p[1] + fy * f + ry * r], l = c.L / 2, w = c.W / 2; col.poly([P(l, w), P(l, -w), P(-l, -w), P(-l, w), P(l, w)]);
  }
}
