import { it, expect } from "vitest";
import { calculate, initial, sweep } from "./core";
import { models, find } from "./models";
import { step, scenarios, read, rest } from "./live";
import { hodgkin } from "./hh";
it.each(models)("$id · barrido y dominio", (m) => {
  const x = initial(m);
  m.params.forEach((p, i) => {
    expect(sweep(m, x, i).every((a) => a.every(Number.isFinite))).toBe(true);
    for (const v of [NaN, Infinity, p.min - p.step, p.max + p.step]) {
      const bad = x.slice();
      bad[i] = v;
      expect(() => calculate(m, bad)).toThrow();
    }
  });
});
const samples: [string, number][] = [
  ["gc", 5.25],
  ["fe", 58.333],
  ["r", 111.418],
  ["ve", 6],
  ["va", 4.2],
  ["clear", 125],
  ["gfr", 125],
  ["ph", 7.401],
  ["nernst", -89.06],
  ["osm", 290],
  ["cao", 19.983],
  ["vo", 250],
  ["heat", 24],
  ["enzyme", 5],
  ["wind", 81.243],
  ["hct", 44],
  ["sum", 8.033],
  ["delivery", 1000],
  ["pump", 180],
  ["fick", 20],
  ["co2", 41.095],
  ["syn", -300],
  ["osmo", 100],
  ["cap", 0.7],
  ["pam", 93],
];
it.each(samples)("%s · referencia %s", (id, y) => {
  const m = find(id);
  expect(calculate(m, initial(m))).toBeCloseTo(y, 1);
});
it("unidades de Poiseuille y ley de cuarta potencia", () => {
  const r = find("r").fn,
    flow = find("flow").fn;
  expect((flow(1, 10, 3.5, 10) / 1000) * r(1, 3.5, 10)).toBeCloseTo(10);
  expect(r(1, 3, 4) / r(2, 3, 4)).toBeCloseTo(16);
});
it("GHK con permeabilidades nulas para sodio y cloruro", () =>
  expect(find("ghk").fn(5, 140, 0, 0, 37)).toBeCloseTo(
    find("nernst").fn(5, 140, 37),
  ));
it("Hodgkin-Huxley, estabilidad, umbral y convergencia de pico", () => {
  const peak = (a: number, h: number) =>
    Math.max(...hodgkin(a, h).map((p) => p[1]));
  expect(peak(0, 0.01)).toBeLessThan(-64);
  expect(peak(10, 0.01)).toBeGreaterThan(35);
  expect(Math.abs(peak(10, 0.01) - peak(10, 0.005))).toBeLessThan(1);
});
it.each(Object.entries(scenarios))(
  "%s · estabilidad y convergencia",
  (name, params) => {
    const run = (dt: number) => {
      let b = rest;
      for (let i = 0; i < 120 / dt; i++) b = step(b, params, dt);
      return read(b);
    };
    const a = run(0.25),
      b = run(0.125);
    Object.values(a).forEach((v, i) =>
      expect(Math.abs(v - Object.values(b)[i])).toBeLessThan(0.1),
    );
    if (name.includes("Ejercicio")) expect(a.gc).toBeGreaterThan(9);
    if (name === "Altitud") expect(a.so).toBeLessThan(96);
    if (name === "Hipoventilación") expect(a.ph).toBeLessThan(7.4);
  },
);
it("rampas cardíacas conservan volumen en ambas fases isovolumétricas", async () => {
  const { cycle } = await import("./core");
  expect(cycle(0.05, 120, 50).v).toBe(120);
  expect(cycle(0.5, 120, 50).v).toBe(50);
  expect(cycle(1, 120, 50).v).toBe(cycle(0, 120, 50).v);
  expect(cycle(1, 120, 50).p).toBeCloseTo(cycle(0, 120, 50).p, 12);
});
it("agua libre, contracorriente y signos de retroalimentación", () => {
  expect(find("freewater").fn(600, 1, 300)).toBe(-1);
  expect(find("adh").fn(1, 900, 100)).toBe(900);
  expect(find("baro").fn(10, 15, 0.8, 4)).toBeLessThan(0);
  expect(find("thyroid").fn(2, 2)).toBeLessThan(find("thyroid").fn(1, 2));
});
it("los módulos aislados no alteran la hemodinámica y el exceso de glucosa se corrige", () => {
  let b = rest;
  for (let i = 0; i < 1200; i++) b = step(b, scenarios["Estímulo de glucosa"]);
  expect(b.insulin).toBeGreaterThan(1);
  expect(b.glucagon).toBeLessThan(1);
  const peak = b.glucose;
  for (let i = 0; i < 2400; i++) b = step(b, scenarios["Filtración reducida"]);
  expect(b.glucose).toBeLessThan(peak);
  expect(read(b).gfr).toBeCloseTo(50);
  expect(b.fc).toBeCloseTo(72, 1);
});
