import { type Model, type Parameter, gauss, ecg, cycle, sat, rc } from "./core";
const p = (
  label: string,
  unit: string,
  min: number,
  max: number,
  initial: number,
  step = 1,
): Parameter => ({ label, unit, min, max, initial, step });
const models: Model[] = [];
let system = 0;
function add(
  id: string,
  name: string,
  output: string,
  unit: string,
  equation: string,
  params: Parameter[],
  fn: Model["fn"],
  notes: string,
  kind: Model["kind"] = "Analítico",
) {
  models.push({
    id,
    system,
    name,
    output,
    unit,
    equation,
    params,
    fn,
    notes,
    kind,
    version: "1.0",
  });
}
const c = "Conceptual",
  d = "Dinámico",
  pct = "%",
  mm = "mmHg",
  m = "mL",
  l = "L/min",
  t = "mmol/L",
  u = "u. rel.",
  ml = "mL/min";
const time = (max = 60, ini = 10, unit = "s", step = 0.1) =>
  p("Tiempo", unit, 0, max, ini, step);
const fc = p("Frecuencia cardíaca", "lpm", 40, 180, 75);
const vs = p("Volumen sistólico", m, 20, 130, 70);
const ed = p("Volumen telediastólico", m, 90, 180, 120),
  es = p("Volumen telesistólico", m, 10, 80, 50);
const res = p("Resistencia", "mmHg·s/mL", 0.3, 3, 1.1, 0.1);
const radius = p("Radio", "mm", 0.2, 2, 1, 0.01);
const visc = p("Viscosidad", "mPa·s", 2, 6, 3.5, 0.1);
const length = p("Longitud", "cm", 2, 50, 10);
const oxygen = p("PO₂", mm, 0, 110, 95);
const delta = p("Gradiente de presión", mm, 1, 80, 10);
const phase = p("Fase del ciclo", "fracción", 0, 1, 0.25, 0.005);
add(
  "gc",
  "Gasto cardíaco",
  "Gasto cardíaco",
  l,
  "GC = FC × VS / 1000",
  [fc, vs],
  (f, v) => (f * v) / 1000,
  "Cada latido expulsa un volumen. Mil mililitros forman un litro. Se supone un ritmo regular y un VS fijo al variar FC. En el corazón real, la taquicardia puede limitar el llenado.",
);
add(
  "fe",
  "Fracción de eyección",
  "Fracción expulsada",
  pct,
  "FE = 100 × (VTD − VTS) / VTD",
  [ed, es],
  (a, b) => (100 * (a - b)) / a,
  "Compara el volumen expulsado con el inicial. El volumen al final de la sístole no es el expulsado. La fracción depende de las condiciones de carga.",
);
add(
  "r",
  "Resistencia vascular",
  "Resistencia",
  "mmHg·min/L",
  "R = 8 η L / (π r⁴) × 10⁴ / (60 × 133.322)",
  [radius, visc, length],
  (r, v, h) => (((8 * v * h) / (Math.PI * r ** 4)) * 1e4) / (60 * 133.322),
  "Hagen–Poiseuille. Tubo único rígido, fluido newtoniano, flujo laminar estacionario. El factor convierte mm, mPa·s y cm a unidades de resistencia hemodinámica. Duplicar el radio divide la resistencia por 16.",
);
add(
  "flow",
  "Flujo laminar",
  "Caudal",
  ml,
  "Q = ΔP π r⁴ × 6 × 133.322 / (8 η L)",
  [radius, delta, visc, length],
  (r, b, v, h) => (b * Math.PI * r ** 4 * 6 * 133.322) / (8 * v * h),
  "La caída de presión impulsa el flujo. Conversión desde mmHg, mm, mPa·s y cm a mL/min. Poiseuille ideal, no comprueba la transición a turbulencia.",
);
add(
  "pam",
  "Presión arterial media",
  "Presión media",
  mm,
  "PAM = GC × RPT + PVC",
  [
    p("Gasto cardíaco", l, 2, 10, 5, 0.1),
    p("Resistencia periférica", "mmHg·min/L", 8, 24, 18),
    p("Presión venosa central", mm, 0, 12, 3),
  ],
  (q, r, v) => q * r + v,
  "Balance medio de un circuito sistémico en régimen estacionario. Omite las oscilaciones y la regulación refleja.",
);
add(
  "wind",
  "Windkessel",
  "Presión sobre la venosa",
  mm,
  "ΔP(t) = ΔP₀ exp(−t / RC)",
  [
    time(3, 0.5, "s", 0.01),
    res,
    p("Distensibilidad", "mL/mmHg", 0.5, 3, 1.5, 0.1),
    p("Presión inicial", mm, 80, 150, 110),
  ],
  rc,
  "Solución exacta del circuito de dos elementos durante la diástole sin entrada. La pared almacena volumen y prolonga la salida. RC es el tiempo de caída a 1/e.",
  d,
);
add(
  "star",
  "Curva de Frank-Starling",
  "Volumen sistólico",
  m,
  "VS = A (1 − exp(−(VTD − 30)/80))",
  [
    p("Volumen telediastólico", m, 30, 220, 120),
    p("Amplitud", m, 60, 140, 105),
  ],
  (v, a) => a * (1 - Math.exp(-(v - 30) / 80)),
  "Más llenado estira las fibras y puede aumentar la fuerza. Curva saturable ilustrativa con constantes elegidas, sin cambios de poscarga.",
  c,
);
add(
  "ecg",
  "Electrocardiograma sintético",
  "Amplitud",
  "mV",
  "Σ Aᵢ exp(−((fase − μᵢ)/wᵢ)²)",
  [phase, p("Escala", u, 0.5, 1.5, 1, 0.1)],
  (a, b) => ecg(a) * b,
  "Ondas P, Q, R, S y T creadas con cinco campanas. P representa despolarización auricular, QRS ventricular y T repolarización ventricular. No es un registro eléctrico real.",
  c,
);
add(
  "pv",
  "Ciclo y bucle presión-volumen",
  "Presión ventricular",
  mm,
  "P = 6 + 74 (a − b) + 40 sen(π e)",
  [phase, ed, es],
  (a) => cycle(a, 120, 50).p,
  "Ciclo ideal izquierdo. Las rampas de coseno a, e y b representan contracción isovolumétrica, eyección y relajación. Luego ocurre el llenado. Las cargas cambian el ancho del bucle, no la presión prescrita.",
  c,
);
add(
  "cap",
  "Intercambio capilar",
  "Filtración",
  ml,
  "J = Kf [(Pc − Pi) − σ (πc − πi)]",
  [
    p("Presión capilar", mm, 5, 40, 25),
    p("Presión intersticial", mm, -5, 10, 0),
    p("Gradiente oncótico", mm, 10, 35, 20),
    p("Reflexión", "fracción", 0, 1, 0.9, 0.05),
    p("Coeficiente Kf", "mL/min/mmHg", 0.01, 1, 0.1, 0.01),
  ],
  (a, b, o, s, k) => k * (a - b - s * o),
  "Starling clásico. Positivo hacia el intersticio. No reproduce glucocáliz, drenaje linfático ni equilibrio prolongado.",
);
system = 1;
const fr = p("Frecuencia respiratoria", "resp/min", 6, 40, 12),
  vt = p("Volumen corriente", m, 250, 1000, 500, 10),
  vd = p("Espacio muerto", m, 50, 240, 150, 5);
add(
  "ve",
  "Ventilación minuto",
  "Ventilación total",
  l,
  "VE = f × VT / 1000",
  [fr, vt],
  (f, v) => (f * v) / 1000,
  "Suma el aire movilizado en un minuto. Incluye el volumen sin intercambio gaseoso. Respiraciones idénticas.",
);
add(
  "va",
  "Ventilación alveolar",
  "Ventilación alveolar",
  l,
  "VA = f × (VT − VD) / 1000",
  [vt, fr, vd],
  (v, f, s) => (f * (v - s)) / 1000,
  "El espacio muerto se resta en cada ciclo. Dos patrones con igual ventilación minuto pueden renovar cantidades distintas de aire alveolar.",
);
add(
  "hill",
  "Disociación de oxihemoglobina",
  "Saturación",
  pct,
  "S = 100 PO₂²·⁷ / (PO₂²·⁷ + P₅₀²·⁷)",
  [oxygen, p("P₅₀", mm, 18, 38, 26.6, 0.1)],
  sat,
  "Aproximación de Hill con cooperatividad fija de 2,7. P₅₀ es la presión al 50 % de saturación. Un aumento de P₅₀ reduce la afinidad. No calcula la concentración de hemoglobina.",
);
add(
  "co2",
  "Eliminación de CO₂",
  "PACO₂",
  mm,
  "PACO₂ = 0,863 × VCO₂ / VA",
  [
    p("Ventilación alveolar", l, 2, 15, 4.2, 0.1),
    p("Producción de CO₂", ml, 120, 450, 200),
  ],
  (a, b) => (0.863 * b) / a,
  "Balance de CO₂ en estado estable. Producción en STPD y ventilación en BTPS. Se ignora el CO₂ inspirado. Duplicar VA reduce a la mitad la presión a producción constante.",
);
add(
  "com",
  "Distensibilidad pulmonar",
  "Cambio de volumen",
  m,
  "ΔV = C × ΔP",
  [
    p("Cambio de presión", "cmH₂O", 0, 15, 5, 0.1),
    p("Distensibilidad", "mL/cmH₂O", 40, 250, 100),
  ],
  (a, b) => a * b,
  "Pendiente local lineal de la curva presión-volumen. No extrapolar cerca de los límites de distensión ni confundir con la resistencia de la vía aérea.",
);
add(
  "spiro",
  "Espirometría sintética",
  "Volumen espirado",
  "L",
  "V = CV (1 − exp(−t / τ))",
  [
    time(6, 1, "s", 0.02),
    p("Capacidad vital", "L", 2, 6, 4, 0.1),
    p("Constante de tiempo", "s", 0.25, 3, 0.6, 0.05),
  ],
  (t, v, a) => v * (1 - Math.exp(-t / a)),
  "Un compartimento se vacía más despacio si aumenta su constante de tiempo. Curva educativa sin esfuerzo variable ni cierre de vías.",
  c,
);
add(
  "vq",
  "Ventilación y perfusión",
  "Relación V/Q",
  "L/L",
  "V/Q = VA / Q",
  [
    p("Ventilación alveolar", l, 0, 12, 4, 0.1),
    p("Perfusión", l, 0.5, 12, 5, 0.1),
  ],
  (a, b) => a / b,
  "En una unidad ventilada sin suficiente perfusión aumenta el cociente. Un promedio global no revela la heterogeneidad regional.",
);
add(
  "diffgas",
  "Difusión de gases",
  "Transferencia de O₂",
  ml,
  "V = DL × ΔP",
  [delta, p("Capacidad de difusión", "mL/min/mmHg", 5, 40, 25)],
  (a, b) => a * b,
  "Aproximación de Fick con diferencia media de presión parcial constante. No incluye agotamiento del gradiente ni límites de perfusión.",
);
system = 2;
const ko = p("K⁺ externo", t, 1, 20, 5, 0.1),
  ki = p("K⁺ interno", t, 80, 160, 140),
  temp = p("Temperatura", "°C", 10, 42, 37, 0.1);
const rt = (a: number) => (1000 * 8.314462618 * (273.15 + a)) / 96485.33212;
add(
  "nernst",
  "Potencial de Nernst",
  "Equilibrio de K⁺",
  "mV",
  "E = 1000 RT/F ln(Kₑ / Kᵢ)",
  [ko, ki, temp],
  (a, b, T) => rt(T) * Math.log(a / b),
  "Interior respecto al exterior. K⁺ monovalente, T en kelvin (°C + 273,15). En equilibrio el flujo neto del ion es cero, aunque las concentraciones difieren.",
);
add(
  "ghk",
  "Goldman-Hodgkin-Katz",
  "Potencial de membrana",
  "mV",
  "Vm = 1000 RT/F ln[(Kₑ + a Naₑ + b Clᵢ)/(Kᵢ + a Naᵢ + b Clₑ)]",
  [
    ko,
    ki,
    p("PNa / PK", u, 0, 1, 0.04, 0.01),
    p("PCl / PK", u, 0, 1, 0.45, 0.01),
    temp,
  ],
  (o, i, a, b, T) =>
    rt(T) * Math.log((o + a * 145 + b * 10) / (i + a * 12 + b * 120)),
  "Campo constante y corriente neta nula. Na⁺ externo/interno 145/12, Cl⁻ 120/10 mmol/L. El cloruro invierte su posición por su carga. Permeabilidades relativas a K⁺.",
);
add(
  "fick",
  "Difusión molecular",
  "Densidad de flujo",
  "µmol/m²/s",
  "J = P × ΔC",
  [
    p("Permeabilidad", "µm/s", 0, 20, 4, 0.1),
    p("Diferencia de concentración", t, -20, 20, 5, 0.1),
  ],
  (a, b) => a * b,
  "Ley de Fick en una barrera plana sin carga eléctrica. El signo indica dirección. 1 mmol/L equivale a 1 mol/m³. Sin consumo de ATP.",
);
add(
  "osmo",
  "Ósmosis celular",
  "Volumen final",
  pct,
  "Vf / Vi × 100 = 100 Ci / Ce",
  [
    p("Osmolaridad externa", "mOsm/L", 150, 500, 300),
    p("Osmolaridad inicial", "mOsm/L", 200, 400, 300),
  ],
  (a, b) => (100 * b) / a,
  "Membrana permeable solo al agua, solutos atrapados y presión hidrostática despreciable. Se conserva el número de osmoles. No contempla lisis ni regulación del volumen.",
);
add(
  "pump",
  "Bomba sodio-potasio",
  "Na⁺ expulsado",
  "iones/s",
  "Na⁺ = 3 × ciclos/s",
  [p("Ciclos de la bomba", "s⁻¹", 0, 120, 60)],
  (a) => a * 3,
  "Por ATP hidrolizado salen tres Na⁺ y entran dos K⁺. El balance es una carga positiva hacia fuera. Este conteo no predice la velocidad de la enzima.",
);
system = 3;
const urine = p("Flujo urinario", ml, 0.1, 8, 1, 0.1);
add(
  "clear",
  "Aclaramiento renal",
  "Aclaramiento",
  ml,
  "C = U × V / P",
  [
    p("Concentración urinaria", "mg/dL", 0, 300, 125),
    urine,
    p("Concentración plasmática", "mg/dL", 0.5, 8, 1, 0.1),
  ],
  (a, v, b) => (a * v) / b,
  "Volumen virtual de plasma depurado por minuto. Solo coincide con filtración para un marcador libremente filtrado sin secreción ni reabsorción. Plasma estable.",
);
add(
  "gfr",
  "Filtración glomerular",
  "Filtración",
  ml,
  "TFG = Kf × (PG − PB − πG)",
  [
    p("Presión glomerular", mm, 50, 70, 55),
    p("Presión de Bowman", mm, 10, 18, 15),
    p("Oncótica media", mm, 20, 32, 30),
    p("Kf", "mL/min/mmHg", 5, 15, 12.5, 0.1),
  ],
  (a, b, o, k) => k * (a - b - o),
  "Presiones medias, proteínas despreciables en Bowman y Kf constante. No modela la autorregulación ni estima la función de una persona.",
);
add(
  "tub",
  "Transporte tubular",
  "Excreción",
  "mg/min",
  "E = F (1 − R/100) + S",
  [
    p("Carga filtrada", "mg/min", 0, 250, 100),
    p("Reabsorción", pct, 0, 100, 98),
    p("Secreción", "mg/min", 0, 80, 0),
  ],
  (f, r, s) => f * (1 - r / 100) + s,
  "Balance de masa estacionario sin síntesis ni degradación. La reabsorción devuelve sustancia a la sangre y la secreción la añade al túbulo.",
);
add(
  "water",
  "Balance hídrico",
  "Balance",
  "mL/día",
  "ΔV = ingreso − orina − otras pérdidas",
  [
    p("Ingreso", "mL/día", 500, 4000, 2300, 10),
    p("Orina", "mL/día", 300, 3000, 1500, 10),
    p("Otras pérdidas", "mL/día", 300, 1800, 800, 10),
  ],
  (a, b, c) => a - b - c,
  "El ingreso incluye agua metabólica. Balance negativo indica pérdida neta en el intervalo. No determina el reparto entre compartimentos.",
);
add(
  "osm",
  "Osmolaridad ideal",
  "Osmolaridad",
  "mOsm/L",
  "Osm ≈ 2 Na⁺ + glucosa + urea",
  [
    p("Sodio", t, 120, 160, 140),
    p("Glucosa", t, 2, 25, 5, 0.1),
    p("Urea", t, 1, 20, 5, 0.1),
  ],
  (a, b, c) => 2 * a + b + c,
  "Aproximación molar que cuenta los aniones acompañantes del sodio. La urea contribuye a la osmolaridad y puede atravesar membranas, por eso no equivale a tonicidad.",
);
add(
  "ph",
  "Equilibrio ácido-base",
  "pH",
  "pH",
  "pH = 6,1 + log₁₀(HCO₃⁻ / (0,03 PCO₂))",
  [p("Presión de CO₂", mm, 20, 80, 40), p("Bicarbonato", t, 10, 40, 24, 0.1)],
  (a, b) => 6.1 + Math.log10(b / (0.03 * a)),
  "Henderson–Hasselbalch para plasma a 37 °C, solubilidad 0,03 mmol/L/mmHg. Variar CO₂ con bicarbonato fijo aísla un efecto, sin compensación renal.",
);
system = 4;
add(
  "axon",
  "Conducción axonal",
  "Latencia",
  "ms",
  "t = 1000 L / v",
  [p("Distancia", "m", 0.1, 2, 1, 0.01), p("Velocidad", "m/s", 1, 120, 50)],
  (a, b) => (1000 * a) / b,
  "Un axón mielinizado regenera impulsos en los nodos de Ranvier. Cálculo para velocidad constante, sin retraso sináptico.",
);
add(
  "sum",
  "Sumación temporal",
  "Cambio de potencial",
  "mV",
  "ΔV = A (1 + exp(−Δt / τ))",
  [
    p("Separación", "ms", 0, 60, 10),
    p("Amplitud", "mV", 1, 10, 5),
    p("Constante", "ms", 5, 40, 20),
  ],
  (a, b, h) => b * (1 + Math.exp(-a / h)),
  "Dos entradas excitadoras idénticas de inicio instantáneo. Al llegar la segunda persiste parte de la primera. Suma lineal pasiva, sin umbral ni refractariedad.",
);
add(
  "syn",
  "Transmisión sináptica",
  "Corriente",
  "pA",
  "I = g (Vm − Erev)",
  [
    p("Potencial", "mV", -90, 40, -60),
    p("Conductancia", "nS", 0, 20, 5, 0.1),
    p("Inversión", "mV", -80, 10, 0),
  ],
  (a, b, r) => b * (a - r),
  "Conductancia óhmica fija. Corriente negativa indica entrada neta de carga positiva equivalente. La inversión depende de la selectividad iónica.",
);
system = 5;
add(
  "tension",
  "Longitud y tensión",
  "Fuerza activa",
  pct,
  "F = 100 exp(−((L − 2,2)/0,55)²) × a",
  [
    p("Longitud de sarcómero", "µm", 1.3, 3.7, 2.2, 0.01),
    p("Activación", "fracción", 0, 1, 1, 0.01),
  ],
  (a, b) => 100 * gauss(a, 2.2, 0.55) * b,
  "El solapamiento de actina y miosina tiene un óptimo. Campana ilustrativa sin tensión pasiva, no ajustada a fibras medidas.",
  c,
);
add(
  "force",
  "Fuerza y velocidad",
  "Velocidad relativa",
  pct,
  "v = 100 a (1 − F)/(F + a)",
  [
    p("Carga relativa", "fracción", 0, 1, 0.5, 0.01),
    p("Curvatura a", u, 0.1, 0.5, 0.25, 0.01),
  ],
  (a, b) => (100 * b * (1 - a)) / (a + b),
  "Relación hiperbólica de Hill normalizada en acortamiento concéntrico. Con carga isométrica máxima no hay acortamiento. No modela alargamiento activo.",
);
add(
  "fatigue",
  "Fatiga muscular",
  "Fuerza restante",
  pct,
  "F = 100 exp(−t / τ)",
  [time(180, 60), p("Constante de fatiga", "s", 30, 300, 120)],
  (a, b) => 100 * Math.exp(-a / b),
  "Decaimiento ilustrativo bajo esfuerzo sostenido. No representa recuperación ni las distintas unidades motoras.",
  c,
);
system = 6;
add(
  "enzyme",
  "Enzimas digestivas",
  "Velocidad inicial",
  "mmol/L/min",
  "v = Vmax S / (Km + S)",
  [
    p("Sustrato", t, 0, 20, 4, 0.1),
    p("Km", t, 0.5, 10, 4, 0.1),
    p("Velocidad máxima", "mmol/L/min", 1, 20, 10),
  ],
  (a, b, v) => (v * a) / (a + b),
  "Michaelis–Menten de un sustrato en estado cuasiestacionario. Km da la concentración a media velocidad máxima. Sin inhibición ni cambios de pH.",
);
add(
  "transit",
  "Tránsito intestinal",
  "Distancia",
  "cm",
  "x = v t",
  [time(10, 4, "min"), p("Velocidad media", "cm/min", 0.5, 10, 3, 0.1)],
  (a, b) => a * b,
  "Una onda propulsiva ideal avanza con velocidad constante. No representa segmentación, mezcla ni tiempo de tránsito total.",
  c,
);
add(
  "acid",
  "Acidez gástrica",
  "pH",
  "pH",
  "pH = −log₁₀([H⁺] / 1000)",
  [p("Protones libres", t, 0.1, 100, 10, 0.1)],
  (a) => -Math.log10(a / 1000),
  "Solución ideal sin tampones, actividad aproximada por concentración molar referida a 1 mol/L. Un cambio de una unidad equivale a un factor diez.",
);
system = 7;
add(
  "gluc",
  "Respuesta posprandial",
  "Exceso de glucosa",
  u,
  "G = A (t/τ) exp(1 − t/τ)",
  [
    time(240, 60, "min", 1),
    p("Amplitud", u, 0, 5, 1, 0.1),
    p("Tiempo al pico", "min", 20, 90, 45),
  ],
  (a, b, h) => ((b * a) / h) * Math.exp(1 - a / h),
  "Pulso conceptual tras una comida. La absorción eleva la glucosa y la insulina favorece su retirada. La caída puede estimular glucagón. No estima niveles hormonales ni dosis.",
  c,
);
add(
  "circ",
  "Ritmo circadiano",
  "Señal de cortisol",
  u,
  "H = 1 + A cos(2π (t − pico)/24)",
  [
    time(24, 8, "h"),
    p("Amplitud", u, 0, 1, 0.6, 0.05),
    p("Hora del pico", "h", 0, 23, 8),
  ],
  (a, b, h) => 1 + b * Math.cos((2 * Math.PI * (a - h)) / 24),
  "Cosinor ilustrativo con media unitaria, sin pulsos ultradianos. Alterar el pico desplaza la fase, no la media.",
  c,
);
add(
  "feedback",
  "Retroalimentación endocrina",
  "Señal residual",
  u,
  "S = entrada / (1 + ganancia)",
  [p("Ganancia", u, 0, 10, 3, 0.1), p("Entrada", u, 1, 10, 4)],
  (a, b) => b / (1 + a),
  "En un lazo lineal negativo la salida se resta de la entrada. Analogía de la inhibición hipofisaria por hormonas periféricas. No incluye retardos.",
  c,
);
system = 8;
const hb = p("Hemoglobina", "g/dL", 5, 20, 15, 0.1);
add(
  "cao",
  "Contenido arterial de O₂",
  "Contenido de O₂",
  "mL/dL",
  "CaO₂ = 1,34 Hb S/100 + 0,003 PaO₂",
  [hb, p("Saturación", pct, 50, 100, 98), oxygen],
  (a, b, o) => (1.34 * a * b) / 100 + 0.003 * o,
  "Se suma el O₂ ligado y el disuelto. Con saturación conservada puede haber poco contenido si baja Hb. Entradas independientes, sin dishemoglobinas.",
);
add(
  "hct",
  "Hematocrito",
  "Fracción celular",
  pct,
  "Hct = 100 V eritrocitos / V total",
  [
    p("Volumen eritrocitario", m, 1, 4, 2.2, 0.1),
    p("Volumen de muestra", m, 4, 8, 5, 0.1),
  ],
  (a, b) => (100 * a) / b,
  "Muestra ideal de sangre centrifugada, sin plasma atrapado. Es una fracción de volumen, no un recuento celular.",
);
system = 9;
add(
  "ov",
  "Ciclo ovárico",
  "Señal de progesterona",
  u,
  "P = A exp(−((día − 21)/4)²)",
  [p("Día", "día", 1, 28, 21), p("Amplitud", u, 0.1, 2, 1, 0.1)],
  (a, b) => b * gauss(a, 21, 4),
  "Esquema de un ciclo ideal de 28 días. El cuerpo lúteo secreta progesterona tras la ovulación. No estima fertilidad ni predice fechas.",
  c,
);
add(
  "plac",
  "Intercambio placentario",
  "Flujo neto",
  u,
  "J = D (Cm − Cf)",
  [
    p("Concentración materna", u, 0, 10, 6),
    p("Concentración fetal", u, 0, 10, 4),
    p("Conductancia relativa", u, 0, 3, 1, 0.1),
  ],
  (a, b, k) => k * (a - b),
  "Soluto pasivo ideal. El signo positivo indica transferencia hacia el feto. No considera transporte activo ni mezcla de sangres.",
  c,
);
system = 10;
add(
  "immune",
  "Memoria inmunitaria",
  "Respuesta adaptativa",
  u,
  "R = A (1 − exp(−máx(0,t − L)/3))",
  [
    time(21, 7, "días"),
    p("Latencia L", "días", 1, 7, 5),
    p("Amplitud A", u, 1, 3, 1, 0.1),
  ],
  (t, l, a) => a * (1 - Math.exp(-Math.max(0, t - l) / 3)),
  "Curva conceptual con retraso. Acortar la latencia y aumentar la amplitud ilustra la memoria. No representa títulos, protección ni infección real.",
  c,
);
system = 11;
add(
  "vo",
  "Consumo de oxígeno",
  "VO₂",
  ml,
  "VO₂ = 10 GC (CaO₂ − CvO₂)",
  [
    p("Gasto cardíaco", l, 2, 20, 5, 0.1),
    p("Diferencia arteriovenosa", "mL/dL", 1, 15, 5, 0.1),
  ],
  (a, b) => 10 * a * b,
  "Principio de Fick en estado estable. Cada litro contiene diez decilitros. El consumo puede aumentar con el flujo o con la extracción.",
);
add(
  "rq",
  "Cociente respiratorio",
  "Cociente",
  "L/L",
  "RQ = VCO₂ / VO₂",
  [
    p("Producción de CO₂", ml, 150, 400, 200),
    p("Consumo de O₂", ml, 200, 500, 250),
  ],
  (a, b) => a / b,
  "Gases referidos a las mismas condiciones. La oxidación de glucosa da 1. El intercambio pulmonar durante transitorios puede diferir del cociente metabólico.",
);
system = 12;
add(
  "heat",
  "Balance térmico",
  "Calor acumulado",
  "kJ",
  "Q = (M − W − pérdidas) t × 0,06",
  [
    time(60, 10, "min"),
    p("Potencia metabólica", "W", 100, 600, 300),
    p("Trabajo externo", "W", 0, 100, 60),
    p("Pérdidas netas", "W", 0, 500, 200),
  ],
  (t, a, b, h) => (a - b - h) * t * 0.06,
  "Balance energético a potencia constante. 1 W es 1 J/s. La evaporación puede limitar el almacenamiento. No se convierte en temperatura central.",
);
system = 13;
add(
  "delivery",
  "Entrega sistémica de oxígeno",
  "Entrega de O₂",
  ml,
  "DO₂ = 10 GC CaO₂",
  [
    p("Gasto cardíaco", l, 2, 20, 5, 0.1),
    p("Contenido arterial", "mL/dL", 5, 22, 20, 0.1),
  ],
  (a, b) => 10 * a * b,
  "El corazón transporta el oxígeno cargado en el pulmón. Entrega es el flujo disponible para tejidos y no el consumo. Supone contenido homogéneo.",
);
system = 14;
add(
  "adapt",
  "Adaptación sensorial",
  "Frecuencia de descarga",
  "Hz",
  "f = f₀ + A exp(−t/τ)",
  [
    time(10, 2),
    p("Respuesta inicial adicional", "Hz", 0, 100, 70),
    p("Descarga sostenida", "Hz", 0, 30, 10),
    p("Constante", "s", 0.2, 5, 1, 0.1),
  ],
  (t, a, b, h) => b + a * Math.exp(-t / h),
  "Receptor hipotético ante un escalón mantenido. La descarga cae aunque el estímulo siga presente. No todos los receptores se adaptan igual.",
  c,
);
export { models };
// Additional mechanisms. These exercises isolate variables deliberately.
system = 0;
add(
  "pr",
  "Tránsito eléctrico cardíaco",
  "Intervalo hasta activación ventricular",
  "ms",
  "Δt = t auricular + t nodal + t His",
  [
    p("Retraso nodal", "ms", 50, 180, 100),
    p("Tránsito auricular", "ms", 20, 55, 35),
    p("Tránsito His-Purkinje inicial", "ms", 20, 50, 30),
  ],
  (n, a, h) => n + a + h,
  "Tres etapas en serie desde inicio de la activación auricular. El retraso nodal favorece el llenado antes de activar ventrículos. Representación del intervalo PR sin vías accesorias ni efectos de la frecuencia.",
  c,
);
add(
  "baro",
  "Respuesta barorrefleja",
  "Cambio de frecuencia",
  "lpm",
  "ΔFC = −g ΔP (1 − exp(−t / τ))",
  [
    time(30, 5),
    p("Escalón de presión", mm, -30, 30, -15),
    p("Ganancia", "lpm/mmHg", 0.2, 1.2, 0.8, 0.1),
    p("Constante de tiempo", "s", 1, 10, 4),
  ],
  (t, b, g, h) => -g * b * (1 - Math.exp(-t / h)),
  "El aumento de presión activa receptores de estiramiento y favorece la respuesta vagal. Lazo abierto con perturbación sostenida y constantes ilustrativas. En Organismo en vivo la presión vuelve a afectar la respuesta.",
  c,
);
system = 1;
add(
  "air",
  "Resistencia de vías aéreas",
  "Flujo de aire",
  "L/s",
  "Flujo = ΔP / Raw",
  [
    p("Gradiente de presión", "cmH₂O", -5, 5, 1, 0.1),
    p("Resistencia", "cmH₂O·s/L", 1, 12, 2, 0.1),
  ],
  (a, b) => a / b,
  "La presión en la boca menos la alveolar genera flujo positivo al inspirar. Aproximación lineal para un conducto, sin turbulencia ni colapso dinámico.",
);
system = 2;
add(
  "active",
  "Transporte activo de un catión",
  "Trabajo reversible",
  "kJ/mol",
  "ΔG = [RT ln(C₂/C₁) + F ΔV/1000] / 1000",
  [
    p("Concentración de destino", t, 1, 160, 145),
    p("Concentración de origen", t, 1, 160, 12),
    p("Potencial destino − origen", "mV", -100, 100, 70),
    temp,
  ],
  (b, a, v, T) =>
    (8.314462618 * (T + 273.15) * Math.log(b / a) + (96485.33212 * v) / 1000) /
    1000,
  "Mover un mol de catión monovalente a un medio más concentrado y positivo requiere energía. ΔG positivo es el trabajo mínimo en ese sentido. Con ΔG negativo el transporte es favorable. No incluye pérdidas del transportador.",
);
system = 3;
add(
  "medulla",
  "Gradiente corticomedular",
  "Osmolaridad local",
  "mOsm/L",
  "Osm = 300 + x (M − 300)",
  [
    p("Profundidad relativa", "fracción", 0, 1, 0.5, 0.01),
    p("Máximo medular", "mOsm/L", 300, 1200, 900, 10),
  ],
  (a, b) => 300 + a * (b - 300),
  "Interpolación espacial. El transporte de NaCl y el reciclaje de urea contribuyen al gradiente, que preservan los vasos rectos. El perfil real no es lineal ni constante.",
  c,
);
add(
  "adh",
  "Acción de la ADH",
  "Osmolaridad de salida",
  "mOsm/L",
  "U = U₀ + a (M − U₀)",
  [
    p("Equilibración por permeabilidad", "fracción", 0, 1, 0.4, 0.01),
    p("Medio medular", "mOsm/L", 300, 1200, 900, 10),
    p("Entrada al colector", "mOsm/L", 70, 250, 100, 5),
  ],
  (a, b, i) => i + a * (b - i),
  "Al aumentar la ADH se insertan acuaporinas y el fluido puede acercarse al equilibrio con la médula. Fracción de equilibrio ilustrativa, no concentración de hormona. Sin arrastre de solutos.",
  c,
);
add(
  "freewater",
  "Aclaramiento de agua libre",
  "Agua libre",
  ml,
  "CH₂O = V (1 − Uosm / Posm)",
  [
    p("Osmolalidad urinaria", "mOsm/kg", 50, 1200, 600, 5),
    urine,
    p("Osmolalidad plasmática", "mOsm/kg", 270, 320, 300),
  ],
  (a, b, h) => b * (1 - a / h),
  "Se resta al flujo urinario el aclaramiento osmolar. Un valor negativo indica conservación renal de agua respecto a una excreción isoosmótica. Densidades aproximadas iguales.",
);
system = 4;
add(
  "reflex",
  "Arco reflejo",
  "Latencia total",
  "ms",
  "t = 1000 L (1/va + 1/ve) + d",
  [
    p("Longitud de cada rama", "m", 0.1, 1.5, 0.8, 0.01),
    p("Velocidad aferente", "m/s", 10, 110, 80),
    p("Velocidad eferente", "m/s", 10, 100, 50),
    p("Retraso central", "ms", 0.5, 5, 1, 0.1),
  ],
  (a, b, h, d) => 1000 * a * (1 / b + 1 / h) + d,
  "La aferencia lleva información del receptor a médula y la eferencia transmite la orden. Dos trayectos de igual longitud. No incluye unión neuromuscular ni respuesta mecánica.",
);
add(
  "autonomic",
  "Balance autónomo",
  "Frecuencia sinusal",
  "lpm",
  "FC = 100 + 50 S − 40 P",
  [
    p("Actividad simpática", "fracción", 0, 1, 0.1, 0.01),
    p("Actividad vagal", "fracción", 0, 1, 0.75, 0.01),
  ],
  (a, b) => 100 + 50 * a - 40 * b,
  "El simpático favorece el automatismo sinusal y el vago lo frena. La suma es una analogía de efectos opuestos con coeficientes arbitrarios, no una estimación de tono autónomo.",
  c,
);
system = 5;
add(
  "recruit",
  "Reclutamiento motor",
  "Fuerza total",
  "N",
  "F = n × f",
  [
    p("Unidades activas", "unidades", 0, 100, 20),
    p("Fuerza por unidad", "N", 0.1, 2, 0.5, 0.1),
  ],
  (a, b) => a * b,
  "El reclutamiento suma unidades motoras. Se han igualado sus fuerzas. En músculo real suelen activarse primero unidades pequeñas y resistentes a fatiga.",
  c,
);
add(
  "tetany",
  "Sumación y tétanos",
  "Tensión media relativa",
  pct,
  "F = 100 f³ / (f³ + f₅₀³)",
  [
    p("Frecuencia de estímulo", "Hz", 0, 100, 40),
    p("Frecuencia media", "Hz", 15, 50, 25),
  ],
  (a, b) => (100 * a ** 3) / (a ** 3 + b ** 3),
  "Los estímulos próximos dejan calcio residual. La suma mecánica alcanza una meseta. Analogía sigmoidal de fuerza media, no permite determinar la fusión completa de las sacudidas.",
  c,
);
system = 6;
add(
  "absorb",
  "Absorción intestinal",
  "Fracción absorbida",
  pct,
  "F = 100 (1 − exp(−kt))",
  [
    time(180, 45, "min", 1),
    p("Constante de absorción", "min⁻¹", 0.005, 0.1, 0.02, 0.005),
  ],
  (a, b) => 100 * (1 - Math.exp(-a * b)),
  "Solución de dM/dt = −kM para un bolo luminal bien mezclado. No hay entrada nueva ni saturación. Se excluye metabolismo de primer paso.",
  d,
);
add(
  "gastrin",
  "Inhibición de la secreción gástrica",
  "Señal de gastrina",
  u,
  "G = Gmax / (1 + 10^(pH₅₀ − pH))",
  [
    p("Acidez luminal", "pH", 1, 6, 3, 0.1),
    p("Punto medio", "pH", 2, 4, 3, 0.1),
    p("Máximo", u, 0.1, 2, 1, 0.1),
  ],
  (a, b, g) => g / (1 + 10 ** (b - a)),
  "El ácido favorece liberación de somatostatina que frena gastrina. Curva conceptual de inhibición con punto medio ajustable, sin aporte nervioso ni proteínas alimentarias.",
  c,
);
system = 7;
add(
  "thyroid",
  "Eje hipotálamo-hipófisis-tiroides",
  "Señal de TSH",
  u,
  "TSH = TRH / (1 + T²)",
  [
    p("Señal tiroidea T", u, 0, 3, 1, 0.05),
    p("Estímulo de TRH", u, 0, 3, 2, 0.05),
  ],
  (a, b) => b / (1 + a * a),
  "La TRH favorece secreción de TSH. El aumento de hormona tiroidea reduce esa señal. Relación estática normalizada con retroalimentación negativa. No estima valores séricos.",
  c,
);
add(
  "stress",
  "Eje suprarrenal",
  "Cambio de cortisol",
  u,
  "ΔC = A (1 − exp(−t / 10)) exp(−t / 60)",
  [time(240, 30, "min", 1), p("Pulso de ACTH", u, 0, 4, 2, 0.05)],
  (a, b) => b * (1 - Math.exp(-a / 10)) * Math.exp(-a / 60),
  "La CRH estimula ACTH y esta estimula cortisol. Se representa una respuesta transitoria a un pulso con dos tiempos sintéticos en minutos. La caída resume retirada del estímulo y depuración.",
  c,
);
add(
  "calcium",
  "Calcio y paratiroides",
  "Respuesta de PTH",
  u,
  "PTH = 1 / (1 + (Ca / K)⁶)",
  [
    p("Calcio ionizado", t, 0.8, 1.6, 1.2, 0.01),
    p("Punto medio K", t, 1, 1.4, 1.2, 0.01),
  ],
  (a, b) => 1 / (1 + (a / b) ** 6),
  "Un aumento de calcio activa el receptor sensible al calcio y disminuye la secreción de PTH. Curva de respuesta normalizada sin remodelado óseo ni calcitriol.",
  c,
);
system = 8;
add(
  "visc",
  "Hematocrito y viscosidad",
  "Viscosidad relativa",
  u,
  "ηr = (1 − H)⁻²",
  [p("Hematocrito", "fracción", 0.1, 0.6, 0.45, 0.01)],
  (a) => (1 - a) ** -2,
  "Al aumentar la fracción de células crece la resistencia al movimiento. Curva conceptual sin agregación ni deformación celular y sin dependencia de la velocidad de cizalla.",
  c,
);
add(
  "epo",
  "Producción eritrocitaria",
  "Masa relativa",
  pct,
  "M = 100 + A (1 − exp(−t / τ))",
  [
    time(120, 30, "días", 1),
    p("Cambio sostenido de producción", pct, -30, 30, 15),
    p("Constante de renovación", "días", 50, 150, 100),
  ],
  (a, b, h) => 100 + b * (1 - Math.exp(-a / h)),
  "Una señal sostenida de eritropoyetina favorece la eritropoyesis. Compartimento con retirada proporcional y cambio de producción instantáneo. Sin retardo de maduración ni limitación de hierro.",
  c,
);
system = 9;
add(
  "lh",
  "Señal ovulatoria",
  "Actividad relativa de LH",
  u,
  "LH = 1 + A exp(−((día − d)/1,2)²)",
  [
    p("Día", "día", 1, 28, 14),
    p("Centro del pico d", "día", 11, 17, 14),
    p("Amplitud", u, 1, 8, 5),
  ],
  (a, b, h) => 1 + h * gauss(a, b, 1.2),
  "Con estradiol alto sostenido, la respuesta hipofisaria puede pasar a retroalimentación positiva. El pico de LH favorece ovulación. Centro arbitrario, sin utilidad para estimar fertilidad.",
  c,
);
system = 11;
add(
  "atp",
  "Producción de ATP",
  "ATP equivalente",
  "mmol",
  "ATP = 2 G + 2,5 NADH + 1,5 FADH₂",
  [
    p("NADH mitocondrial", "mmol", 0, 12, 8),
    p("FADH₂", "mmol", 0, 4, 2),
    p("Glucosa en glucólisis", "mmol", 0, 2, 1, 0.1),
  ],
  (n, f, g) => 2 * g + 2.5 * n + 1.5 * f,
  "Se suman el ATP neto glucolítico y equivalentes aproximados de oxidación de coenzimas en la mitocondria. Entradas independientes, sin GTP ni lanzaderas. No representa el rendimiento total por glucosa.",
  c,
);
export const find = (id: string) =>
  models.find((m) => m.id === id) ?? models[0];
