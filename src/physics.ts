// Real-world motion helpers. 1 "metre" = S px (S = character size). g = 9.8 m/s^2 scaled so a toy-size hero feels natural.
export const grav = (S: number) => 9.8 * S * 1.2;

/** Repeated hop with take-off stretch and landing squash. t in seconds. */
export function hop(t: number, S: number, hFrac = 0.35, rest = 0.12) {
  const g = grav(S), h0 = S * hFrac, v = Math.sqrt(2 * g * h0), air = (2 * v) / g, T = air + rest;
  const ph = t % T;
  if (ph >= air) { const k = Math.min(1, (ph - air) / 0.08); return { h: 0, sx: 1 + 0.12 * Math.sin(k * Math.PI), sy: 1 - 0.14 * Math.sin(k * Math.PI), landed: ph - air < 0.04 }; }
  const h = v * ph - 0.5 * g * ph * ph;
  const stretch = 0.08 * Math.sin((ph / air) * Math.PI);
  return { h, sx: 1 - stretch / 2, sy: 1 + stretch, landed: false };
}

/** Free fall from height h0 (px) with bouncing (restitution e). Returns height above ground + impact squash + first impact time. */
export function fall(t: number, h0: number, S: number, e = 0.35) {
  const g = grav(S);
  let tt = t, v = 0, h = h0, impactT = Math.sqrt((2 * h0) / g);
  if (t < impactT) return { h: h0 - 0.5 * g * t * t, squash: 0, impactT };
  tt = t - impactT; v = e * g * impactT;
  for (let i = 0; i < 4; i++) {
    const air = (2 * v) / g;
    if (tt < air) { h = v * tt - 0.5 * g * tt * tt; return { h, squash: tt < 0.05 ? 1 - tt / 0.05 : 0, impactT }; }
    tt -= air; v *= e;
  }
  return { h: 0, squash: 0, impactT };
}

/** Helium balloon: quick accel to terminal velocity (drag), gentle sway. */
export function floatUp(t: number, S: number) {
  const vT = S * 0.5, tau = 0.6;
  return { h: vT * (t - tau * (1 - Math.exp(-t / tau))), dx: Math.sin(t * 2.2) * S * 0.12 * Math.min(1, t) };
}

/** Tossed object: up with initial speed for peak height pk (px), then gravity + bounces. */
export function toss(t: number, pk: number, S: number, e = 0.4) {
  const g = grav(S); let v = Math.sqrt(2 * g * pk), tt = t, first = (2 * v) / g, impact = first;
  for (let i = 0; i < 4; i++) { const air = (2 * v) / g; if (tt < air) return { h: v * tt - 0.5 * g * tt * tt, impactT: impact }; tt -= air; v *= e; }
  return { h: 0, impactT: impact };
}
