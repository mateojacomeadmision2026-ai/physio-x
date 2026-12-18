import type { Point } from "./core";
// Modern voltage convention, squid axon at 6.3 °C. V in mV, time in ms.
function ratio(x: number) {
  return Math.abs(x) < 1e-7 ? 10 : x / -Math.expm1(-x / 10);
}
export function hodgkin(current: number, dt = 0.01) {
  if (
    !Number.isFinite(current) ||
    current < 0 ||
    current > 30 ||
    !(dt >= 0.001 && dt <= 0.02)
  )
    throw Error("Fuera de dominio");
  let v = -65,
    m = 0.05293,
    h = 0.59612,
    n = 0.31768;
  const points: Point[] = [];
  for (let i = 0; i <= Math.round(40 / dt); i++) {
    const t = i * dt;
    if (i % Math.round(0.05 / dt) === 0) points.push([t, v]);
    const dv =
      (t >= 5 && t < 30 ? current : 0) -
      120 * m ** 3 * h * (v - 50) -
      36 * n ** 4 * (v + 77) -
      0.3 * (v + 54.387);
    m +=
      dt * (0.1 * ratio(v + 40) * (1 - m) - 4 * Math.exp(-(v + 65) / 18) * m);
    h +=
      dt *
      (0.07 * Math.exp(-(v + 65) / 20) * (1 - h) -
        h / (1 + Math.exp(-(v + 35) / 10)));
    n +=
      dt *
      (0.01 * ratio(v + 55) * (1 - n) - 0.125 * Math.exp(-(v + 65) / 80) * n);
    v += dt * dv;
    if (!Number.isFinite(v) || Math.abs(v) > 150)
      throw Error("Integración inestable");
  }
  return points;
}
