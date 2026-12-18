import { applied } from "./applied";
import { models } from "../science/models";
import { calculate, initial } from "../science/core";
export const sources = [
  [
    "OpenStax · Anatomy and Physiology 2e",
    "J. Gordon Betts y colaboradores · 2022",
    "https://openstax.org/details/books/anatomy-and-physiology-2e",
  ],
  [
    "A quantitative description of membrane current and its application to conduction and excitation in nerve",
    "A. L. Hodgkin y A. F. Huxley · 1952",
    "https://doi.org/10.1113/jphysiol.1952.sp004764",
  ],
  [
    "Potential, impedance, and rectification in membranes",
    "D. E. Goldman · 1943",
    "https://doi.org/10.1085/jgp.27.1.37",
  ],
  [
    "The arterial Windkessel",
    "N. Westerhof, J. W. Lankhaar y B. E. Westerhof · 2009",
    "https://doi.org/10.1007/s11517-008-0359-2",
  ],
  [
    "The heat of shortening and the dynamic constants of muscle",
    "A. V. Hill · 1938",
    "https://doi.org/10.1098/rspb.1938.0050",
  ],
];
export const sourceFor = (id: string) =>
  ({ hh: 1, ghk: 2, wind: 3, force: 4 })[id] ?? 0;
export const levels = [
  "Fundamentos",
  "Fisiología de sistemas",
  "Integración fisiológica",
  "Fisiopatología introductoria",
  "Laboratorio avanzado",
];
const stages = [
  ["fick", "pump", "osmo", "ve", "gc", "hct", "acid", "axon"],
  [],
  ["delivery", "vo", "ph", "rq", "heat", "co2", "water", "plac", "feedback"],
  ["fatigue", "gfr", "fe", "tub", "vq", "spiro", "cao", "osm"],
  ["ghk", "pv", "wind", "ecg", "r", "cap", "hill", "sum", "force"],
];
export const level = (id: string) => {
  const n = stages.findIndex((list) => list.includes(id));
  return n < 0 ? 1 : n;
};
// Name, English term, atlas, keywords, mechanism, misconception, application case, correct, alternatives, rationale.
const syllabus = [
  [
    "Cardiovascular",
    "Cardiovascular system",
    "Corazón",
    "sístole diástole válvulas nodo sinoauricular arterias venas barorreceptores circulación ECG",
    "La sangre vuelve por las venas. En diástole los ventrículos se relajan y se llenan por una diferencia de presión. El nodo sinoauricular inicia la activación y el retraso auriculoventricular permite completar el llenado. Durante la sístole se cierran las válvulas de entrada. Solo cuando la presión supera la arterial se abren las de salida. El lado derecho impulsa sangre a los pulmones y el izquierdo al resto del organismo.",
    "La actividad eléctrica precede a la contracción. Una onda del ECG no mide fuerza.",
    "En un ventrículo virtual, el volumen final de diástole se mantiene en 130 mL y el residual sube de 50 a 80 mL. ¿Qué pasa con el volumen expulsado?",
    "Cae de 80 a 50 mL",
    "Aumenta a 110 mL",
    "Se mantiene en 80 mL",
    "El volumen expulsado es la diferencia entre volumen inicial y residual. Con igual frecuencia cae también el gasto.",
  ],
  [
    "Respiratorio",
    "Respiratory system",
    "Pulmones",
    "alvéolos bronquios diafragma surfactante espirometría oxígeno ventilación",
    "Al contraerse, el diafragma desciende. La presión pleural se hace más negativa y la expansión pulmonar reduce temporalmente la presión alveolar. Entra aire hasta igualarla con la atmosférica. El retroceso elástico impulsa la espiración tranquila. En los alvéolos, el surfactante reduce la tensión superficial y el O₂ difunde hacia la sangre según su gradiente de presión parcial.",
    "El aire de las vías de conducción forma espacio muerto. Mover más aire por minuto no garantiza más intercambio.",
    "Se cambia de 12 respiraciones de 500 mL a 24 de 250 mL. VD sigue en 150 mL. ¿Cuál es la nueva ventilación alveolar?",
    "2,4 L/min",
    "4,2 L/min",
    "6 L/min",
    "Solo llegan 100 mL útiles por ciclo. Al duplicar la frecuencia también se duplica la ventilación del espacio muerto.",
  ],
  [
    "Celular",
    "Cell physiology",
    "Membrana celular",
    "mitocondria ATP canal iónico ósmosis difusión bomba sodio potasio bicapa",
    "La bicapa lipídica separa dos medios acuosos. Moléculas pequeñas apolares la cruzan con facilidad, mientras los iones necesitan proteínas. Un canal abierto deja pasar iones a favor de su gradiente electroquímico. Las bombas usan energía para mantener gradientes. Las mitocondrias emplean un gradiente de protones para formar ATP, que puede alimentar esas bombas.",
    "La difusión facilitada utiliza proteínas pero no hidroliza ATP. La dirección viene del gradiente electroquímico.",
    "Una célula con 300 mOsm/L de solutos atrapados se coloca en 400 mOsm/L de soluto impermeante. ¿Qué ocurre?",
    "Pierde agua",
    "Gana agua",
    "El agua permanece inmóvil",
    "El medio exterior es hipertónico. Con osmoles internos constantes, el volumen ideal cae al 75 %.",
  ],
  [
    "Renal",
    "Renal system",
    "Nefrona",
    "riñones glomérulo túbulo proximal asa de Henle distal conducto colector ADH aldosterona",
    "La nefrona comienza en un ovillo capilar. Agua y solutos pequeños atraviesan la barrera glomerular hacia Bowman. El túbulo proximal recupera gran parte del agua y del sodio. La rama descendente del asa deja salir agua, la ascendente gruesa reabsorbe sal y es poco permeable al agua. Así se mantiene un gradiente medular. La ADH aumenta la permeabilidad al agua del colector mediante acuaporinas.",
    "Filtrar y excretar son pasos diferentes. La cantidad urinaria incorpora reabsorción y secreción.",
    "En una nefrona ideal se filtran 120 mg/min de X, se reabsorben 90 y se secretan 5. ¿Cuánto se excreta?",
    "35 mg/min",
    "25 mg/min",
    "115 mg/min",
    "La secreción añade soluto a la luz tubular. Se restan 90 a 120 y se suman 5.",
  ],
  [
    "Nervioso",
    "Nervous system",
    "Neurona",
    "cerebro sinapsis potencial de acción mielina axón glía reflejo simpático parasimpático",
    "Las dendritas reciben entradas que se combinan cerca del segmento inicial. Al superar el umbral, la entrada de sodio abre más canales de sodio. Su inactivación y la salida de potasio repolarizan la membrana. El período refractario limita la frecuencia. En la terminal, la entrada de calcio desencadena liberación de neurotransmisor, que modifica la respuesta de la siguiente célula.",
    "Un estímulo más intenso no aumenta proporcionalmente la amplitud de cada potencial de acción. Puede aumentar su frecuencia.",
    "Si disminuye la mielina y la velocidad cae de 50 a 25 m/s en un axón de 1 m, ¿qué ocurre con el tiempo de conducción?",
    "Se duplica",
    "Se reduce a la mitad",
    "No cambia",
    "Con distancia fija el tiempo es inverso a la velocidad. Pasa de 20 a 40 ms.",
  ],
  [
    "Muscular",
    "Muscle physiology",
    "Sarcómero",
    "actina miosina troponina calcio fibras unidad motora",
    "Una motoneurona y las fibras que activa forman una unidad motora. La señal recorre los túbulos T y abre la vía de liberación de calcio del retículo sarcoplásmico. El calcio se une a troponina y desplaza tropomiosina. La miosina puede unirse a actina, tirar y separarse al unir ATP. La recaptación de calcio permite la relajación.",
    "Los filamentos se deslizan sin acortarse. En una contracción isométrica hay tensión aunque la longitud global sea constante.",
    "En una fibra muy estirada, ¿por qué cae la tensión activa con calcio elevado?",
    "Hay menos solapamiento",
    "La actina se acorta",
    "Aumenta la cantidad de puentes activos",
    "La distancia limita la formación de puentes cruzados. La tensión pasiva puede aumentar a la vez.",
  ],
  [
    "Digestivo",
    "Digestive system",
    "Tubo digestivo",
    "boca esófago hígado estómago intestinos páncreas bilis microbiota gastrina",
    "La saliva humedece el bolo e inicia la hidrólisis del almidón. El esófago lo propulsa al estómago, donde el ácido favorece la actividad de pepsina. En duodeno el bicarbonato pancreático neutraliza ácido. La bilis hepática facilita la dispersión de grasas. Enzimas pancreáticas y del borde en cepillo completan la digestión, el intestino delgado absorbe nutrientes y el colon recupera agua y electrolitos.",
    "La bilis favorece la emulsificación y la formación de micelas. Las lipasas catalizan la hidrólisis.",
    "Una enzima opera a Vmax de 10 y recibe sustrato a Km. ¿Qué velocidad inicial alcanza?",
    "5",
    "10",
    "2,5",
    "Con S igual a Km, el denominador es 2S y la velocidad es la mitad del máximo.",
  ],
  [
    "Endocrino",
    "Endocrine system",
    "Glándulas",
    "tiroides hipófisis cortisol páncreas insulina glucagón hipotálamo glucosa",
    "Una hormona viaja por la sangre y solo responden células con receptores apropiados. Los péptidos suelen activar receptores de membrana y los esteroides pueden regular transcripción desde receptores intracelulares. Tras comer, la insulina favorece captación muscular de glucosa y almacenamiento. Durante el ayuno el glucagón favorece producción hepática. En el eje tiroideo, T₃ y T₄ frenan señales del hipotálamo y la hipófisis.",
    "La insulina y el glucagón no son dos nombres para una misma señal. Sus efectos hepáticos suelen oponerse.",
    "En un eje intacto sube T₄ libre de forma sostenida. ¿Qué tendencia se espera en la TSH por retroalimentación?",
    "Disminuir",
    "Aumentar",
    "Oscilar sin freno",
    "Las hormonas tiroideas inhiben la señal hipofisaria e hipotalámica.",
  ],
  [
    "Hematológico",
    "Blood physiology",
    "Eritrocito",
    "sangre plasma plaquetas eritrocitos leucocitos fibrina hemoglobina coagulación",
    "El plasma transporta sustancias disueltas. Los eritrocitos contienen hemoglobina, que une oxígeno de forma reversible. La eritropoyetina renal favorece su producción en médula ósea. Los leucocitos participan en defensa. Al dañarse un vaso, las plaquetas se adhieren y agregan. La trombina transforma fibrinógeno en fibrina, que estabiliza el tapón hasta su posterior degradación por fibrinólisis.",
    "Una saturación alta indica la fracción ocupada, no cuántas moléculas de hemoglobina hay.",
    "Dos muestras tienen igual PaO₂ y saturación. La segunda tiene la mitad de Hb. ¿Qué componente se reduce a la mitad?",
    "Oxígeno ligado",
    "Oxígeno disuelto",
    "Presión parcial de oxígeno",
    "La capacidad de unión es proporcional a la hemoglobina. La parte disuelta depende de la presión parcial.",
  ],
  [
    "Reproductivo",
    "Reproductive physiology",
    "Glándulas",
    "ovarios embarazo placenta lactancia estrógeno progesterona ciclo menstrual gónadas",
    "Los pulsos de GnRH regulan LH y FSH. En el testículo, LH estimula producción de testosterona y FSH sostiene la función de Sertoli. En el ovario, los folículos en desarrollo producen estradiol. Su elevación sostenida puede inducir el pico de LH previo a la ovulación. El cuerpo lúteo produce progesterona y sostiene un endometrio secretor. Si involuciona, el descenso hormonal favorece menstruación.",
    "El ciclo de 28 días es un ejemplo. El pico de LH no ocupa una fecha universal.",
    "En el esquema ovárico, ¿qué estructura sostiene la progesterona después de ovular?",
    "Cuerpo lúteo",
    "Hipófisis posterior",
    "Endometrio",
    "El folículo roto se luteiniza. La progesterona actúa sobre el endometrio.",
  ],
  [
    "Inmunológico",
    "Immune system",
    "Vaso sanguíneo",
    "anticuerpos linfocitos memoria inflamación citocinas fiebre complemento",
    "Piel y mucosas forman barreras. Ante daño, mediadores locales cambian el flujo y la permeabilidad vascular. Neutrófilos y macrófagos participan en la respuesta innata. La presentación de antígenos enlaza con linfocitos T. Los linfocitos B pueden diferenciarse en células plasmáticas que secretan anticuerpos. Tras la contracción de la respuesta quedan células de memoria.",
    "Inflamación no implica necesariamente infección. Puede comenzar tras daño estéril.",
    "Dos curvas ilustrativas alcanzan la misma meseta, una con latencia de 5 días y otra de 1. ¿Qué cambió?",
    "El tiempo hasta el inicio",
    "La amplitud final",
    "La unidad de concentración",
    "Una menor latencia desplaza el comienzo hacia la izquierda, como puede ocurrir en una respuesta de memoria.",
  ],
  [
    "Metabolismo",
    "Metabolism",
    "Mitocondria",
    "ATP glucólisis Krebs fosforilación oxidativa lípidos proteínas",
    "La glucólisis citosólica convierte glucosa en piruvato y aporta ATP y NADH. En la matriz mitocondrial el acetil-CoA alimenta el ciclo de Krebs. La cadena respiratoria transfiere electrones al oxígeno y bombea protones. Su retorno por ATP sintasa permite fosforilar ADP. Ácidos grasos y esqueletos de aminoácidos también alimentan estas rutas.",
    "El oxígeno es el aceptor final de electrones en la cadena. No se consume directamente en la glucólisis.",
    "Un tejido recibe 1 L/min y extrae 4 mL de O₂ por dL. ¿Cuánto consume?",
    "40 mL/min",
    "4 mL/min",
    "400 mL/min",
    "Cada litro contiene 10 dL. Por el principio de Fick, 10 × 4 = 40.",
  ],
  [
    "Termorregulación",
    "Thermoregulation",
    "Vaso sanguíneo",
    "temperatura hipotálamo sudoración vasodilatación vasoconstricción calor",
    "El hipotálamo integra señales térmicas de piel y tejidos profundos. En calor, la vasodilatación cutánea aumenta el transporte de calor a la superficie. El sudor retira calor al evaporarse. En frío se reduce el flujo cutáneo y el temblor incrementa el metabolismo. Radiación, convección y conducción dependen del gradiente con el entorno.",
    "El sudor que gotea sin evaporarse no aporta el mismo enfriamiento que el que se evapora.",
    "A igual producción de sudor, el aire se satura de vapor de agua. ¿Qué pérdida de calor se limita directamente?",
    "Evaporación",
    "Radiación",
    "Trabajo externo",
    "La humedad reduce el gradiente de presión de vapor entre piel y ambiente.",
  ],
  [
    "Integrada",
    "Integrative physiology",
    "Organismo",
    "ejercicio barorreflejo presión arterial altitud compensación",
    "Al iniciar ejercicio aumenta la demanda muscular de ATP. El mando central y señales periféricas elevan la frecuencia cardíaca y la ventilación. Metabolitos locales dilatan vasos del músculo. El flujo y la extracción de oxígeno aumentan juntos. Al ponerse de pie baja transitoriamente el retorno venoso. La menor descarga de barorreceptores aumenta la actividad simpática, que acelera el corazón y contrae vasos.",
    "La compensación rápida nerviosa y la regulación renal de volumen tienen escalas temporales distintas.",
    "El gasto pasa de 5 a 10 L/min y el contenido arterial desciende de 20 a 15 mL/dL. ¿Qué ocurre con la entrega?",
    "Sube un 50 %",
    "Se duplica",
    "Cae un 25 %",
    "Pasa de 1000 a 1500 mL/min. Ambos factores importan.",
  ],
  [
    "Sensorial",
    "Sensory physiology",
    "Cerebro",
    "visión retina audición cóclea equilibrio dolor tacto",
    "La transducción convierte energía del entorno en cambios eléctricos. En retina, la luz reduce la corriente de entrada de los fotorreceptores. En la cóclea, la deflexión de estereocilios cambia la apertura de canales. Los canales semicirculares responden a aceleración angular. La frecuencia y el patrón de impulsos comunican intensidad y tiempo a circuitos centrales.",
    "La adaptación reduce la respuesta durante un estímulo constante. No equivale necesariamente a retirar el estímulo.",
    "Un receptor descarga a 80 Hz al inicio y a 10 Hz tras mantener la presión. ¿Cómo se llama este cambio?",
    "Adaptación",
    "Reclutamiento",
    "Sumación espacial",
    "Disminuye la frecuencia durante una entrada sostenida. Se conserva una componente tónica.",
  ],
];
export const systems = syllabus.map(
  (
    [name, en, atlas, keywords, text, error, question, correct, b, c, why],
    id,
  ) => ({
    id,
    name,
    en,
    atlas,
    keywords,
    text,
    error,
    question,
    correct,
    b,
    c,
    why,
    lessons: models.filter((m) => m.system === id),
  }),
);
export type Question = {
  id: string;
  sys: number;
  question: string;
  correct: string;
  b?: string;
  c?: string;
  why: string;
  image?: number;
  graph?: boolean;
  numeric?: number;
  lesson: string;
};
export const cases: Question[] = systems.map((s) => ({
  ...s,
  id: "case" + s.id,
  sys: s.id,
  lesson: s.lessons[0].id,
}));
export const questions: Question[] = [
  ...cases,
  ...applied,
  ...models.map((m) => {
    const x = initial(m),
      numeric = calculate(m, x);
    return {
      id: "calc" + m.id,
      sys: m.system,
      lesson: m.id,
      question:
        m.name +
        " · " +
        m.params
          .map((p, i) => p.label + " = " + x[i] + " " + p.unit)
          .join(", ") +
        ". Calcula «" +
        m.output +
        "» en " +
        m.unit +
        ".",
      correct: numeric.toPrecision(4),
      numeric,
      why: m.equation + ". " + m.notes,
    };
  }),
];
export const cards = [
  ...models.map((m) => ({
    id: m.id,
    sys: m.system,
    front: "¿Cómo se calcula? · " + m.name,
    back: m.equation + " (" + m.unit + "). " + m.notes,
  })),
  ...[...cases, ...applied].map((q) => ({
    id: q.id,
    sys: q.sys,
    front: q.question,
    back: q.correct + ". " + q.why,
  })),
];
