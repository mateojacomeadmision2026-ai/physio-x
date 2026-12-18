import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Save } from "lucide-react";
import { Page, Chart } from "./ui";
import { fmt, type Point } from "./science/core";
import {
  step,
  scenarios,
  rest,
  read,
  settings,
  metrics,
  type Metric,
} from "./science/live";
import { useUser } from "./store";
import { csv, journal } from "./Lab";
const initial = { body: rest, samples: [rest], log: [] as number[][] };
function advance(state: typeof initial, params: number[], seconds: number) {
  let body = state.body;
  const samples = state.samples.slice(),
    log = state.log.slice();
  for (let t = 0; t < seconds && body.time < 1800; t++) {
    for (let i = 0; i < 4; i++) body = step(body, params);
    samples.push(body);
    log.push(params);
  }
  return { body, samples, log };
}
export default function Live({ id }: { id: string }) {
  const { user, update } = useUser();
  const runs = user.runs.filter((r) => r.id === "live");
  const run = runs.find((r) => r.date === +id);
  const [state, set] = useState(
    () => run?.live?.reduce((s, p) => advance(s, p, 1), initial) ?? initial,
  );
  const [params, change] = useState(run?.params || scenarios.Reposo),
    [playing, start] = useState(!run),
    [speed, rate] = useState(1),
    [metric, pick] = useState<Metric>((run?.metric as Metric) || "fc"),
    [compare, overlay] = useState(""),
    [saved, save] = useState(false);
  const timed = state.body.time >= 1800;
  useEffect(() => {
    if (playing && !timed) {
      const timer = setInterval(() => {
        if (!document.hidden) {
          set((s) => advance(s, params, speed));
          save(false);
        }
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [params, playing, speed, timed]);
  const scenario =
    Object.keys(scenarios).find((key) =>
      scenarios[key].every((x, i) => x === params[i]),
    ) || "Personalizado";
  const current = read(state.body),
    [name, unit] = metrics[metric],
    points: Point[] = state.samples.map((b) => [b.time, read(b)[metric]]);
  return (
    <Page
      title="Organismo en vivo"
      desc="Human Body Live Engine · Modelo conceptual 1.1 · Sujeto virtual"
      action={<a href="#atlas/Organismo">Explorar atlas 3D →</a>}
    >
      <section className="between wrap">
        <div>
          <h2>
            {scenario} · {state.body.time} s
          </h2>
          <small>
            {timed ? "Fin del escenario" : playing ? "En marcha" : "En pausa"} ·
            Límite 30 min
          </small>
        </div>
        <div className="row wrap">
          <button
            className="primary"
            disabled={timed}
            onClick={() => start(!playing)}
          >
            {playing ? (
              <>
                <Pause />
                Pausar
              </>
            ) : (
              <>
                <Play />
                Continuar
              </>
            )}
          </button>
          <button
            onClick={() => {
              set(initial);
              change(scenarios.Reposo);
              start(false);
              save(false);
              overlay("");
            }}
          >
            <RotateCcw />
            Reiniciar
          </button>
          <button
            disabled={timed}
            onClick={() => {
              set(advance(state, params, 10));
              save(false);
            }}
          >
            +10 s
          </button>
          <select
            aria-label="Velocidad"
            value={speed}
            onChange={(e) => rate(+e.target.value)}
          >
            {[1, 2, 5, 10, 30].map((n) => (
              <option key={n} value={n}>
                {n}×
              </option>
            ))}
          </select>
        </div>
      </section>
      <div className="cols">
        <div>
          <section className="stack">
            <Chart
              points={points}
              second={runs.find((r) => r.date === +compare)?.points}
              x="Tiempo (s)"
              y={name + " (" + unit + ")"}
              title={name}
              marker={points.at(-1)}
              desc="Selecciona una magnitud y cambia el escenario para estudiar su evolución."
            />
            <div className="metrics">
              {(Object.keys(metrics) as Metric[]).map((k) => (
                <button
                  key={k}
                  className={k === metric ? "selected" : ""}
                  onClick={() => {
                    pick(k);
                    overlay("");
                    save(false);
                  }}
                >
                  <small>{metrics[k][0]}</small>
                  <b>
                    {fmt(current[k])} {metrics[k][1]}
                  </b>
                </button>
              ))}
            </div>
            <select
              aria-label="Comparar"
              value={compare}
              onChange={(e) => overlay(e.target.value)}
            >
              <option value="">Comparar con una simulación guardada</option>
              {runs
                .filter((r) => r.metric === metric)
                .map((r) => (
                  <option key={r.date} value={r.date}>
                    {r.title} · {new Date(r.date).toLocaleString()}
                  </option>
                ))}
            </select>
            <div className="row wrap">
              <button
                disabled={!state.log.length}
                onClick={() => {
                  start(false);
                  update({
                    runs: [
                      ...user.runs,
                      {
                        ...journal(
                          scenario + " · " + name,
                          "live",
                          points,
                          params,
                          0,
                        ),
                        version: "1.1",
                        metric,
                        live: state.log,
                      },
                    ],
                  });
                  save(true);
                }}
              >
                <Save />
                Guardar simulación
              </button>
              <button
                onClick={() => csv(points, "s", name + " (" + unit + ")")}
              >
                CSV
              </button>
              {saved && <a href="#cuaderno">Guardado · Cuaderno</a>}
            </div>
          </section>
        </div>
        <div>
          <section className="stack">
            <h2>Escenario</h2>
            <select
              aria-label="Escenario"
              value={scenario}
              onChange={(e) => {
                change(scenarios[e.target.value]);
                save(false);
              }}
            >
              {scenario === "Personalizado" && (
                <option disabled>Personalizado</option>
              )}
              {Object.keys(scenarios).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
            {settings.map((l, i) => (
              <label key={i}>
                <span className="between">
                  {l}
                  <b>{params[i]} %</b>
                </span>
                <input
                  type="range"
                  value={params[i]}
                  onChange={(e) => {
                    change(params.with(i, +e.target.value));
                    save(false);
                  }}
                />
              </label>
            ))}
            <small>
              Porcentajes de intensidad del escenario, sin equivalencia clínica.
              El estado cambia de forma gradual.
            </small>
          </section>
        </div>
      </div>
      <section>
        <h2>Red de compensación</h2>
        <div className="row wrap">
          {(["vs", "gc", "pam", "feedback", "fc"] as Metric[]).map((k, i) => (
            <button
              key={k}
              className={metric === k ? "selected" : ""}
              onClick={() => {
                pick(k);
                overlay("");
              }}
            >
              {i ? (i === 3 ? "− →" : "+ →") : ""} {metrics[k][0]} ·{" "}
              {fmt(current[k])}
            </button>
          ))}
        </div>
        <p>
          Una caída de presión activa en segundos el barorreflejo, que aumenta
          frecuencia y resistencia. La frecuencia eleva a su vez el gasto. Este
          lazo negativo amortigua la perturbación. La temperatura responde más
          lentamente.
        </p>
        <p>
          Se integran respuestas de primer orden cada 0,25 s. GC = FC × VS /
          1000, PAM = GC × R + 4. CO₂ tiende a 0,863 × 0,8 VO₂ / VA. La
          saturación usa Hill con PO₂ alveolar como aproximación. Las constantes
          son didácticas. No incluye intercambio regional ni regulación renal de
          la presión. No extrapolar escenarios combinados.
        </p>
        <h3>Dos experimentos independientes</h3>
        <p>
          Filtración reducida disminuye Kf manteniendo una presión neta de 10
          mmHg. Estímulo de glucosa aplica una entrada sostenida que eleva
          insulina y suprime glucagón. Devuelve el control a reposo para ver la
          recuperación. Los niveles son relativos al basal 1. Estas dos pruebas
          no modifican la hemodinámica.
        </p>
      </section>
    </Page>
  );
}
