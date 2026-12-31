import * as THREE from 'three';
import type { Atlas } from '../core/atlas';
import type { Tex, Textures } from './textures';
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
  const walk = tx(t.paving, 0.86);
  // Zacieki i przebarwienia tynku w układzie świata: dwie fasady nigdy nie wyglądają tak samo.
  const grime = (m: THREE.MeshStandardMaterial, k: number) => { m.onBeforeCompile = (s) => { s.uniforms.uMac = { value: t.macro.map }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform sampler2D uMac;').replace('#include <color_fragment>', `#include <color_fragment>\n{ float hz=vWp.x+vWp.z; vec3 a=texture2D(uMac,vec2(hz,vWp.y)/11.).rgb, b=texture2D(uMac,vec2(hz/2.6,vWp.y/26.)+.3).rgb; diffuseColor.rgb*=1.-${k.toFixed(2)}*(.55*smoothstep(.45,.75,b.b)+.5*smoothstep(.5,.8,a.g)); diffuseColor.rgb*=.965+.07*a.b; }`); }; m.customProgramCacheKey = () => `grime${k}`; return m; };
  // Ten sam żwir w czterokrotnym powiększeniu: kamień w gabionach.
  const grube = (m: THREE.MeshStandardMaterial, sk: number) => { for (const k of ['map', 'normalMap', 'roughnessMap'] as const) { const q = m[k]; if (q) { const c = q.clone(); c.repeat.multiplyScalar(sk); c.needsUpdate = true; m[k] = c; } } return m; };
  // Szkło i lakier odbijają nie tylko niebo: poniżej linii horyzontu widać ciemne drzewa i domy, niżej jasną drogę.
  const odbicia = <M extends THREE.MeshStandardMaterial>(m: M) => {
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWo=(modelMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vWo;
        float oh(float x){return fract(sin(x*127.1)*43758.5);} float on(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(oh(i),oh(i+1.),f);}
        vec3 otoczenie(vec3 r,vec3 e){ float a=atan(r.z,r.x)*3.2+(vWo.x+vWo.z)*.03,t=.07+on(a*2.)*.13+on(a*9.)*.04+on(a*31.)*.018,k=smoothstep(t+.012,t-.012,r.y),g=smoothstep(-.02,-.14,r.y);
          return mix(e,mix(vec3(.055,.082,.036)*(.6+.8*on(a*23.)),vec3(.20,.20,.185),g),k); }`)
        .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
        #ifdef USE_ENVMAP
        { vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
          radiance=mix(radiance,otoczenie(rw,radiance),1.-smoothstep(.1,.5,material.roughness));
          #ifdef USE_CLEARCOAT
          clearcoatRadiance=otoczenie(rw,clearcoatRadiance);
          #endif
        }
        #endif`);
    }; m.customProgramCacheKey = () => 'odbicia'; return m;
  };
  return {
    siding: grime(tx(t.siding, 0.6, 1), 0.12), deski: tx(t.boards, 0.9, 1), pustak: tx(t.block, 0.95, 1), kamienie: tx(t.stones, 0.92, 1), kamienieD: grube(tx(t.stones, 0.92, 1), 0.6), eternit: grime(tx(t.rhomb, 0.9, 1), 0.25),
    tynk: grime(tx(t.plaster, 0.95, 0.55), 0.045), cokol: grime(tx(t.plaster, 0.95, 1.4), 0.16), dachowka: grime(tx(t.tile, 0.66, 1.3), 0.35), blacha: grime(tx(t.sheet, 0.45, 1, 0.5, 0.25), 0.2), klinkier: tx(t.brick, 0.85), kora: tx(t.bark, 0.95, 1, 1), beton: grime(tx(t.concrete, 0.92, 0.6), 0.26), chodnik: walk, krawez: tx(t.plaster, 0.9, 0.3), drewnoL: tx(t.wood, 0.75, 0.6, 1),
    plastik: flat(0.5), metal: flat(0.42, 0.55), zeliwo: flat(0.62, 0.6), guma: flat(0.85), kabel: flat(0.7), gasior: flat(0.65),
    szyba: odbicia(new THREE.MeshPhysicalMaterial({ map: curtain, roughness: 0.04, metalness: 0, vertexColors: true, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.5, specularIntensity: 1 })),
    autoszyba: odbicia(new THREE.MeshStandardMaterial({ color: '#141a1d', roughness: 0.05, metalness: 0.35, envMapIntensity: 1.5, side: THREE.DoubleSide })),
    lakier: odbicia(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.04, side: THREE.DoubleSide })),
    reflektor: flat(0.12, 0.6), swiatlo: flat(0.18), szklo: flat(0.2), mat: flat(0.9), przezr: new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.28, roughness: 0.06, metalness: 0.1, depthWrite: false, envMapIntensity: 1.6 }), lustro: new THREE.MeshStandardMaterial({ color: '#dfe6ea', roughness: 0.03, metalness: 1 }),
    pv: new THREE.MeshPhysicalMaterial({ map: pv, vertexColors: true, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }), panel: wire(mesh(0.2, 0.4, 7, false)), siatka: wire(mesh(0.24, 0.24, 4, true)), napisy: atlas.mat,
  } as Record<string, THREE.Material>;
}
