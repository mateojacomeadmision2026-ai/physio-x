import { en } from "../locales/en";
import { help } from "../science/workings";
import { useState } from "react";
import { Bookmark, Download, Printer, Search } from "lucide-react";
import { Page, Chart, LessonList, Ref, LessonLink } from "../ui";
import { models, find } from "../science/models";
import { fmt, sweep, initial } from "../science/core";
import {
  useUser,
  review,
  check,
  download,
  empty,
  validate,
  toggle,
  type Run,
  type User,
} from "../store";
import {
  cards,
  questions,
  systems,
  sources,
  levels,
  level,
  type Question,
} from "./content";
import { Ring } from "../Home";
import { csv } from "../Lab";
function Scope({ scope, set }: { scope: number; set: (v: number) => void }) {
  return (
    <select
      aria-label="Área"
      value={scope}
      onChange={(e) => set(+e.target.value)}
    >
      <option value="-1">Todas las áreas</option>
      {systems.map((s) => (
        <option key={s.id} value={s.id}>
          {s.name}
        </option>
      ))}
    </select>
  );
}
function shuffle<T>(list: T[]) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function Stimulus({ q }: { q?: Question }) {
  if (q?.image !== undefined)
    return (
      <img
        className="quizimage"
        alt="Ilustración anatómica de referencia"
        src={"./organ" + q.image + ".webp"}
      />
    );
  if (!q?.graph) return null;
  const m = find(q.lesson);
  return (
    <Chart
      title={m.name}
      x={m.params[0].label + " (" + m.params[0].unit + ")"}
      y={m.output + " (" + m.unit + ")"}
      points={sweep(m, initial(m))}
      desc="Desplaza el control para leer los puntos de la curva."
    />
  );
}
function Exam({ id }: { id: string }) {
  const { user, update } = useUser();
  const [scope, set] = useState(id ? Number(id) : -1),
    [exam, mode] = useState(false),
    [quiz, begin] = useState<Question[]>([]),
    [answers, answer] = useState<string[]>([]),
    [i, next] = useState(0),
    [show, reveal] = useState(false),
    [value, type] = useState(""),
    [cases, filter] = useState(false);
  const [opts, order] = useState<string[][]>([]);
  const list = questions.filter(
    (q) =>
      (scope < 0 || q.sys === scope) && (!cases || q.id.startsWith("case")),
  );
  const q = quiz[i];
  function proceed() {
    const a = [...answers, value];
    answer(a);
    if (i + 1 === quiz.length) {
      const errors = quiz.filter((q, j) => !check(q, a[j])).map((q) => q.id);
      update({
        exams: user.exams.concat({
          date: Date.now(),
          total: quiz.length,
          score: quiz.length - errors.length,
          errors,
        }),
      });
    }
    next(i + 1);
    type("");
    reveal(false);
  }
  return (
    <Page
      title="Evaluaciones"
      desc="Practica con casos ficticios y problemas cuantitativos."
    >
      <section className="stack">
        {!quiz.length ? (
          <>
            <Scope scope={scope} set={set} />
            <div className="row">
              <button
                className={!exam ? "selected" : ""}
                onClick={() => mode(false)}
              >
                Práctica
              </button>
              <button
                className={exam ? "selected" : ""}
                onClick={() => mode(true)}
              >
                Examen
              </button>
            </div>
            <label className="row">
              <input
                type="checkbox"
                checked={cases}
                onChange={() => filter(!cases)}
              />
              Solo casos
            </label>
            <small>
              {exam
                ? "Recibirás las explicaciones al finalizar."
                : "Recibirás una explicación tras cada pregunta."}{" "}
              {list.length} preguntas disponibles.
            </small>
            <button
              disabled={!list.length}
              className="primary"
              onClick={() => {
                const qs = shuffle(list).slice(0, 10);
                begin(qs);
                order(
                  qs.map((q) =>
                    shuffle([q.correct, q.b!, q.c!].filter(Boolean)),
                  ),
                );
              }}
            >
              Comenzar · {Math.min(10, list.length)}{" "}
              {list.length === 1 ? "pregunta" : "preguntas"}
            </button>
          </>
        ) : q ? (
          <>
            <h4>
              {i + 1} / {quiz.length} · {systems[q.sys].name} ·{" "}
              {q.numeric === undefined ? "Aplicación" : levels[level(q.lesson)]}
            </h4>
            <h2>{q.question}</h2>
            <Stimulus q={q} />
            {q.numeric !== undefined ? (
              <>
                <p>
                  {find(q.lesson).equation} {help[q.lesson]}
                </p>
                <input
                  disabled={show}
                  aria-label="Respuesta numérica"
                  placeholder="Valor numérico · tolerancia 1 % o 0,005"
                  value={value}
                  onChange={(e) => type(e.target.value)}
                />
              </>
            ) : (
              opts[i].map((a) => (
                <button
                  key={a}
                  disabled={show}
                  className={value === a ? "selected" : ""}
                  onClick={() => type(a)}
                >
                  {a}
                </button>
              ))
            )}
            {show && <Feedback q={q} a={value} />}
            <button
              className="primary"
              disabled={!value.trim()}
              onClick={() => (exam || show ? proceed() : reveal(true))}
            >
              {!exam && !show
                ? "Comprobar"
                : i + 1 === quiz.length
                  ? "Finalizar"
                  : "Siguiente"}
            </button>
          </>
        ) : (
          <>
            <h2>
              Resultado · {quiz.filter((q, j) => check(q, answers[j])).length}{" "}
              de {quiz.length}
            </h2>
            <button
              onClick={() => {
                next(0);
                begin([]);
                answer([]);
              }}
            >
              Nueva evaluación
            </button>
            {quiz.map((q, j) => (
              <div key={j}>
                {q.question}
                <Feedback q={q} a={answers[j]} />
              </div>
            ))}
          </>
        )}
      </section>
    </Page>
  );
}
function Feedback({ q, a }: { q: Question; a: string }) {
  return (
    <div className="callout">
      <b>
        {check(q, a) ? "Correcto" : "Para repasar"} · {a}
      </b>
      <p>
        Respuesta · {q.correct}. {q.why}
      </p>
      <a href={"#leccion/" + q.lesson}>Estudiar el tema →</a>
      <Ref id={q.lesson} />
    </div>
  );
}
function Flashcards({ id }: { id: string }) {
  const { user, update } = useUser();
  const [scope, set] = useState(id ? +id : -1),
    [custom, tune] = useState(false),
    [flip, turn] = useState(false),
    [now, refresh] = useState(Date.now);
  const deck = cards.filter(
    (c) =>
      (scope < 0 || scope === c.sys) && (!custom || user.deck.includes(c.id)),
  );
  const missed = user.exams.at(-1)?.errors || [];
  const priority = (id: string) =>
    user.reviews[id]?.due ??
    (missed.includes("calc" + id) || missed.includes(id) ? -1 : 0);
  const due = deck
    .filter((c) => priority(c.id) <= now)
    .sort((a, b) => priority(a.id) - priority(b.id));
  const c = due[0];
  return (
    <Page
      title="Flashcards"
      desc="Repaso espaciado · Se priorizan los errores de tu última evaluación."
    >
      <section className="stack">
        <div className="between wrap">
          <Scope
            scope={scope}
            set={(n) => {
              set(n);
              turn(false);
              refresh(Date.now());
            }}
          />
          <button
            className={custom ? "selected" : ""}
            onClick={() => {
              tune(!custom);
              turn(false);
            }}
          >
            <Bookmark />
            Mi mazo ({user.deck.length})
          </button>
        </div>
        {c ? (
          <>
            <div className="between">
              <small>
                {due.length} pendientes · {systems[c.sys].name}
              </small>
              <button
                title="Cambiar mazo"
                onClick={() => {
                  update({ deck: toggle(user.deck, c.id) });
                  turn(false);
                }}
              >
                {user.deck.includes(c.id)
                  ? "Quitar de mi mazo"
                  : "Añadir a mi mazo"}
              </button>
            </div>
            <div className="flash">
              <h2>{c.front}</h2>
              <Stimulus q={questions.find((q) => q.id === c.id)} />
              {flip && <p>{c.back}</p>}
            </div>
            {flip ? (
              <div className="row wrap">
                {["Otra vez", "Difícil", "Bien"].map((l, g) => {
                  const r = review(user.reviews[c.id], g);
                  return (
                    <button
                      key={g}
                      onClick={() => {
                        update({ reviews: { ...user.reviews, [c.id]: r } });
                        turn(false);
                        refresh(Date.now());
                      }}
                    >
                      {l} · {r.days ? r.days + " d" : "10 min"}
                    </button>
                  );
                })}
              </div>
            ) : (
              <button className="primary" onClick={() => turn(true)}>
                Ver respuesta
              </button>
            )}
          </>
        ) : (
          <p>
            {deck.length
              ? "No hay tarjetas pendientes. Próxima revisión · " +
                new Date(
                  Math.min(...deck.map((c) => priority(c.id))),
                ).toLocaleString()
              : "Añade tarjetas desde el mazo general o cambia el área."}
          </p>
        )}
        <details>
          <summary>Historial y organización</summary>
          {cards
            .filter((c) => scope < 0 || c.sys === scope)
            .map((c) => (
              <div className="listitem" key={c.id}>
                <div className="grow">
                  {c.front}
                  <small>
                    {user.reviews[c.id]
                      ? user.reviews[c.id].history.length +
                        " repasos · " +
                        (user.reviews[c.id].days >= 6
                          ? "Dominada"
                          : "En estudio") +
                        " · Próximo " +
                        new Date(user.reviews[c.id].due).toLocaleString()
                      : "Nueva"}
                  </small>
                </div>
                <button
                  title="Personalizar mazo"
                  className={user.deck.includes(c.id) ? "selected" : ""}
                  onClick={() => {
                    turn(false);
                    update({ deck: toggle(user.deck, c.id) });
                  }}
                >
                  <Bookmark />
                </button>
              </div>
            ))}
        </details>
      </section>
    </Page>
  );
}
const clean = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replaceAll("₂", "2");
export function matches(query: string, text: string) {
  const words = clean(query)
    .split(/\s+/)
    .filter(
      (w) =>
        ![
          "que",
          "es",
          "el",
          "la",
          "de",
          "del",
          "como",
          "un",
          "una",
          "se",
          "calcula",
          "en",
          "los",
          "las",
          "y",
          "por",
          "para",
          "explica",
          "funciona",
        ].includes(w.replace(/[¿?]/g, "")),
    )
    .map((w) => w.replace(/[¿?]/g, ""));
  return words.every((w) => clean(text).includes(w));
}
function SearchPage({ route }: { route: string }) {
  const [q, set] = useState("");
  const { user } = useUser(),
    tutor = route === "tutor",
    global = route === "buscar";
  const matchesQ = questions.filter((h) => matches(q, h.question));
  const result = models
    .filter((m) =>
      matches(
        q,
        [
          m.name,
          en[m.id],
          m.id,
          m.equation,
          m.notes,
          m.output,
          ...m.params.map((p) => p.label),
        ].join(" "),
      ),
    )
    .sort((a, b) => a.name.localeCompare(b.name, "es"));
  const topics = systems.filter((s) =>
    matches(q, [s.name, s.en, s.keywords, s.text, s.atlas, s.error].join(" ")),
  );
  const refs = sources.filter((s) => matches(q, s.join(" ")));
  const recommended =
    questions.find((q) => user.exams.at(-1)?.errors.includes(q.id))?.lesson ||
    user.last ||
    "fick";
  return (
    <Page
      title={tutor ? "Tutor local" : global ? "Búsqueda universal" : "Glosario"}
      desc={
        tutor
          ? "Índice textual de explicaciones guardadas. No utiliza IA ni responde consultas clínicas."
          : "Busca conceptos, ecuaciones y temas, también sin conexión."
      }
    >
      <section>
        <div className="row">
          <Search />
          <input
            id="query"
            autoFocus
            className="grow"
            type="search"
            placeholder={tutor ? "¿Qué es el gasto cardíaco?" : "Buscar…"}
            value={q}
            onChange={(e) => set(e.target.value)}
          />
        </div>
        {!q && tutor ? (
          <>
            <h2 className="section">Siguiente lección recomendada</h2>
            <LessonLink m={find(recommended)} />
            <div className="row wrap">
              {[
                "¿Qué es el gasto cardíaco?",
                "Ventilación alveolar",
                "ATP",
              ].map((x) => (
                <button key={x} onClick={() => set(x)}>
                  {x}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {!result.length &&
              !topics.length &&
              !refs.length &&
              !matchesQ.length && (
                <p>
                  El índice local no cubre esa consulta. Prueba un término como
                  «ósmosis».
                </p>
              )}
            {result.map((m) => (
              <details key={m.id} open={tutor || (!!q && result.length < 4)}>
                <summary>
                  {m.name} · {systems[m.system].name} · {en[m.id]}
                </summary>
                <div className="callout">
                  {m.equation} · {m.unit}
                </div>
                <p>{m.notes}</p>
                <small>Evita este error · {systems[m.system].error}</small>
                <div className="row wrap">
                  <a href={"#leccion/" + m.id}>Lección →</a>
                  <a href={"#lab/" + m.id}>Experimento →</a>
                  <a href={"#evaluacion/" + m.system}>Ejercicios →</a>
                </div>
                <Ref id={m.id} />
              </details>
            ))}
            {topics.map((s) => (
              <details key={s.id} open={tutor}>
                <summary>
                  {s.name} · {s.en}
                </summary>
                <p>{s.text}</p>
                <p>{s.error}</p>
                <a href={"#sistema/" + s.id}>Explorar {s.name} →</a>
              </details>
            ))}
            {(global || !!q) &&
              matchesQ.map((h) => (
                <a
                  key={h.id}
                  href={"#leccion/" + h.lesson}
                  className="listitem"
                >
                  Pregunta · {h.question}
                </a>
              ))}
            {refs.map(([t, a, u]) => (
              <a
                className="listitem"
                href={u}
                target="_blank"
                rel="noreferrer"
                key={t}
              >
                {t} · {a} ↗
              </a>
            ))}
          </>
        )}
      </section>
    </Page>
  );
}
function NotebookEntry({ run }: { run: Run }) {
  const { user, update } = useUser(),
    live = run.id === "live",
    m = find(run.id);
  const edit = (r: Partial<Run>) =>
    update({
      runs: user.runs.map((x) => (x.date === run.date ? { ...x, ...r } : x)),
    });
  return (
    <section className="stack">
      <div className="between wrap">
        <h2>{run.title}</h2>
        <small>
          {new Date(run.date).toLocaleString()} · v{run.version}
        </small>
      </div>
      {live ? (
        <p>
          {run.live?.length} s · Valor final {fmt(run.points.at(-1)![1])}
        </p>
      ) : (
        <>
          <p>
            {m.equation} ·{" "}
            {m.params
              .map(
                (p, i) => p.label + " = " + fmt(run.params[i]) + " " + p.unit,
              )
              .join(", ")}{" "}
            → {fmt(m.fn(...run.params))} {m.unit}
          </p>
          <Ref id={m.id} />
        </>
      )}
      {(["hypothesis", "observation", "conclusion"] as const).map((k, i) => (
        <label key={k}>
          {["Hipótesis", "Observaciones", "Conclusión"][i]}
          <textarea
            value={run[k]}
            onChange={(e) => edit({ [k]: e.target.value })}
          />
          <span className="print">{run[k]}</span>
        </label>
      ))}
      <div className="row wrap">
        <a
          className="btn primary"
          href={live ? "#vivo/" + run.date : "#lab/" + run.id + "/" + run.date}
        >
          Restaurar y comparar
        </a>
        <button
          onClick={() =>
            csv(
              run.points,
              live
                ? "s"
                : m.id === "pv" && run.axis === 0
                  ? "mL"
                  : m.params[run.axis].label + " " + m.params[run.axis].unit,
              live ? run.title : m.output + " " + m.unit,
            )
          }
        >
          CSV
        </button>
        <button
          onClick={() => {
            if (confirm("¿Eliminar este experimento?"))
              update({ runs: user.runs.filter((r) => r.date !== run.date) });
          }}
        >
          Eliminar
        </button>
      </div>
    </section>
  );
}
function Progress({ note }: { note: boolean }) {
  const { user } = useUser();
  if (note)
    return (
      <Page
        title="Cuaderno de laboratorio"
        desc="Tus experimentos y notas se guardan en este dispositivo."
        action={
          <button onClick={() => print()}>
            <Printer />
            Imprimir informe
          </button>
        }
      >
        {user.runs
          .slice()
          .reverse()
          .map((r) => (
            <NotebookEntry key={r.date} run={r} />
          ))}
        <section>
          <h2>Notas de estudio</h2>
          {Object.entries(user.notes)
            .filter(([, v]) => v)
            .map(([id, v]) => (
              <div key={id}>
                <LessonLink m={find(id)} />
                <p>{v}</p>
              </div>
            ))}
          <p>
            Escribe notas en cada lección o registra una práctica desde el
            laboratorio.
          </p>
          <a href="#lab">Nuevo experimento →</a>
        </section>
      </Page>
    );
  return (
    <Page title="Mi progreso" desc="Perfil local · Estudiante EX">
      <section className="stats">
        <Ring />
        <div>
          <h2>
            {user.done.length} / {models.length} lecciones
          </h2>
          <p>
            {user.minutes} min en pantalla · {user.sim.length} modelos ajustados
            · {user.runs.length} experimentos ·{" "}
            {Object.values(user.reviews).filter((r) => r.days >= 6).length}{" "}
            tarjetas dominadas
          </p>
        </div>
      </section>
      <section>
        <h2>Evaluaciones</h2>
        {!user.exams.length && (
          <p>Completa una evaluación para descubrir qué repasar.</p>
        )}
        {user.exams
          .slice()
          .reverse()
          .map((e) => (
            <details key={e.date}>
              <summary>
                {new Date(e.date).toLocaleString()} · {e.score} / {e.total}
              </summary>
              {e.errors.length ? "Repasar" : "Sin errores"}
              <LessonList
                list={Array.from(
                  new Set(
                    e.errors.map(
                      (id) =>
                        questions.find((q) => q.id === id)?.lesson || "gc",
                    ),
                  ),
                )}
              />
            </details>
          ))}
        <a href="#evaluacion">Ir a evaluaciones →</a>
      </section>
      {(["todo", "fav", "done"] as const).map((k, i) => (
        <section key={k}>
          <h2>{["Pendientes", "Favoritos", "Completadas"][i]}</h2>
          <LessonList list={user[k]} />
        </section>
      ))}
    </Page>
  );
}
function Settings() {
  const { user, update } = useUser(),
    [msg, status] = useState("");
  return (
    <Page title="Ajustes">
      <section className="stack">
        <h2>Preferencias</h2>
        <label>
          Tema
          <select
            value={user.theme}
            onChange={(e) => update({ theme: e.target.value as User["theme"] })}
          >
            <option value="dark">Oscuro</option>
            <option value="light">Claro</option>
          </select>
        </label>
        <label>
          Idioma de navegación · Navigation language
          <select
            value={user.lang}
            onChange={(e) => update({ lang: e.target.value as User["lang"] })}
          >
            <option value="es">Español</option>
            <option value="en">English · contenidos en español</option>
          </select>
        </label>
        <label>
          Calidad 3D
          <select
            value={user.quality}
            onChange={(e) =>
              update({ quality: e.target.value as User["quality"] })
            }
          >
            {["Auto", "Ahorro", "Equilibrado", "Alta"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="row">
          <input
            type="checkbox"
            checked={user.big}
            onChange={() => update({ big: !user.big })}
          />
          Texto ampliado
        </label>
        <label className="row">
          <input
            type="checkbox"
            checked={user.still}
            onChange={() => update({ still: !user.still })}
          />
          Reducir movimiento
        </label>
        <h2>Datos locales</h2>
        <p>
          Incluye todo el material local en un paquete, sin módulos HD externos.
          «Disponible offline» indica que el navegador verificó el paquete. Las
          fuentes enlazadas requieren internet. Para instalar, usa el menú del
          navegador o Compartir → Añadir a pantalla de inicio en Safari.
        </p>
        <button
          onClick={() =>
            download("physiox.json", JSON.stringify(user), "application/json")
          }
        >
          <Download />
          Exportar respaldo JSON
        </button>
        <label>
          Importar respaldo{" "}
          <input
            type="file"
            accept=".json"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              try {
                const data = validate(JSON.parse(await file.text()));
                if (
                  confirm(
                    "¿Reemplazar todos los datos locales con el respaldo?",
                  )
                ) {
                  update(data);
                  status("Respaldo importado");
                }
              } catch {
                status("Archivo incompatible. Se mantienen tus datos.");
              }
            }}
          />
        </label>
        <button
          onClick={() => {
            if (
              confirm(
                "¿Borrar progreso, notas y experimentos de este dispositivo?",
              )
            ) {
              update(empty);
              status("Datos restablecidos");
            }
          }}
        >
          Restablecer datos
        </button>
        <small role="status">{msg}</small>
        <a href="#glosario">Glosario y referencias →</a>
      </section>
    </Page>
  );
}
export default function Study({ route, id }: { route: string; id: string }) {
  switch (route) {
    case "evaluacion":
      return <Exam id={id} />;
    case "flashcards":
      return <Flashcards id={id} />;
    case "cuaderno":
    case "progreso":
      return <Progress note={route === "cuaderno"} />;
    case "ajustes":
      return <Settings />;
    default:
      return <SearchPage route={route} />;
  }
}
