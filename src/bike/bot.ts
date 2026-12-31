import { clamp } from '../core/util';
import { dist } from '../osm/projection';
import type { Trasa } from '../osm/nav';
import type { Bike, Input } from './physics';

/** Rowerzysta testowy: jedzie po trasie prawą stroną, zwalnia przed zakrętem i staje na końcu. */
export const jazda = (trasa: Trasa, s: number, k: Bike, kmh = 18, off = 1.6): Partial<Input> => {
  const T = trasa.len, L = 3.5 + k.v * 0.5, a = trasa.point(s + L), b = trasa.point(s + L + 1), n = dist(a, b) || 1, o = s > 34 && T - s > 60 ? off : s > 34 ? 0.6 : 0, tx = a[0] + ((b[1] - a[1]) / n) * o, ty = a[1] - ((b[0] - a[0]) / n) * o, wrap = (e: number) => Math.atan2(Math.sin(e), Math.cos(e)), e = wrap(Math.atan2(tx - k.x, ty - k.y) - k.heading), far = trasa.point(s + L + k.v * 1.8), f0 = trasa.point(s + L + k.v * 1.8 - 1), g = Math.abs(wrap(Math.atan2(far[0] - f0[0], far[1] - f0[1]) - k.heading)), want = (T - s < 4 ? 0 : Math.abs(e) > 0.35 || g > 0.6 ? 8 : kmh) / 3.6;
  return { steer: clamp(e * 2.6, -1, 1), power: k.v < want ? 0.8 : 0, rear: k.v > want + 0.6 ? 0.5 : 0, front: T - s < 3 ? 0.6 : 0 };
};
