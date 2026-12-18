import { test, expect, type Page } from "@playwright/test";
import { models } from "../src/science/models";
import { systems } from "../src/study/content";
import { atlas } from "../src/atlas/geometry";
const errors = new Map<Page, string[]>();
test.beforeEach(async ({ page }) => {
  const list: string[] = [];
  errors.set(page, list);
  page.on("pageerror", (e) => list.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") list.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) list.push(r.url());
  });
  await page.goto("./");
  await expect(page.locator(".status")).toHaveText("Disponible offline", {
    timeout: 15000,
  });
});
test.afterEach(async ({ page }) => {
  expect(errors.get(page)).toEqual([]);
});
test("15 módulos y 71 lecciones abren con gráficos finitos", async ({
  page,
}) => {
  for (const s of systems) {
    await page.goto("./#sistema/" + s.id);
    await expect(page.locator("h1").first()).toHaveText(s.name);
    for (const m of models.filter((m) => m.system === s.id)) {
      await page.goto("./#leccion/" + m.id);
      await expect(page.locator("h1").first()).toHaveText(m.name);
      await expect(page.locator(".chart polyline").first()).toHaveAttribute(
        "points",
        /^[-\d., ]+$/,
      );
    }
  }
});
test("laboratorio guarda y restaura, comparación y CSV", async ({ page }) => {
  await page.locator("aside .n3").click();
  await expect(page.locator(".callout h1")).toContainText("5,25");
  await page
    .getByRole("spinbutton", { name: "Frecuencia cardíaca" })
    .fill("100");
  await expect(page.locator(".callout h1")).toContainText("7 L/min");
  await page.getByLabel("Hipótesis").fill("El gasto sube");
  await page.getByText("Guardar experimento").click();
  await page.getByText("Guardado · Ver cuaderno").click();
  await page.reload();
  await page.getByText("Restaurar y comparar").click();
  await expect(page.getByLabel("Hipótesis")).toHaveValue("El gasto sube");
  await page.getByLabel("Comparar", { exact: true }).selectOption("base");
  await expect(page.locator(".chart polyline")).toHaveCount(2);
  const dl = page.waitForEvent("download");
  await page.getByText("CSV", { exact: true }).click();
  expect((await dl).suggestedFilename()).toMatch(/csv$/);
});
test("organismo, escenario, pausa, reproducción y reinicio", async ({
  page,
}) => {
  await page.locator(".liveBtn").click();
  await page.getByText("Pausar").click();
  await page
    .getByLabel("Escenario", { exact: true })
    .selectOption({ label: "Ejercicio intenso" });
  await page.getByText("+10 s").click();
  const value = await page.locator(".metrics b").first().innerText();
  expect(parseInt(value)).toBeGreaterThan(130);
  await page.getByText("Guardar simulación").click();
  await page.getByText("Guardado · Cuaderno").click();
  await page.getByText("Restaurar y comparar").click();
  await expect(page.locator(".metrics b").first()).toHaveText(value);
  await page.getByText("Reiniciar").click();
  await expect(page.locator(".metrics b").first()).toHaveText("72 lpm");
});
test("tema, lección, examen y repaso persistentes", async ({ page }) => {
  await page.getByTitle("Cambiar tema").click();
  await page.getByText("Primera lección").click();
  await page.getByText("Completar lección").click();
  await page.goto("./#evaluacion/0");
  await page.getByText("Solo casos").click();
  await page.getByRole("button", { name: "Examen", exact: true }).click();
  await page.getByText("Comenzar · 1 pregunta").click();
  await page.getByText("Cae de 80 a 50 mL").click();
  await page.getByText("Finalizar").click();
  await expect(page.getByText("Resultado · 1 de 1")).toBeVisible();
  await page.goto("./#flashcards");
  await page.getByText("Ver respuesta").click();
  await page.getByText("Bien · 3 d").click();
  await page.goto("./#progreso");
  await page.reload();
  await expect(page.getByText("1 / 71 lecciones")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("summary").first()).toContainText("1 / 1");
});
test("paquete offline completo, búsqueda, worker y atlas", async ({
  page,
  context,
}) => {
  await context.setOffline(true);
  await page.reload();
  await page.locator(".search").click();
  await page.locator("#query").fill("osmosis");
  await expect(page.getByText(/Ósmosis celular ·/).first()).toBeVisible();
  await page.goto("./#hh");
  await expect(page.locator(".chart polyline")).toBeVisible();
  await page.goto("./#atlas");
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByRole("button", { name: "Corazón", exact: true }).click();
  await expect(page.getByText("Aislar")).toBeVisible();
  await page.getByText("Vista 2D").click();
  await expect(page.locator(".scene svg")).toBeVisible();
});
test("atlas completo", async ({ page }) => {
  await page.goto("./#atlas");
  for (const m of atlas) {
    await page.getByLabel("Modelo 3D").selectOption(m);
    await expect(page.locator("section h2")).toHaveText(m);
    await expect(page.locator(".scene canvas")).toBeVisible();
    await expect(page.locator("details button").first()).toBeVisible();
  }
});
for (const width of [320, 390, 820, 1024, 1440]) {
  test("pantalla " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "inicio",
      "sistemas",
      "lab",
      "vivo",
      "calculadora",
      "evaluacion",
      "flashcards",
      "cuaderno",
      "glosario",
      "progreso",
      "ajustes",
      "tutor",
      "atlas",
    ]) {
      await page.goto("./#" + route);
      await page.locator("main h1, main .hero").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        route,
      ).toBeLessThanOrEqual(width + 1);
      if (route === "inicio")
        expect(
          await page
            .locator(".tag strong")
            .evaluateAll((els) =>
              els.every(
                (el) =>
                  el.clientHeight < 48 && el.getBoundingClientRect().left >= 0,
              ),
            ),
        ).toBe(true);
    }
  });
}
test("ciclo presión-volumen, pausa y ajuste de la fase", async ({ page }) => {
  await page.goto("./#lab/pv");
  await page.getByText("Animar ciclo 3D").click();
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByText("Pausar ciclo").click();
  await page.getByRole("spinbutton", { name: /Fase del ciclo/ }).fill("0.5");
  await expect(page.getByText("Relajación isovolumétrica")).toBeVisible();
  await expect(page.getByText(/Fase 50 % · 50 mL/)).toBeVisible();
  await page
    .getByRole("spinbutton", { name: /Volumen telesistólico/ })
    .fill("60");
  await expect(page.getByText(/Fase 50 % · 60 mL/)).toBeVisible();
});
test("respaldo, restablecimiento e importación", async ({ page }) => {
  await page.goto("./#leccion/ve");
  await page.getByLabel("Mis notas").fill("Ejemplo guardado");
  await page.goto("./#ajustes");
  const download = page.waitForEvent("download");
  await page.getByText("Exportar respaldo JSON").click();
  const path = await (await download).path();
  page.on("dialog", (d) => d.accept());
  await page.getByText("Restablecer datos").click();
  await expect(page.getByText("Datos restablecidos")).toBeVisible();
  await page.locator("input[type=file]").setInputFiles(path);
  await expect(page.getByText("Respaldo importado")).toBeVisible();
  await page.goto("./#leccion/ve");
  await expect(page.getByLabel("Mis notas")).toHaveValue("Ejemplo guardado");
});
test("manifest, cobertura de caché y detección de un recurso perdido", async ({
  page,
}) => {
  const info = await page.evaluate(async () => {
    const data = await (await fetch("./manifest.webmanifest")).json();
    const sizes = await Promise.all(
      data.icons.map(async (icon: { src: string }) => {
        const x = new Image();
        x.src = icon.src;
        await x.decode();
        return x.width;
      }),
    );
    const reg = await navigator.serviceWorker.ready;
    const name = (await caches.keys()).find((k) =>
      k.startsWith("physio-" + reg.scope + "-"),
    )!;
    const cache = await caches.open(name);
    const lost = await cache.delete("./organ0.webp");
    dispatchEvent(new Event("offline"));
    return { sizes, lost, start: data.start_url };
  });
  expect(info).toEqual({ sizes: [192, 512], lost: true, start: "./" });
  await expect(page.locator(".status")).toHaveText("Sin caché");
});
test("selección anatómica desde el panel sin salir al atlas", async ({
  page,
}) => {
  await page.getByText("Explorar en 3D").click();
  await expect(page.locator(".inlineBody canvas")).toBeVisible();
  await page
    .getByLabel("Órgano", { exact: true })
    .selectOption({ label: "Corazón" });
  await page.getByText("Estudiar →").click();
  await expect(
    page.getByRole("heading", { name: "Cardiovascular" }),
  ).toBeVisible();
});
