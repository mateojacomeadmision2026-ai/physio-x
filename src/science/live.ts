import { sat } from "./core";
export const settings = [
  "Esfuerzo",
  "Estrés",
  "Déficit de volumen",
  "Hipoventilación",
  "Altitud",
  "Calor",
  "Frío",
  "Bipedestación",
];
export const scenarios: Record<string, number[]> = {
  Reposo: [0, 0, 0, 0, 0, 0, 0, 0],
  "Ejercicio moderado": [45, 0, 0, 0, 0, 0, 0, 0],
  "Ejercicio intenso": [100, 0, 0, 0, 0, 0, 0, 0],
  Estrés: [0, 80, 0, 0, 0, 0, 0, 0],
  Deshidratación: [0, 0, 80, 0, 0, 0, 0, 0],
  Hipoventilación: [0, 0, 0, 80, 0, 0, 0, 0],
  Altitud: [0, 0, 0, 0, 80, 0, 0, 0],
  Calor: [0, 0, 0, 0, 0, 90, 0, 0],
  Frío: [0, 0, 0, 0, 0, 0, 90, 0],
  "Al ponerse de pie": [0, 0, 0, 0, 0, 0, 0, 100],
};
export const rest = {
  time: 0,
  fc: 72,
  vs: 75,
  fr: 12,
  vt: 500,
  r: 16.5,
  co2: 40,
  vo: 250,
  feedback: 0,
  bar: 760,
  heat: 37,
};
export type Body = typeof rest;
export function read(b: Body) {
  const gc = (b.fc * b.vs) / 1000,
    va = (b.fr * (b.vt - 150)) / 1000,
    po = Math.max(0, 0.21 * (b.bar - 47) - b.co2 / 0.8);
  return {
    fc: b.fc,
    fr: b.fr,
    vs: b.vs,
    gc,
    va,
    pam: gc * b.r + 4,
    co2: b.co2,
    so: sat(po),
    vo: b.vo,
    ph: 6.1 + Math.log10(24 / (0.03 * b.co2)),
    heat: b.heat,
    feedback: b.feedback,
  };
}
export type Metric = keyof ReturnType<typeof read>;
export const metrics: Record<Metric, [string, string]> = {
  fc: ["Frecuencia cardíaca", "lpm"],
  fr: ["Frec. respiratoria", "rpm"],
  so: ["Saturación estimada", "%"],
  gc: ["Gasto cardíaco", "L/min"],
  pam: ["Presión media", "mmHg"],
  vs: ["Volumen sistólico", "mL"],
  va: ["Ventilación alveolar", "L/min"],
  co2: ["CO₂ alveolar", "mmHg"],
  ph: ["pH con HCO₃⁻ fijo", "pH"],
  vo: ["Consumo de O₂", "mL/min"],
  heat: ["Temperatura", "°C"],
  feedback: ["Barorreflejo", "u. rel."],
};
export function step(b: Body, values: number[], dt = 0.25): Body {
  if (
    values.length !== 8 ||
    values.some((x) => !Number.isFinite(x) || x < 0 || x > 100) ||
    !(dt > 0 && dt <= 0.5)
  )
    throw Error("Parámetros de integración");
  const [e, s, v, h, a, w, f, o] = values.map((x) => x / 100);
  const towards = (x: number, y: number, t: number) =>
    x + (y - x) * -Math.expm1(-dt / t);
  const { pam, va } = read(b);
  const feedback = towards(
    b.feedback,
    Math.max(-1, Math.min(1, (93 + 18 * e - pam) / 28)),
    3,
  );
  const next = {
    time: b.time + dt,
    feedback,
    fc: towards(
      b.fc,
      72 + 90 * e + 22 * s + 16 * feedback + 11 * a + 10 * w,
      5,
    ),
    vs: towards(b.vs, 75 + 26 * e - 22 * v - 14 * o, 2),
    r: towards(
      b.r,
      (16.5 / (1 + 1.45 * e)) *
        (1 + 0.23 * feedback + 0.12 * s - 0.12 * w + 0.18 * f),
      6,
    ),
    fr: towards(b.fr, (12 + 19 * e + 3 * s + 5 * a) * (1 - 0.36 * h), 7),
    vt: towards(b.vt, 500 + 710 * e, 7),
    vo: towards(b.vo, 250 + 1750 * e + 60 * f, 10),
    co2: towards(b.co2, (0.863 * 0.8 * b.vo) / va, 18),
    bar: towards(b.bar, 760 - 260 * a, 3),
    heat: towards(b.heat, 37 + 1.1 * e + 0.6 * w - 0.5 * f, 240),
  };
  if (!Object.values(next).every(Number.isFinite))
    throw Error("Estado inestable");
  return next;
}
