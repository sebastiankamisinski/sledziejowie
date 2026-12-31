import * as THREE from 'three';
import { rng } from '../core/util';

/** Pozycja słońca: wysokość i azymut w stopniach (azymut od północy zgodnie z zegarem). */
export function sunDirection(alt: number, az: number) {
  const a = (alt * Math.PI) / 180, z = (az * Math.PI) / 180;
  return new THREE.Vector3(Math.sin(z) * Math.cos(a), Math.sin(a), -Math.cos(z) * Math.cos(a));
}
/** Przybliżona pozycja słońca dla Śledziejowic w połowie lipca; godzina CEST. 16:00 → ok. 43° / 251°. */
export function sunAt(hour: number) {
  const lat = (50.0096 * Math.PI) / 180, dec = (21.5 * Math.PI) / 180, H = ((hour - 2 - 12 + 20.0848 / 15 - 0.1) * Math.PI) / 12;
  const alt = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(-Math.sin(H) * Math.cos(dec), Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.sin(lat) * Math.cos(H));
  return { alt: (alt * 180) / Math.PI, az: ((az * 180) / Math.PI + 360) % 360 };
}
const FRAG = /* glsl */ `
varying vec3 vDir; uniform vec3 uSun; uniform sampler2D uN;
// Szum 3D z jednej próbki tekstury (kanały przesunięte o warstwę).
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 r=textureLod(uN,(i.xy+vec2(37.,239.)*i.z+f.xy+.5)/256.,0.).yx;return mix(r.x,r.y,f.z);}
const float LO=1300.,HI=2500.;
float dens(vec3 p,int o){
  float h=(p.y-LO)/(HI-LO);if(h<0.||h>1.)return 0.;vec3 q=p*.001;
  float cov=n3(vec3(q.xz*.30+vec2(4.3,1.7),.5))*.65+n3(vec3(q.xz*.85+9.,3.5))*.35;
  float top=smoothstep(.42,.80,cov);if(top<=0.)return 0.;
  float s=0.,a=.5;vec3 w=q*2.1;for(int i=0;i<o;i++){s+=a*n3(w);w=w*2.07+vec3(3.1,1.7,5.3);a*=.5;}
  s/=1.-a*2.;
  float body=top*smoothstep(0.,.06,h)*(1.-smoothstep(top*.55,top*1.05,h));
  return clamp((s-(1.-body*.72))*3.4,0.,1.);
}
vec3 sky(vec3 d){
  float y=max(d.y,0.),s=max(dot(d,uSun),0.);
  vec3 zen=vec3(.045,.145,.46),mid=vec3(.135,.335,.78),hor=vec3(.47,.63,.83);
  vec3 c=mix(hor,mid,smoothstep(0.,.30,y));c=mix(c,zen,smoothstep(.20,1.,y));
  c+=vec3(1.,.84,.62)*(pow(s,6.)*.10+pow(s,70.)*.35)+vec3(.10,.07,.03)*(1.-smoothstep(0.,.18,y))*(.4+.6*s);
  return c;
}
void main(){
  vec3 d=normalize(vDir),c=sky(d);
  if(d.y>.03){
    float t0=LO/d.y,t1=min(HI/d.y,t0+7000.),dt=(t1-t0)/float(STEPS),j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453),T=1.,mu=dot(d,uSun);vec3 L=vec3(0.);
    float ph=.55+.45*pow(max(mu,0.),3.)+1.1*pow(max(mu,0.),24.);
    for(int i=0;i<STEPS;i++){
      vec3 p=d*(t0+(float(i)+j)*dt);float a=dens(p,5);if(a<.01)continue;
      float l=0.;for(int q=1;q<=4;q++)l+=dens(p+uSun*float(q*q)*38.,3)*float(q)*62.;
      float lit=exp(-l*.0085)*.82+exp(-l*.0018)*.24,h=(p.y-LO)/(HI-LO),e=1.-exp(-a*dt*.012);
      L+=T*e*(vec3(1.34,1.24,1.10)*lit*ph*(1.-.35*exp(-a*7.))*1.35+vec3(.27,.35,.48)*(.55+.75*h));T*=1.-e;if(T<.02)break;
    }
    float fa=smoothstep(.03,.17,d.y);
    c=mix(c,c*T+L,fa);
  }
  if(d.y<0.)c=mix(vec3(.47,.63,.83),vec3(.25,.25,.185),smoothstep(0.,-.12,d.y));
  #ifndef DISC
  // Światło otoczenia mniej niebieskie niż samo niebo: odbicia od murów, drogi i liści.
  c=mix(c,vec3(dot(c,vec3(.25,.6,.15)))*vec3(1.05,1.,.93),.62)*1.12;
  #endif
  #ifdef DISC
  c+=vec3(14.,12.5,10.)*smoothstep(.99985,.99993,dot(d,uSun));
  #endif
  gl_FragColor=vec4(c,1.);
}`;
/** Mgła: gęstość według prawdziwej odległości, barwa cieplejsza i jaśniejsza w stronę słońca. */
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFogV;\n#endif'; THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vFogV=mvPosition.xyz;\n#endif';
THREE.ShaderChunk.fog_pars_fragment = THREE.ShaderChunk.fog_pars_fragment.replace('varying float vFogDepth;', 'varying vec3 vFogV;');
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
  float fogD=length(vFogV)*fogDensity, fogFactor=1.-exp(-fogD*fogD-fogD*.12); vec3 fogC=fogColor;
  #if defined(STANDARD) && NUM_DIR_LIGHTS > 0
  { float s=max(dot(normalize(vFogV),directionalLights[0].direction),0.); fogC+=vec3(.42,.31,.17)*(s*s*s*.55+pow(s,16.)*.5); }
  #endif
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogC,fogFactor);
#endif`;
export const HORIZON = new THREE.Color(0.47, 0.63, 0.83);

/** Niebo liczone raz do sześcianu; to samo niebo daje oświetlenie otoczenia (IBL). */
export function buildSky(renderer: THREE.WebGLRenderer, sun: THREE.Vector3, size: number, steps: number) {
  const N = 256, r = rng(5), a = new Uint8Array(N * N).map(() => r() * 255), nd = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const o = (y * N + x) * 4; nd[o + 1] = a[y * N + x]!; nd[o] = a[((y + 239) % N) * N + ((x + 37) % N)]!; }
  const noise = new THREE.DataTexture(nd, N, N); noise.wrapS = noise.wrapT = THREE.RepeatWrapping; noise.magFilter = noise.minFilter = THREE.LinearFilter; noise.needsUpdate = true;
  const mk = (disc: boolean) => new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { uSun: { value: sun }, uN: { value: noise } }, defines: disc ? { DISC: 1, STEPS: steps } : { STEPS: 16 },
    vertexShader: 'varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: FRAG, toneMapped: false,
  });
  const shot = (disc: boolean, s: number) => {
    const scene = new THREE.Scene(), m = new THREE.Mesh(new THREE.BoxGeometry(10, 10, 10), mk(disc)); scene.add(m);
    const rt = new THREE.WebGLCubeRenderTarget(s, { type: THREE.HalfFloatType, generateMipmaps: false });
    const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping;
    new THREE.CubeCamera(0.1, 100, rt).update(renderer, scene); renderer.toneMapping = tm;
    m.geometry.dispose(); m.material.dispose();
    return rt;
  };
  const bg = shot(true, size), small = shot(false, 128), pm = new THREE.PMREMGenerator(renderer), env = pm.fromCubemap(small.texture).texture;
  small.dispose(); noise.dispose();
  return { background: bg.texture, env };
}
