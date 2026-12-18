import { useEffect, useMemo, useRef, useState } from "react";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Page } from "../ui";
import { useUser } from "../store";
import { build, atlas, type Part } from "./geometry";
import { cycle, fmt } from "../science/core";
function Diagram({
  parts,
  select,
}: {
  parts: Part[];
  select: (s: string) => void;
}) {
  return (
    <svg
      viewBox="-2 -2 4 4"
      role="img"
      aria-label="Proyección esquemática de las estructuras"
    >
      {parts.map(({ name, color, points, radius: [a, b] }, i) => {
        const [x, y] = points[0];
        return (
          <g key={i} onClick={() => select(name)}>
            <title>{name}</title>
            {points.length === 1 ? (
              <ellipse
                cx={x}
                cy={-y}
                rx={a}
                ry={b}
                fill={color}
                opacity=".78"
              />
            ) : (
              <polyline
                points={points.map(([x, y]) => x + "," + -y).join(" ")}
                stroke={color}
                strokeWidth={2 * a}
                fill="none"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
type Props = {
  id: string;
  embedded?: boolean;
  close?: () => void;
  phase?: number;
  rate?: number;
  volumes?: [number, number];
  tidal?: number;
};
function Scene({ id, phase, rate, volumes, tidal, close }: Props) {
  const { user } = useUser();
  const div = useRef<HTMLDivElement>(null),
    api = useRef<((cmd: string) => void) | null>(null);
  const ed = volumes?.[0] ?? 120,
    es = volumes?.[1] ?? 50;
  const parts = useMemo(
    () =>
      build(
        id,
        user.quality === "Ahorro" ? 12 : user.quality === "Alta" ? 40 : 24,
        ed,
        es,
        tidal,
      ),
    [id, user.quality, ed, es, tidal],
  );
  const [part, select] = useState(""),
    [flat, fallback] = useState(false),
    [isolate, solo] = useState(false),
    [transparent, fade] = useState(false);
  const [play, start] = useState(
      !user.still && !matchMedia("(prefers-reduced-motion:reduce)").matches,
    ),
    [position, set] = useState(0);
  const current = parts.find((b) => b.name === part);
  const controls = useRef({ play, phase, rate, position });
  useEffect(() => {
    controls.current = { play, phase, rate, position };
  }, [play, phase, rate, position]);
  useEffect(() => {
    parts.forEach((p) => {
      p.mesh.visible = !isolate || p.name === part || !part;
      const mat = p.mesh.material as T.MeshStandardMaterial;
      mat.emissive.set(p.name === part ? p.color : "#000000");
      mat.emissiveIntensity = 0.46;
      mat.transparent = transparent && p.name !== part;
      mat.opacity = mat.transparent ? 0.32 : 1;
      mat.depthWrite = !mat.transparent;
    });
  }, [part, isolate, transparent, parts]);
  useEffect(() => {
    if (flat) return;
    const el = div.current!;
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(42, 1, 0.1, 50);
    let renderer: T.WebGLRenderer;
    try {
      const canvas = document.createElement("canvas"),
        gl = canvas.getContext("webgl2", {
          antialias: user.quality !== "Ahorro",
        });
      if (!gl) throw Error();
      renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true });
    } catch {
      fallback(true);
      return;
    }
    const canvas = renderer.domElement;
    el.appendChild(canvas);
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        user.quality === "Ahorro" ? 1 : user.quality === "Alta" ? 2 : 1.5,
      ),
    );
    const orbit = new OrbitControls(camera, canvas);
    orbit.minDistance = 2;
    orbit.maxDistance = 15;
    let dirty = true;
    orbit.addEventListener("change", () => (dirty = true));
    function reset() {
      orbit.target.set(0, 0, 0);
      camera.position.set(0, 0, 5.25 * Math.max(1, 1 / camera.aspect));
      orbit.update();
      dirty = true;
    }
    function resize() {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      reset();
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(el);
    resize();
    const light = new T.DirectionalLight("#ffffff", 2.4);
    light.position.set(4, 5, 6);
    const rim = new T.DirectionalLight("#6bcaff", 3);
    rim.position.set(-4, 2, -3);
    scene.add(
      light,
      rim,
      new T.HemisphereLight("#ebffff", "#688abc", 1.65),
      ...parts.map((p) => p.mesh),
    );
    api.current = (cmd) => {
      if (cmd === "reset") reset();
      if (cmd === "rotate")
        camera.position
          .sub(orbit.target)
          .applyAxisAngle(new T.Vector3(0, 1, 0), 0.4)
          .add(orbit.target);
      if (cmd === "+" || cmd === "-")
        camera.position
          .sub(orbit.target)
          .multiplyScalar(cmd === "+" ? 0.82 : 1.2)
          .add(orbit.target);
      orbit.update();
      dirty = true;
    };
    let visible = false,
      last = 0,
      t = 0,
      frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => (visible = entry.isIntersecting),
    );
    observer.observe(el);
    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      const { play, phase, rate, position } = controls.current;
      const moving = play && phase === undefined && parts.some((p) => p.move);
      if (
        (!dirty && !moving) ||
        now - last < 1000 / (user.quality === "Ahorro" ? 16 : 32)
      )
        return;
      t =
        phase ??
        (moving
          ? (t +
              (Math.min(0.1, (now - last) / 1000) *
                (rate ??
                  (id === "Corazón" ? 75 : id === "Pulmones" ? 12 : 22))) /
                60) %
            1
          : position);
      last = now;
      parts.forEach((p) => p.move?.(t));
      renderer.render(scene, camera);
      dirty = false;
      if (moving) set(t);
    }
    frame = requestAnimationFrame(draw);
    const ray = new T.Raycaster();
    let x = 0,
      y = 0;
    canvas.onpointerdown = (e) => {
      x = e.clientX;
      y = e.clientY;
    };
    canvas.onclick = (e) => {
      if (Math.hypot(x - e.clientX, y - e.clientY) > 5) return;
      const r = canvas.getBoundingClientRect();
      ray.setFromCamera(
        new T.Vector2(
          ((e.clientX - r.left) * 2) / r.width - 1,
          1 - ((e.clientY - r.top) * 2) / r.height,
        ),
        camera,
      );
      const hit = ray.intersectObjects(
        parts.filter((p) => p.mesh.visible).map((p) => p.mesh),
      )[0];
      if (hit) select(parts.find((p) => p.mesh === hit.object)!.name);
    };
    return () => {
      cancelAnimationFrame(frame);
      orbit.dispose();
      resizeObserver.disconnect();
      observer.disconnect();
      parts.forEach((p) => {
        p.mesh.geometry.dispose();
        (p.mesh.material as T.Material).dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      api.current = null;
    };
  }, [id, flat, parts, user.quality]);
  useEffect(
    () => api.current?.("draw"),
    [part, isolate, transparent, phase, play],
  );
  const values = cycle(phase ?? position, ed, es);
  if (close)
    return (
      <div className="inlineBody">
        <div className="between">
          <button onClick={close}>← Ilustración</button>
          <a href="#atlas">Atlas completo →</a>
        </div>
        <div className="scene" ref={div} aria-label="Organismo esquemático">
          {flat && <Diagram parts={parts} select={select} />}
        </div>
        <small>
          {flat
            ? "Esquema 2D · WebGL no disponible"
            : "Modelo esquemático · Arrastra para girar"}
        </small>
        <div className="between">
          <select
            aria-label="Órgano"
            value={part}
            onChange={(e) => select(e.target.value)}
          >
            <option value="">Elegir estructura</option>
            {Array.from(new Set(parts.map((p) => p.name))).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          <a href={"#sistema/" + (current?.system ?? 13)}>
            {current ? "Estudiar" : "Integración"} →
          </a>
        </div>
      </div>
    );
  return (
    <section className="stack">
      <div className="between wrap">
        <h2>{id}</h2>
        <button onClick={() => fallback(!flat)}>
          {flat ? "Intentar 3D" : "Vista 2D"}
        </button>
      </div>
      <div
        ref={div}
        className="scene"
        aria-label={id + " · modelo esquemático"}
      >
        {flat && (
          <Diagram
            parts={parts.filter((p) => !isolate || p.name === part || !part)}
            select={select}
          />
        )}
      </div>
      {!flat && (
        <>
          <small>
            Arrastra para girar · Dos dedos para zoom y desplazamiento · Toca
            una estructura
          </small>
          <div className="row wrap">
            {["+", "-", "rotate", "reset"].map((cmd, i) => (
              <button key={cmd} onClick={() => api.current?.(cmd)}>
                {["+", "−", "Girar", "Centrar"][i]}
              </button>
            ))}
            <button
              className={transparent ? "selected" : ""}
              onClick={() => fade(!transparent)}
            >
              Transparencia
            </button>
            {phase === undefined && parts.some((p) => p.move) && (
              <button onClick={() => start(!play)}>
                {play ? "Pausar" : "Animar"}
              </button>
            )}
          </div>
          {id === "Corazón" && (
            <small>
              Fase {fmt((phase ?? position) * 100, 0)} % · {fmt(values.v, 0)} mL
              · {fmt(values.p, 0)} mmHg · VTD/VTS {ed}/{es} mL
            </small>
          )}
        </>
      )}
      <details open={phase === undefined}>
        <summary>Estructuras · {part || "Todas"}</summary>
        <div className="row wrap">
          {Array.from(new Set(parts.map((p) => p.name))).map((n) => (
            <button
              key={n}
              className={part === n ? "selected" : ""}
              onClick={() => {
                select(n === part ? "" : n);
                solo(false);
              }}
            >
              {n}
            </button>
          ))}
        </div>
        {current && (
          <div className="callout">
            {current.note}
            <div className="between wrap">
              <a href={"#sistema/" + current.system}>Estudiar sistema →</a>
              <button onClick={() => solo(!isolate)}>
                {isolate ? "Mostrar todas" : "Aislar"}
              </button>
            </div>
          </div>
        )}
      </details>
      <small>
        Esquema funcional original, sin escala ni precisión anatómica clínica.
        Los colores distinguen estructuras.
      </small>
    </section>
  );
}
export default function Atlas({
  id,
  embedded,
  close,
  phase,
  rate,
  volumes,
  tidal,
}: Props) {
  const model = atlas.includes(id) ? id : atlas[0],
    [other, compare] = useState("");
  if (embedded || close)
    return (
      <Scene
        id={model}
        close={close}
        phase={phase}
        rate={rate}
        volumes={volumes}
        tidal={tidal}
      />
    );
  return (
    <Page
      title="Atlas 3D"
      desc="Exploración anatómica esquemática"
      action={
        <select
          aria-label="Modelo 3D"
          value={model}
          onChange={(e) => (location.hash = "atlas/" + e.target.value)}
        >
          {atlas.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      }
    >
      <div className="row wrap">
        <select
          aria-label="Comparar modelos"
          value={other}
          onChange={(e) => compare(e.target.value)}
        >
          <option value="">Sin comparación</option>
          {atlas.map((a) => (
            <option key={a} value={a}>
              Comparar · {a}
            </option>
          ))}
        </select>
        <a href="#inicio">Ilustración del tórax →</a>
      </div>
      <div className={other ? "duo" : "single"}>
        <Scene id={model} />
        {other && <Scene key={other} id={other} />}
      </div>
    </Page>
  );
}
