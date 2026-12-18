import { lazy, Suspense, useState, useEffect, type CSSProperties } from "react";
import {
  HeartPulse,
  Wind,
  Droplet,
  Box,
  Plus,
  Minus,
  Maximize,
  Minimize,
  ArrowRight,
  ChartNoAxesColumn,
  ChevronRight,
  BookOpen,
  FlaskConical,
  GraduationCap,
  Layers,
  Scan,
  Activity,
  NotebookPen,
} from "lucide-react";
import { models, find } from "./science/models";
import { ecg, gauss } from "./science/core";
import { rest, read } from "./science/live";
import { Tile } from "./ui";
import { useUser } from "./store";
import { cards } from "./study/content";
const Atlas = lazy(() => import("./atlas/Atlas"));
const organs: [string, number, number, number, "left" | "right", number][] = [
  ["Cerebro", 4, 51, 9, "left", 16],
  ["Pulmones", 1, 31, 56, "left", 48],
  ["Hígado", 6, 41, 89, "left", 76],
  ["Corazón", 0, 60, 65, "right", 56],
  ["Tráquea", 1, 51, 34, "right", 27],
];
export function BodyImage() {
  const [spatial, enter] = useState(false);
  const [scale, zoom] = useState(1),
    [full, expand] = useState(false),
    [tags, show] = useState(true);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        expand(false);
        enter(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  if (spatial)
    return (
      <div className={"hero panel spatial " + (full ? "full" : "")}>
        <Suspense fallback={<p>Cargando atlas…</p>}>
          <Atlas id="Organismo" close={() => enter(false)} />
        </Suspense>
      </div>
    );
  return (
    <div className={"hero panel " + (full ? "full" : "")}>
      <div
        className="bodyframe"
        style={{ transform: "translateX(-50%) scale(" + scale + ")" }}
      >
        <img
          className="bodypic"
          src="./body.webp"
          alt="Ilustración del tórax y del cráneo en vista frontal"
        />
        {organs.map(([name, id, x, y, dir, h]) => (
          <a
            key={name}
            aria-label={name}
            className={"tag " + dir + (id === 0 ? " hot" : "")}
            href={"#sistema/" + id}
            style={
              {
                "--dy": -Math.abs(h - y) + "cqh",
                "--dir": h > y ? -1 : 1,
                "--offset": ((dir === "left" ? 50 - x : x - 50) * 0.8) / 100,
                "--scale": scale,
                left: x + "%",
                top: y + "%",
              } as CSSProperties
            }
          >
            <span className="spot" />
            {tags && (
              <>
                <span className="leader" />
                <strong>{name}</strong>
              </>
            )}
          </a>
        ))}
      </div>
      <div className="heroTitle">
        <h2>Explorador humano</h2>
        <small>Selecciona una estructura</small>
      </div>
      <div className="heroActions">
        <button
          title="Mostrar u ocultar etiquetas"
          aria-pressed={tags}
          onClick={() => show(!tags)}
        >
          <Layers />
        </button>
        <button
          title={full ? "Reducir" : "Ampliar"}
          onClick={() => expand(!full)}
        >
          {full ? <Minimize /> : <Maximize />}
        </button>
      </div>
      <div className="zoom">
        <button
          title="Acercar"
          disabled={scale >= 1.6}
          onClick={() => zoom(scale + 0.2)}
        >
          <Plus />
        </button>
        <button title="Centrar" onClick={() => zoom(1)}>
          <Scan />
        </button>
        <button
          title="Alejar"
          disabled={scale <= 0.81}
          onClick={() => zoom(scale - 0.2)}
        >
          <Minus />
        </button>
      </div>
      <button onClick={() => enter(true)} className="atlasButton">
        <Box /> Explorar en 3D <ArrowRight size={16} />
      </button>
    </div>
  );
}
function Wave({ i }: { i: number }) {
  const pts = Array.from({ length: 401 }, (_, j) => {
    const phase = (j % 100) / 100;
    const a =
      i === 0
        ? ecg(phase)
        : i === 1
          ? 0.5 - 0.48 * Math.cos(phase * 2 * Math.PI)
          : gauss(phase, 0.33, 0.14) + 0.37 * gauss(phase, 0.61, 0.15);
    return j * 0.41 + "," + (i === 0 ? 28 - 23 * a : 35 - 28 * a);
  }).join(" ");
  return (
    <svg viewBox="0 0 164 44" preserveAspectRatio="none" aria-hidden="true">
      <polyline
        points={pts}
        stroke="currentColor"
        fill="none"
        strokeLinejoin="round"
        strokeWidth="1.65"
      />
    </svg>
  );
}
function Monitor() {
  const body = read(rest);
  return (
    <section className="monitor">
      <div className="between">
        <h2>
          <Activity /> Monitor fisiológico
        </h2>
        <span className="badge">
          <i />
          Reposo
        </span>
      </div>
      {[
        [HeartPulse, "Frecuencia cardíaca", body.fc, "lpm", "#ff647c"],
        [Wind, "Frecuencia respiratoria", body.fr, "rpm", "#39cafa"],
        [Droplet, "Saturación de O₂", Math.round(body.so), "%", "#ab8aff"],
      ].map(([Icon, name, value, unit, color], i) => {
        const Symbol = Icon as typeof HeartPulse;
        return (
          <div
            className="vital"
            key={i}
            style={{ "--wave": color } as CSSProperties}
          >
            <span className="symbol">
              <Symbol />
            </span>
            <div>
              <small>{String(name)}</small>
              <strong>{String(value)}</strong> <small>{String(unit)}</small>
            </div>
            <Wave i={i} />
          </div>
        );
      })}
      <a
        className="btn liveBtn"
        title="Ondas ilustrativas · Abrir simulación"
        href="#vivo"
      >
        Organismo en vivo <ArrowRight />
      </a>
    </section>
  );
}
export function Ring() {
  const { user } = useUser(),
    n = Math.round((user.done.length / models.length) * 100);
  return (
    <div
      className="ring"
      style={{
        background: "conic-gradient(var(--cyan) " + n + "%, var(--line) 0)",
      }}
    >
      <b>{n}%</b>
    </div>
  );
}
export function Home() {
  const { user } = useUser();
  const recent = user.runs.at(-1);
  return (
    <>
      <div className="dashboard">
        <BodyImage />
        <div className="sidepanels">
          <Monitor />
          <section className="progress">
            <div className="between">
              <h2>
                <ChartNoAxesColumn /> Mi progreso
              </h2>
              <a aria-label="Ver progreso" href="#progreso">
                <ChevronRight />
              </a>
            </div>
            <div className="stats">
              <Ring />
              <div className="grow">
                {[
                  [
                    BookOpen,
                    "Lecciones",
                    user.done.length + " / " + models.length,
                  ],
                  [FlaskConical, "Experimentos", user.runs.length],
                  [GraduationCap, "Evaluaciones", user.exams.length],
                ].map(([Icon, label, count], i) => {
                  const Symbol = Icon as typeof BookOpen;
                  return (
                    <div key={i} className="row">
                      <Symbol />
                      <small className="grow">{String(label)}</small>
                      <b>{String(count)}</b>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </div>
      <div className="section between">
        <h2>Sistemas fisiológicos</h2>
        <a href="#sistemas">
          Ver todos <ArrowRight size={16} />
        </a>
      </div>
      <div className="tiles">
        {[0, 1, 4, 3].map((id) => (
          <Tile key={id} id={id} />
        ))}
      </div>
      <h2 className="section">Mi espacio de estudio</h2>
      <div className="tiles">
        {[
          [
            BookOpen,
            user.last ? "Continuar lección" : "Primera lección",
            find(user.last || "fick").name,
            "leccion/" + (user.last || "fick"),
          ],
          [
            NotebookPen,
            "Cuaderno",
            recent?.title ?? "Registrar un experimento",
            recent ? "cuaderno" : "lab",
          ],
          [
            Layers,
            "Repasar tarjetas",
            cards.filter((c) => !(user.reviews[c.id]?.due > Date.now()))
              .length + " disponibles",
            "flashcards",
          ],
          [GraduationCap, "Evaluaciones", "Práctica y exámenes", "evaluacion"],
        ].map(([Icon, title, info, path], i) => {
          const Symbol = Icon as typeof BookOpen;
          return (
            <a key={i} href={"#" + path} className="panel study">
              <Symbol />
              <h3>{String(title)}</h3>
              <small>{String(info)}</small>
            </a>
          );
        })}
      </div>
    </>
  );
}
