import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  HeartPulse,
  Wind,
  Brain,
  CircleDot,
  Dumbbell,
  Droplets,
  FlaskConical,
  Flame,
  ShieldPlus,
  Baby,
  Thermometer,
  Eye,
  Network,
  Dna,
  BookOpen,
  Activity,
} from "lucide-react";
import { useState, type ReactNode, type CSSProperties } from "react";
import { find, models } from "./science/models";
import { fmt, type Model, type Point } from "./science/core";
import { systems, sources, sourceFor, levels, level } from "./study/content";
import { useUser, toggle } from "./store";
export function Page({
  title,
  desc,
  children,
  action,
}: {
  title: string;
  desc?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <>
      <div className="between pageheading">
        <div>
          <h1>{title}</h1>
          {desc && <p>{desc}</p>}
        </div>
        {action}
      </div>
      {children}
    </>
  );
}
export function Ref({ id }: { id: string }) {
  const [title, author, url] = sources[sourceFor(id)];
  return (
    <div className="ref">
      Fuente de contexto ·{" "}
      <a href={url} target="_blank" rel="noreferrer">
        {title} ↗
      </a>{" "}
      · {author}
    </div>
  );
}
export const icons = [
  HeartPulse,
  Wind,
  CircleDot,
  Droplets,
  Brain,
  Dumbbell,
  FlaskConical,
  Dna,
  Droplets,
  Baby,
  ShieldPlus,
  Flame,
  Thermometer,
  Network,
  Eye,
];
export function Tile({ id }: { id: number }) {
  const s = systems[id],
    Icon = icons[id],
    idx = [0, 1, -1, 3, 2][id] ?? -1;
  return (
    <a
      href={"#sistema/" + id}
      className="tile panel"
      style={
        {
          "--accent":
            ["#ff656e", "#35d9ff", "#ac86ff", "#ffac56"][idx] || "#46c6ec",
        } as CSSProperties
      }
    >
      {idx !== -1 ? (
        <img alt="" src={"./organ" + idx + ".webp"} />
      ) : (
        <Icon className="bigicon" />
      )}
      <h3>{s.name}</h3>
      <small>
        {s.lessons.length} {s.lessons.length === 1 ? "lección" : "lecciones"}
      </small>
      <span className="go">
        <ArrowRight size={17} />
      </span>
    </a>
  );
}
export function LessonLink({ m }: { m: Model }) {
  const { user } = useUser();
  return (
    <a className="listitem" href={"#leccion/" + m.id}>
      {user.done.includes(m.id) ? <Check className="green" /> : <BookOpen />}
      <div className="grow">
        {m.name}
        <small>
          {systems[m.system].name} · {levels[level(m.id)]}
        </small>
      </div>
      {user.fav.includes(m.id) && <Bookmark />}
      <ChevronRight />
    </a>
  );
}
export function Systems({ id }: { id?: string }) {
  const [filter, set] = useState(-1);
  const s = systems[Number(id)];
  if (!s)
    return (
      <Page
        title="Sistemas fisiológicos"
        desc="Explora el organismo desde la membrana hasta la integración de sistemas."
      >
        <div className="tiles">
          {systems.map((s) => (
            <Tile key={s.id} id={s.id} />
          ))}
        </div>
        <h2 className="section">Ruta de aprendizaje</h2>
        <select
          aria-label="Nivel"
          value={filter}
          onChange={(e) => set(+e.target.value)}
        >
          <option value="-1">Todos los niveles</option>
          {levels.map((l, i) => (
            <option key={l} value={i}>
              {i + 1} · {l}
            </option>
          ))}
        </select>
        <section>
          {models
            .filter((m) => filter < 0 || level(m.id) === filter)
            .sort((a, b) => level(a.id) - level(b.id))
            .map((m) => (
              <LessonLink m={m} key={m.id} />
            ))}
        </section>
      </Page>
    );
  return (
    <Page
      title={s.name}
      desc={s.en}
      action={
        <a className="btn" href="#sistemas">
          Todos los sistemas
        </a>
      }
    >
      <div className="cols">
        <div>
          <section>
            <h2>Mecanismo fisiológico</h2>
            <p>{s.text}</p>
            <div className="callout">{s.error}</div>
            <Ref id="" />
          </section>
          <section>
            <h2>Lecciones</h2>
            {s.lessons.map((m) => (
              <LessonLink key={m.id} m={m} />
            ))}
          </section>
        </div>
        <div>
          <section className="stack">
            <h2>Explorar</h2>
            <a className="btn primary" href={"#atlas/" + s.atlas}>
              {s.atlas} · 3D <ArrowRight />
            </a>
            <a className="btn" href={"#lab/" + s.lessons[0].id}>
              PHYSIO LAB
            </a>
            {s.id === 4 && (
              <a className="btn" href="#hh">
                Hodgkin-Huxley
              </a>
            )}
            <a className="btn" href={"#evaluacion/" + s.id}>
              Evaluación y caso clínico
            </a>
            <a className="btn" href={"#flashcards/" + s.id}>
              Flashcards
            </a>
          </section>
        </div>
      </div>
    </Page>
  );
}
export function LessonTools({ id }: { id: string }) {
  const { user, update } = useUser();
  return (
    <>
      <div className="row wrap">
        {(["fav", "todo", "done"] as const).map((k, i) => (
          <button
            className={
              user[k].includes(id) ? "selected" : i === 2 ? "primary" : ""
            }
            onClick={() =>
              update({
                [k]: toggle(user[k], id),
                ...(k === "done"
                  ? { todo: user.todo.filter((v) => v !== id) }
                  : {}),
              })
            }
            key={k}
          >
            {user[k].includes(id) && <Check />}
            {
              [
                "Favorito",
                "Pendiente",
                user.done.includes(id) ? "Completada" : "Completar lección",
              ][i]
            }
          </button>
        ))}
      </div>
      <label>
        Mis notas
        <textarea
          value={user.notes[id] || ""}
          onChange={(e) =>
            update({ notes: { ...user.notes, [id]: e.target.value } })
          }
          placeholder="Escribe una idea para repasar…"
        />
      </label>
    </>
  );
}
export function SelectModel({ m, route }: { m: Model; route: string }) {
  return (
    <select
      aria-label="Modelo"
      value={m.id}
      onChange={(e) => (location.hash = route + "/" + e.target.value)}
    >
      {systems.map((s) => (
        <optgroup label={s.name} key={s.name}>
          {s.lessons.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
export function Chart({
  points,
  second,
  title,
  x,
  y,
  desc,
  marker,
}: {
  points: Point[];
  second?: Point[];
  title: string;
  x: string;
  y: string;
  desc: string;
  marker?: Point;
}) {
  const [idx, set] = useState(-1);
  const all = [...points, ...(second || [])],
    xs = all.map((p) => p[0]),
    ys = all.map((p) => p[1]);
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys);
  const X = (v: number) => 74 + (444 * (v - x0)) / (x1 - x0 || 1),
    Y = (v: number) => 202 - (170 * (v - y0)) / (y1 - y0 || 1);
  const point = points[idx] || marker;
  return (
    <div className="chart">
      <div className="between wrap">
        <h3>{title}</h3>
        <small>
          <i /> Actual{" "}
          {second && (
            <>
              <i className="orange" /> Comparación
            </>
          )}
        </small>
      </div>
      <small>↑ {y}</small>
      <svg
        viewBox="0 0 556 244"
        role="img"
        aria-label={title + " · " + desc}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect(),
            a = ((e.clientX - rect.left) * 556) / rect.width,
            b = ((e.clientY - rect.top) * 244) / rect.height;
          let best = Infinity,
            k = 0;
          points.forEach(([x, y], i) => {
            const r = (X(x) - a) ** 2 + (Y(y) - b) ** 2;
            if (r < best) {
              k = i;
              best = r;
            }
          });
          set(k);
        }}
        onPointerLeave={() => set(-1)}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((q) => (
          <g key={q}>
            <path
              d={
                "M74 " + (202 - q * 170) + "H518 M" + (74 + 444 * q) + " 32V202"
              }
              stroke="var(--line)"
              fill="none"
            />
            <text x="64" y={207 - q * 170} textAnchor="end">
              {fmt(y0 + q * (y1 - y0))}
            </text>
            <text x={74 + 444 * q} y="228" textAnchor="middle">
              {fmt(x0 + q * (x1 - x0))}
            </text>
          </g>
        ))}
        {[points, second].map(
          (arr, i) =>
            arr && (
              <polyline
                key={i}
                points={arr.map(([a, b]) => X(a) + "," + Y(b)).join(" ")}
                fill="none"
                stroke={i ? "#ffae57" : "var(--cyan)"}
                strokeDasharray={i ? "6 5" : ""}
                strokeWidth="3"
              />
            ),
        )}
        {point && (
          <circle cx={X(point[0])} cy={Y(point[1])} r="5" fill="var(--fg)" />
        )}
      </svg>
      <div className="between wrap">
        <small>{x} →</small>
        {point && (
          <b>
            {fmt(point[0])} → {fmt(point[1], 4)}
          </b>
        )}
      </div>
      <input
        type="range"
        aria-label="Inspeccionar puntos"
        min={0}
        max={points.length - 1}
        value={idx < 0 ? 0 : idx}
        onChange={(e) => set(+e.target.value)}
      />
      <small>{desc}</small>
    </div>
  );
}
export function LessonList({ list }: { list: string[] }) {
  return list.length ? (
    <>
      {list.map((id) => (
        <LessonLink key={id} m={find(id)} />
      ))}
    </>
  ) : (
    <p>Aún no hay lecciones aquí.</p>
  );
}
export function Notice() {
  return (
    <small className="notice">
      <Activity size={15} /> Modelo educativo · Datos sintéticos sin uso
      diagnóstico ni terapéutico
    </small>
  );
}
