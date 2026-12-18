export type Point = [number, number];
export type Parameter = {
  label: string;
  unit: string;
  min: number;
  max: number;
  initial: number;
  step: number;
};
export type Model = {
  id: string;
  system: number;
  name: string;
  output: string;
  unit: string;
  equation: string;
  params: Parameter[];
  fn: (...p: number[]) => number;
  notes: string;
  kind: "Analítico" | "Conceptual" | "Dinámico";
  version: string;
};
export const initial = (m: Model) => m.params.map((p) => p.initial);
export function calculate(m: Model, values: number[]) {
  if (
    values.length !== m.params.length ||
    values.some(
      (v, i) =>
        !Number.isFinite(v) || v < m.params[i].min || v > m.params[i].max,
    )
  )
    throw Error("Parámetro fuera del intervalo");
  const y = m.fn(...values);
  if (!Number.isFinite(y)) throw Error("Fuera del dominio");
  return y;
}
export function sweep(m: Model, values: number[], index = 0): Point[] {
  const { min, max, step } = m.params[index],
    count = Math.min(320, Math.round((max - min) / step));
  return Array.from({ length: count + 1 }, (_, i) => {
    const x = i === count ? max : min + ((max - min) * i) / count;
    const p = [...values];
    p[index] = x;
    return [x, calculate(m, p)];
  });
}
export const fmt = (n: number, digits = 2) =>
  n !== 0 && Math.abs(n) < 0.001
    ? n.toExponential(2)
    : n.toLocaleString("es-ES", { maximumFractionDigits: digits });
export const gauss = (x: number, center: number, width: number) =>
  Math.exp(-(((x - center) / width) ** 2));
export function ecg(phase: number) {
  return (
    0.12 * gauss(phase, 0.18, 0.035) -
    0.15 * gauss(phase, 0.36, 0.012) +
    gauss(phase, 0.39, 0.014) -
    0.26 * gauss(phase, 0.42, 0.013) +
    0.28 * gauss(phase, 0.68, 0.065)
  );
}
export const sat = (p: number, p50 = 26.6) =>
  (100 * p ** 2.7) / (p ** 2.7 + p50 ** 2.7);
export const rc = (t: number, r: number, c: number, p: number) =>
  p * Math.exp(-t / (r * c));
export function cycle(t: number, ed: number, es: number) {
  const ramp = (a: number, b: number) =>
    0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, (t - a) / (b - a))));
  const contraction = ramp(0.08, 0.42) - ramp(0.53, 0.95);
  return {
    v: ed - (ed - es) * contraction,
    p:
      6 +
      74 * (ramp(0, 0.08) - ramp(0.42, 0.53)) +
      40 * Math.sin(Math.PI * ramp(0.08, 0.42)),
  };
}
