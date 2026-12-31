import * as THREE from 'three';
import type { Atlas } from '../core/atlas';
import type { Tex, Textures } from './textures';
const LOS = 'float ls(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}';
/** Kostka 20 × 10 cm w układzie rzędów: każda ma własny odcień, w fugach piasek i mech, miejscami tłuste ciemniejsze plamy. */
export const KOSTKA = /* glsl */ `${LOS}
  vec3 kostka(vec3 c,vec2 u,vec3 m1,vec3 m2,float d){ float r=floor(u.y*16.),x=u.x*8.+mod(r,2.)*.5; vec2 id=vec2(floor(x),r),f=vec2(fract(x),fract(u.y*16.)); float h=ls(id),z=smoothstep(28.,9.,d);
    c*=mix(1.,.86+.27*h,z)*mix(vec3(1.),mix(vec3(1.04,1.,.95),vec3(.96,1.,1.03),ls(id+31.)),z); float e=min(min(f.x,1.-f.x)*2.,min(f.y,1.-f.y)),fu=smoothstep(.10,.03,e)*smoothstep(20.,5.,d);
    c=mix(c,mix(vec3(.30,.27,.21),vec3(.10,.14,.045),smoothstep(.5,.68,m2.g)),fu*(.25+.35*m1.b)); return c*(1.-.22*smoothstep(.55,.8,m1.r*.6+m2.b*.4)); }`;
const DODATEK = {
  '': '', mur: 'float sm=texture2D(uMac,vec2(hz/2.9+.02*sin(vWp.y*1.7+hz),vWp.y/12.)).b; diffuseColor.rgb*=1.-.06*smoothstep(.5,.9,sm);',
  dach: 'vec2 ti=floor(vMapUv*8.); float tz=smoothstep(70.,20.,length(vViewPosition)),th=ls(ti); diffuseColor.rgb*=mix(1.,.91+.17*th,tz); diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.91,.76),smoothstep(.56,.80,a.g*.6+b.r*.4));',
  krawez: 'float kx=vMapUv.x*ROZM,kd=length(vViewPosition),kf=min(fract(kx),1.-fract(kx)); diffuseColor.rgb*=mix(1.,.88+.20*ls(vec2(floor(kx),floor(hz/40.))),smoothstep(70.,25.,kd)); diffuseColor.rgb*=1.-.62*smoothstep(.012,.005,kf)*smoothstep(26.,8.,kd); vec3 kb=texture2D(uMac,vec2(hz,vWp.x-vWp.z)/2.3).rgb; diffuseColor.rgb*=mix(vec3(1.),vec3(.70,.69,.62),smoothstep(.45,.8,kb.b*.6+kb.g*.4));',
  kostka: 'diffuseColor.rgb=kostka(diffuseColor.rgb,vMapUv,texture2D(uMac,vWp.xz/9.).rgb,texture2D(uMac,vWp.xz/2.7+.4).rgb,length(vViewPosition));',
};
/** Wnętrze okna: pokój z przesunięciem zależnym od kąta patrzenia, a przed nim firanka, zasłony albo roleta. Wystrój wybiera odcień szarości w kolorze wierzchołka; barwne szkło (witryny) zostaje bez firanek. */
const WNETRZE = /* glsl */ `
  vec3 wnetrze(vec2 uv,vec3 vc){
    float dom=1.-step(.004,abs(vc.r-vc.b)), nr=floor((1.055*pow(vc.g,1./2.4)-.055)*255.+.5), s=oh(nr+.5), s2=oh(nr+7.5), s3=oh(nr+19.5);
    vec3 Nw=normalize(vNo), Vw=normalize(cameraPosition-vWo); if(dot(Nw,Vw)<0.)Nw=-Nw; vec3 T=floor(normalize(cross(vec3(0.,1.,0.),Nw)+vec3(1e-5))*256.+.5)/256.; float vn=max(dot(Vw,Nw),.22); vec2 pq=vec2(dot(Vw,T),Vw.y)/vn;
    float hz=dot(vWo,T), blisko=smoothstep(60.,12.,length(cameraPosition-vWo));
    // Pokój 2,2 m za szybą: jaśniejsza ściana, ciemne meble przy podłodze, smuga światła spod okna.
    vec2 q=vec2(hz,vWo.y)-pq*2.2; float sc=on(q.x*.9+s*40.),me=smoothstep(.1,-.1,uv.y-pq.y*.9-.12-.45*on(q.x*1.7+s2*30.));
    vec3 pokoj=mix(vec3(.085,.080,.072),vec3(.15,.138,.12),sc)*mix(1.,.38,me)*(.75+.5*uv.y);
    if(dom<.5) return mix(pokoj*1.2,vc*.22,.35);
    vec2 u=uv-pq*vec2(.05,.03); float f=mix(.5,.5+.5*sin((hz-pq.x*.07)*(62.+s2*30.)+sin(hz*21.)*1.4),blisko), a=0.; vec3 t=vec3(.62,.615,.59)*(.70+.30*f);
    if(s<.38) a=.80+.12*f;                                             // firanka na całe okno
    else if(s<.60){ float b=.13+.10*s2, w=min(u.x,1.-u.x); a=max(smoothstep(b+.015,b-.015,w)*.95,smoothstep(.72,.76,u.y+.05*sin(u.x*9.+s3*6.))*.75); t=mix(t,t*mix(vec3(.75,.55,.42),vec3(.55,.62,.68),step(.5,s3)),step(.45,s2)*smoothstep(b+.015,b-.015,w)); }
    else if(s<.78){ float d=.22+.6*s2; a=smoothstep(1.-d-.008,1.-d+.008,u.y); t=mix(vec3(.60,.57,.50),vec3(.42,.43,.44),step(.55,s3))*(.94+.06*sin(u.y*mix(0.,110.,step(.3,s3)*blisko))); }
    else { a=smoothstep(.80,.83,u.y)*.55*step(.5,s2); float k=length((u-vec2(.3+.4*s3,.13))*vec2(1.,1.5)); t=mix(t,vec3(.10,.16,.05)*(.7+.6*on(u.x*60.+u.y*40.)),step(k,.16)); a=max(a,smoothstep(.17,.13,k+.04*on(atan(u.y-.13,u.x-.5)*7.))*step(s2,.5)); } // roślina na parapecie
    return mix(pokoj,t,a)*(1.-.35*smoothstep(.88,1.,uv.y));
  }`;
export function buildMaterials(t: Textures, atlas: Atlas) {
  const tx = (q: Tex, rough: number, k = 1, su = 1 / q.size, metal = 0) => {
    const map = q.map.clone(), normalMap = q.normal.clone(); for (const m of [map, normalMap]) { m.repeat.set(su, su); m.needsUpdate = true; }
    return new THREE.MeshStandardMaterial({ map, normalMap, normalScale: new THREE.Vector2(k, k), roughness: rough, metalness: metal, vertexColors: true });
  };
  const flat = (roughness: number, metalness = 0, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ roughness, metalness, vertexColors: true, ...o });
  // Szyba: ciemne wnętrze i zasłony po bokach; niebo odbija się w IBL.
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d')!; const lg = g.createLinearGradient(0, 0, 0, 128); lg.addColorStop(0, '#5a6468'); lg.addColorStop(0.5, '#2c3336'); lg.addColorStop(1, '#1d2224'); g.fillStyle = lg; g.fillRect(0, 0, 128, 128);
  for (const s of [0, 1]) for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(215,212,204,${0.5 - i * 0.03 + (i % 2) * 0.12})`; const x = i * 3.4; g.fillRect(s ? 124.6 - x : x, 0, 3.4, 128); } g.fillStyle = 'rgba(225,223,216,.4)'; g.fillRect(0, 0, 128, 20);
  const curtain = new THREE.CanvasTexture(c); curtain.colorSpace = THREE.SRGBColorSpace;
  const p = document.createElement('canvas'); p.width = 128; p.height = 128; const h = p.getContext('2d')!; h.fillStyle = '#0f1a33'; h.fillRect(0, 0, 128, 128); h.strokeStyle = '#2b3c62'; h.lineWidth = 1.5; for (let i = 0; i <= 6; i++) { h.beginPath(); h.moveTo((i * 128) / 6, 0); h.lineTo((i * 128) / 6, 128); h.stroke(); } for (let i = 0; i <= 8; i++) { h.beginPath(); h.moveTo(0, i * 16); h.lineTo(128, i * 16); h.stroke(); } h.strokeStyle = '#aeb6bd'; h.lineWidth = 4; h.strokeRect(1, 1, 126, 126);
  const pv = new THREE.CanvasTexture(p); pv.colorSpace = THREE.SRGBColorSpace; pv.wrapS = pv.wrapT = THREE.RepeatWrapping; pv.repeat.set(1 / 1.03, 1 / 1.6);
  // Panel ogrodzeniowy: prawdziwa siatka drutów w alfie.
  const mesh = (w: number, hh: number, line: number, diag: boolean) => { const q = document.createElement('canvas'); q.width = q.height = 256; const k = q.getContext('2d')!; k.clearRect(0, 0, 256, 256); k.strokeStyle = '#fff'; k.lineWidth = line; if (diag) { for (let i = -4; i <= 8; i++) { k.beginPath(); k.moveTo(i * 64, 0); k.lineTo(i * 64 + 256, 256); k.moveTo(i * 64, 0); k.lineTo(i * 64 - 256, 256); k.stroke(); } } else { for (let i = 0; i < 4; i++) { k.beginPath(); k.moveTo(i * 64 + 32, 0); k.lineTo(i * 64 + 32, 256); k.stroke(); } k.beginPath(); k.moveTo(0, 128); k.lineTo(256, 128); k.stroke(); } const f = new THREE.CanvasTexture(q); f.wrapS = f.wrapT = THREE.RepeatWrapping; f.repeat.set(1 / w, 1 / hh); f.anisotropy = 8; f.colorSpace = THREE.SRGBColorSpace; return f; };
  const wire = (map: THREE.Texture) => new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, alphaTest: 0.02, roughness: 0.5, vertexColors: true });
  // Zacieki i przebarwienia tynku w układzie świata: dwie fasady nigdy nie wyglądają tak samo.
  const grime = (m: THREE.MeshStandardMaterial, k: number, co: '' | 'dach' | 'kostka' | 'mur' | 'krawez' = '') => { m.onBeforeCompile = (s) => { s.uniforms.uMac = { value: t.macro.map }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform sampler2D uMac;\n' + (co === 'kostka' ? KOSTKA : co === 'dach' || co === 'krawez' ? LOS : '')).replace('#include <color_fragment>', `#include <color_fragment>\n{ float hz=vWp.x+vWp.z; vec3 a=texture2D(uMac,vec2(hz,vWp.y)/11.).rgb, b=texture2D(uMac,vec2(hz/2.6,vWp.y/26.)+.3).rgb; diffuseColor.rgb*=1.-${k.toFixed(2)}*(.55*smoothstep(.45,.75,b.b)+.5*smoothstep(.5,.8,a.g)); diffuseColor.rgb*=.965+.07*a.b; ${DODATEK[co].replace('ROZM', t.plaster.size.toFixed(2))} }`); }; m.customProgramCacheKey = () => `grime${k}${co}`; return m; };
  // Ten sam żwir w czterokrotnym powiększeniu: kamień w gabionach.
  const grube = (m: THREE.MeshStandardMaterial, sk: number) => { for (const k of ['map', 'normalMap', 'roughnessMap'] as const) { const q = m[k]; if (q) { const c = q.clone(); c.repeat.multiplyScalar(sk); c.needsUpdate = true; m[k] = c; } } return m; };
  // Szkło i lakier odbijają nie tylko niebo: poniżej linii horyzontu widać ciemne drzewa i domy, niżej jasną drogę.
  const odbicia = <M extends THREE.MeshStandardMaterial>(m: M, okno = false) => {
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWo,vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWo=(modelMatrix*vec4(position,1.)).xyz;vNo=mat3(modelMatrix)*normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vWo,vNo;
        float oh(float x){return fract(sin(x*127.1)*43758.5);} float on(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(oh(i),oh(i+1.),f);}
        vec3 otoczenie(vec3 r,vec3 e){ float a=atan(r.z,r.x)*3.2+(vWo.x+vWo.z)*.03,t=.07+on(a*2.)*.13+on(a*9.)*.04+on(a*31.)*.018,k=smoothstep(t+.012,t-.012,r.y),g=smoothstep(-.02,-.14,r.y);
          return mix(e,mix(mix(vec3(.075,.105,.05)*(.6+.8*on(a*23.)),vec3(.42,.39,.34)*(.7+.5*on(a*5.)),smoothstep(.62,.7,on(a*4.+9.))*smoothstep(t*.8,t*.5,r.y)),vec3(.20,.20,.185),g),k); }${okno ? WNETRZE : ''}`)
        .replace('#include <map_fragment>', okno ? 'diffuseColor.rgb=wnetrze(vMapUv,vColor.rgb);' : '#include <map_fragment>').replace('#include <color_fragment>', okno ? '' : '#include <color_fragment>')
        .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
        #ifdef USE_ENVMAP
        { vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
          radiance=mix(radiance,otoczenie(rw,radiance),1.-smoothstep(.1,.5,material.roughness));
          #ifdef USE_CLEARCOAT
          clearcoatRadiance=otoczenie(rw,clearcoatRadiance);
          #endif
        }
        #endif`);
    }; m.customProgramCacheKey = () => `odbicia${okno}`; return m;
  };
  return {
    siding: grime(tx(t.siding, 0.6, 1), 0.12), deski: tx(t.boards, 0.9, 1), pustak: tx(t.block, 0.95, 1), kamienie: tx(t.stones, 0.92, 1), kamienieD: grube(tx(t.stones, 0.92, 1), 0.6), eternit: grime(tx(t.rhomb, 0.9, 1), 0.25),
    tynk: grime(tx(t.plaster, 0.95, 0.55), 0.06, 'mur'), cokol: grime(tx(t.plaster, 0.95, 1.4), 0.2), dachowka: grime(tx(t.tile, 0.72, 1.3), 0.35, 'dach'), blacha: grime(tx(t.sheet, 0.45, 1, 0.5, 0.25), 0.2), klinkier: tx(t.brick, 0.85), kora: tx(t.bark, 0.95, 1, 1), beton: grime(tx(t.concrete, 0.92, 0.6), 0.26), chodnik: grime(tx(t.paving, 0.88), 0.1, 'kostka'), krawez: grime(tx(t.plaster, 0.9, 0.4), 0.3, 'krawez'), drewnoL: tx(t.wood, 0.75, 0.6, 1),
    plastik: flat(0.5), metal: flat(0.42, 0.55), zeliwo: flat(0.62, 0.6), guma: flat(0.85), kabel: flat(0.7), gasior: flat(0.65),
    szyba: odbicia(new THREE.MeshPhysicalMaterial({ map: curtain, roughness: 0.04, metalness: 0, vertexColors: true, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.5, specularIntensity: 1 }), true),
    autoszyba: odbicia(new THREE.MeshStandardMaterial({ color: '#262e31', roughness: 0.05, metalness: 0.35, envMapIntensity: 2.1, side: THREE.DoubleSide })),
    lakier: odbicia(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.04, side: THREE.DoubleSide })),
    reflektor: flat(0.12, 0.6), swiatlo: flat(0.18), szklo: flat(0.2), mat: flat(0.9), przezr: new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.28, roughness: 0.06, metalness: 0.1, depthWrite: false, envMapIntensity: 1.6 }), lustro: new THREE.MeshStandardMaterial({ color: '#dfe6ea', roughness: 0.03, metalness: 1 }),
    pv: new THREE.MeshPhysicalMaterial({ map: pv, vertexColors: true, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }), panel: wire(mesh(0.2, 0.4, 7, false)), siatka: wire(mesh(0.24, 0.24, 4, true)), napisy: atlas.mat,
  } as Record<string, THREE.Material>;
}
