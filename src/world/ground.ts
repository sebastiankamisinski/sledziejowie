import * as THREE from 'three';
import type { MeshBuilder, V3 } from '../core/mesh';
import type { HeightFn } from './terrain';
import type { Textures } from './textures';
import { KOSTKA } from './materials';
import type { Surfaces } from './surfaces';

/** Bliskie podłoże: kafle 64 m z dokładną maską, wczytywane wokół rowerzysty. Dalekie: bloki 256 m ze wspólną maską całej okolicy. */
export const TILE = 64;
export const REGION = { x0: -1700, y0: -2100, x1: 1560, y1: 850 };
/** Prostokąt mapy aktywnych kafli (1 piksel = kafel). */
export const ACT = { x0: -1792, y0: -2176, n: 56 };

export interface GroundUniforms { uMask: { value: THREE.Texture }; uPaint: { value: THREE.Texture }; uRect: { value: THREE.Vector4 } }
export interface Shared { uLand: { value: THREE.Texture }; uAct: { value: THREE.Texture } }
export function groundMaterial(t: Textures, own: GroundUniforms, shared: Shared, near: boolean) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }), R = REGION;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, own, shared, {
      uMacro: { value: t.macro.map }, uA: { value: t.asphalt.map }, uAn: { value: t.asphalt.normal }, uP: { value: t.paving.map }, uPn: { value: t.paving.normal },
      uG: { value: t.grass.map }, uGn: { value: t.grass.normal }, uZ: { value: t.gravel.map },
    });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW; uniform sampler2D uMask,uPaint,uMacro,uA,uAn,uP,uPn,uG,uGn,uZ,uLand,uAct; uniform vec4 uRect; vec4 gN; float gR;
      ${near ? KOSTKA : ''}
      // Gładkie (B-sklejane) próbkowanie masek z bliska: krawędzie jezdni i linie bez schodków.
      vec3 gladko(sampler2D t,vec2 uv){vec2 s=vec2(textureSize(t,0)),p=uv*s-.5,f=fract(p);p-=f;vec2 f2=f*f,f3=f2*f,w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,a=(p-.5+w1/g0)/s,b=(p+1.5+w3/g1)/s;return mix(mix(textureLod(t,b,0.).rgb,textureLod(t,vec2(a.x,b.y),0.).rgb,g0.x),mix(textureLod(t,vec2(b.x,a.y),0.).rgb,textureLod(t,a,0.).rgb,g0.x),g0.y);}`)
      .replace('#include <map_fragment>', `
      vec2 w=vec2(vW.x,-vW.z);
      ${near ? '' : `if(texture2D(uAct,(w-vec2(${ACT.x0}.,${ACT.y0}.))/${ACT.n * TILE}.).r>.5)discard;`}
      vec2 mu=(w-uRect.xy)/uRect.zw;
      bool inside=${near ? 'true' : 'mu.x>0.&&mu.y>0.&&mu.x<1.&&mu.y<1.'};
      vec3 k=inside?texture2D(uMask,mu).rgb:vec3(0.), pt=${near ? 'texture2D(uPaint,mu).rgb' : 'vec3(0.)'}, mac=texture2D(uMacro,w/60.).rgb, mac2=texture2D(uMacro,w/17.+.37).rgb;
      ${near ? 'if(length(vViewPosition)<16.){k=gladko(uMask,mu);pt=gladko(uPaint,mu);}' : ''}
      vec3 ld=inside?texture2D(uLand,(w-vec2(${R.x0}.,${R.y0}.))/vec2(${R.x1 - R.x0}.,${R.y1 - R.y0}.)).rgb:vec3(0.);
      ${near ? 'float zd=(texture2D(uG,w/1.1+.4).g-.33)*.5*smoothstep(30.,8.,length(vViewPosition))*smoothstep(.95,.65,k.r+k.g+k.b); k.r=smoothstep(.42-(mac2.b-.5)*.3+zd,.58-(mac2.b-.5)*.3+zd,k.r);k.g=smoothstep(.44+zd,.56+zd,k.g);k.b=smoothstep(.35-(mac2.b-.5)*.5,.65,k.b);' : ''}
      vec3 grass=texture2D(uG,w/2.5).rgb; vec3 g2=texture2D(uG,w/7.3+.21).rgb; grass=mix(grass,g2,.35);
      vec3 mac3=texture2D(uMacro,w/6.3+.61).rgb;
      grass*=mix(vec3(.74,.82,.74),vec3(1.24,1.10,1.02),smoothstep(.3,.7,mac.r)); grass*=.70+.56*mac2.g;
      grass=mix(grass,vec3(.30,.255,.13)*(.7+.6*mac3.b),smoothstep(.56,.80,mac2.b*.6+mac3.g*.4+mac.b*.12)*.62);
      grass*=.80+.40*mac3.b;
      // Uprawy: łan dojrzałego zboża (R), rośliny zielone i runo leśne (G), woda (B).
      float eg=(mac3.g-.5)*.35, wh=smoothstep(.4+eg,.6+eg,ld.r), gr=smoothstep(.3+eg,.6+eg,ld.g), wa=smoothstep(.45,.6,ld.b);
      float row=.5+.5*sin((w.x*.36+w.y*.93)*8.4+mac2.r*3.); row=mix(.5,row,smoothstep(70.,12.,length(vViewPosition)));
      grass=mix(grass,vec3(.50,.375,.155)*(.72+.34*mac2.g+.22*mac3.b)*(.86+.24*row),wh);
      grass=mix(grass,grass*vec3(.50,.66,.42)*(.8+.4*row),gr);
      vec4 aN=texture2D(uAn,w/3.), pN=texture2D(uPn,w/1.6), sN=texture2D(uGn,w/2.5);
      vec3 asf=texture2D(uA,w/3.).rgb; float vd=length(vViewPosition), nr=smoothstep(9.,1.5,vd); asf*=mix(1.,.80+.5*texture2D(uA,vec2(w.y,-w.x)/.87+.3).g,nr*.55); asf*=(.86+.24*mac.g)*(.90+.18*mac2.g)*vec3(.80,.835,.88);
      asf*=1.-pt.b*.75; asf=mix(asf,asf*vec3(1.10,1.08,1.04),smoothstep(.45,.7,mac.b)*.8);
      float worn=smoothstep(.20,.52,aN.a+mac2.b*.35);
      vec3 white=vec3(.80,.80,.77), red=vec3(.44,.13,.10);
      float wp=${near ? 'smoothstep(.35,.65,pt.r)' : 'pt.r'}*worn, rp=${near ? 'smoothstep(.35,.65,pt.g)' : 'pt.g'};
      // Farba: biała (R), czerwona (G); obie naraz oznaczają sztuczną murawę.
      asf=mix(asf,red,rp*(1.-wp)*mix(worn,1.,.5)*.92); asf=mix(asf,white*(.88+.12*mac2.g),wp*(1.-rp)*.94); asf=mix(asf,vec3(.10,.17,.085)*(.8+.4*mac2.g)*(.9+.2*aN.a),wp*rp);
      vec3 pav=texture2D(uP,w/1.6).rgb; pav*=mix(vec3(.86,.85,.82),vec3(.93,.50,.42),rp)*(.74+.42*mac2.g)*(.86+.28*texture2D(uMacro,w/5.1+.13).b);
      ${near ? 'if(k.g>.003) pav=kostka(pav,w/1.6,mac2.rgb,mac3.rgb,vd);' : ''}
      vec3 zw=texture2D(uZ,w/1.5).rgb*(.8+.35*mac2.r);
      float ga=clamp(1.-k.r-k.g-k.b,0.,1.);
      ${near ? 'float edge=ga*smoothstep(.01,.4,texture2D(uMask,mu,3.).r); grass=mix(grass,zw*.86,edge*smoothstep(.25,.6,mac2.b+.25)*.8);' : ''}
      ${near ? `// Styk kostki z trawą: pas ziemi i przydeptanej darni po jednej stronie, zapiaszczone i omszałe brzegi po drugiej.
      { vec2 sm=texture2D(uMask,mu,2.5).rg; float sg=sm.g, bj=1.-smoothstep(.04,.25,sm.r), zi=ga*smoothstep(.03,.42,sg)*(.45+.75*mac3.g); grass=mix(grass,vec3(.17,.135,.085)*(.7+.7*texture2D(uZ,w/.9).g),clamp(zi,0.,1.)*.75*bj);
        float br=k.g*(1.-smoothstep(.45,.95,sg)); pav=mix(pav,pav*vec3(.62,.63,.50),br*.8*bj*(.5+.8*mac3.b)); }
      // Kwiatki białej koniczyny i mleczu w bliskiej darni.
      if(vd<16.&&ga>.6){ vec2 kc=w*3.4,ki=floor(kc),kp=vec2(ls(ki+3.),ls(ki+17.))*.8+.1; float kl=ls(ki+51.),kd=length(fract(kc)-kp); float jest=step(1.-.55*smoothstep(.42,.66,mac2.g),kl)*smoothstep(16.,9.,vd); grass=mix(grass,ls(ki+5.)<.82?vec3(.62,.62,.54):vec3(.70,.50,.04),jest*smoothstep(.05,.03,kd)); }` : ''}
      ${near ? 'grass=mix(grass,vec3(.72,.73,.66),smoothstep(.35,.7,pt.r)*(1.-pt.g)*.72);' : ''}
      grass=mix(grass,vec3(.045,.06,.05),wa);
      vec3 c=grass*ga+asf*k.r+pav*k.g+zw*k.b;
      gN=mix(sN,vec4(.5,.5,1.,.5),wa)*ga+aN*k.r+pN*k.g+vec4(.5,.5,1.,.5)*k.b;
      gR=mix(.97,.12,wa)*ga+(.90-wp*.25)*k.r+.88*k.g+.96*k.b;
      diffuseColor.rgb=c;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;')
      .replace('#include <normal_fragment_maps>', `
      { vec3 q=gN.xyz*2.-1.; float fd=smoothstep(45.,6.,length(vViewPosition)); q.xy*=fd*.9;
        vec3 wn=inverseTransformDirection(normal,viewMatrix); wn=normalize(wn+vec3(q.x,0.,-q.y)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`);
  };
  m.customProgramCacheKey = () => `ground${near}`;
  return m;
}

export interface GridPack { p: Float32Array; n: Float32Array; ix: Uint16Array }
/** Siatka terenu z fartuchem schodzącym w dół, który zakrywa szczelinę między poziomami szczegółu. */
export function groundGrid(x0: number, y0: number, size: number, step: number, H: HeightFn, skirt: number): GridPack {
  const nx = Math.round(size / step), p: number[] = [], n: number[] = [], ix: number[] = [], e = Math.max(1.5, step * 0.5);
  const push = (x: number, y: number, z: number) => { const a = H(x - e, y) - H(x + e, y), c = -(H(x, y - e) - H(x, y + e)), L = Math.hypot(a, 2 * e, c); p.push(x, z, -y); n.push(a / L, (2 * e) / L, c / L); return p.length / 3 - 1; };
  for (let j = 0; j <= nx; j++) for (let i = 0; i <= nx; i++) { const x = x0 + i * step, y = y0 + j * step; push(x, y, H(x, y)); }
  for (let j = 0; j < nx; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1; ix.push(a, b, c + 1, a, c + 1, c); }
  const ring: [number, number][] = [], x1 = x0 + size, y1 = y0 + size;
  for (let i = 0; i < nx; i++) ring.push([x0 + i * step, y0]); for (let j = 0; j < nx; j++) ring.push([x1, y0 + j * step]);
  for (let i = nx; i > 0; i--) ring.push([x0 + i * step, y1]); for (let j = nx; j > 0; j--) ring.push([x0, y0 + j * step]);
  const v = ring.map(([x, y]) => [push(x, y, H(x, y)), push(x, y, H(x, y) - skirt)] as const);
  v.forEach((a, i) => { const b = v[(i + 1) % v.length]!; ix.push(a[0], a[1], b[1], a[0], b[1], b[0]); });
  return { p: Float32Array.from(p), n: Float32Array.from(n), ix: Uint16Array.from(ix) };
}
export function gridGeometry(q: GridPack) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(q.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(q.n, 3)); g.setIndex(new THREE.BufferAttribute(q.ix, 1)); return g;
}

/** Chodniki z krawężnikiem jako prawdziwa bryła nad jezdnią. */
export function buildWalks(walks: Surfaces['walks'], H: HeightFn, b: MeshBuilder) {
  for (const w of walks) {
    const P = (p: readonly [number, number], h: number): V3 => [p[0], H(p[0], p[1]) + h, -p[1]];
    const mix = (i: number, t: number): [number, number] => [w.left[i]![0] + (w.right[i]![0] - w.left[i]![0]) * t, w.left[i]![1] + (w.right[i]![1] - w.left[i]![1]) * t];
    const W = Math.hypot(w.left[0]![0] - w.right[0]![0], w.left[0]![1] - w.right[0]![1]), kb = 0.15 / W;
    const strip = (mat: string, i: number, t0: number, t1: number, d0: number, d1: number, col: string, wx = true) => {
      const a = P(mix(i, t0), w.h[i]! + d0), q = P(mix(i, t1), w.h[i]! + d1), c = P(mix(i + 1, t1), w.h[i + 1]! + d1), e = P(mix(i + 1, t0), w.h[i + 1]! + d0);
      // Krawężnik ma UV wzdłuż biegu, żeby co metr wypadała fuga między elementami.
      const uv = (v: V3): [number, number] => (wx && mat === 'krawez' ? [w.s[i]! + (v === c || v === e ? w.s[i + 1]! - w.s[i]! : 0), 40 + (v === a || v === e ? t0 : t1) * W] : wx ? [v[0], -v[2]] : [w.s[i]! + (v === c || v === e ? w.s[i + 1]! - w.s[i]! : 0), v[1]]);
      const T = w.side > 0 ? [a, q, c, e] : [q, a, e, c];
      b.tri(mat, T[0]!, T[1]!, T[2]!, uv(T[0]!), uv(T[1]!), uv(T[2]!), col); b.tri(mat, T[0]!, T[2]!, T[3]!, uv(T[0]!), uv(T[2]!), uv(T[3]!), col);
    };
    for (let i = 0; i < w.s.length - 1; i++) {
      const red = '#b5857a', grey = '#c9c6be', split = 0.52;
      const joint = '#b9b6ad', dol = Math.min(0.04, w.h[i]! * 0.4);
      strip('krawez', i, 0, 0, -w.h[i]! - 0.05, -w.h[i]! + dol, '#7f7b70', false); if (w.h[i]! > dol + 0.04) strip('krawez', i, 0, 0, -w.h[i]! + dol, -0.034, '#aba79c', false); strip('krawez', i, 0, kb * 0.07, -0.034, -0.014, joint); strip('krawez', i, kb * 0.07, kb * 0.2, -0.014, -0.002, joint); strip('krawez', i, kb * 0.2, kb, -0.002, 0, joint);
      strip('chodnik', i, kb, split, 0, 0, w.red[i] ? red : grey); strip('chodnik', i, split, 1 - kb * 0.5, 0, 0, w.red[i]! ? red : grey);
      strip('krawez', i, 1 - kb * 0.5, 1, 0.005, 0.005, '#aaa8a2'); strip('krawez', i, 1, 1, 0.005, -w.h[i]! - 0.1, '#aaa8a2', false);
    }
  }
}
