import * as THREE from 'three';
import type { Pt } from '../osm/projection';
import { inPoly, rng } from '../core/util';
import type { Colliders } from './collide';
import type { Detale } from './detale';
import type { Surfaces } from './surfaces';
import type { GrassCell } from './gen';
import { unpack, type Pack } from '../core/mesh';
import type { HeightFn } from './terrain';
import { leafCard } from './textures';

export type Species = 'lisc' | 'swierk' | 'tuja' | 'krzew' | 'bordo';
export interface Tree { x: number; y: number; h: number; r?: number; sp: Species; v: number; rot: number; tint: THREE.Color }
interface Buf { p: number[]; n: number[]; uv: number[]; c: number[] }
const geo = (b: Buf) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); return g; };
const empty = (): Buf => ({ p: [], n: [], uv: [], c: [] });

/** Dwustronna karta z liśćmi; normalna od środka korony daje miękkie, objętościowe światło. */
function card(b: Buf, c: THREE.Vector3, ax: THREE.Vector3, ay: THREE.Vector3, n: THREE.Vector3, shade: number, tip = false) {
  const P = (i: number, j: number) => c.clone().addScaledVector(ax, i).addScaledVector(ay, j), q = tip ? [P(0, -0.5), P(1, -0.5), P(1, 0.5), P(0, 0.5)] : [P(-0.5, -0.5), P(0.5, -0.5), P(0.5, 0.5), P(-0.5, 0.5)], uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
  for (const i of [0, 1, 2, 0, 2, 3]) { b.p.push(...q[i]!.toArray()); b.n.push(n.x, n.y, n.z); b.uv.push(...(uv[i] as [number, number])); b.c.push(shade, shade, shade); }
}
function limb(b: Buf, a: THREE.Vector3, z: THREE.Vector3, r0: number, r1: number, seg = 7) {
  const d = z.clone().sub(a), L = d.length(); d.normalize(); const u = new THREE.Vector3(Math.abs(d.y) > 0.9 ? 1 : 0, Math.abs(d.y) > 0.9 ? 0 : 1, 0).cross(d).normalize(), v = d.clone().cross(u), N = (i: number) => { const t = (i / seg) * 6.2832; return u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v, Math.sin(t)); };
  for (let i = 0; i < seg; i++) { const n0 = N(i), n1 = N(i + 1), A = a.clone().addScaledVector(n0, r0), B = a.clone().addScaledVector(n1, r0), C = z.clone().addScaledVector(n1, r1), D = z.clone().addScaledVector(n0, r1); for (const [p, n, s, t] of [[A, n0, i, 0], [B, n1, i + 1, 0], [C, n1, i + 1, L], [A, n0, i, 0], [C, n1, i + 1, L], [D, n0, i, L]] as [THREE.Vector3, THREE.Vector3, number, number][]) { b.p.push(p.x, p.y, p.z); b.n.push(n.x, n.y, n.z); b.uv.push(s / seg, t * 6); b.c.push(1, 1, 1); } }
}
/** Drzewo o wysokości 1; lod 0 = blisko, 2 = daleko. */
function treeGeo(sp: Species, seed: number, lod: number) {
  const r = rng(seed * 97 + sp.length), leaf = empty(), wood = empty(), V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), rnd = () => V(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
  if (sp === 'swierk') {
    if (lod < 2) limb(wood, V(0, 0, 0), V(0, 0.97, 0), 0.02, 0.003, lod ? 5 : 8);
    const tiers = [28, 24, 16][lod]!, per = [9, 6, 5][lod]!;
    for (let i = 0; i < tiers; i++) { const t = i / (tiers - 1), y = 0.1 + t * 0.86, R = 0.24 * (1 - t) ** 0.85 + 0.02; for (let k = 0; k < per; k++) { const a = (k / per) * 6.283 + i * 1.9 + r() * 0.5, out = V(Math.cos(a), -0.28 - r() * 0.22 + t * 0.35, Math.sin(a)).normalize(), side = V(-Math.sin(a), (r() - 0.5) * 0.5, Math.cos(a)).normalize(), L = R * (0.85 + r() * 0.35); const sh = 0.62 + 0.5 * t + r() * 0.2, N = V(out.x, 0.55, out.z).normalize(), dn = out.clone().cross(side).normalize(); card(leaf, V(0, y, 0), out.clone().multiplyScalar(L), side.multiplyScalar(L * [0.85, 1.05, 1.3][lod]!), N, sh, true); if (k % 2 === 0 || lod) card(leaf, V(0, y - L * 0.06, 0), out.clone().multiplyScalar(L), dn.multiplyScalar(L * 0.8), N, sh * 0.85, true); } }
    return { leaf: geo(leaf), wood: geo(wood) };
  }
  if (sp === 'tuja') {
    const n = [150, 60, 22][lod]!, s = [0.17, 0.27, 0.44][lod]!;
    for (let i = 0; i < n; i++) { const t = (i + r()) / n, a = r() * 6.283, y = 0.03 + t * 0.95, R = 0.21 * Math.min(1, (1 - t) * 2.4 + 0.12) * Math.min(1, 0.7 + t * 2), N = V(Math.cos(a), 0.25 + t * 0.5, Math.sin(a)).normalize(), side = V(-Math.sin(a), (r() - 0.5) * 0.4, Math.cos(a)), up = N.clone().cross(side).normalize().negate(); card(leaf, V(Math.cos(a) * R, y, Math.sin(a) * R), side.multiplyScalar(s), up.multiplyScalar(s * 1.1), N, 0.7 + r() * 0.4); }
    return { leaf: geo(leaf), wood: geo(wood) };
  }
  const bush = sp === 'krzew', y0 = bush ? 0.38 : 0.6, lobes: { c: THREE.Vector3; r: number }[] = [], n = bush ? 5 : 11;
  for (let i = 0; i < n; i++) { const a = i * 2.4 + r(), d = i ? 0.1 + r() * 0.13 : 0; lobes.push({ c: V(Math.cos(a) * d * (bush ? 1.8 : 1), y0 + (r() - 0.42) * (bush ? 0.3 : 0.42), Math.sin(a) * d * (bush ? 1.8 : 1)), r: (bush ? 0.26 : 0.15) + r() * 0.06 }); }
  if (lod < 2) { const fork = V((r() - 0.5) * 0.03, bush ? 0.08 : 0.3, (r() - 0.5) * 0.03); limb(wood, V(0, -0.02, 0), fork, bush ? 0.012 : 0.0165, bush ? 0.01 : 0.0125, lod ? 6 : 16); if (!bush) limb(wood, V(0, -0.02, 0), V(0, 0.035, 0), 0.025, 0.0158, lod ? 6 : 16); for (const l of lobes) { const m = fork.clone().lerp(l.c, 0.5).add(V((r() - 0.5) * 0.04, 0.01, (r() - 0.5) * 0.04)); limb(wood, fork, m, 0.0095, 0.006, lod ? 5 : 10); limb(wood, m, l.c, 0.006, 0.002, lod ? 4 : 7); } }
  const D = leafAA.dense * [1, 0.7, 0.6][lod]!, cards = Math.round([44, 34, 11][lod]! * D), size = ([0.125, 0.14, 0.23][lod]! * (bush ? 1.5 : 1)) / D ** 0.3, mid = V(0, y0 - 0.06, 0);
  for (const l of lobes) for (let i = 0; i < cards; i++) {
    const d = rnd(), p = l.c.clone().addScaledVector(d, l.r * (0.55 + 0.45 * Math.sqrt(r()))); if (p.y < 0.03) p.y = 0.03; const n1 = p.clone().sub(mid).normalize().lerp(d, 0.45).normalize(), f = rnd().lerp(d, 0.4).normalize(), ax = f.clone().cross(rnd()).normalize(), ay = f.clone().cross(ax), s = size * (0.8 + r() * 0.5), depth = p.clone().sub(mid).length() / 0.36;
    card(leaf, p, ax.multiplyScalar(s), ay.multiplyScalar(s), n1, 0.5 + 0.5 * Math.min(1, depth) + 0.12 * d.y + r() * 0.14);
  }
  return { leaf: geo(leaf), wood: geo(wood) };
}
export const wind = { value: 0 };
/** Gładkie krawędzie liści przez MSAA (tylko gdy jest włączone) i mnożnik liczby kart w koronie. */
export const leafAA = { on: false, dense: 1 };
const DROBNE = '\nfloat lH(vec2 p){p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x);} float lN(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(lH(i),lH(i+vec2(1,0)),f.x),mix(lH(i+vec2(0,1)),lH(i+1.),f.x),f.y);}';
export function leafMaterial(map: THREE.Texture, sway: number, zasieg = 0) {
  const m = new THREE.MeshStandardMaterial({ map, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.78, metalness: 0, vertexColors: true });
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = wind; const tilt = map.userData.tilt as THREE.Texture | null | undefined; if (tilt) s.uniforms.uTilt = { value: tilt };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec3 ip=instanceMatrix[3].xyz; float hs=length(instanceMatrix[1].xyz);
      #else
      vec3 ip=position*.3; float hs=1.;
      #endif
      float g=sin(uT*1.1+ip.x*.13+ip.z*.17)*.5+.5, q=position.y*hs;
      transformed.x+=(sin(uT*1.7+ip.x+q*.4)*.012*g+sin(uT*5.3+position.x*37.+position.y*29.)*.0035*g)*float(${sway.toFixed(2)})*min(1.,q*.5)*${'1.'};
      transformed.z+=(cos(uT*1.4+ip.z+q*.4)*.010*g+cos(uT*4.7+position.z*41.)*.0035*g)*float(${sway.toFixed(2)})*min(1.,q*.5);${zasieg ? `
      transformed*=smoothstep(${zasieg.toFixed(1)},${(zasieg * 0.62).toFixed(1)},distance(cameraPosition.xz,ip.xz)+fract(ip.x*7.3+ip.z*3.1)*${(zasieg * 0.2).toFixed(1)});` : ''}`);
    // Normalna karty zawsze „od korony”, bez odwracania dla tylnej strony + światło przechodzące przez liście.
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', `vec3 normal=normalize(vNormal); ${tilt ? 'normal=normalize(normal+(texture2D(uTilt,vMapUv).rgb-.5)*1.5);' : ''} vec3 nonPerturbedNormal=normal; float faceDirection=1.;`).replace('#include <common>', `#include <common>\n${tilt ? 'uniform sampler2D uTilt;' : ''}${DROBNE}`)
      .replace('#include <map_fragment>', sway !== 1 || leafAA.dense < 2 ? 'diffuseColor*=texture2D(map,vMapUv,-.6);' : `vec4 lt=texture2D(map,vMapUv,-.6); { // Gdy liście tekstury schodzą poniżej piksela, zastępują je plamki stałej wielkości na ekranie (dwie oktawy z płynnym przejściem).
      float px=max(length(dFdx(vMapUv)),length(dFdy(vMapUv))), il=smoothstep(1.3,3.2,px*${(map.image as { width: number }).width.toFixed(1)}), o=log2(.30/px), fo=floor(o), F=exp2(fo); vec2 lu=vMapUv+vColor.gr*7.; float d=mix(lN(lu*F),lN(lu*F*2.),o-fo)-.5;
      lt.a+=d*.75*il*smoothstep(.02,.35,lt.a)*(1.-.6*smoothstep(.8,1.,lt.a)); lt.rgb*=1.+d*1.15*il; } diffuseColor*=vec4(lt.rgb,clamp(lt.a,0.,1.));`).replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor*=.3; material.specularColorBlended*=.3;')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      reflectedLight.indirectDiffuse*=${sway === 0.25 ? '2.1' : '1.3'};
      #if NUM_DIR_LIGHTS > 0
      { float th=pow(max(dot(-directionalLights[0].direction,normalize(vViewPosition)),0.),3.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.05,1.1,.45)*directionalLights[0].color*th*.09*vColor.g; }
      #endif`);
  };
  m.customProgramCacheKey = () => `leaf${sway}${!!map.userData.tilt}${zasieg}`; m.alphaToCoverage = leafAA.on;
  return m;
}
export const LEAF_TINT: Record<Species, string> = { lisc: '#ffffff', swierk: '#e8f4ee', tuja: '#d9efc6', krzew: '#f2ffd6', bordo: '#ffffff' };
const BORDO = [1.0, 0.27, 0.62] as const;

/** Drzewa z pasa opisanego ręcznie (detale.json). */
export function collectTrees(det: Detale, s: Surfaces, col: Colliders): Tree[] {
  const r = rng(2024), out: Tree[] = [], add = (p: Pt, h: number, sp: Species, rad?: number) => { const k = 0.82 + r() * 0.3, t = new THREE.Color(LEAF_TINT[sp]); t.r *= k * (0.9 + r() * 0.25); t.g *= k; t.b *= k * (0.85 + r() * 0.25); if (sp === 'bordo') { t.r *= BORDO[0]; t.g *= BORDO[1]; t.b *= BORDO[2]; } out.push({ x: p[0], y: p[1], h, r: rad, sp, v: Math.floor(r() * 3), rot: r() * 6.283, tint: t }); };
  for (const t of det.drzewa) { add(t.p, t.h, t.typ, t.r); if (t.typ === 'lisc' || t.typ === 'swierk') col.circle(t.p, t.h * 0.025); }
  const fill = (poly: Pt[], gap: number, h0: number, h1: number, sp: () => Species) => { const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]); for (let x = Math.min(...xs); x < Math.max(...xs); x += gap) for (let y = Math.min(...ys); y < Math.max(...ys); y += gap) { const p: Pt = [x + (r() - 0.5) * gap * 0.9, y + (r() - 0.5) * gap * 0.9]; if (Math.hypot(p[0], p[1] - 150) > 620 || !inPoly(p[0], p[1], poly) || s.at(p[0], p[1]).kind !== 'trawa' || col.inside(p[0], p[1]) || col.hit(p[0], p[1], 2)) continue; add(p, h0 + r() * (h1 - h0), sp()); } };
  for (const p of det.lasy) { fill(p, 4.6, 9, 14, () => (r() < 0.08 ? 'swierk' : 'lisc')); fill(p, 5.5, 1.5, 3, () => 'krzew'); }
  return out;
}

/** Drzewa przysłane z workera (kolumny TREE_N) jako obiekty. */
export function treesFrom(a: Float32Array): Tree[] {
  const o: Tree[] = [], sp: Species[] = ['lisc', 'swierk', 'tuja', 'krzew', 'bordo'];
  for (let i = 0; i < a.length; i += 6) { const q = sp[a[i + 3]!]!, k = 0.82 + a[i + 5]! * 0.3, u = a[i + 4]!, t = new THREE.Color(LEAF_TINT[q]); t.r *= k * (0.9 + ((u * 7.3) % 1) * 0.25); t.g *= k; t.b *= k * (0.85 + ((u * 13.7) % 1) * 0.25); if (q === 'bordo') { t.r *= BORDO[0]; t.g *= BORDO[1]; t.b *= BORDO[2]; } o.push({ x: a[i]!, y: a[i + 1]!, h: a[i + 2]!, sp: q, v: Math.floor(u), rot: (u % 1) * 6.283, tint: t }); }
  return o;
}
const SP: Species[] = ['lisc', 'swierk', 'tuja', 'krzew', 'bordo'], CAP = 30000, LIM = [1100, 3500, 6000];
/** Las: trzy poziomy siatek blisko, dalej obrazek drzewa (impostor) z dwóch trójkątów. Drzewa pogrupowane w pola 64 m. */
export class Forest {
  private sets = new Map<string, { m: THREE.InstancedMesh[]; k: number; cap: number }>(); private cienie: [THREE.InstancedMesh, THREE.InstancedMesh][] = []; private last = new THREE.Vector3(1e9, 0, 0); private dir = 1e9; readonly mats: THREE.MeshStandardMaterial[]; private cells = new Map<string, { x: number; z: number; /** liczba wysokich drzew */ n: number; t: { x: number; z: number; low: boolean; odd: boolean; m: Float32Array; c: THREE.Color; key: string; imp: [number, number, number, number, number, number] }[] }>(); private imp: { g: THREE.InstancedBufferGeometry; p: THREE.InstancedBufferAttribute; s: THREE.InstancedBufferAttribute; c: THREE.InstancedBufferAttribute }; private cien: { g: THREE.InstancedBufferGeometry; p: THREE.InstancedBufferAttribute; s: THREE.InstancedBufferAttribute };
  constructor(trees: Tree[], H: HeightFn, group: THREE.Group, bark: THREE.Material, private near: number, texN: number, gl: THREE.WebGLRenderer, sun: THREE.Vector3) {
    const lc = leafMaterial(leafCard('lisc', 3, texN), 1), ic = leafMaterial(leafCard('igla', 4, texN), 0.6), tc = leafMaterial(leafCard('zywoplot', 5, texN), 0.5); tc.alphaTest = 0.3; ic.alphaTest = 0.16; lc.alphaTest = 0.34; const mat = (sp: Species) => (sp === 'swierk' ? ic : sp === 'tuja' ? tc : lc);
    const px = texN > 512 ? 320 : 224, py = Math.round(px * 1.4), rt2 = new THREE.WebGLRenderTarget(px * 5, py * 3, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, colorSpace: THREE.NoColorSpace }), rt = new THREE.WebGLRenderTarget(px * 5, py * 3, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, colorSpace: THREE.NoColorSpace, type: THREE.HalfFloatType }), cam = new THREE.OrthographicCamera(-0.5, 0.5, 1.03, -0.02, -2, 2), old = gl.getRenderTarget(), tm = gl.toneMapping, ac = gl.autoClear, cc = gl.getClearColor(new THREE.Color()), ca = gl.getClearAlpha(); gl.toneMapping = THREE.NoToneMapping; gl.setRenderTarget(rt); gl.setClearColor(new THREE.Color().setRGB(0.5, 0.55, 0.9), 0); gl.setRenderTarget(rt2); gl.clear(); gl.setRenderTarget(rt); gl.setClearColor('#33431c', 0); gl.clear();
    // Drugi atlas: normalne korony, żeby daleki obrazek drzewa miał prawdziwy światłocień.
    const nrm = (map: THREE.Texture | null, at: number) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, toneMapped: false, uniforms: { tM: { value: map } }, vertexShader: 'varying vec3 vN;varying vec2 vU;void main(){vN=normal;vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 vN;varying vec2 vU;uniform sampler2D tM;void main(){${map ? `if(texture2D(tM,vU).a<${at.toFixed(2)})discard;` : ''}gl_FragColor=vec4(normalize(vN)*.5+.5,1.);}` }); gl.autoClear = false;
    SP.forEach((sp, si) => { for (let v = 0; v < 3; v++) {
      const n = trees.filter((t) => t.sp === sp && t.v === v).length, gs = [0, 1, 2].map((l) => treeGeo(sp, v + 1, l));
      for (let lod = 0; lod < 3; lod++) {
        const g = gs[lod]!;
        if (!lod) { const sc = new THREE.Scene(); sc.add(new THREE.Mesh(g.leaf, new THREE.MeshBasicMaterial({ map: mat(sp).map, alphaTest: mat(sp).alphaTest, side: THREE.DoubleSide, vertexColors: true }))); if (g.wood.attributes.position!.count) sc.add(new THREE.Mesh(g.wood, new THREE.MeshBasicMaterial({ color: '#4a4034' }))); rt.viewport.set(si * px, v * py, px, py); rt.scissor.set(si * px, v * py, px, py); rt.scissorTest = true; gl.setRenderTarget(rt); gl.render(sc, cam); (sc.children[0] as THREE.Mesh).material = nrm(mat(sp).map, mat(sp).alphaTest); if (sc.children[1]) (sc.children[1] as THREE.Mesh).material = nrm(null, 0); rt2.viewport.set(si * px, v * py, px, py); rt2.scissor.set(si * px, v * py, px, py); rt2.scissorTest = true; gl.setRenderTarget(rt2); gl.render(sc, cam); }
        const cap = Math.min(n, LIM[lod]!); if (!cap) continue; const leaf = new THREE.InstancedMesh(g.leaf, mat(sp), cap), m: THREE.InstancedMesh[] = [leaf]; if (g.wood.attributes.position!.count) m.push(new THREE.InstancedMesh(g.wood, bark, cap)); for (const i of m) { i.frustumCulled = false; i.castShadow = lod < 2 && i !== leaf; i.receiveShadow = lod < 2; i.count = 0; group.add(i); } leaf.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3);
        if (lod < 2) { // cień korony z o poziom prostszej siatki; w samym obrazie ta kopia się nie rysuje
          const c = new THREE.InstancedMesh(gs[lod + 1]!.leaf, mat(sp), 0); c.instanceMatrix = leaf.instanceMatrix; c.frustumCulled = false; c.castShadow = true; c.receiveShadow = false; group.add(c); c.onBeforeRender = () => { c.count = 0; }; c.onAfterRender = () => { c.count = leaf.count; }; this.cienie.push([c, leaf]); } this.sets.set(`${sp}${v}${lod}`, { m, k: 0, cap });
      }
    } });
    rt.scissorTest = false; gl.setRenderTarget(old); gl.toneMapping = tm; gl.autoClear = ac; gl.setClearColor(cc, ca);
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0.02, 1, 0.02, 1, 0.98, 0, 0.98], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = 0;
    const dyn = (n: number) => { const q = new THREE.InstancedBufferAttribute(new Float32Array(CAP * n), n); q.setUsage(THREE.DynamicDrawUsage); return q; }; this.imp = { g, p: dyn(4), s: dyn(3), c: dyn(3) }; g.setAttribute('aP', this.imp.p); g.setAttribute('aS', this.imp.s); g.setAttribute('aC', this.imp.c);
    const im = new THREE.MeshStandardMaterial({ map: rt.texture, alphaTest: 0.4, roughness: 0.9 }); im.onBeforeCompile = (q) => {
      q.uniforms.uNm = { value: rt2.texture };
      q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aP; attribute vec3 aS,aC; varying vec3 vC,vDr;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv=(uv+aS.yz)/vec2(5.,3.); vC=aC;')
        .replace('#include <beginnormal_vertex>', 'vec3 dr=cameraPosition-aP.xyz; dr.y=0.; dr=normalize(dr); vec3 rg=vec3(dr.z,0.,-dr.x); vDr=dr; vec3 objectNormal=dr;').replace('#include <begin_vertex>', 'vec3 transformed=aP.xyz+rg*position.x*aS.x+vec3(0.,position.y*aP.w,0.);');
      q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC,vDr; uniform sampler2D uNm;\nfloat hL(vec2 p){p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x);} float nL(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hL(i),hL(i+vec2(1,0)),f.x),mix(hL(i+vec2(0,1)),hL(i+1.),f.x),f.y);} float lisc;').replace('#include <color_fragment>', 'diffuseColor.rgb*=vC;').replace('#include <map_fragment>', 'vec4 im=texture2D(map,vMapUv,-.5); im.rgb/=max(im.a,.05); vec2 lp=vMapUv*vec2(150.,126.); float lw=max(fwidth(lp.x),fwidth(lp.y)); lisc=(nL(lp+vC.xy*91.)-.5)*(1.-smoothstep(.5,1.4,lw))+(nL(lp*2.3+vC.yz*57.)-.5)*.8*(1.-smoothstep(.22,.6,lw)); im.a+=lisc*.95*smoothstep(.02,.3,im.a)*(1.-.75*smoothstep(.75,1.,im.a)); diffuseColor*=vec4(im.rgb,clamp(im.a,0.,1.)); diffuseColor.rgb*=1.+lisc*.9; // tło atlasu jest czarne: bez dzielenia drzewo ma ciemną obwódkę\n')
        .replace('#include <normal_fragment_begin>', 'vec4 nq=texture2D(uNm,vMapUv); vec3 nm=nq.xyz/max(nq.a,.05)*2.-1.,dw=normalize(vDr); nm.xy+=lisc*vec2(.9,1.3); vec3 normal=normalize((viewMatrix*vec4(vec3(dw.z,0.,-dw.x)*nm.x+vec3(0.,nm.y+.08,0.)+dw*nm.z,0.)).xyz); vec3 nonPerturbedNormal=normal; float faceDirection=1.;')
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor*=.3; material.specularColorBlended*=.3;').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.indirectDiffuse*=1.3; reflectedLight.directDiffuse*=.9;');
    }; im.customProgramCacheKey = () => 'impostor'; const mesh = new THREE.Mesh(g, im); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; group.add(mesh); this.mats = [lc, ic, tc, im];
    // Miękki cień na ziemi pod drzewami spoza zasięgu map cieni.
    const sg = new THREE.InstancedBufferGeometry(), hz = Math.hypot(sun.x, sun.z), sx = -sun.x / hz, sz = -sun.z / hz, cot = Math.min(2.4, hz / sun.y); sg.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); sg.setIndex([0, 2, 1, 0, 3, 2]); sg.instanceCount = 0; this.cien = { g: sg, p: dyn(4), s: dyn(2) }; sg.setAttribute('aP', this.cien.p); sg.setAttribute('aS', this.cien.s);
    const sm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -60, toneMapped: false, uniforms: { uD: { value: new THREE.Vector3(sx, sz, cot) } }, vertexShader: 'attribute vec4 aP;attribute vec2 aS;uniform vec3 uD;varying vec2 vQ;varying float vA;void main(){vQ=position.xz;float h=aP.w,L=h*.33*uD.z+aS.x*.36,c=h*.62*uD.z,f=c+position.z*L;vec3 p=vec3(aP.x+uD.x*f+uD.y*position.x*aS.x*.46,mix(aP.y,aS.y,f/(h*uD.z+.01))+.12,aP.z+uD.y*f-uD.x*position.x*aS.x*.46);float d=distance(cameraPosition,p);vA=.5*exp(-d*d*4e-6);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'varying vec2 vQ;varying float vA;void main(){float a=smoothstep(1.,.45,length(vQ))*vA;if(a<.01)discard;gl_FragColor=vec4(.012,.018,.016,a);}' });
    const sh = new THREE.Mesh(sg, sm); sh.frustumCulled = false; sh.matrixAutoUpdate = false; sh.renderOrder = -1; group.add(sh);
    const up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), M = new THREE.Matrix4();
    trees.forEach((t, i) => {
      const w = t.h * (t.r ? (t.r / t.h) * 2.4 : t.sp === 'lisc' || t.sp === 'bordo' ? 1.12 : t.sp === 'krzew' ? 1.1 : t.sp === 'tuja' ? (t.h < 2.2 ? 1.5 : 0.95) : 1), y = H(t.x, t.y) - 0.05, k = `${Math.floor(t.x / 64)}|${Math.floor(t.y / 64)}`; let c = this.cells.get(k); if (!c) this.cells.set(k, (c = { x: Math.floor(t.x / 64) * 64 + 32, z: -Math.floor(t.y / 64) * 64 - 32, n: 0, t: [] })); if (t.h > 4) c.n++;
      M.compose(new THREE.Vector3(t.x, y, -t.y), q.setFromAxisAngle(up, t.rot), new THREE.Vector3(w, t.h, w)); c.t.push({ x: t.x, z: -t.y, low: t.h < 4, odd: i % 2 === 1, m: Float32Array.from(M.elements), c: t.tint, key: `${t.sp}${t.v}`, imp: [y, t.h, w, SP.indexOf(t.sp), t.v, H(t.x + sx * t.h * cot, t.y - sz * t.h * cot) - 0.05] });
    });
  }
  update(cam: THREE.PerspectiveCamera, force = false) {
    const p = cam.position, e = cam.matrixWorld.elements, fx = -e[8]!, fz = -e[10]!, a = Math.atan2(fx, fz), turn = Math.abs(Math.atan2(Math.sin(a - this.dir), Math.cos(a - this.dir)));
    if (!force && p.distanceToSquared(this.last) < 16 && turn < 0.14) return; this.last.copy(p); this.dir = a;
    const half = Math.atan(Math.tan((cam.fov * Math.PI) / 360) * cam.aspect) + 0.24, cs = Math.cos(Math.min(half, 3)), L = Math.hypot(fx, fz) || 1, ux = fx / L, uz = fz / L, P = this.imp.p.array as Float32Array, S = this.imp.s.array as Float32Array, C = this.imp.c.array as Float32Array, SP2 = this.cien.p.array as Float32Array, SS = this.cien.s.array as Float32Array; let n = 0, m = 0;
    for (const s of this.sets.values()) s.k = 0;
    for (const c of this.cells.values()) {
      const X = c.x - p.x, Z = c.z - p.z, D = Math.hypot(X, Z); if (D > 950 || (D > 110 && (X * ux + Z * uz + 46) / D < cs - 46 / D)) continue; const gesto = c.n > 13;
      for (const t of c.t) {
        const dx = t.x - p.x, dz = t.z - p.z, r = Math.hypot(dx, dz); if ((t.low && r > 260) || (r > 34 && (dx * ux + dz * uz) / r < cs)) continue; const d = t.low ? r * 1.7 : r, lod = d < this.near ? 0 : d < this.near * 2.4 ? 1 : d < Math.max(this.near * 3.6, 70) ? 2 : 3, s = lod < 3 ? this.sets.get(t.key + lod) : undefined;
        if (lod > 1 && m < CAP && r < 700 && !t.low && !gesto) { const q = t.imp; SP2[m * 4] = t.x; SP2[m * 4 + 1] = q[0]; SP2[m * 4 + 2] = t.z; SP2[m * 4 + 3] = q[1]; SS[m * 2] = q[2]; SS[m * 2 + 1] = q[5]; m++; }
        if (s && s.k < s.cap) { const k = s.k++; for (const i of s.m) (i.instanceMatrix.array as Float32Array).set(t.m, k * 16); t.c.toArray(s.m[0]!.instanceColor!.array, k * 3); continue; }
        const thin = r > 480; if ((thin && t.odd) || n >= CAP) continue; const q = t.imp; P[n * 4] = t.x; P[n * 4 + 1] = q[0]; P[n * 4 + 2] = t.z; P[n * 4 + 3] = q[1]; S[n * 3] = q[2] * (thin ? 1.35 : 1); S[n * 3 + 1] = q[3]; S[n * 3 + 2] = q[4]; t.c.toArray(C, n * 3); n++;
      }
    }
    for (const s of this.sets.values()) for (const i of s.m) { i.count = s.k; i.visible = s.k > 0; if (!s.k) continue; i.instanceMatrix.clearUpdateRanges(); i.instanceMatrix.addUpdateRange(0, s.k * 16); i.instanceMatrix.needsUpdate = true; if (i.instanceColor) { i.instanceColor.clearUpdateRanges(); i.instanceColor.addUpdateRange(0, s.k * 3); i.instanceColor.needsUpdate = true; } }
    for (const [c, l] of this.cienie) { c.count = l.count; c.visible = l.visible; }
    this.imp.g.instanceCount = n; this.cien.g.instanceCount = m; for (const [b, k, n2] of [[this.imp.p, 4, n], [this.imp.s, 3, n], [this.imp.c, 3, n], [this.cien.p, 4, m], [this.cien.s, 2, m]] as const) { b.clearUpdateRanges(); b.addUpdateRange(0, n2 * k); b.needsUpdate = true; }
  }
}

export interface HedgePack { leaf: Pack | null; core: Pack | null }
const packBuf = (b: Buf, mat: string): Pack | null => { const n = b.p.length / 3; if (!n) return null; const o: Pack = { mat, p: Float32Array.from(b.p), n: new Int8Array(n * 4), uv: Float32Array.from(b.uv), c: new Uint16Array(n * 4) }; for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { o.n[i * 4 + k] = Math.round(b.n[i * 3 + k]! * 127); o.c[i * 4 + k] = Math.min(65535, (b.c[i * 3 + k]! / 2) * 65535); } o.c[i * 4 + 3] = 65535; } return o; };
/** Żywopłoty jednej komórki jako tablice (worker). Kolory liści zapisane w połowie skali. */
export function hedgeBuffers(l: Detale['zywoploty'], H: HeightFn, col: Colliders, r: () => number, gest = 1): HedgePack | null {
  if (!l.length) return null; const lb = empty(), cb = empty(); for (const h of l) hedge(h, H, col, r, () => [lb, cb], gest); return { leaf: packBuf(lb, 'l'), core: packBuf(cb, 'c') };
}
/** Żywopłoty: ciemne wnętrze + warstwa kart z liśćmi; rząd = osobne tuje co podany odstęp. */
/** Jeden żywopłot do buforów wskazanych przez cell(p). */
function hedge(h: Detale['zywoploty'][number], H: HeightFn, col: Colliders, r: () => number, cell: (p: Pt) => [Buf, Buf], gest = 1.25) {
    const tint = h.typ === 'bordo' ? new THREE.Color(1.9, 0.42, 0.9) : new THREE.Color(h.typ === 'lisc' || h.typ === 'krzaki' ? '#f4ffd8' : '#c4dcae'); col.line(h.linia, h.w / 2);
    if (h.typ === 'tuje' || h.typ === 'krzaki') { // osobne rośliny: ciemny rdzeń i karty na powierzchni
      const kr = h.typ === 'krzaki';
      let reszta = 0.3; for (let i = 1; i < h.linia.length; i++) {
        const a = h.linia[i - 1]!, b = h.linia[i]!, L = Math.hypot(b[0] - a[0], b[1] - a[1]); let t = reszta; for (; t < L; t += kr ? h.w * (0.9 + r() * 1.5) : h.w * (0.92 + r() * 0.16)) {
          const x = a[0] + ((b[0] - a[0]) * t) / L, y = a[1] + ((b[1] - a[1]) * t) / L, z = H(x, y) - 0.05, hh = kr ? Math.min(2.3, h.h) * (0.45 + r() * 0.6) : h.h * (0.88 + r() * 0.24), R0 = kr ? h.w * (0.5 + r() * 0.35) : h.w * 0.56, [lb, cb] = cell(a), pr = (f: number) => kr ? R0 * Math.sqrt(Math.max(0, 1 - Math.pow(f * 1.55 - 0.55, 2))) : R0 * Math.min(1, 0.55 + f * 3) * Math.pow(1 - f, 0.62), K = 7;
          for (let k = 0; k < K; k++) for (const [f0, f1] of [[0, 0.2], [0.2, 0.6], [0.6, 0.98]] as const) { const v = (q: number, f: number) => { const g = (q / K) * 6.283; return new THREE.Vector3(x + Math.cos(g) * pr(f) * (kr ? 0.6 : 0.62), z + f * hh * (kr ? 0.8 : 0.95), -y - Math.sin(g) * pr(f) * (kr ? 0.6 : 0.62)); }, A = v(k, f0), B = v(k + 1, f0), C = v(k + 1, f1), D = v(k, f1), n = B.clone().sub(A).cross(D.clone().sub(A)).normalize(); for (const e of [A, B, C, A, C, D]) { cb.p.push(e.x, e.y, e.z); cb.n.push(n.x, n.y, n.z); cb.uv.push(0, 0); cb.c.push(1, 1, 1); } }
          for (let k = Math.round(kr ? 24 + 46 * hh * R0 : 46 * hh); k > 0; k--) { const f = kr ? 0.05 + r() * 0.93 : 1 - Math.sqrt(r()) * 0.99, g = r() * 6.283, N = new THREE.Vector3(Math.cos(g), 0.3, -Math.sin(g)).normalize(), s = kr ? 0.3 + r() * 0.2 : (0.2 + r() * 0.1) * (0.6 + 0.5 * (1 - f)), n = N.clone().add(new THREE.Vector3((r() - 0.5) * 0.5, (r() - 0.5) * 0.4, (r() - 0.5) * 0.5)).normalize(), ay = new THREE.Vector3(0, 1, 0).addScaledVector(n, -n.y).normalize(), ax = ay.clone().cross(n), q0 = lb.c.length; card(lb, new THREE.Vector3(x + Math.cos(g) * pr(f), z + 0.04 + f * hh, -y - Math.sin(g) * pr(f)), ax.multiplyScalar(s), ay.multiplyScalar(s * 1.35), N, (0.6 + 0.4 * f) * (0.85 + r() * 0.3)); for (let j = q0; j < lb.c.length; j += 3) { lb.c[j]! *= tint.r; lb.c[j + 1]! *= tint.g; lb.c[j + 2]! *= tint.b; } }
        } reszta = t - L;
      } return;
    }
    for (let i = 1; i < h.linia.length; i++) {
      const a = h.linia[i - 1]!, b = h.linia[i]!, L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.01) continue; const [lb, cb] = cell(a); const dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L, nx = dy, ny = -dx, W = h.w / 2 - 0.12, T = h.h - 0.12;
      const P = (t: number, o: number, z: number) => { const x = a[0] + dx * t + nx * o, y = a[1] + dy * t + ny * o; return new THREE.Vector3(x, H(x, y) + z, -y); };
      const up = new THREE.Vector3(0, 1, 0), sd = new THREE.Vector3(nx, 0, -ny), al = new THREE.Vector3(dx, 0, -dy);
      // Falowanie wierzchu i boków oraz plamy odcienia: cięty ręcznie, nie od linijki.
      const fal = (t: number) => { const x = a[0] + dx * t, y = a[1] + dy * t; return 0.6 * Math.sin(x * 1.9 + y * 2.7) + 0.4 * Math.sin(x * 0.83 - y * 1.31); }, wyb = (t: number, z: number) => { const x = a[0] + dx * t, y = a[1] + dy * t; return Math.sin(x * 2.3 + y * 1.7 + (z / h.h) * 4); };
      // Przekrój z obłym wierzchem, lekko nierówny wzdłuż, zamiast prostopadłościanu.
      const PR = [[1, -0.1], [1.03, 0.5], [0.97, 0.76], [0.8, 0.91], [0.45, 0.985], [0, 1], [-0.45, 0.985], [-0.8, 0.91], [-0.97, 0.76], [-1.03, 0.5], [-1, -0.1]] as const, NS = Math.max(1, Math.round(L / 0.8)), PP = (k: number, j: number) => { const t = (L * k) / NS, [u, v] = PR[j]!, x = a[0] + dx * t, y = a[1] + dy * t, g = 1 + 0.09 * Math.sin(x * 2.3 + y * 1.7 + v * 4) + 0.05 * Math.sin(x * 5.1 - y * 4.3); return P(t, u * W * g, v < 0 ? v : v * T * (1 + 0.04 * fal(t))); }, NN = (j: number) => { const [u, v] = PR[j]!; return sd.clone().multiplyScalar(u).addScaledVector(up, Math.max(0, v - 0.55) * 2.4).normalize(); };
      const q = (A: THREE.Vector3, B: THREE.Vector3, C: THREE.Vector3, D: THREE.Vector3, N?: THREE.Vector3[]) => { const n0 = B.clone().sub(A).cross(D.clone().sub(A)).normalize(); for (const [k, v] of [A, B, C, A, C, D].entries()) { const n = N ? N[[0, 1, 2, 0, 2, 3][k]!]! : n0; cb.p.push(v.x, v.y, v.z); cb.n.push(n.x, n.y, n.z); cb.uv.push(0, 0); cb.c.push(1, 1, 1); } };
      for (let k = 0; k < NS; k++) for (let j = 0; j < 10; j++) q(PP(k, j), PP(k + 1, j), PP(k + 1, j + 1), PP(k, j + 1), [NN(j), NN(j), NN(j + 1), NN(j + 1)]);
      for (const [on, k, s] of [[i === 1, 0, -1], [i === h.linia.length - 1, NS, 1]] as const) if (on) { const n = al.clone().multiplyScalar(s), N = [n, n, n, n]; for (let j = 0; j < 5; j++) { const A = PP(k, 10 - j), B = PP(k, j), C = PP(k, j + 1), D = PP(k, 9 - j); if (s < 0) q(A, B, C, D, N); else q(B, A, D, C, N); } }
      const put = (t: number, o0: number, z0: number, N: THREE.Vector3, big = 1, mlode = 0) => { const z = z0 * (1 + 0.04 * fal(t)), o = o0 * (1 + 0.1 * wyb(t, z0)), od = 1 + 0.1 * wyb(t * 0.45 + 7, z0) + 0.07 * fal(t * 0.6 + 3) + mlode * 0.22; const s = (0.36 + r() * 0.2) * big * Math.sqrt(15 / dens), n = N.clone().add(new THREE.Vector3((r() - 0.5) * 0.7, (r() - 0.5) * 0.7, (r() - 0.5) * 0.7)).normalize(), ax = n.clone().cross(new THREE.Vector3(r() - 0.5, 1, r() - 0.5)).normalize(), ay = n.clone().cross(ax), k = lb.c.length; card(lb, P(t, o, z), ax.multiplyScalar(s), ay.multiplyScalar(s), N.clone().add(new THREE.Vector3(0, 0.35, 0)).normalize(), (0.55 + 0.45 * (z / h.h)) * (0.85 + r() * 0.3)); for (let j = k; j < lb.c.length; j += 3) { lb.c[j]! *= tint.r * od * (1 + mlode * 0.12); lb.c[j + 1]! *= tint.g * od; lb.c[j + 2]! *= tint.b * od; } };
      const dens = (h.gest ?? 15) * gest, obl = (z: number) => 1 - 0.3 * Math.max(0, (z / h.h - 0.62) / 0.38) ** 2, side = new THREE.Vector3(nx, 0, -ny), cnt = (m2: number) => { const v = m2 * dens; return Math.floor(v) + (r() < v % 1 ? 1 : 0); };
      for (const sg of [-1, 1]) for (let k = cnt(L * h.h); k > 0; k--) { const z = 0.08 + r() * (h.h - 0.14); put(r() * L, sg * ((h.w / 2 - 0.05) * obl(z) + (r() - 0.5) * 0.12), z, side.clone().multiplyScalar(sg).addScaledVector(up, Math.max(0, z / h.h - 0.6) * 1.6).normalize()); } for (let k = cnt(L * h.w); k > 0; k--) { const o = r() * 2 - 1; put(r() * L, o * h.w * 0.44, h.h - 0.05 - 0.17 * Math.abs(o) ** 3 + (r() - 0.5) * 0.12, new THREE.Vector3(0, 1, 0)); }
      // Młode, jaśniejsze pędy wystające ponad linię cięcia i z boków.
      for (let k = cnt(L * 0.16); k > 0; k--) put(r() * L, (r() - 0.5) * h.w * 0.7, h.h + r() * 0.07, side.clone().multiplyScalar(r() < 0.5 ? 1 : -1).addScaledVector(up, 0.35).normalize(), 0.62, 1);
      for (let k = cnt(L * h.h * 0.1); k > 0; k--) { const sg = r() < 0.5 ? 1 : -1; put(r() * L, sg * (h.w / 2 + 0.04), h.h * (0.35 + r() * 0.6), new THREE.Vector3(dx * (r() - 0.5), 0.8, -dy * (r() - 0.5)).normalize(), 0.6, 1); }
      for (const [end, sg] of [[0, -1], [L, 1]] as const) if ((end === 0 && i === 1) || (end === L && i === h.linia.length - 1)) for (let k = cnt(h.w * h.h); k > 0; k--) put(end + sg * 0.05, (r() - 0.5) * h.w, r() * h.h, new THREE.Vector3(dx * sg, 0, -dy * sg));
    }
}
export function hedgeMaterials(texN: number) {
  const mat = leafMaterial(leafCard('zywoplot', 8, texN), 0.25); mat.alphaTest = 0.3; const core = new THREE.MeshStandardMaterial({ color: '#3f5a29', roughness: 1 }); mat.color.setRGB(2.3, 2.0, 2.3);
  // Wnętrze żywopłotu: te same liście rzutowane z trzech stron, ciemniejsze, więc prześwity nie są gładką ścianą.
  core.onBeforeCompile = (s) => { s.uniforms.uL = { value: mat.map }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLp,vLn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLp=position; vLn=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLp,vLn; uniform sampler2D uL;').replace('#include <color_fragment>', '#include <color_fragment>\n{ vec3 q=vLp*1.7,a=abs(vLn); vec4 t=a.y>.7?texture2D(uL,q.xz):a.x>a.z?texture2D(uL,q.zy):texture2D(uL,q.xy); diffuseColor.rgb=t.rgb*mix(.45,1.55,t.a)*vec3(.98,.93,.90); }').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.indirectDiffuse*=1.9;'); };
  core.customProgramCacheKey = () => 'rdzen'; return { mat, core };
}
export function buildHedges(det: Detale, H: HeightFn, group: THREE.Group, col: Colliders, trees: Tree[], { mat, core }: ReturnType<typeof hedgeMaterials>) {
  const r = rng(11), cells = new Map<string, [Buf, Buf]>();
  const cell = (p: Pt) => { const k = `${Math.floor(p[0] / 40)}|${Math.floor(p[1] / 40)}`; let c = cells.get(k); if (!c) cells.set(k, (c = [empty(), empty()])); return c; };
  for (const h of det.zywoploty) {
    if (h.rzad) { col.line(h.linia, h.w / 2); let acc = 0; for (let i = 1; i < h.linia.length; i++) { const a = h.linia[i - 1]!, b = h.linia[i]!; acc += Math.hypot(b[0] - a[0], b[1] - a[1]); if (acc >= h.rzad) { acc = 0; const t = (h.typ === 'bordo' ? new THREE.Color(...BORDO) : new THREE.Color(LEAF_TINT.tuja)).multiplyScalar(0.85 + r() * 0.25); trees.push({ x: b[0] + (r() - 0.5) * 0.1, y: b[1], h: h.h * (0.9 + r() * 0.2), r: h.w * 0.5, sp: h.typ === 'bordo' ? 'krzew' : 'tuja', v: Math.floor(r() * 3), rot: r() * 6, tint: t }); } } continue; }
    hedge(h, H, col, r, cell);
  }
  for (const c of cells.values()) for (const [i, m] of [mat, core].entries()) { const q = packBuf(c[i]!, ''); if (!q) continue; const e = new THREE.Mesh(unpack(q), m); e.castShadow = e.receiveShadow = true; e.matrixAutoUpdate = false; group.add(e); }
}

/** Kępy trawy blisko kamery; macierze liczy worker, tu tylko widoczność. */
export class Grass {
  private cells = new Set<{ m: THREE.InstancedMesh; n: number; x: number; z: number }>(); readonly mat: THREE.MeshStandardMaterial; private g: THREE.BufferGeometry;
  constructor(private group: THREE.Group, private far: number) {
    const r = rng(8), b = empty();
    // Niska darń: krótkie, gęste źdźbła z jednego trójkąta i kilka dłuższych, wygiętych; co któreś suche.
    for (let i = 0; i < (far > 30 ? 26 : 18); i++) { const a = r() * 6.283, x = (r() - 0.5) * 0.44, z = (r() - 0.5) * 0.44, h = 0.03 + r() * 0.035, w = 0.004 + r() * 0.003, su = r() < 0.12, lx = (r() - 0.5) * 0.05, lz = (r() - 0.5) * 0.05, K: [number, number, number] = su ? [0.24, 0.2, 0.085] : [0.105 + r() * 0.03, 0.165 + r() * 0.02, 0.034]; for (const [q, sh] of [[[x - Math.cos(a) * w, 0, z - Math.sin(a) * w], 0.55], [[x + Math.cos(a) * w, 0, z + Math.sin(a) * w], 0.55], [[x + lx, h, z + lz], 1.15]] as [[number, number, number], number][]) { b.p.push(...q); b.n.push(0, 1, 0); b.uv.push(0, 0); b.c.push(K[0] * sh, K[1] * sh, K[2] * sh); } }
    for (let i = 0; i < (far > 30 ? 9 : 5); i++) { const a = r() * 6.283, x = (r() - 0.5) * 0.4, z = (r() - 0.5) * 0.4, h = 0.05 + r() * r() * 0.075, w = 0.004 + r() * 0.003, dx = Math.cos(a) * w, dz = Math.sin(a) * w, lx = (r() - 0.5) * 0.1, lz = (r() - 0.5) * 0.1; const P = [[x - dx, 0, z - dz], [x + dx, 0, z + dz], [x + lx * 0.4 + dx * 0.7, h * 0.6, z + lz * 0.4 + dz * 0.7], [x + lx * 0.4 - dx * 0.7, h * 0.6, z + lz * 0.4 - dz * 0.7], [x + lx, h, z + lz]]; for (const [q, sh] of [[0, 0.5], [1, 0.5], [2, 0.85], [0, 0.5], [2, 0.85], [3, 0.85], [3, 0.85], [2, 0.85], [4, 1.15]] as [number, number][]) { b.p.push(...(P[q] as [number, number, number])); b.n.push(0, 1, 0); b.uv.push(0, 0); b.c.push(0.115 * sh, 0.18 * sh, 0.036 * sh); } }
    this.g = geo(b); const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); white.needsUpdate = true; this.mat = leafMaterial(white, 3, far);
  }
  /** Dodaje komórki kafla; zwraca funkcję, która je usuwa. */
  add(cells: GrassCell[]) {
    const own = cells.map((c) => { const I = new THREE.InstancedMesh(this.g, this.mat, 0); I.instanceMatrix = new THREE.InstancedBufferAttribute(c.m, 16); I.instanceColor = new THREE.InstancedBufferAttribute(c.c, 3); I.count = c.m.length / 16; I.boundingSphere = new THREE.Sphere(new THREE.Vector3(c.x, c.m[13]!, -c.y), 13); I.receiveShadow = true; I.visible = false; this.group.add(I); const e = { m: I, n: I.count, x: c.x, z: -c.y }; this.cells.add(e); return e; });
    return () => { for (const e of own) { this.group.remove(e.m); e.m.dispose(); this.cells.delete(e); } };
  }
  /** Przy kole pełna gęstość, dalej coraz rzadsza (kępy w tablicy są w losowej kolejności). */
  update(c: THREE.Vector3) { for (const k of this.cells) { const d = Math.max(0, Math.hypot(k.x - c.x, k.z - c.z) - 8); k.m.visible = d < this.far; k.m.count = Math.ceil(k.n * Math.min(1, Math.max(0.16, 1.15 - (d / this.far) * 1.5))); } }
}
