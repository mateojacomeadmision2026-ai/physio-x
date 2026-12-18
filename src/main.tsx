import { createRoot } from "react-dom/client";
import {
  Component,
  lazy,
  Suspense,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import {
  LayoutDashboard,
  Layers,
  Box,
  FlaskConical,
  Activity,
  BookOpen,
  GraduationCap,
  NotebookPen,
  Calculator,
  ChartNoAxesColumn,
  Settings,
  Search,
  Moon,
  Sun,
  MessagesSquare,
  GalleryVerticalEnd,
  PanelLeft,
  Menu,
  X,
  CloudCheck,
  CloudOff,
  ChevronDown,
} from "lucide-react";
import "@fontsource-variable/inter/index.css";
import "./style.css";
import { empty, context, readStore, saveStore, type User } from "./store";
import { Home } from "./Home";
import { Systems, Notice } from "./ui";
const Atlas = lazy(() => import("./atlas/Atlas")),
  Lab = lazy(() => import("./Lab")),
  Live = lazy(() => import("./Live")),
  Study = lazy(() => import("./study/Study"));
const nav = [
  ["inicio", "Inicio", "Home", LayoutDashboard],
  ["sistemas", "Sistemas", "Systems", Layers],
  ["atlas", "Atlas 3D", "3D Atlas", Box],
  ["lab", "Physio Lab", "Physio Lab", FlaskConical],
  ["vivo", "Organismo en vivo", "Live body", Activity],
  ["evaluacion", "Evaluaciones", "Assessments", GraduationCap],
  ["flashcards", "Flashcards", "Flashcards", GalleryVerticalEnd],
  ["cuaderno", "Cuaderno", "Notebook", NotebookPen],
  ["progreso", "Mi progreso", "My progress", ChartNoAxesColumn],
  ["calculadora", "Calculadora", "Calculator", Calculator],
  ["glosario", "Glosario", "Glossary", BookOpen],
  ["tutor", "Tutor local", "Local tutor", MessagesSquare],
  ["ajustes", "Ajustes", "Settings", Settings],
] as const;
const parents: Record<string, string> = {
  leccion: "sistemas",
  sistema: "sistemas",
  hh: "lab",
  buscar: "glosario",
};
class Recovery extends Component<{ children: ReactNode }> {
  state = { fail: false };
  static getDerivedStateFromError() {
    return { fail: true };
  }
  render() {
    return this.state.fail ? (
      <section>
        <h2>No se pudo abrir esta vista</h2>
        <p>Comprueba tu conexión y recarga el laboratorio.</p>
        <button onClick={() => location.reload()}>Reintentar</button>{" "}
        <a href="#inicio">Inicio</a>
      </section>
    ) : (
      this.props.children
    );
  }
}
function App({ data, error }: { data: User; error: boolean }) {
  const [user, set] = useState(data),
    [failed, fail] = useState(error),
    [ready, offline] = useState(false),
    [open, menu] = useState(false),
    [slim, collapse] = useState(false);
  const [hash, navigate] = useState(location.hash);
  const [route = "inicio", raw = "", extra] = hash.slice(1).split("/"),
    id = decodeURIComponentSafe(raw);
  const en = user.lang === "en",
    active = parents[route] || route || "inicio";
  const T = (es: string, eng: string) => (en ? eng : es);
  const update = (patch: Partial<User>) => set((u) => ({ ...u, ...patch }));
  useEffect(() => {
    const change = () => {
      navigate(location.hash);
      menu(false);
      window.scrollTo(0, 0);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") menu(false);
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        location.hash = "buscar";
        document.querySelector<HTMLInputElement>("#query")?.focus();
      }
    };
    addEventListener("hashchange", change);
    addEventListener("keydown", key);
    const clock = setInterval(() => {
      if (!document.hidden) set((u) => ({ ...u, minutes: u.minutes + 1 }));
    }, 60000);
    if (import.meta.env.PROD && "serviceWorker" in navigator)
      navigator.serviceWorker
        .register("./sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then((reg) => {
          const check = () => {
            const ch = new MessageChannel();
            ch.port1.onmessage = (e) => offline(e.data === true);
            reg.active?.postMessage("status", [ch.port2]);
          };
          check();
          addEventListener("online", check);
          addEventListener("offline", check);
        })
        .catch(() => offline(false));
    return () => {
      removeEventListener("hashchange", change);
      removeEventListener("keydown", key);
      clearInterval(clock);
    };
  }, []);
  useEffect(() => {
    if (!error)
      saveStore(user)
        .then(() => fail(false))
        .catch(() => fail(true));
  }, [user, error]);
  useEffect(() => {
    document.documentElement.dataset.theme = user.theme;
    document.documentElement.className = [
      user.big ? "large" : "",
      user.still ? "still" : "",
    ].join(" ");
  }, [user.theme, user.big, user.still]);
  const links = nav.map(([path, es, eng, Icon], i) => (
    <a
      title={T(es, eng)}
      aria-current={active === path ? "page" : undefined}
      className={"navlink n" + i}
      key={path}
      href={"#" + path}
      onClick={() => menu(false)}
    >
      <Icon />
      <span>{T(es, eng)}</span>
      {path === "vivo" && <i />}
    </a>
  ));
  let view: ReactNode;
  switch (route) {
    case "":
    case "inicio":
      view = <Home />;
      break;
    case "sistemas":
    case "sistema":
      view = <Systems id={id} />;
      break;
    case "atlas":
      view = <Atlas id={id} />;
      break;
    case "vivo":
      view = <Live id={id} />;
      break;
    case "lab":
    case "leccion":
    case "calculadora":
    case "hh":
      view = <Lab route={route} id={id} extra={extra} />;
      break;
    default:
      view = <Study route={route} id={id} />;
  }
  return (
    <context.Provider value={{ user, update }}>
      <div className={"shell " + (slim ? "slim " : "") + (open ? "open" : "")}>
        {open && (
          <button
            aria-label="Cerrar"
            className="scrim"
            onClick={() => menu(false)}
          />
        )}
        <aside>
          <a className="logo" href="#inicio" onClick={() => menu(false)}>
            <img src="./mark.svg" alt="" />
            <div>
              PHYSIO <em>X</em>
              <small>Human Physiology Lab</small>
            </div>
          </a>
          <nav>
            {links.slice(0, 5)}
            <h4>{T("Estudio", "Study")}</h4>
            {links.slice(5, 9)}
            <h4>{T("Herramientas", "Tools")}</h4>
            {links.slice(9, 12)}
          </nav>
          {links[12]}
        </aside>
        <div className="main">
          <header>
            <div className="row">
              <button
                title="Menú"
                className="plain"
                onClick={() =>
                  matchMedia("(max-width: 1000px)").matches
                    ? menu(!open)
                    : collapse(!slim)
                }
              >
                {open ? <X /> : <PanelLeft />}
              </button>
              <strong>
                {route === "buscar"
                  ? T("Buscar", "Search")
                  : nav.find((n) => n[0] === active)?.[en ? 2 : 1]}
              </strong>
            </div>
            <a href="#buscar" className="search">
              <Search />
              <span>{T("Buscar en Physio X…", "Search Physio X…")}</span>
              <kbd>⌘ K</kbd>
            </a>
            <div className="row tools">
              <a
                className="status"
                href="#ajustes"
                title={ready ? "Recursos almacenados" : "Estado de la caché"}
              >
                {ready ? <CloudCheck /> : <CloudOff />}
                <span>
                  {ready
                    ? T("Disponible offline", "Offline ready")
                    : T("Sin caché", "Not cached")}
                </span>
              </a>
              <button
                className="plain"
                title={T("Cambiar tema", "Change theme")}
                onClick={() =>
                  update({ theme: user.theme === "dark" ? "light" : "dark" })
                }
              >
                {user.theme === "dark" ? <Sun /> : <Moon />}
              </button>
              <a aria-label="Perfil" href="#progreso" className="avatar">
                <b>EX</b>
                <ChevronDown />
              </a>
            </div>
          </header>
          <main>
            {failed && (
              <p role="alert">
                No se puede guardar en IndexedDB. Exporta un respaldo antes de
                cerrar.
              </p>
            )}
            <Recovery key={hash}>
              <Suspense fallback={<p>Cargando…</p>}>{view}</Suspense>
            </Recovery>
            <Notice />
          </main>
        </div>
        <div className="mobile">
          {links.slice(0, 4)}
          <button onClick={() => menu(!open)}>
            <Menu />
            {T("Más", "More")}
          </button>
        </div>
      </div>
    </context.Provider>
  );
}
function decodeURIComponentSafe(s: string) {
  try {
    return decodeURIComponent(s);
  } catch {
    return "";
  }
}
const root = createRoot(document.getElementById("root")!);
readStore()
  .then((data) => root.render(<App data={data} error={false} />))
  .catch(() => root.render(<App data={empty} error />));
