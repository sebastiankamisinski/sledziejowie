import * as THREE from 'three';
import type { Atlas } from '../core/atlas';
import type { MeshBuilder, V3 } from '../core/mesh';
import type { Pt } from '../osm/projection';
import type { Colliders } from './collide';
import type { Detale, Grupa } from './detale';
import type { HeightFn } from './terrain';

type State = 'zielone' | 'zolte' | 'czerwone' | 'czerwono-zolte';
/** Program sygnalizacji: 58 s, grupy A i B na przemian, z żółtym, czerwono-żółtym i czerwonym dla wszystkich. */
export const CYCLE = 58;
export function signal(g: Grupa, t: number): State {
  const q = (((t + (g === 'A' ? 0 : CYCLE / 2)) % CYCLE) + CYCLE) % CYCLE;
  return q < 21 ? 'zielone' : q < 24 ? 'zolte' : q < CYCLE - 1 ? 'czerwone' : 'czerwono-zolte';
}
/** Piesi: zielone razem z ruchem równoległym, ostatnie 4 s miga. */
export function walkSignal(g: Grupa, t: number): 'zielone' | 'czerwone' | 'ciemne' {
  const q = (((t + (g === 'A' ? 0 : CYCLE / 2)) % CYCLE) + CYCLE) % CYCLE;
  return q < 14 ? 'zielone' : q < 18 ? (q % 1 < 0.5 ? 'zielone' : 'ciemne') : 'czerwone';
}
export interface Frame { c: V3; n: V3; r: V3 }
/** Układ „twarzą w kierunku patrzy”: n do patrzącego, r w jego prawo. */
export const facing = (c: V3, deg: number): Frame => { const a = (deg * Math.PI) / 180, n: V3 = [Math.sin(a), 0, -Math.cos(a)]; return { c, n, r: [n[2], 0, -n[0]] }; };
const at = (f: Frame, x: number, y: number, z: number): V3 => [f.c[0] + f.r[0] * x + f.n[0] * z, f.c[1] + y, f.c[2] + f.r[2] * x + f.n[2] * z];
const box = (b: MeshBuilder, m: string, f: Frame, x: number, y: number, z: number, w: number, h: number, d: number, col: string) => { const p = at(f, x, y, z); b.box(m, p[0], p[1], p[2], w, h, d, Math.atan2(f.n[0], f.n[2]), col, true); };

/** Znaki rysowane tutaj; pozostałe obsługuje props.ts. */
export const OWN = /^(E-17a|B-|F-14|zwolnij|D-18)/;

/** Wiata przystankowa: rama, szyby, dach, ławka, rozkład. */
export function buildShelter(b: MeshBuilder, V: (p: Pt, h: number) => V3, atlas: Atlas, col: Colliders, w: { p: Pt; kat: number; dl: number }) {
    const f = facing(V(w.p, 0), w.kat), C = '#2f5a45', L = w.dl / 2, D = 0.7; for (const x of [-L, 0, L]) b.tube('metal', at(f, x, 0, -D), at(f, x, 2.35, -D), 0.035, 0.035, 8, C); for (const x of [-L, L]) b.tube('metal', at(f, x, 0, D * 0.6), at(f, x, 2.45, D * 0.6), 0.035, 0.035, 8, C);
    box(b, 'blacha', f, 0, 2.4, 0.05, w.dl + 0.35, 0.07, 1.75, '#6d8579'); box(b, 'metal', f, 0, 2.3, 0.88, w.dl + 0.35, 0.16, 0.05, C);
    for (const [x0, x1] of [[-L, 0], [0, L]] as const) for (const s of [1, -1]) { const P = [at(f, x0 + 0.05, 0.25, -D), at(f, x1 - 0.05, 0.25, -D), at(f, x1 - 0.05, 2.2, -D), at(f, x0 + 0.05, 2.2, -D)] as const; if (s > 0) b.quad('przezr', P[0], P[1], P[2], P[3], '#b9d3c8'); else b.quad('przezr', P[1], P[0], P[3], P[2], '#b9d3c8'); }
    for (const x of [-L, L]) { const P = [at(f, x, 0.25, -D), at(f, x, 0.25, D * 0.55), at(f, x, 2.2, D * 0.55), at(f, x, 2.2, -D)] as const; b.quad('przezr', P[0], P[1], P[2], P[3], '#b9d3c8'); b.quad('przezr', P[1], P[0], P[3], P[2], '#b9d3c8'); }
    for (const z of [-0.42, -0.28, -0.14]) box(b, 'drewnoL', f, 0, 0.45, z, w.dl - 0.5, 0.035, 0.11, '#9a6a42'); for (const x of [-L * 0.6, L * 0.6]) box(b, 'metal', f, x, 0, -0.28, 0.05, 0.45, 0.36, C);
    const t = atlas.text('Rozkład jazdy', { bg: '#f4f3ec', fg: '#1d2a33', px: 30, pad: 70 }); atlas.panel(b, t.uv, at(f, L * 0.55, 1.5, -D + 0.03), f.r, 0.7, 0.7 / t.ratio); col.line([[w.p[0] + f.r[0] * L - f.n[0] * D, w.p[1] - f.r[2] * L + f.n[2] * D], [w.p[0] - f.r[0] * L - f.n[0] * D, w.p[1] + f.r[2] * L + f.n[2] * D]], 0.1);
}

export function buildJunction(d: Detale, b: MeshBuilder, H: HeightFn, h0: (x: number, y: number) => number, atlas: Atlas, col: Colliders, group: THREE.Group) {
  const V = (p: Pt, h: number): V3 => [p[0], H(p[0], p[1]) + h0(p[0], p[1]) + h, -p[1]], POLE = '#3b564d', S = d.sygnalizacja;
  const on = new Map<string, number[]>(), glow: Record<string, string> = { czerwone: '#ff2a16', zolte: '#ffae14', zielone: '#1dff9a' };
  const lens = (f: Frame, y: number, z: number, r: number, color: string, key: string) => {
    const c = at(f, 0, y, z), o = on.get(key) ?? []; on.set(key, o);
    b.tube('swiatlo', c, at(f, 0, y, z + 0.012), r, r, 20, color === 'czerwone' ? '#3a0a08' : color === 'zolte' ? '#3a2605' : '#062a1c');
    for (let i = 0; i < 18; i++) { const a0 = (i / 18) * 6.2832, a1 = ((i + 1) / 18) * 6.2832, k = r * 0.95; o.push(...at(f, 0, y, z + 0.016), ...at(f, Math.cos(a0) * k, y + Math.sin(a0) * k, z + 0.016), ...at(f, Math.cos(a1) * k, y + Math.sin(a1) * k, z + 0.016)); }
    // Daszek nad soczewką.
    for (let i = 0; i < 9; i++) { const q = (k: number, dz: number): V3 => { const a = -0.25 + (k / 9) * (Math.PI + 0.5); return at(f, Math.cos(a) * (r + 0.012), y + Math.sin(a) * (r + 0.012), z + dz * (0.35 + 0.65 * Math.max(0, Math.sin(a)))); }; const A = q(i, 0), B = q(i + 1, 0), C = q(i + 1, 0.24), D = q(i, 0.24); b.quad('plastik', A, B, C, D, '#17191a'); b.quad('plastik', B, A, D, C, '#0c0d0e'); }
  };
  const carHead = (f: Frame, g: Grupa, board: boolean) => {
    box(b, 'plastik', f, 0, -0.5, 0, 0.34, 1.0, 0.2, '#15181a');
    if (board) { box(b, 'plastik', f, 0, -0.62, -0.05, 0.62, 1.24, 0.03, '#f2f2ee'); box(b, 'plastik', f, 0, -0.58, -0.03, 0.54, 1.16, 0.03, '#101213'); }
    (['czerwone', 'zolte', 'zielone'] as const).forEach((c, i) => lens(f, 0.33 - i * 0.33, 0.1, 0.135, c, `${g}|${c}`));
  };
  const walkHead = (f: Frame, g: Grupa) => { box(b, 'plastik', f, 0, -0.33, 0, 0.28, 0.66, 0.18, '#15181a'); lens(f, 0.16, 0.09, 0.095, 'czerwone', `p${g}|czerwone`); lens(f, -0.15, 0.09, 0.095, 'zielone', `p${g}|zielone`); };
  const plate = (p: Pt, kod: string, deg: number, y: number, two = false): number => {
    const s = atlas.sign(kod); if (!s) throw new Error(`Nieznany znak ${kod}`);
    for (const sg of two ? [1, -1] : [1]) { const f = facing(V(p, 0), deg + (sg < 0 ? 180 : 0)); atlas.panel(b, s.uv, at(f, 0, y, 0.09), f.r, s.w, s.h); if (!two) { const g = facing(V(p, 0), deg + 180), m = s.h / 2 - 0.03, w = s.w / 2 - 0.03; b.quad('metal', at(g, -w, y - m, -0.085), at(g, w, y - m, -0.085), at(g, w, y + m, -0.085), at(g, -w, y + m, -0.085), '#8d9193'); } }
    return s.h;
  };

  // Bramownica: dwa gięte słupy i belka po przekątnej skrzyżowania.
  { const { a, b: e, h, glowice } = S.brama, A = V(a, 0), B = V(e, 0), top = (A[1] + B[1]) / 2 + h, R = 2.3, L = Math.hypot(B[0] - A[0], B[2] - A[2]), u: V3 = [(B[0] - A[0]) / L, 0, (B[2] - A[2]) / L];
    const pts: V3[] = [[A[0], A[1] - 0.2, A[2]]]; for (let i = 0; i <= 10; i++) { const q = (i / 10) * Math.PI / 2; pts.push([A[0] + u[0] * R * (1 - Math.cos(q)), top - R + R * Math.sin(q), A[2] + u[2] * R * (1 - Math.cos(q))]); } for (let i = 10; i >= 0; i--) { const q = (i / 10) * Math.PI / 2; pts.push([B[0] - u[0] * R * (1 - Math.cos(q)), top - R + R * Math.sin(q), B[2] - u[2] * R * (1 - Math.cos(q))]); } pts.push([B[0], B[1] - 0.2, B[2]]);
    for (let i = 1; i < pts.length; i++) b.tube('metal', pts[i - 1]!, pts[i]!, 0.115, 0.115, 12, POLE, false);
    for (const p of [a, e]) { const v = V(p, 0); b.tube('metal', v, [v[0], v[1] + 0.9, v[2]], 0.15, 0.15, 12, POLE); b.box('metal', v[0], v[1], v[2], 0.42, 0.03, 0.42, 0, '#4b5f58'); col.circle(p, 0.2); }
    for (const g of glowice) { const c: V3 = [A[0] + u[0] * L * g.t, top - 0.12, A[2] + u[2] * L * g.t], f = facing(c, g.patrzy); carHead({ ...f, c: at(f, 0, 0, 0.24) }, g.grupa, true); b.tube('metal', c, at(f, 0, 0, 0.16), 0.035, 0.035, 8, POLE); }
    for (const t of [0.42, 0.53, 0.66]) { const c: V3 = [A[0] + u[0] * L * t, top + 0.1, A[2] + u[2] * L * t]; b.tube('metal', c, [c[0], c[1] + 0.22, c[2]], 0.02, 0.02, 6, '#c9cccd'); b.box('plastik', c[0], c[1] + 0.2, c[2], 0.12, 0.11, 0.34, t * 9, '#e2e4e3'); }
  }
  for (const m of S.maszty) {
    const base = V(m.p, 0); col.circle(m.p, 0.1); let top = 2.3; const F = (y: number, deg: number, z: number) => { const f = facing([base[0], base[1] + y, base[2]], deg); return { ...f, c: at(f, 0, 0, z) }; };
    if (m.piesi) walkHead(F(2.45, m.piesi.patrzy, 0.2), m.piesi.grupa);
    if (m.auto?.ramie) { const f = facing([base[0], base[1] + 5.9, base[2]], m.auto.patrzy), e = at(f, m.auto.ramie, 0, 0); b.tube('metal', [base[0], base[1] + 3, base[2]], [base[0], base[1] + 6, base[2]], 0.08, 0.07, 12, POLE); b.tube('metal', at(f, 0, 0, 0), e, 0.06, 0.045, 10, POLE); carHead({ ...f, c: at(f, m.auto.ramie, -0.15, 0.2) }, m.auto.grupa, true); }
    if (m.auto) { carHead(F(3.05, m.auto.patrzy, 0.2), m.auto.grupa, false); top = 3.55; } else top = 2.85;
    for (const z of m.znaki ?? []) { const s = atlas.sign(z.kod)!; plate(m.p, z.kod, z.patrzy, top + s.h / 2 + 0.05, z.kod === 'D-6'); top += s.h + 0.04; }
    b.tube('metal', [base[0], base[1] - 0.1, base[2]], [base[0], base[1] + top + 0.05, base[2]], 0.055, 0.05, 12, POLE); box(b, 'plastik', facing(base, m.auto?.patrzy ?? 0), 0, 1.05, 0.08, 0.1, 0.16, 0.07, '#d8b21c');
  }

  for (const z of d.znaki) if (OWN.test(z.kod)) {
    const s = atlas.sign(z.kod)!, two = s.w > 0.85, f = facing(V(z.p, 0), z.patrzy), y = s.w > 1.5 ? 2.55 : 2.2 + s.h / 2; plate(z.p, z.kod, z.patrzy, y);
    for (const x of two ? [-s.w * 0.3, s.w * 0.3] : [0]) { b.tube('metal', at(f, x, -0.1, 0), at(f, x, y + s.h / 2, 0), 0.032, 0.032, 10, '#a5a8a9'); const p = at(f, x, 0, 0); col.circle([p[0], -p[2]], 0.05); }
  }

  // Kapliczka z klinkieru: cokół, wnęka z figurą, daszek i krzyż.
  { const f = facing(V(d.kapliczka, 0), 205), C = '#96523c'; col.circle(d.kapliczka, 0.75);
    box(b, 'beton', f, 0, -0.2, 0, 1.7, 0.36, 1.6, '#b7b2a6'); box(b, 'klinkier', f, 0, 0.16, 0, 1.24, 0.75, 1.1, C); box(b, 'beton', f, 0, 0.91, 0, 1.32, 0.06, 1.18, '#c7c1b3');
    for (const s of [-1, 1]) box(b, 'klinkier', f, s * 0.42, 0.97, 0, 0.2, 1.62, 0.94, C); box(b, 'klinkier', f, 0, 0.97, -0.36, 0.7, 1.62, 0.2, C); box(b, 'klinkier', f, 0, 2.35, 0.1, 0.7, 0.24, 0.72, C); box(b, 'tynk', f, 0, 0.97, -0.24, 0.64, 1.4, 0.04, '#b9d2dd');
    b.tube('tynk', at(f, 0, 1.0, 0.05), at(f, 0, 1.72, 0.03), 0.15, 0.085, 14, '#eef0ee'); b.tube('tynk', at(f, 0, 1.72, 0.03), at(f, 0, 1.92, 0.03), 0.08, 0.05, 12, '#f3ece2'); b.tube('tynk', at(f, 0, 1.55, 0.02), at(f, 0, 1.9, -0.02), 0.13, 0.085, 14, '#7fa9c4');
    const w = 0.72, e = 0.62, y0 = 2.59, y1 = 3.2, L = [at(f, -w, y0, e), at(f, 0, y1, e), at(f, 0, y1, -e), at(f, -w, y0, -e)] as const, Rr = [at(f, w, y0, e), at(f, 0, y1, e), at(f, 0, y1, -e), at(f, w, y0, -e)] as const;
    b.quad('dachowka', L[3], L[0], L[1], L[2], '#8a3324'); b.quad('dachowka', Rr[0], Rr[3], Rr[2], Rr[1], '#8a3324'); b.tri('klinkier', at(f, -0.6, y0, 0.5), at(f, 0.6, y0, 0.5), at(f, 0, y1 - 0.06, 0.5), [0, 0], [1.2, 0], [0.6, 0.5], C); b.tri('klinkier', at(f, 0.6, y0, -0.5), at(f, -0.6, y0, -0.5), at(f, 0, y1 - 0.06, -0.5), [0, 0], [1.2, 0], [0.6, 0.5], C); b.quad('beton', L[0], Rr[0], Rr[3], L[3], '#9d5a48');
    b.tube('metal', at(f, 0, y1, 0.3), at(f, 0, y1 + 0.62, 0.3), 0.018, 0.018, 7, '#26282a'); b.tube('metal', at(f, -0.17, y1 + 0.42, 0.3), at(f, 0.17, y1 + 0.42, 0.3), 0.016, 0.016, 7, '#26282a'); }

  for (const w of d.wiaty) buildShelter(b, V, atlas, col, w);
  for (const w of d.banery) {
    const A = V(w.a, w.h0), B = V(w.b, w.h0), L = Math.hypot(B[0] - A[0], B[2] - A[2]), r: V3 = [(B[0] - A[0]) / L, 0, (B[2] - A[2]) / L], n: V3 = [-r[2], 0, r[0]], hh = w.h1 - w.h0, c: V3 = [(A[0] + B[0]) / 2 + n[0] * 0.24, (A[1] + B[1]) / 2 + hh / 2, (A[2] + B[2]) / 2 + n[2] * 0.24];
    atlas.panel(b, atlas.banner(w.t, w.bg, w.fg, L / hh), c, r, L, hh); const q = (k: number, y: number): V3 => [c[0] + r[0] * L * k - n[0] * 0.012, c[1] + hh * y, c[2] + r[2] * L * k - n[2] * 0.012]; b.quad('plastik', q(0.5, -0.5), q(-0.5, -0.5), q(-0.5, 0.5), q(0.5, 0.5), '#b9b9b4');
    if (w.h0 > 1.5) for (const k of [-0.46, 0, 0.46]) { const e = q(k, 0.5); b.tube('metal', [e[0] - n[0] * 0.04, A[1] - w.h0 - 0.1, e[2] - n[2] * 0.04], [e[0] - n[0] * 0.04, e[1], e[2] - n[2] * 0.04], 0.03, 0.03, 8, '#6d7275'); }
  }
  for (const k of d.kontenery) {
    const f = facing(V(k.p, 0), k.kat); box(b, 'blacha', f, 0, 0.12, 0, k.dl, 2.45, 2.4, k.kolor); box(b, 'metal', f, 0, 2.57, 0, k.dl + 0.08, 0.1, 2.48, '#2a3b52'); box(b, 'metal', f, 0, 0.02, 0, k.dl + 0.04, 0.12, 2.44, '#2a3b52'); box(b, 'plastik', f, -k.dl * 0.2, 0.2, 1.19, 0.9, 2.05, 0.05, '#dfe2e2'); box(b, 'plastik', f, k.dl * 0.22, 1.0, 1.19, 1.3, 1.0, 0.05, '#e9ebea'); const P = [at(f, k.dl * 0.22 - 0.58, 1.07, 1.23), at(f, k.dl * 0.22 + 0.58, 1.07, 1.23), at(f, k.dl * 0.22 + 0.58, 1.93, 1.23), at(f, k.dl * 0.22 - 0.58, 1.93, 1.23)] as const; b.quad('szyba', P[0], P[1], P[2], P[3]);
    const c = (x: number, z: number): Pt => { const p = at(f, x, 0, z); return [p[0], -p[2]]; }, l = k.dl / 2; col.line([c(-l, 1.2), c(l, 1.2), c(l, -1.2), c(-l, -1.2), c(-l, 1.2)], 0.05);
  }

  // Świecące soczewki: osobna siatka na grupę i kolor, przełączana widocznością.
  const lamps = [...on].map(([k, p]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const c = k.split('|')[1]!, m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(glow[c]).multiplyScalar(2.4), fog: false, side: THREE.DoubleSide })); m.name = k; m.matrixAutoUpdate = false; group.add(m); return { m, g: k.replace('p', '')[0] as Grupa, ped: k[0] === 'p', c }; });
  return (t: number) => { for (const l of lamps) { const s = l.ped ? walkSignal(l.g, t) : signal(l.g, t); l.m.visible = s === l.c || (s === 'czerwono-zolte' && l.c !== 'zielone'); } };
}
