/** Sterowanie palcami. Gałka: na boki skręt; w górę jazda do przodu, w dół hamowanie i cofanie; u ptaka jak drążek samolotu (w górę = nurkuj, w dół = wznoś). Przyciski: szybciej i wolniej. */
export const palce = { x: 0, y: 0, gaz: 0, ham: 0 };
type Przycisk = 'gaz' | 'ham';
const zeruj = () => Object.assign(palce, { x: 0, y: 0, gaz: 0, ham: 0 });
export function dotyk(hamulec: () => void) {
  const ster = document.getElementById('ster')!, galka = ster.firstElementChild as HTMLElement; let id = -1;
  const ruch = (e: PointerEvent) => { const r = ster.getBoundingClientRect(), R = r.width / 2, m = R * 0.62, k = (v: number) => Math.max(-1, Math.min(1, v / m)), x = k(e.clientX - r.left - R), y = k(e.clientY - r.top - r.height / 2), f = (v: number) => (Math.abs(v) < 0.08 ? 0 : Math.sign(v) * Math.abs(v) ** 1.35); palce.x = f(x); const y0 = palce.y; palce.y = Math.abs(y) < 0.25 ? 0 : f(y); if (palce.y > 0 && y0 <= 0) hamulec(); galka.style.transform = `translate(${x * m}px,${y * m}px)`; };
  const koniec = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; palce.x = palce.y = 0; galka.style.transform = ''; };
  ster.addEventListener('pointerdown', (e) => { id = e.pointerId; ster.setPointerCapture(id); ruch(e); }); ster.addEventListener('pointermove', (e) => { if (e.pointerId === id) ruch(e); }); ster.addEventListener('pointerup', koniec); ster.addEventListener('pointercancel', koniec);
  for (const b of document.querySelectorAll<HTMLButtonElement>('#dotyk [data-d]')) {
    const k = b.dataset.d as Przycisk, pusc = () => { palce[k] = 0; b.classList.remove('wcisniety'); };
    b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); palce[k] = 1; b.classList.add('wcisniety'); if (k === 'ham') hamulec(); }); b.addEventListener('pointerup', pusc); b.addEventListener('pointercancel', pusc); b.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  addEventListener('blur', zeruj);
}
