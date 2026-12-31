import { clamp, lerp } from '../core/util';
/** Wejście: moc 0–1, hamulec przedni i tylny 0–1, skręt −1 (lewo) … 1 (prawo). */
export interface Input { power: number; front: number; rear: number; steer: number; /** cofanie „na nogach” 0–1 */ back?: number }
export interface World {
  height(x: number, y: number): number;
  surface(x: number, y: number): { kind: string; h: number };
  /** Zwraca wypchnięcie z przeszkody albo null. */
  collide(x: number, y: number, r: number): { nx: number; ny: number; d: number } | null;
}
const G = 9.81, RHO = 1.2;
export const BIKE = { mass: 86, cda: 0.52, wheelbase: 1.05, powerMax: 330, forceMax: 210, gripFront: 0.62, gripRear: 0.34, leanMax: 0.6 };
const CRR: Record<string, number> = { asfalt: 0.007, kostka: 0.011, zwir: 0.02, trawa: 0.045 };

export class Bike {
  x = 0; y = 0; /** kurs: 0 = północ, zgodnie z zegarem */ heading = 0;
  v = 0; lean = 0; steer = 0; crank = 0; wheel = 0; dist = 0; pitch = 0; z = 0; bump = 0; bumpV = 0; braking = 0; pedalling = 0; hit = 0; slip = 0; /** prędkość obrotu, rad/s */ yaw = 0;
  private zs = NaN;
  constructor(private w: World) {}
  reset(x: number, y: number, heading: number) { Object.assign(this, { x, y, heading, v: 0, lean: 0, steer: 0, yaw: 0, pitch: 0, bump: 0, bumpV: 0, zs: NaN }); this.settle(); }
  private settle() { this.z = this.w.height(this.x, this.y) + this.w.surface(this.x, this.y).h; }
  step(i: Input, dt: number) {
    const w = this.w, fx = Math.sin(this.heading), fy = Math.cos(this.heading), s = w.surface(this.x, this.y);
    const slope = (w.height(this.x + fx * 0.9, this.y + fy * 0.9) - w.height(this.x - fx * 0.9, this.y - fy * 0.9)) / 1.8;
    const cos = 1 / Math.hypot(1, slope), sin = slope * cos;
    // Napęd: przy małej prędkości ogranicza siła na pedałach, dalej moc. Powyżej ok. 40 km/h kończy się przełożenie.
    const spin = clamp((11.4 - this.v) / 1.2, 0, 1);
    const drive = i.power * spin * Math.min(BIKE.forceMax, BIKE.powerMax / Math.max(this.v, 0.8));
    const N = BIKE.mass * G * cos, soft = s.kind === 'trawa' ? 0.7 : 1;
    const brake = Math.min(i.front * BIKE.gripFront + i.rear * BIKE.gripRear, 0.82) * N * soft;
    this.slip = i.rear > 0.8 && i.front < 0.1 && this.v > 4 ? 1 : 0;
    const roll = (CRR[s.kind] ?? 0.01) * N, drag = 0.5 * RHO * BIKE.cda * this.v * this.v;
    let a = (drive - BIKE.mass * G * sin - drag) / (BIKE.mass + 3);
    const res = (roll + brake) / (BIKE.mass + 3);
    const nv = this.v + a * dt;
    if (i.back && this.v < 0.15) this.v += (-0.9 * i.back - this.v) * (1 - Math.exp(-dt * 4)); // odpychanie nogami do tyłu
    else this.v = nv > 0 ? Math.max(0, nv - res * dt) : Math.abs(a) < res && this.v > -0.05 ? 0 : Math.max(-0.9, nv);
    if (!i.back && this.v < 0) this.v = Math.min(0, this.v + (res + 1.5) * dt); // stopy na ziemi
    // Skręt. Do ok. 13 km/h prowadzi kierownica (promień od 1,2 m), powyżej ok. 18 km/h przechył: r = v² / (g·tan φ).
    const sp = Math.abs(this.v), slow = clamp(1 - (sp - 3.4) / 1.6, 0, 1);
    const angle = i.steer * lerp(0.88, 0.3, clamp((sp - 0.6) / 4, 0, 1)), yawSlow = (this.v * Math.tan(angle)) / BIKE.wheelbase;
    const wanted = lerp(i.steer * BIKE.leanMax * lerp(1, 0.62, clamp((sp - 5) / 7, 0, 1)), Math.atan((this.v * yawSlow) / G), slow);
    this.lean += (wanted - this.lean) * (1 - Math.exp(-dt * lerp(8, 3.6, clamp(sp / 11, 0, 1))));
    const yawFast = (G * Math.tan(this.lean)) / Math.max(sp, 2.5);
    this.yaw += (lerp(yawFast, yawSlow, slow) - this.yaw) * (1 - Math.exp(-dt * 14));
    const yaw = this.yaw;
    this.heading += yaw * dt;
    const st = sp > 0.5 ? Math.atan((yaw * BIKE.wheelbase) / Math.max(sp, 0.8)) : i.steer * 0.45;
    this.steer += (clamp(st, -0.85, 0.85) - this.steer) * (1 - Math.exp(-dt * 10));
    const d = this.v * dt;
    this.x += Math.sin(this.heading) * d; this.y += Math.cos(this.heading) * d; this.dist += Math.abs(d); this.wheel += d / 0.35;
    this.pedalling += ((i.power > 0.05 ? 1 : 0) - this.pedalling) * (1 - Math.exp(-dt * 6));
    this.crank += this.pedalling * dt * clamp(sp * 1.15, 1.2, 9.5);
    this.braking += (Math.max(i.front, i.rear) - this.braking) * (1 - Math.exp(-dt * 12));
    this.hit = Math.max(0, this.hit - dt * 2);
    const c = w.collide(this.x, this.y, 0.34);
    if (c) {
      this.x += c.nx * c.d; this.y += c.ny * c.d;
      const into = -(Math.sin(this.heading) * c.nx + Math.cos(this.heading) * c.ny) * Math.sign(this.v || 1);
      if (into > 0) {
        if (into * sp > 1) this.hit = clamp(into * sp / 5, this.hit, 1);
        this.v *= Math.max(0, 1 - into * 1.3);
        // Otarcie o przeszkodę obraca rower równolegle do niej.
        const side = Math.sin(this.heading) * c.ny - Math.cos(this.heading) * c.nx;
        this.heading += Math.sign(-side) * into * dt * 2.5;
      }
    }
    // Pion: sprężyna opon wygładza krawężnik i nierówności.
    const t = w.height(this.x, this.y) + w.surface(this.x, this.y).h, prev = Number.isNaN(this.zs) ? t : this.zs, jump = t - prev;
    if (Math.abs(jump) > 0.04 && sp > 0.8) { this.bumpV += jump * 9; if (jump > 0.06) this.v *= 1 - Math.min(0.25, jump * 1.2); }
    this.zs = t; this.z += (t - this.z) * (1 - Math.exp(-dt * 22));
    const rough = s.kind === 'trawa' ? 1 : s.kind === 'zwir' ? 0.7 : s.kind === 'kostka' ? 0.3 : 0.12;
    this.bumpV += (Math.random() - 0.5) * rough * clamp(sp / 6, 0, 1.4) * dt * 14;
    this.bumpV += (-this.bump * 420 - this.bumpV * 24) * dt; this.bump = clamp(this.bump + this.bumpV * dt, -0.06, 0.06);
    this.pitch += (Math.atan(slope) - this.pitch) * (1 - Math.exp(-dt * 10));
  }
}
