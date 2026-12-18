import { steps } from "./science/workings";
import { useState, useEffect, lazy, Suspense } from "react";
import { Download, Printer, RotateCcw, Save } from "lucide-react";
import { Chart, LessonTools, Page, Ref, SelectModel } from "./ui";
import {
  initial,
  calculate,
  fmt,
  sweep,
  type Point,
  cycle,
  type Model,
} from "./science/core";
import { find } from "./science/models";
import { systems, level, levels, cases } from "./study/content";
import { useUser, download, type Run } from "./store";
const Atlas = lazy(() => import("./atlas/Atlas"));
export function csv(points: Point[], x: string, y: string) {
  download(
    "physiox.csv",
    "\ufeff" +
      [x, y].map((s) => '"' + s.replaceAll('"', '""') + '"').join(",") +
      "\n" +
      points.map((p) => p.join(",")).join("\n"),
  );
}
export function journal(
  title: string,
  id: string,
  points: Point[],
  params: number[],
  axis: number,
): Run {
  return {
    title,
    id,
    version: "1.0",
    date: Date.now(),
    points,
    params,
    axis,
    hypothesis: "",
    observation: "",
    conclusion: "",
  };
}
function HH() {
  const [x, set] = useState(10),
    [pts, plot] = useState<Point[]>([]);
  useEffect(() => {
    const w = new Worker(new URL("./science/worker.ts", import.meta.url), {
      type: "module",
    });
    w.onmessage = (e) => plot(e.data);
    w.postMessage(x);
    return () => w.terminate();
  }, [x]);
  return (
    <Page
      title="Potencial de acción"
      desc="Hodgkin-Huxley · Axón gigante de calamar a 6,3 °C"
      action={<a href="#lab">Physio Lab</a>}
    >
      <section className="stack">
        <label>
          Corriente del pulso · {x} µA/cm²
          <input
            type="range"
            value={x}
            onChange={(e) => set(+e.target.value)}
            min={0}
            max={30}
          />
        </label>
        {pts.length > 0 && (
          <Chart
            points={pts}
            title="Potencial de membrana"
            x="Tiempo (ms)"
            y="V (mV)"
            desc="Compara un pulso débil y otro intenso. Busca el umbral y observa la repolarización."
          />
        )}
        <h3>Cm dV/dt = I − INa − IK − IL</h3>
        <p>
          Modelo dinámico 1.0 · Pulso de 5 a 30 ms, reposo inicial −65 mV. Euler
          explícito cada 0,01 ms. La activación rápida de sodio despolariza y la
          activación tardía de potasio repolariza. Axón isopotencial sin
          propagación espacial. No extrapolar a una neurona humana.
        </p>
        <Ref id="hh" />
        <button onClick={() => csv(pts, "ms", "mV")}>Exportar CSV</button>
      </section>
    </Page>
  );
}
export function Case({ sys }: { sys: number }) {
  const q = cases[sys],
    [ans, set] = useState("");
  return (
    <div className="stack">
      <h3>Caso ficticio · Comprueba tu razonamiento</h3>
      {q.question}
      {[q.b, q.correct, q.c].map((a) => (
        <button
          key={a}
          className={ans === a ? "selected" : ""}
          onClick={() => set(a!)}
        >
          {a}
        </button>
      ))}
      {ans && (
        <p role="status">
          {ans === q.correct ? "Correcto. " : "Revisa tu respuesta. "}
          {q.why}
        </p>
      )}
    </div>
  );
}
function Example({ m, values }: { m: Model; values: number[] }) {
  return (
    <div className="callout">
      <h3>{m.equation}</h3>
      <p>
        {m.params
          .map((p, i) => p.label + " = " + fmt(values[i], 4) + " " + p.unit)
          .join(" · ")}
      </p>
      <p>{steps(m.id, values)}</p>→ {m.output} ={" "}
      <b>
        {fmt(calculate(m, values), 4)} {m.unit}
      </b>
    </div>
  );
}
export default function Lab({
  id,
  route,
  extra,
}: {
  id: string;
  route: string;
  extra?: string;
}) {
  const { user, update } = useUser();
  const m = find(id),
    s = systems[m.system],
    lesson = route === "leccion",
    calc = route === "calculadora",
    lab = route === "lab";
  const history = user.runs.filter((r) => r.id === m.id);
  const run = history.find((r) => r.date === Number(extra));
  const [values, set] = useState(run?.params || initial(m)),
    [axis, vary] = useState(run?.axis || 0),
    [guide, mode] = useState(false),
    [compare, overlay] = useState(""),
    [saved, save] = useState(0),
    [draft, write] = useState(run ?? journal(m.name, m.id, [], [], 0)),
    [atlas, show] = useState(false);
  const [animate, runCycle] = useState(false);
  const [invalid, error] = useState("");
  useEffect(() => {
    if (lesson) update({ last: m.id });
    // Record navigation only, not subsequent edits.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson, m.id]);
  useEffect(() => {
    if (!animate) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now(),
        elapsed = Math.min(100, now - last);
      last = now;
      if (!document.hidden) set((v) => v.with(0, (v[0] + elapsed / 3000) % 1));
    }, 50);
    return () => clearInterval(timer);
  }, [animate]);
  if (route === "hh") return <HH />;
  const pv = m.id === "pv" && axis === 0;
  function series(x: number[]) {
    return sweep(m, x, axis).map(([q, y]): Point =>
      pv ? [cycle(q, x[1], x[2]).v, y] : [q, y],
    );
  }
  const points = series(values),
    other = history.find((r) => r.date === Number(compare));
  const variable = m.params[axis],
    xLabel = pv ? "Volumen (mL)" : variable.label + " (" + variable.unit + ")",
    yLabel = m.output + " (" + m.unit + ")";
  const result = calculate(m, values),
    atlasName = pv ? "Corazón" : m.id === "hill" ? "Alvéolo" : s.atlas;
  const track = () => {
    if (!user.sim.includes(m.id)) update({ sim: user.sim.concat(m.id) });
  };
  return (
    <Page
      title={lab ? "PHYSIO LAB" : calc ? "Calculadora fisiológica" : m.name}
      desc={
        lesson
          ? "Nivel " + (level(m.id) + 1) + " · " + levels[level(m.id)]
          : calc
            ? "Usa los ejemplos sintéticos y cambia sus valores."
            : "Diseña, compara y registra experimentos."
      }
      action={<SelectModel m={m} route={route} />}
    >
      <div className="cols">
        <div>
          <section className="stack">
            <div className="between wrap">
              <a href={"#sistema/" + s.id}>{s.name}</a>
              <small>
                {m.kind} · v{m.version}
              </small>
            </div>
            {!lesson && <h2>{m.name}</h2>}
            {lesson && (
              <>
                <h3>Objetivo</h3>Explicar cómo cambia {m.output.toLowerCase()}{" "}
                al variar {variable.label.toLowerCase()} y reconocer los
                supuestos del modelo.<p>{s.text}</p>
                <h3>Ejemplo resuelto</h3>
                <Example m={m} values={initial(m)} />
              </>
            )}
            {pv && !calc && (
              <div className="stack">
                <div className="between wrap">
                  <button
                    onClick={() => {
                      runCycle(!animate);
                      error("");
                      show(true);
                      save(0);
                    }}
                  >
                    {animate ? "Pausar ciclo" : "Animar ciclo 3D"}
                  </button>
                  <b>
                    {values[0] < 0.08
                      ? "Contracción isovolumétrica"
                      : values[0] < 0.42
                        ? "Eyección"
                        : values[0] < 0.53
                          ? "Relajación isovolumétrica"
                          : "Llenado"}
                  </b>
                </div>
                <small>
                  Ciclo en cámara lenta · {fmt(values[0] * 100, 1)} % ·{" "}
                  {fmt(cycle(values[0], values[1], values[2]).v)} mL ·{" "}
                  {fmt(result)} mmHg
                </small>
                {atlas && (
                  <Suspense fallback="Cargando…">
                    <Atlas
                      embedded
                      id="Corazón"
                      phase={values[0]}
                      volumes={[values[1], values[2]]}
                    />
                  </Suspense>
                )}
              </div>
            )}
            {!calc && (
              <Chart
                title={pv ? "Bucle presión-volumen" : m.name}
                x={xLabel}
                y={yLabel}
                points={points}
                second={
                  other?.points ||
                  (compare === "base" ? series(initial(m)) : undefined)
                }
                marker={[
                  pv ? cycle(values[0], values[1], values[2]).v : values[axis],
                  result,
                ]}
                desc={
                  pv
                    ? "Recorre el ciclo con el control de fase. El ancho equivale al volumen expulsado."
                    : "Respuesta al variar " +
                      variable.label.toLowerCase() +
                      " con los demás parámetros fijos."
                }
              />
            )}
            {!calc && (
              <div className="between wrap">
                <select
                  aria-label="Comparar"
                  value={compare}
                  onChange={(e) => overlay(e.target.value)}
                >
                  <option value="">Sin comparación</option>
                  <option value="base">Comparar con el inicio</option>
                  {history
                    .filter((r) => r.axis === axis)
                    .map((r) => (
                      <option key={r.date} value={r.date}>
                        {r.title} · {new Date(r.date).toLocaleString()}
                      </option>
                    ))}
                </select>
                <button onClick={() => csv(points, xLabel, yLabel)}>
                  <Download />
                  CSV
                </button>
              </div>
            )}
            {!lesson && <Example m={m} values={values} />}
            <h3>Interpretación y límites</h3>
            {m.notes}
            <Ref id={m.id} />
            <div className="row wrap">
              <button
                onClick={() => {
                  show(!atlas);
                  runCycle(false);
                }}
              >
                {atlas ? "Ocultar" : "Mostrar"} modelo 3D
              </button>
              <a href={lesson ? "#lab/" + m.id : "#leccion/" + m.id}>
                {lesson ? "Realizar experimento" : "Estudiar lección"} →
              </a>
              {s.id === 4 && <a href="#hh">Hodgkin-Huxley →</a>}
            </div>
            {atlas && !pv && (
              <Suspense fallback="Cargando…">
                <Atlas
                  id={atlasName}
                  embedded
                  tidal={
                    m.id === "ve"
                      ? values[1]
                      : m.id === "va"
                        ? values[0]
                        : undefined
                  }
                  rate={
                    m.id === "gc"
                      ? values[0]
                      : m.id === "ve"
                        ? values[0]
                        : m.id === "va"
                          ? values[1]
                          : undefined
                  }
                />
              </Suspense>
            )}
          </section>
          {lesson && (
            <section>
              <h2>Error frecuente</h2>
              <p>{s.error}</p>
              <Case sys={s.id} />
            </section>
          )}
          {lab && (
            <section className="stack">
              <h2>Registro de laboratorio</h2>
              {(["hypothesis", "observation", "conclusion"] as const).map(
                (k, i) => (
                  <label key={k}>
                    {["Hipótesis", "Observaciones", "Conclusión"][i]}
                    <textarea
                      value={draft[k]}
                      onChange={(e) => {
                        write({ ...draft, [k]: e.target.value });
                        save(0);
                      }}
                    />
                  </label>
                ),
              )}
              <div className="row wrap">
                <button
                  disabled={!!invalid || animate}
                  className="primary"
                  onClick={() => {
                    const r = {
                      ...draft,
                      ...journal(m.name, m.id, points, values, axis),
                      hypothesis: draft.hypothesis,
                      observation: draft.observation,
                      conclusion: draft.conclusion,
                    };
                    update({
                      runs: user.runs.concat(r),
                      sim: Array.from(new Set([...user.sim, m.id])),
                    });
                    save(r.date);
                  }}
                >
                  <Save />
                  Guardar experimento
                </button>
                <button onClick={() => print()}>
                  <Printer />
                  Imprimir
                </button>
                {saved > 0 && <a href="#cuaderno">Guardado · Ver cuaderno</a>}
              </div>
              <Case sys={s.id} />
            </section>
          )}
        </div>
        <div>
          <section className="stack">
            <div className="between">
              <h2>Parámetros</h2>
              <button
                title="Reiniciar"
                className="plain"
                onClick={() => {
                  runCycle(false);
                  set(initial(m));
                  save(0);
                  error("");
                  overlay("");
                }}
              >
                <RotateCcw />
              </button>
            </div>
            {lab && (
              <>
                <div className="row">
                  <button
                    className={!guide ? "selected" : ""}
                    onClick={() => mode(false)}
                  >
                    Libre
                  </button>
                  <button
                    className={guide ? "selected" : ""}
                    onClick={() => mode(true)}
                  >
                    Guiado
                  </button>
                </div>
                {guide && (
                  <small>
                    1. Predice el cambio en {m.output.toLowerCase()}. 2.
                    Selecciona una variable y modifica solo esa. 3. Compara con
                    el inicio y explica el resultado en el registro.
                  </small>
                )}
              </>
            )}
            {!calc && m.params.length > 1 && (
              <label>
                Eje de exploración
                <select
                  value={axis}
                  onChange={(e) => {
                    runCycle(false);
                    vary(+e.target.value);
                    overlay("");
                    save(0);
                  }}
                >
                  {m.params.map((p, i) => (
                    <option key={i} value={i}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {m.params.map((p, i) => (
              <label key={i} className="param">
                <span className="between">
                  <span>
                    {p.label} <small>{p.unit}</small>
                  </span>
                  <input
                    aria-label={p.label}
                    type="number"
                    disabled={guide && axis !== i}
                    min={p.min}
                    max={p.max}
                    step={p.step}
                    value={
                      animate && i === 0
                        ? +values[0].toFixed(3)
                        : invalid.startsWith(i + ":")
                          ? invalid.slice(2)
                          : values[i]
                    }
                    onChange={(e) => {
                      const v = e.target.valueAsNumber;
                      runCycle(false);
                      save(0);
                      if (!Number.isFinite(v) || v < p.min || v > p.max) {
                        error(i + ":" + e.target.value);
                        return;
                      }
                      error("");
                      track();
                      set(values.with(i, v));
                    }}
                  />
                </span>
                <input
                  aria-label={"Ajustar " + p.label}
                  type="range"
                  value={values[i]}
                  disabled={guide && axis !== i}
                  min={p.min}
                  max={p.max}
                  step={p.step}
                  onChange={(e) => {
                    runCycle(false);
                    error("");
                    track();
                    set(values.with(i, +e.target.value));
                    save(0);
                  }}
                />
                <small className="between">
                  <span>{fmt(p.min)}</span>
                  {fmt(p.max)}
                </small>
              </label>
            ))}
            <div aria-live="polite" className="callout">
              {invalid ? (
                "Valor fuera del intervalo. La gráfica conserva los últimos datos válidos."
              ) : (
                <>
                  {m.output}
                  <h1>
                    {fmt(result, 4)} {m.unit}
                  </h1>
                </>
              )}
            </div>
            {lesson && <LessonTools id={m.id} />}
          </section>
          {lab && (
            <section>
              <h2>Laboratorio avanzado</h2>
              <p>Investiga la excitabilidad del axón en un modelo dinámico.</p>
              <a href="#hh">Hodgkin-Huxley →</a>
            </section>
          )}
        </div>
      </div>
    </Page>
  );
}
