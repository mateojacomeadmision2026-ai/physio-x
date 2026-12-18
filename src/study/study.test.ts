import { test, expect } from "vitest";
import "fake-indexeddb/auto";
import {
  empty,
  saveStore,
  readStore,
  validate,
  review,
  check,
  toggle,
} from "../store";
import { models } from "../science/models";
import { cards, questions, systems } from "./content";
test("lectura, guardado y validación", async () => {
  expect(await readStore()).toEqual(empty);
  const data = { ...empty, notes: { gc: "A" }, minutes: 12 };
  await saveStore(data);
  expect(await readStore()).toEqual(data);
  expect(() => validate({ ...empty, minutes: -1 })).toThrow();
  expect(() => validate({ ...empty, runs: [{}] })).toThrow();
});
test("alternar estados", () => {
  expect(toggle(toggle([], "gc"), "gc")).toEqual([]);
});
test("intervalos e historial", () => {
  const first = review(undefined, 2, 0),
    next = review(first, 2, 0);
  expect(next.due).toBe(6 * 86400000);
  expect(review(next, 0, 0).due).toBe(600000);
  expect(review(next, 1, 0).history).toHaveLength(3);
});
test("banco sin identificadores repetidos, con respuestas evaluables", () => {
  expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
  expect(new Set(cards.map((q) => q.id)).size).toBe(cards.length);
  for (const q of questions) {
    expect(check(q, q.correct)).toBe(true);
    expect(check(q, "")).toBe(false);
    expect(models.some((m) => m.id === q.lesson)).toBe(true);
  }
  expect(
    check(
      questions.find((q) => q.id === "calcgc")!,
      "5,25",
    ),
  ).toBe(true);
  expect(systems.every((s) => s.lessons.length > 0)).toBe(true);
});
