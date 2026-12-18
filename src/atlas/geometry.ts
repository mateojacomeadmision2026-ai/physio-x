import * as T from "three";
import { cycle } from "../science/core";
export const atlas = [
  "Organismo",
  "Corazón",
  "Pulmones",
  "Cerebro",
  "Neurona",
  "Sinapsis",
  "Riñones",
  "Nefrona",
  "Tubo digestivo",
  "Glándulas",
  "Membrana celular",
  "Mitocondria",
  "Sarcómero",
  "Alvéolo",
  "Eritrocito",
  "Vaso sanguíneo",
];
type V = [number, number, number];
export type Part = {
  name: string;
  note: string;
  system: number;
  color: string;
  mesh: T.Mesh;
  points: V[];
  radius: V;
  move?: (phase: number) => void;
};
const red = "#fa566c",
  pink = "#ed90ad",
  blue = "#4289e8",
  cyan = "#4edbf5",
  violet = "#be87fe",
  amber = "#ffae52",
  mint = "#3ce4b1";
export function build(
  name: string,
  detail = 24,
  ed = 120,
  es = 50,
  tidal = 500,
) {
  const parts: Part[] = [];
  function shape(
    label: string,
    note: string,
    system: number,
    color: string,
    points: V[],
    r: V,
    custom?: T.BufferGeometry,
  ) {
    const vectors = points.map((p) => new T.Vector3(...p));
    const geometry =
      custom ??
      (points.length === 1
        ? new T.SphereGeometry(1, detail, detail / 2)
        : new T.TubeGeometry(
            new T.CatmullRomCurve3(vectors),
            Math.max(12, points.length * 5),
            r[0],
            10,
            false,
          ));
    const mesh = new T.Mesh(
      geometry,
      new T.MeshStandardMaterial({
        color,
        roughness: 0.42,
        metalness: 0.14,
        side: T.DoubleSide,
      }),
    );
    if (points.length === 1) {
      mesh.position.copy(vectors[0]);
      mesh.scale.set(...r);
    }
    const part: Part = {
      mesh,
      name: label,
      note,
      system,
      color,
      points,
      radius: r,
    };
    parts.push(part);
    return part;
  }
  const ball = (
    label: string,
    note: string,
    s: number,
    c: string,
    pt: V,
    r: V,
  ) => shape(label, note, s, c, [pt], r);
  const tube = (
    label: string,
    note: string,
    s: number,
    c: string,
    w: number,
    ...a: V[]
  ) => shape(label, note, s, c, a, [w, w, w]);
  function pulse(p: Part, amount: number, fn: (t: number) => number) {
    p.move = (t) =>
      p.mesh.scale.set(...p.radius).multiplyScalar(1 + amount * fn(t));
  }
  function particle(
    label: string,
    note: string,
    s: number,
    color: string,
    path: V[],
    offset = 0,
  ) {
    const curve = new T.CatmullRomCurve3(path.map((a) => new T.Vector3(...a)));
    const b = ball(label, note, s, color, path[0], [0.07, 0.07, 0.07]);
    b.move = (t) => b.mesh.position.copy(curve.getPoint((t + offset) % 1));
  }
  function brain(x = 0, y = 0, k = 1) {
    for (const side of [-1, 1]) {
      ball(
        "Hemisferios",
        "Integran información sensorial y motora.",
        4,
        violet,
        [x + side * k * 0.52, y, 0],
        [k * 0.57, k * 0.83, k * 0.86],
      );
      for (let j = -2; j < 3; j++) {
        const a = j * 0.27;
        tube(
          "Corteza",
          "Las circunvoluciones amplían la superficie cortical.",
          4,
          "#d6a6e9",
          0.11 * k,
          [x + 0.14 * side * k, y + a * k, 0.6 * k],
          [x + side * 0.5 * k, y + (a + 0.09) * k, (0.86 - a * a) * k],
          [x + side * 0.87 * k, y + a * k, (0.53 - a * a) * k],
        );
      }
    }
    ball(
      "Tronco encefálico",
      "Participa en el control de la respiración.",
      4,
      blue,
      [x, y - 0.88 * k, -0.18 * k],
      [0.23 * k, 0.44 * k, 0.25 * k],
    );
  }
  function lungs(y = 0, k = 1) {
    for (const i of [-1, 1]) {
      const b = ball(
        i < 0 ? "Pulmón derecho" : "Pulmón izquierdo",
        "Los alvéolos intercambian gases con capilares.",
        1,
        blue,
        [i * 0.69 * k, y - 0.13 * k, 0],
        [0.52 * k, 0.97 * k, 0.55 * k],
      );
      b.mesh.rotation.z = i * 0.19;
      pulse(b, (0.08 * tidal) / 500, (t) => -0.5 * Math.cos(2 * Math.PI * t));
      for (let j = -1; j <= 1; j++)
        tube(
          "Bronquios",
          "Distribuyen el aire hacia las unidades respiratorias.",
          1,
          cyan,
          0.055 * k,
          [0, y + 0.55 * k, 0.4 * k],
          [i * 0.5 * k, y + 0.24 * k, 0.51 * k],
          [i * (0.71 + j * 0.21) * k, y - 0.43 * k, 0.56 * k],
        );
    }
    tube(
      "Tráquea",
      "Conduce el aire. Su luz se mantiene por cartílago.",
      1,
      cyan,
      0.12 * k,
      [0, y + 0.5 * k, 0.4 * k],
      [0, y + 1.5 * k, 0.25 * k],
    );
  }
  function kidneys(y = 0, k = 1) {
    for (const i of [-1, 1]) {
      const a = ball(
        "Corteza renal",
        "Alberga los glomérulos y los túbulos contorneados.",
        3,
        red,
        [i * 0.75 * k, y, 0],
        [0.55 * k, 0.84 * k, 0.47 * k],
      );
      a.mesh.rotation.z = i * 0.2;
      ball(
        "Médula",
        "El gradiente de solutos permite concentrar orina.",
        3,
        amber,
        [i * 0.7 * k, y, 0.27 * k],
        [0.38 * k, 0.62 * k, 0.28 * k],
      );
      tube(
        "Uréteres",
        "Transportan orina hacia la vejiga.",
        3,
        "#ffd27b",
        0.07 * k,
        [i * 0.65 * k, y, 0.53 * k],
        [i * 0.32 * k, y - 0.24 * k, 0.55 * k],
        [i * 0.27 * k, y - 1.25 * k, 0],
      );
    }
  }
  function gut(y = 0, k = 1) {
    const pt = (a: number, b: number, z = 0): V => [a * k, y + b * k, z * k];
    ball("Boca", "Masticación y amilasa salival.", 6, pink, pt(0, 1.48), [
      0.17 * k,
      0.11 * k,
      0.14 * k,
    ]);
    tube(
      "Esófago",
      "El peristaltismo propulsa el bolo.",
      6,
      pink,
      0.1 * k,
      pt(0, 1.42),
      pt(0.05, 0.87),
      pt(0.41, 0.59),
    );
    ball(
      "Hígado",
      "Produce bilis y procesa nutrientes de la vena porta.",
      6,
      "#b14c61",
      pt(-0.47, 0.54),
      [0.62 * k, 0.37 * k, 0.48 * k],
    );
    tube(
      "Estómago",
      "El ácido favorece la digestión de proteínas.",
      6,
      pink,
      0.28 * k,
      pt(0.43, 0.61),
      pt(0.56, 0.27),
      pt(0.24, 0.04),
      pt(-0.13, 0.04),
    );
    ball(
      "Páncreas",
      "Libera enzimas y bicarbonato al duodeno.",
      6,
      amber,
      pt(0.12, -0.11, 0.24),
      [0.51 * k, 0.13 * k, 0.17 * k],
    );
    tube(
      "Intestino delgado",
      "Principal superficie de absorción.",
      6,
      amber,
      0.09 * k,
      ...Array.from({ length: 29 }, (_, i) =>
        pt(0.53 * Math.sin(i * 0.6), -0.4 - i * 0.03, 0.13),
      ),
    );
    tube(
      "Intestino grueso",
      "Recupera agua y electrolitos.",
      6,
      pink,
      0.135 * k,
      pt(-0.87, -1.28),
      pt(-0.87, -0.35),
      pt(-0.48, -0.24),
      pt(0.86, -0.35),
      pt(0.86, -1.2),
      pt(0, -1.43),
      pt(0, -1.65),
    );
  }
  switch (name) {
    case "Organismo": {
      ball(
        "Cabeza",
        "Contiene el encéfalo y órganos sensoriales.",
        4,
        "#40709b",
        [0, 1.31, -0.12],
        [0.266, 0.34, 0.18],
      );
      ball(
        "Tronco",
        "Conecta los sistemas torácicos y abdominales.",
        13,
        "#255480",
        [0, 0.33, -0.23],
        [0.51, 0.82, 0.23],
      );
      for (const i of [-1, 1]) {
        tube(
          "Músculos",
          "Transforman energía química en tensión y movimiento.",
          5,
          "#447fa8",
          0.105,
          [i * 0.37, 0.84, -0.08],
          [i * 0.61, 0.78, 0],
          [i * 0.69, 0.25, 0.04],
          [i * 0.82, -0.31, 0.14],
        );
        tube(
          "Piernas",
          "El músculo activo incrementa la extracción de oxígeno.",
          5,
          "#386e9a",
          0.143,
          [i * 0.24, -0.2, -0.12],
          [i * 0.23, -0.91, -0.1],
          [i * 0.24, -1.65, -0.11],
        );
        tube(
          "Nervios",
          "Conducen señales motoras y sensoriales.",
          4,
          amber,
          0.019,
          [0, 1, 0.08],
          [i * 0.57, 0.74, 0.13],
          [i * 0.8, -0.27, 0.25],
        );
        tube(
          "Arterias",
          "Distribuyen el gasto cardíaco.",
          0,
          red,
          0.025,
          [0, 0.41, 0.26],
          [0, -0.25, 0.26],
          [i * 0.23, -0.62, 0.07],
          [i * 0.25, -1.61, 0.05],
        );
      }
      brain(0, 1.39, 0.2);
      lungs(0.62, 0.32);
      kidneys(0.02, 0.31);
      gut(0.02, 0.29);
      ball(
        "Tiroides",
        "Sus hormonas regulan el metabolismo.",
        7,
        mint,
        [0, 0.95, 0.18],
        [0.105, 0.05, 0.07],
      );
      const heart = ball(
        "Corazón",
        "Impulsa sangre a dos circuitos en serie.",
        0,
        red,
        [0.09, 0.49, 0.28],
        [0.135, 0.178, 0.115],
      );
      pulse(heart, 0.15, (t) => cycle(t, 1, 0).v - 1);
      break;
    }
    case "Corazón":
      for (const i of [-1, 1]) {
        const side = i < 0 ? "derech" : "izquierd";
        ball(
          "Aurícula " + side + "a",
          i < 0
            ? "Recibe retorno venoso sistémico."
            : "Recibe sangre de las venas pulmonares.",
          0,
          i < 0 ? blue : pink,
          [i * 0.49, 0.52, -0.05],
          [0.52, 0.51, 0.52],
        );
        const b = ball(
          "Ventrículo " + side + "o",
          i < 0
            ? "Bombea hacia la arteria pulmonar."
            : "Genera la presión sistémica.",
          0,
          i < 0 ? "#9177bd" : red,
          [i * 0.42, -0.36, 0.1],
          [0.57, i < 0 ? 0.75 : 0.94, 0.61],
        );
        b.mesh.rotation.z = 0.23;
        pulse(b, 1, (t) => Math.cbrt(cycle(t, ed, es).v / 120) - 1);
        tube(
          i === 1 ? "Aorta" : "Tronco pulmonar",
          i === 1
            ? "Amortigua la eyección con su elasticidad."
            : "Lleva sangre hacia el pulmón.",
          0,
          i === 1 ? red : blue,
          0.17,
          [i * 0.22, 0.15, 0.36],
          [i * 0.12, 1.04, 0.38],
          [i * 0.54, 1.31, 0.17],
          [i * 0.83, 0.95, -0.4],
        );
        const semilunar = ball(
          i === 1 ? "Aórtica" : "Pulmonar",
          "Válvula de salida abierta en eyección.",
          0,
          amber,
          [i * 0.16, 0.79, 0.56],
          [0.14, 0.04, 0.05],
        );
        semilunar.move = (t) => {
          semilunar.mesh.rotation.z = t >= 0.08 && t < 0.42 ? i * 1.25 : 0;
        };
        const valve = ball(
          i === 1 ? "Mitral" : "Tricúspide",
          "Válvula de entrada abierta en el llenado.",
          0,
          cyan,
          [i * 0.46, 0.15, 0.61],
          [0.26, 0.065, 0.065],
        );
        valve.move = (t) => {
          valve.mesh.rotation.z = t > 0.53 ? i * 1.25 : 0;
        };
      }
      break;
    case "Pulmones":
      lungs();
      break;
    case "Riñones":
      kidneys();
      break;
    case "Cerebro":
      brain();
      break;
    case "Tubo digestivo":
      gut();
      break;
    case "Neurona": {
      ball(
        "Soma",
        "Integra señales de las dendritas.",
        4,
        violet,
        [-1, 0, 0],
        [0.41, 0.37, 0.34],
      );
      for (let i = -2; i <= 2; i++)
        tube(
          "Dendritas",
          "Reciben entradas de otras células.",
          4,
          violet,
          0.045,
          [-1, 0, 0],
          [-1.4, i * 0.32, 0.2],
          [-1.65, i * 0.51, 0],
        );
      const path: V[] = [
        [-0.75, 0, 0],
        [0, 0.08, 0],
        [1.25, -0.06, 0],
      ];
      tube("Axón", "Conduce el potencial de acción.", 4, cyan, 0.055, ...path);
      for (let j = 0; j < 4; j++)
        ball(
          "Mielina",
          "Favorece la conducción saltatoria.",
          4,
          blue,
          [-0.44 + j * 0.45, 0.065, 0],
          [0.18, 0.115, 0.115],
        );
      particle(
        "Impulso",
        "La despolarización se propaga.",
        4,
        amber,
        path.map(([x, y]) => [x, y, 0.13]),
      );
      for (const i of [-1, 0, 1])
        tube(
          "Terminal",
          "Libera neurotransmisores.",
          4,
          violet,
          0.055,
          [1.25, -0.06, 0],
          [1.56, i * 0.36, 0],
        );
      break;
    }
    case "Sinapsis":
      ball(
        "Terminal",
        "La entrada de calcio facilita exocitosis.",
        4,
        violet,
        [0, 0.85, 0],
        [0.91, 0.62, 0.62],
      );
      ball(
        "Membrana postsináptica",
        "Los receptores cambian la respuesta eléctrica.",
        4,
        blue,
        [0, -0.69, 0],
        [1.22, 0.32, 0.78],
      );
      for (let i = -2; i <= 2; i++)
        particle(
          "Neurotransmisor",
          "Difunde a través de la hendidura.",
          4,
          amber,
          [
            [0.25 * i, 0.49, 0.35],
            [0.28 * i, -0.38, 0.26],
          ],
          (i + 2) / 6,
        );
      break;
    case "Nefrona": {
      const blood: V[] = [
        [-1.65, 1.2, 0],
        [-0.85, 0.95, 0.22],
        [-0.67, 1.23, 0.15],
        [-1, 1.31, 0.3],
        [-0.6, 0.95, 0.21],
        [-0.57, 1.42, 0],
      ];
      tube(
        "Glomérulo",
        "Filtra plasma por diferencia de presiones.",
        3,
        red,
        0.09,
        ...blood,
      );
      particle(
        "Sangre",
        "El plasma y las células entran por la arteriola aferente.",
        3,
        pink,
        blood,
      );
      const path: V[] = [
        [-0.9, 0.9, 0],
        [-1.22, 0.5, 0.06],
        [-0.62, 0.65, 0],
        [-0.34, 0.23, 0],
        [-0.35, -1.2, 0],
        [0.14, -1.2, 0],
        [0.2, 0.6, 0],
        [0.54, 1.18, 0],
        [0.88, 0.82, 0],
        [0.7, 0.51, 0.2],
        [1.24, 0.56, 0],
        [1.24, -1.5, 0],
      ];
      [
        [
          "Proximal",
          "Reabsorbe nutrientes y gran parte del sodio.",
          amber,
          0,
          4,
        ],
        ["Asa descendente", "Alta permeabilidad al agua.", blue, 3, 6],
        ["Asa ascendente", "Sale sal sin acompañamiento de agua.", cyan, 5, 7],
        ["Distal", "Ajusta electrolitos.", mint, 6, 11],
        [
          "Colector",
          "La ADH aumenta la permeabilidad al agua.",
          violet,
          10,
          12,
        ],
      ].forEach(([l, n, c, i, j]) =>
        tube(String(l), String(n), 3, String(c), 0.094, ...path.slice(+i, +j)),
      );
      particle(
        "Filtrado",
        "El contenido tubular cambia en cada tramo.",
        3,
        "#ffffff",
        path.map(([x, y]) => [x, y, 0.13]),
      );
      break;
    }
    case "Glándulas":
      for (const [l, n, x, y] of [
        [
          "Hipófisis",
          "Regula otras glándulas mediante hormonas tróficas.",
          0,
          1.4,
        ],
        ["Tiroides", "Sintetiza T₃ y T₄.", 0, 0.82],
        ["Suprarrenales", "La corteza produce cortisol.", -0.58, 0],
        ["Suprarrenales", "La médula libera catecolaminas.", 0.58, 0],
        ["Páncreas", "Los islotes secretan insulina y glucagón.", 0, -0.39],
        ["Gónadas", "Producen esteroides sexuales.", 0, -1.22],
      ] as const)
        ball(
          l,
          n,
          7,
          y < 0 ? amber : mint,
          [x, y, 0],
          [l === "Páncreas" ? 0.6 : 0.24, 0.16, 0.2],
        );
      break;
    case "Membrana celular":
      for (const j of [-1, 1])
        for (let i = -5; i <= 5; i++)
          if (i) {
            ball(
              "Cabeza polar",
              "Contacta con el agua.",
              2,
              cyan,
              [i * 0.29, j * 0.51, 0],
              [0.14, 0.14, 0.14],
            );
            tube(
              "Colas lipídicas",
              "El núcleo hidrófobo dificulta el paso de iones.",
              2,
              blue,
              0.056,
              [i * 0.29, j * 0.47, 0],
              [i * 0.29, j * 0.06, 0],
            );
          }
      for (const i of [-1, 1])
        ball(
          "Canal",
          "El poro selectivo permite difusión facilitada.",
          2,
          violet,
          [i * 0.18, 0, 0.22],
          [0.104, 0.81, 0.29],
        );
      particle("Ion", "Flujo ilustrativo a favor del gradiente.", 2, amber, [
        [0, 1.23, 0.2],
        [0, -1.23, 0.2],
      ]);
      break;
    case "Mitocondria":
      ball(
        "Matriz",
        "Sede de reacciones del ciclo de Krebs.",
        11,
        "#cf674e",
        [0, 0, 0],
        [1.53, 0.83, 0.53],
      );
      tube(
        "Membrana externa",
        "Delimita el orgánulo.",
        11,
        pink,
        0.065,
        ...Array.from({ length: 31 }, (_, i): V => [
          1.52 * Math.cos((i * Math.PI) / 15),
          0.84 * Math.sin((i * Math.PI) / 15),
          0.07,
        ]),
      );
      tube(
        "Crestas",
        "La membrana interna contiene la cadena respiratoria y ATP sintasa.",
        11,
        amber,
        0.078,
        ...Array.from({ length: 17 }, (_, i): V => [
          (i - 8) * 0.15,
          Math.sin(i * 1.57) * 0.47,
          0.53,
        ]),
      );
      break;
    case "Sarcómero":
      for (const i of [-1, 1]) {
        const z = tube(
          "Disco Z",
          "Ancla los filamentos finos.",
          5,
          violet,
          0.06,
          [i * 1.5, -0.64, 0],
          [i * 1.5, 0.64, 0],
        );
        for (const j of [-1, 1]) {
          const a = tube(
            "Actina",
            "Se desliza respecto de la miosina.",
            5,
            cyan,
            0.07,
            [i * 1.5, j * 0.35, 0],
            [i * 0.55, j * 0.35, 0],
          );
          a.move = z.move = (t) => {
            z.mesh.position.x = a.mesh.position.x =
              -i * 0.35 * (1 - Math.cos(2 * Math.PI * t)) * 0.5;
          };
        }
      }
      tube(
        "Miosina",
        "Los puentes cruzados transmiten fuerza.",
        5,
        red,
        0.13,
        [-0.96, 0, 0],
        [0.96, 0, 0],
      );
      for (let i = -4; i <= 4; i++)
        tube(
          "Puentes",
          "La unión de ATP permite la separación.",
          5,
          pink,
          0.035,
          [i * 0.2, 0, 0],
          [i * 0.2 + 0.08, i % 2 ? 0.31 : -0.31, 0],
        );
      break;
    case "Alvéolo": {
      const a = ball(
        "Saco alveolar",
        "Superficie de intercambio de O₂ y CO₂.",
        1,
        cyan,
        [0, 0.2, 0],
        [0.9, 0.89, 0.88],
      );
      pulse(a, 0.09, (t) => Math.sin(2 * Math.PI * t));
      tube(
        "Bronquiolo",
        "Permite la renovación de aire.",
        1,
        blue,
        0.17,
        [0, 0.83, 0],
        [0, 1.56, 0],
      );
      tube(
        "Capilar",
        "La sangre capilar recoge O₂.",
        1,
        red,
        0.13,
        [-1.56, 0.21, 0],
        [-0.89, -0.6, 0.33],
        [0, -0.87, 0.5],
        [0.96, -0.64, 0.22],
        [1.59, 0.19, 0],
      );
      for (let j = -1; j <= 1; j++)
        particle(
          "Oxígeno",
          "Difunde siguiendo su gradiente de presión.",
          1,
          "#fff",
          [
            [j * 0.38, 0.15, 0.88],
            [j * 0.43, -0.89, 0.62],
          ],
          (j + 1) / 3,
        );
      break;
    }
    case "Vaso sanguíneo":
      for (const [name, n, c, r, len] of [
        ["Adventicia", "Tejido de soporte.", pink, 0.77, 1],
        ["Media", "El músculo liso regula calibre.", red, 0.62, 1.27],
        [
          "Íntima",
          "La superficie endotelial está en contacto con sangre.",
          amber,
          0.51,
          1.5,
        ],
      ] as const) {
        const a = shape(
          name,
          n,
          0,
          c,
          [[0, 0, 0]],
          [1, 1, 1],
          new T.CylinderGeometry(r, r, 2 * len, detail, 1, true, 0, 4.8),
        );
        a.mesh.rotation.z = 1.57;
        a.mesh.rotation.y = 0.7;
      }
      particle(
        "Flujo",
        "El caudal responde al gradiente de presión.",
        0,
        cyan,
        [
          [-1.7, 0, 0],
          [1.7, 0, 0],
        ],
      );
      break;
    case "Eritrocito": {
      const v = Array.from({ length: 49 }, (_, i) => {
        const a = (i * Math.PI) / 48,
          r = Math.sin(a);
        return new T.Vector2(r * 1.35, Math.cos(a) * (0.16 + 0.78 * r * r));
      });
      const b = shape(
        "Disco bicóncavo",
        "Su forma favorece el intercambio y la deformabilidad.",
        8,
        red,
        [[0, 0, 0]],
        [1, 1, 1],
        new T.LatheGeometry(v, detail * 2),
      );
      b.mesh.rotation.x = 0.65;
      break;
    }
  }
  return parts;
}
