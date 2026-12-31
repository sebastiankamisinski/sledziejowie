import * as THREE from 'three';
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mk = (fs: string, u: Record<string, unknown>, o: THREE.ShaderMaterialParameters = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])), depthTest: false, depthWrite: false, toneMapped: false, ...o });

/** Obraz końcowy: scena w HDR z MSAA → okluzja z bufora głębi (½) → poświata (¼) → ACES, lekka korekcja. */
export class Post {
  private rt: THREE.WebGLRenderTarget; private ao: THREE.WebGLRenderTarget; private aoB: THREE.WebGLRenderTarget; private b0: THREE.WebGLRenderTarget; private b1: THREE.WebGLRenderTarget; private quad = new FullScreenQuad();
  private mAo; private mBlur; private mBright; private mGauss; private mOut; private ldr: THREE.WebGLRenderTarget; private mFx: THREE.ShaderMaterial; private size = new THREE.Vector2();
  constructor(private gl: THREE.WebGLRenderer, samples: number, aoSamples: number, private cap: number) {
    const depth = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType), small = { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat, samples, depthTexture: depth });
    this.ao = new THREE.WebGLRenderTarget(1, 1, { ...small, format: THREE.RGFormat, type: THREE.HalfFloatType }); this.aoB = this.ao.clone(); this.b0 = new THREE.WebGLRenderTarget(1, 1, { ...small, type: THREE.HalfFloatType }); this.b1 = this.b0.clone();
    this.mAo = mk(/* glsl */ `
      varying vec2 vUv; uniform sampler2D tD; uniform vec4 uP; uniform vec2 uPx; uniform float uNear,uFar;
      float lin(float d){return uNear*uFar/(uFar-d*(uFar-uNear));}
      vec3 pos(vec2 uv){float z=lin(textureLod(tD,uv,0.).r);return vec3((uv*2.-1.)*uP.xy*z,-z);}
      void main(){
        vec3 p=pos(vUv); float z=-p.z; if(z>110.){gl_FragColor=vec4(1.,z,0.,1.);return;}
        // Normalna z głębi: po mniejszej różnicy, żeby krawędzie nie świeciły.
        vec3 l=p-pos(vUv-vec2(uPx.x,0.)),r=pos(vUv+vec2(uPx.x,0.))-p,b=p-pos(vUv-vec2(0.,uPx.y)),t=pos(vUv+vec2(0.,uPx.y))-p;
        vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
        float a0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,occ=0.,wide=0.; const int N=${aoSamples};
        for(int i=0;i<N;i++){
          float k=(float(i)+.5)/float(N),a=a0+float(i)*2.39996; bool big=i%2==1; float R=big?1.9:.42;
          vec2 o=vec2(cos(a),sin(a))*sqrt(k)*min(R/(uP.y*z)*.5,.16); o.x*=uP.y/uP.x;
          vec3 v=pos(vUv+o)-p; float d2=dot(v,v),c=max(dot(v,n)/sqrt(d2+1e-5)-.09-.0025*z,0.),f=max(0.,1.-d2/(R*R*1.6));
          if(big)wide+=c*f;else occ+=c*f;
        }
        float s=2.*(occ*1.25+wide*1.05)/float(N); s=clamp(1.-s*1.35,0.,1.); s=mix(s,1.,smoothstep(50.,110.,z));
        gl_FragColor=vec4(s,z,0.,1.);
      }`, { tD: depth, uP: new THREE.Vector4(), uPx: new THREE.Vector2(), uNear: 0.06, uFar: 1400 });
    this.mBlur = mk(/* glsl */ `varying vec2 vUv; uniform sampler2D tA; uniform vec2 uPx; void main(){vec2 c=texture2D(tA,vUv).rg;float s=0.,w=0.;for(int j=-2;j<=1;j++)for(int i=-2;i<=1;i++){vec2 q=texture2D(tA,vUv+(vec2(float(i),float(j))+.5)*uPx).rg;float k=exp(-abs(q.g-c.g)/(.03*c.g+.02));s+=q.r*k;w+=k;}gl_FragColor=vec4(w>.01?s/w:c.r,c.g,0.,1.);}`, { tA: this.ao.texture, uPx: new THREE.Vector2() });
    this.mBright = mk('varying vec2 vUv; uniform sampler2D tC; uniform vec2 uPx; void main(){vec3 c=vec3(0.);for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec3 q=min(texture2D(tC,vUv+(vec2(float(i),float(j))-.5)*2.*uPx).rgb,vec3(12.));c+=q*smoothstep(1.15,2.6,max(q.r,max(q.g,q.b)));}gl_FragColor=vec4(c*.25,1.);}', { tC: this.rt.texture, uPx: new THREE.Vector2() });
    this.mGauss = mk('varying vec2 vUv; uniform sampler2D tC; uniform vec2 uD; void main(){vec3 c=texture2D(tC,vUv).rgb*.1964;c+=(texture2D(tC,vUv+uD*1.4117).rgb+texture2D(tC,vUv-uD*1.4117).rgb)*.2969;c+=(texture2D(tC,vUv+uD*3.2941).rgb+texture2D(tC,vUv-uD*3.2941).rgb)*.0944;c+=(texture2D(tC,vUv+uD*5.6).rgb+texture2D(tC,vUv-uD*5.6).rgb)*.0105;gl_FragColor=vec4(c,1.);}', { tC: null, uD: new THREE.Vector2() });
    this.ldr = new THREE.WebGLRenderTarget(1, 1, small); this.mFx = new THREE.ShaderMaterial({ vertexShader: FXAAShader.vertexShader, fragmentShader: FXAAShader.fragmentShader, uniforms: { tDiffuse: { value: this.ldr.texture }, resolution: { value: new THREE.Vector2() } }, depthTest: false, depthWrite: false, toneMapped: false });
    this.mOut = mk(/* glsl */ `
      varying vec2 vUv; uniform sampler2D tC,tA,tB; uniform vec2 uPx; uniform float uSh;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      // ACES jak w three.js; liczone tutaj, bo obraz idzie najpierw do bufora wygładzania.
      vec3 aces(vec3 c){const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=I*(c*1.8);vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;return clamp(O*(a/b),0.,1.);}
      void main(){
        vec3 c=texture2D(tC,vUv).rgb;
        if(uSh>0.){ vec3 n0=texture2D(tC,vUv+vec2(uPx.x,0.)).rgb,n1=texture2D(tC,vUv-vec2(uPx.x,0.)).rgb,n2=texture2D(tC,vUv+vec2(0.,uPx.y)).rgb,n3=texture2D(tC,vUv-vec2(0.,uPx.y)).rgb; vec3 lo=min(c,min(min(n0,n1),min(n2,n3))),hi=max(c,max(max(n0,n1),max(n2,n3))); c=clamp(c+(c*4.-n0-n1-n2-n3)*uSh,lo,hi); }
        float a=texture2D(tA,vUv).r;
        // Okluzja mocniej działa w cieniu niż w pełnym słońcu.
        float lum=dot(c,vec3(.2126,.7152,.0722)); a=mix(a,1.,smoothstep(.35,1.6,lum)*.45); c*=mix(vec3(a),vec3(1.),vec3(.0,.02,.05)*(1.-a));
        c+=texture2D(tB,vUv).rgb*.085;
        vec3 o=aces(c); o=mix(1.055*pow(o,vec3(1./2.4))-.055,o*12.92,step(o,vec3(.0031308))); float g=dot(o,vec3(.299,.587,.114));
        o=mix(vec3(g),o,.98); o=mix(o,o*o*(3.-2.*o),.2); o*=mix(vec3(1.02,1.,.965),vec3(1.012,1.,.985),smoothstep(.2,.8,g));
        vec2 q=vUv-.5; o*=1.-dot(q,q)*.24; o+=(h(gl_FragCoord.xy)-.5)/255.;
        gl_FragColor=vec4(o,1.);
      }`, { tC: this.rt.texture, tA: this.aoB.texture, tB: this.b0.texture, uPx: new THREE.Vector2(), uSh: 0 });
  }
  /** Skala rozdzielczości sceny (napisy interfejsu zostają ostre). */
  scale = 1;
  resize() {
    const s = this.gl.getDrawingBufferSize(this.size), k = this.scale * Math.min(1, Math.sqrt(this.cap / (s.x * s.y))), w = Math.round(s.x * k), h = Math.round(s.y * k); this.mOut.uniforms.uSh!.value = k < 0.99 ? 0.22 : 0.08; this.ldr.setSize(w, h); this.mFx.uniforms.resolution!.value.set(1 / w, 1 / h); this.mOut.uniforms.uPx!.value.set(1 / w, 1 / h); this.rt.setSize(w, h); const w2 = Math.ceil(w / 2), h2 = Math.ceil(h / 2), w4 = Math.ceil(w / 4), h4 = Math.ceil(h / 4);
    this.ao.setSize(w2, h2); this.aoB.setSize(w2, h2); this.b0.setSize(w4, h4); this.b1.setSize(w4, h4); this.mAo.uniforms.uPx!.value.set(1 / w, 1 / h); this.mBlur.uniforms.uPx!.value.set(1 / w2, 1 / h2); this.mBright.uniforms.uPx!.value.set(1 / w, 1 / h);
  }
  private pass(m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget | null) { this.quad.material = m; this.gl.setRenderTarget(t); this.quad.render(this.gl); }
  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera) {
    const gl = this.gl; gl.setRenderTarget(this.rt); gl.render(scene, cam); const t = Math.tan((cam.fov * Math.PI) / 360), sh = gl.shadowMap.autoUpdate; gl.shadowMap.autoUpdate = false;
    this.mAo.uniforms.uP!.value.set(t * cam.aspect, t, 0, 0); this.pass(this.mAo, this.ao); this.pass(this.mBlur, this.aoB); this.pass(this.mBright, this.b0);
    for (const [a, b, x, y] of [[this.b0, this.b1, 1 / this.b0.width, 0], [this.b1, this.b0, 0, 1 / this.b0.height], [this.b0, this.b1, 2 / this.b0.width, 0], [this.b1, this.b0, 0, 2 / this.b0.height]] as const) { this.mGauss.uniforms.tC!.value = a.texture; this.mGauss.uniforms.uD!.value.set(x, y); this.pass(this.mGauss, b); }
    this.pass(this.mOut, this.ldr); this.pass(this.mFx, null); gl.shadowMap.autoUpdate = sh;
  }
}
