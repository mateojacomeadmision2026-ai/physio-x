import { expect, test } from "vitest";
import { writeFileSync, readFileSync } from "node:fs";
import { initial, calculate, fmt } from "./core";
import { models } from "./models";
import { en } from "../locales/en";
import { systems, sourceFor, sources } from "../study/content";
test("cada modelo dispone de una ficha científica actualizada y término inglés", () => {
  let doc =
    "# Registro de modelos\n\nFichas de cálculo y exploración. El valor de ejemplo es una salida de referencia del programa, sin validación clínica. Los intervalos corresponden a controles didácticos. Las fuentes proporcionan contexto y no validan los coeficientes ilustrativos.\n";
  for (const s of systems) {
    doc += "\n## " + s.name + "\n";
    for (const m of s.lessons) {
      const [title, , link] = sources[sourceFor(m.id)];
      expect(en[m.id]).toBeTruthy();
      doc +=
        "\n### " +
        m.name +
        " · " +
        en[m.id] +
        "\n\n" +
        m.kind +
        " v" +
        m.version +
        " · `" +
        m.id +
        "` · [Fuente de contexto](" +
        link +
        ' "' +
        title +
        '")\n\n' +
        m.equation +
        "\n\n";
      for (const p of m.params)
        doc +=
          "- " +
          p.label +
          " (" +
          p.unit +
          "), de " +
          fmt(p.min, 5) +
          " a " +
          fmt(p.max, 5) +
          ", inicio " +
          fmt(p.initial, 5) +
          ", paso " +
          fmt(p.step, 5) +
          "\n";
      doc +=
        "\n" +
        m.output +
        " inicial = " +
        fmt(calculate(m, initial(m)), 5) +
        " " +
        m.unit +
        ". " +
        m.notes +
        "\n";
    }
  }
  expect(new Set(models.map((m) => m.id)).size).toBe(models.length);
  const file = "docs/REGISTRY.md";
  if (process.env.UPDATE_CATALOG === "1") writeFileSync(file, doc);
  expect(readFileSync(file, "utf8")).toBe(doc);
});
