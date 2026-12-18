import { openDB } from "idb";
import { z } from "zod";
import { createContext, useContext } from "react";
import { settings, metrics } from "./science/live";
import { models } from "./science/models";
import type { Question } from "./study/content";
const strings = z.array(z.string());
const map = <T extends z.ZodType>(type: T) => z.record(z.string(), type);
const numbers = z.array(z.number()).max(20);
const run = z.object({
  date: z.number(),
  id: z.string(),
  version: z.string(),
  params: numbers,
  axis: z.number().int().min(0),
  points: z
    .array(z.tuple([z.number(), z.number()]))
    .min(1)
    .max(1801),
  hypothesis: z.string(),
  observation: z.string(),
  conclusion: z.string(),
  title: z.string(),
  live: z.optional(z.array(numbers).max(1800)),
  metric: z.string().optional(),
});
export type Run = z.infer<typeof run>;
export const schema = z.object({
  version: z.literal(1),
  theme: z.enum(["dark", "light"]),
  lang: z.enum(["es", "en"]),
  big: z.boolean(),
  still: z.boolean(),
  quality: z.enum(["Auto", "Ahorro", "Equilibrado", "Alta"]),
  done: strings,
  fav: strings,
  todo: strings,
  last: z.string(),
  notes: map(z.string()),
  minutes: z.number().min(0),
  runs: z.array(run),
  reviews: map(
    z.object({
      due: z.number(),
      days: z.number(),
      history: z.array(z.tuple([z.number(), z.number()])).min(1),
    }),
  ),
  exams: z.array(
    z.object({
      date: z.number(),
      score: z.number(),
      total: z.number(),
      errors: strings,
    }),
  ),
  deck: strings,
  sim: strings,
});
export type User = z.infer<typeof schema>;
export const empty: User = {
  version: 1,
  theme: "dark",
  lang: "es",
  big: false,
  still: false,
  quality: "Auto",
  done: [],
  fav: [],
  todo: [],
  last: "",
  notes: {},
  minutes: 0,
  runs: [],
  reviews: {},
  exams: [],
  deck: [],
  sim: [],
};
export function validate(x: unknown) {
  const s = schema.parse(x);
  for (const r of s.runs) {
    const m = models.find((m) => m.id === r.id);
    if (r.id === "live" && r.version === "1.0") {
      for (const p of [r.params, ...(r.live ?? [])])
        if (p.length === 8) p.push(0, 0, 0);
      r.version = "1.1";
    }
    if (
      r.id === "live"
        ? !r.live?.length ||
          r.version !== "1.1" ||
          !Object.hasOwn(metrics, r.metric ?? "") ||
          [r.params, ...r.live].some(
            (p) =>
              p.length !== settings.length || p.some((x) => x < 0 || x > 100),
          )
        : !m ||
          m.version !== r.version ||
          !m.params[r.axis] ||
          m.params.length !== r.params.length ||
          m.params.some((p, i) => r.params[i] < p.min || r.params[i] > p.max)
    )
      throw Error("Modelo incompatible");
  }
  return s;
}
const connect = () =>
  openDB("physiox", 1, {
    upgrade(db) {
      db.createObjectStore("user");
    },
  });
export async function readStore() {
  const db = await connect();
  try {
    return validate((await db.get("user", "v1")) ?? empty);
  } finally {
    db.close();
  }
}
export async function saveStore(x: User) {
  const db = await connect();
  await db.put("user", x, "v1");
  db.close();
}
export const context = createContext<{
  user: User;
  update: (patch: Partial<User>) => void;
}>({ user: empty, update: () => {} });
export const useUser = () => useContext(context);
export const toggle = (a: string[], x: string) =>
  a.includes(x) ? a.filter((id) => id !== x) : [...a, x];
export function review(
  r: User["reviews"][string] | undefined,
  grade: number,
  now = Date.now(),
) {
  const days =
    grade === 0
      ? 0
      : grade === 1
        ? 1
        : Math.min(365, Math.max(3, (r?.days ?? 0) * 2));
  return {
    days,
    due: now + (days ? days * 86400000 : 600000),
    history: [...(r?.history ?? []), [now, grade] as [number, number]],
  };
}
export function check(q: Question, s: string) {
  if (q.numeric === undefined) return s === q.correct;
  const n = Number(s.trim().replace(",", "."));
  return (
    !!s.trim() &&
    Number.isFinite(n) &&
    Math.abs(n - q.numeric) <= Math.max(0.005, Math.abs(q.numeric) * 0.01)
  );
}
export function download(name: string, value: string, mime = "text/csv") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([value], { type: mime }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
