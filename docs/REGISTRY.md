# Registro de modelos

Fichas de cálculo y exploración. El valor de ejemplo es una salida de referencia del programa, sin validación clínica. Los intervalos corresponden a controles didácticos. Las fuentes proporcionan contexto y no validan los coeficientes ilustrativos.

## Cardiovascular

### Gasto cardíaco · Cardiac output

Analítico v1.0 · `gc` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

GC = FC × VS / 1000

- Frecuencia cardíaca (lpm), de 40 a 180, inicio 75, paso 1
- Volumen sistólico (mL), de 20 a 130, inicio 70, paso 1

Gasto cardíaco inicial = 5,25 L/min. Cada latido expulsa un volumen. Mil mililitros forman un litro. Se supone un ritmo regular y un VS fijo al variar FC. En el corazón real, la taquicardia puede limitar el llenado.

### Fracción de eyección · Ejection fraction

Analítico v1.0 · `fe` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

FE = 100 × (VTD − VTS) / VTD

- Volumen telediastólico (mL), de 90 a 180, inicio 120, paso 1
- Volumen telesistólico (mL), de 10 a 80, inicio 50, paso 1

Fracción expulsada inicial = 58,33333 %. Compara el volumen expulsado con el inicial. El volumen al final de la sístole no es el expulsado. La fracción depende de las condiciones de carga.

### Resistencia vascular · Vascular resistance

Analítico v1.0 · `r` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

R = 8 η L / (π r⁴) × 10⁴ / (60 × 133.322)

- Radio (mm), de 0,2 a 2, inicio 1, paso 0,01
- Viscosidad (mPa·s), de 2 a 6, inicio 3,5, paso 0,1
- Longitud (cm), de 2 a 50, inicio 10, paso 1

Resistencia inicial = 111,41793 mmHg·min/L. Hagen–Poiseuille. Tubo único rígido, fluido newtoniano, flujo laminar estacionario. El factor convierte mm, mPa·s y cm a unidades de resistencia hemodinámica. Duplicar el radio divide la resistencia por 16.

### Flujo laminar · Laminar flow

Analítico v1.0 · `flow` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

Q = ΔP π r⁴ × 6 × 133.322 / (8 η L)

- Radio (mm), de 0,2 a 2, inicio 1, paso 0,01
- Gradiente de presión (mmHg), de 1 a 80, inicio 10, paso 1
- Viscosidad (mPa·s), de 2 a 6, inicio 3,5, paso 0,1
- Longitud (cm), de 2 a 50, inicio 10, paso 1

Caudal inicial = 89,75216 mL/min. La caída de presión impulsa el flujo. Conversión desde mmHg, mm, mPa·s y cm a mL/min. Poiseuille ideal, no comprueba la transición a turbulencia.

### Presión arterial media · Mean arterial pressure

Analítico v1.0 · `pam` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

PAM = GC × RPT + PVC

- Gasto cardíaco (L/min), de 2 a 10, inicio 5, paso 0,1
- Resistencia periférica (mmHg·min/L), de 8 a 24, inicio 18, paso 1
- Presión venosa central (mmHg), de 0 a 12, inicio 3, paso 1

Presión media inicial = 93 mmHg. Balance medio de un circuito sistémico en régimen estacionario. Omite las oscilaciones y la regulación refleja.

### Windkessel · Windkessel model

Dinámico v1.0 · `wind` · [Fuente de contexto](https://doi.org/10.1007/s11517-008-0359-2 "The arterial Windkessel")

ΔP(t) = ΔP₀ exp(−t / RC)

- Tiempo (s), de 0 a 3, inicio 0,5, paso 0,01
- Resistencia (mmHg·s/mL), de 0,3 a 3, inicio 1,1, paso 0,1
- Distensibilidad (mL/mmHg), de 0,5 a 3, inicio 1,5, paso 0,1
- Presión inicial (mmHg), de 80 a 150, inicio 110, paso 1

Presión sobre la venosa inicial = 81,24344 mmHg. Solución exacta del circuito de dos elementos durante la diástole sin entrada. La pared almacena volumen y prolonga la salida. RC es el tiempo de caída a 1/e.

### Curva de Frank-Starling · Frank-Starling curve

Conceptual v1.0 · `star` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

VS = A (1 − exp(−(VTD − 30)/80))

- Volumen telediastólico (mL), de 30 a 220, inicio 120, paso 1
- Amplitud (mL), de 60 a 140, inicio 105, paso 1

Volumen sistólico inicial = 70,91149 mL. Más llenado estira las fibras y puede aumentar la fuerza. Curva saturable ilustrativa con constantes elegidas, sin cambios de poscarga.

### Electrocardiograma sintético · Synthetic electrocardiogram

Conceptual v1.0 · `ecg` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

Σ Aᵢ exp(−((fase − μᵢ)/wᵢ)²)

- Fase del ciclo (fracción), de 0 a 1, inicio 0,25, paso 0,005
- Escala (u. rel.), de 0,5 a 1,5, inicio 1, paso 0,1

Amplitud inicial = 0,0022 mV. Ondas P, Q, R, S y T creadas con cinco campanas. P representa despolarización auricular, QRS ventricular y T repolarización ventricular. No es un registro eléctrico real.

### Ciclo y bucle presión-volumen · Pressure-volume loop

Conceptual v1.0 · `pv` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

P = 6 + 74 (a − b) + 40 sen(π e)

- Fase del ciclo (fracción), de 0 a 1, inicio 0,25, paso 0,005
- Volumen telediastólico (mL), de 90 a 180, inicio 120, paso 1
- Volumen telesistólico (mL), de 10 a 80, inicio 50, paso 1

Presión ventricular inicial = 120 mmHg. Ciclo ideal izquierdo. Las rampas de coseno a, e y b representan contracción isovolumétrica, eyección y relajación. Luego ocurre el llenado. Las cargas cambian el ancho del bucle, no la presión prescrita.

### Intercambio capilar · Capillary exchange

Analítico v1.0 · `cap` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

J = Kf [(Pc − Pi) − σ (πc − πi)]

- Presión capilar (mmHg), de 5 a 40, inicio 25, paso 1
- Presión intersticial (mmHg), de -5 a 10, inicio 0, paso 1
- Gradiente oncótico (mmHg), de 10 a 35, inicio 20, paso 1
- Reflexión (fracción), de 0 a 1, inicio 0,9, paso 0,05
- Coeficiente Kf (mL/min/mmHg), de 0,01 a 1, inicio 0,1, paso 0,01

Filtración inicial = 0,7 mL/min. Starling clásico. Positivo hacia el intersticio. No reproduce glucocáliz, drenaje linfático ni equilibrio prolongado.

### Tránsito eléctrico cardíaco · Cardiac conduction

Conceptual v1.0 · `pr` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

Δt = t auricular + t nodal + t His

- Retraso nodal (ms), de 50 a 180, inicio 100, paso 1
- Tránsito auricular (ms), de 20 a 55, inicio 35, paso 1
- Tránsito His-Purkinje inicial (ms), de 20 a 50, inicio 30, paso 1

Intervalo hasta activación ventricular inicial = 165 ms. Tres etapas en serie desde inicio de la activación auricular. El retraso nodal favorece el llenado antes de activar ventrículos. Representación del intervalo PR sin vías accesorias ni efectos de la frecuencia.

### Respuesta barorrefleja · Baroreflex

Conceptual v1.0 · `baro` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

ΔFC = −g ΔP (1 − exp(−t / τ))

- Tiempo (s), de 0 a 30, inicio 5, paso 0,1
- Escalón de presión (mmHg), de -30 a 30, inicio -15, paso 1
- Ganancia (lpm/mmHg), de 0,2 a 1,2, inicio 0,8, paso 0,1
- Constante de tiempo (s), de 1 a 10, inicio 4, paso 1

Cambio de frecuencia inicial = 8,56194 lpm. El aumento de presión activa receptores de estiramiento y favorece la respuesta vagal. Lazo abierto con perturbación sostenida y constantes ilustrativas. En Organismo en vivo la presión vuelve a afectar la respuesta.

## Respiratorio

### Ventilación minuto · Minute ventilation

Analítico v1.0 · `ve` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

VE = f × VT / 1000

- Frecuencia respiratoria (resp/min), de 6 a 40, inicio 12, paso 1
- Volumen corriente (mL), de 250 a 1000, inicio 500, paso 10

Ventilación total inicial = 6 L/min. Suma el aire movilizado en un minuto. Incluye el volumen sin intercambio gaseoso. Respiraciones idénticas.

### Ventilación alveolar · Alveolar ventilation

Analítico v1.0 · `va` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

VA = f × (VT − VD) / 1000

- Volumen corriente (mL), de 250 a 1000, inicio 500, paso 10
- Frecuencia respiratoria (resp/min), de 6 a 40, inicio 12, paso 1
- Espacio muerto (mL), de 50 a 240, inicio 150, paso 5

Ventilación alveolar inicial = 4,2 L/min. El espacio muerto se resta en cada ciclo. Dos patrones con igual ventilación minuto pueden renovar cantidades distintas de aire alveolar.

### Disociación de oxihemoglobina · Oxyhemoglobin dissociation

Analítico v1.0 · `hill` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

S = 100 PO₂²·⁷ / (PO₂²·⁷ + P₅₀²·⁷)

- PO₂ (mmHg), de 0 a 110, inicio 95, paso 1
- P₅₀ (mmHg), de 18 a 38, inicio 26,6, paso 0,1

Saturación inicial = 96,88413 %. Aproximación de Hill con cooperatividad fija de 2,7. P₅₀ es la presión al 50 % de saturación. Un aumento de P₅₀ reduce la afinidad. No calcula la concentración de hemoglobina.

### Eliminación de CO₂ · Carbon dioxide elimination

Analítico v1.0 · `co2` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

PACO₂ = 0,863 × VCO₂ / VA

- Ventilación alveolar (L/min), de 2 a 15, inicio 4,2, paso 0,1
- Producción de CO₂ (mL/min), de 120 a 450, inicio 200, paso 1

PACO₂ inicial = 41,09524 mmHg. Balance de CO₂ en estado estable. Producción en STPD y ventilación en BTPS. Se ignora el CO₂ inspirado. Duplicar VA reduce a la mitad la presión a producción constante.

### Distensibilidad pulmonar · Lung compliance

Analítico v1.0 · `com` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

ΔV = C × ΔP

- Cambio de presión (cmH₂O), de 0 a 15, inicio 5, paso 0,1
- Distensibilidad (mL/cmH₂O), de 40 a 250, inicio 100, paso 1

Cambio de volumen inicial = 500 mL. Pendiente local lineal de la curva presión-volumen. No extrapolar cerca de los límites de distensión ni confundir con la resistencia de la vía aérea.

### Espirometría sintética · Synthetic spirometry

Conceptual v1.0 · `spiro` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

V = CV (1 − exp(−t / τ))

- Tiempo (s), de 0 a 6, inicio 1, paso 0,02
- Capacidad vital (L), de 2 a 6, inicio 4, paso 0,1
- Constante de tiempo (s), de 0,25 a 3, inicio 0,6, paso 0,05

Volumen espirado inicial = 3,2445 L. Un compartimento se vacía más despacio si aumenta su constante de tiempo. Curva educativa sin esfuerzo variable ni cierre de vías.

### Ventilación y perfusión · Ventilation-perfusion ratio

Analítico v1.0 · `vq` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

V/Q = VA / Q

- Ventilación alveolar (L/min), de 0 a 12, inicio 4, paso 0,1
- Perfusión (L/min), de 0,5 a 12, inicio 5, paso 0,1

Relación V/Q inicial = 0,8 L/L. En una unidad ventilada sin suficiente perfusión aumenta el cociente. Un promedio global no revela la heterogeneidad regional.

### Difusión de gases · Gas diffusion

Analítico v1.0 · `diffgas` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

V = DL × ΔP

- Gradiente de presión (mmHg), de 1 a 80, inicio 10, paso 1
- Capacidad de difusión (mL/min/mmHg), de 5 a 40, inicio 25, paso 1

Transferencia de O₂ inicial = 250 mL/min. Aproximación de Fick con diferencia media de presión parcial constante. No incluye agotamiento del gradiente ni límites de perfusión.

### Resistencia de vías aéreas · Airway resistance

Analítico v1.0 · `air` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

Flujo = ΔP / Raw

- Gradiente de presión (cmH₂O), de -5 a 5, inicio 1, paso 0,1
- Resistencia (cmH₂O·s/L), de 1 a 12, inicio 2, paso 0,1

Flujo de aire inicial = 0,5 L/s. La presión en la boca menos la alveolar genera flujo positivo al inspirar. Aproximación lineal para un conducto, sin turbulencia ni colapso dinámico.

## Celular

### Potencial de Nernst · Nernst potential

Analítico v1.0 · `nernst` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

E = 1000 RT/F ln(Kₑ / Kᵢ)

- K⁺ externo (mmol/L), de 1 a 20, inicio 5, paso 0,1
- K⁺ interno (mmol/L), de 80 a 160, inicio 140, paso 1
- Temperatura (°C), de 10 a 42, inicio 37, paso 0,1

Equilibrio de K⁺ inicial = -89,05869 mV. Interior respecto al exterior. K⁺ monovalente, T en kelvin (°C + 273,15). En equilibrio el flujo neto del ion es cero, aunque las concentraciones difieren.

### Goldman-Hodgkin-Katz · Goldman-Hodgkin-Katz equation

Analítico v1.0 · `ghk` · [Fuente de contexto](https://doi.org/10.1085/jgp.27.1.37 "Potential, impedance, and rectification in membranes")

Vm = 1000 RT/F ln[(Kₑ + a Naₑ + b Clᵢ)/(Kᵢ + a Naᵢ + b Clₑ)]

- K⁺ externo (mmol/L), de 1 a 20, inicio 5, paso 0,1
- K⁺ interno (mmol/L), de 80 a 160, inicio 140, paso 1
- PNa / PK (u. rel.), de 0 a 1, inicio 0,04, paso 0,01
- PCl / PK (u. rel.), de 0 a 1, inicio 0,45, paso 0,01
- Temperatura (°C), de 10 a 42, inicio 37, paso 0,1

Potencial de membrana inicial = -67,9519 mV. Campo constante y corriente neta nula. Na⁺ externo/interno 145/12, Cl⁻ 120/10 mmol/L. El cloruro invierte su posición por su carga. Permeabilidades relativas a K⁺.

### Difusión molecular · Molecular diffusion

Analítico v1.0 · `fick` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

J = P × ΔC

- Permeabilidad (µm/s), de 0 a 20, inicio 4, paso 0,1
- Diferencia de concentración (mmol/L), de -20 a 20, inicio 5, paso 0,1

Densidad de flujo inicial = 20 µmol/m²/s. Ley de Fick en una barrera plana sin carga eléctrica. El signo indica dirección. 1 mmol/L equivale a 1 mol/m³. Sin consumo de ATP.

### Ósmosis celular · Cell osmosis

Analítico v1.0 · `osmo` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

Vf / Vi × 100 = 100 Ci / Ce

- Osmolaridad externa (mOsm/L), de 150 a 500, inicio 300, paso 1
- Osmolaridad inicial (mOsm/L), de 200 a 400, inicio 300, paso 1

Volumen final inicial = 100 %. Membrana permeable solo al agua, solutos atrapados y presión hidrostática despreciable. Se conserva el número de osmoles. No contempla lisis ni regulación del volumen.

### Bomba sodio-potasio · Sodium-potassium pump

Analítico v1.0 · `pump` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

Na⁺ = 3 × ciclos/s

- Ciclos de la bomba (s⁻¹), de 0 a 120, inicio 60, paso 1

Na⁺ expulsado inicial = 180 iones/s. Por ATP hidrolizado salen tres Na⁺ y entran dos K⁺. El balance es una carga positiva hacia fuera. Este conteo no predice la velocidad de la enzima.

### Transporte activo de un catión · Active transport

Analítico v1.0 · `active` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

ΔG = [RT ln(C₂/C₁) + F ΔV/1000] / 1000

- Concentración de destino (mmol/L), de 1 a 160, inicio 145, paso 1
- Concentración de origen (mmol/L), de 1 a 160, inicio 12, paso 1
- Potencial destino − origen (mV), de -100 a 100, inicio 70, paso 1
- Temperatura (°C), de 10 a 42, inicio 37, paso 0,1

Trabajo reversible inicial = 13,17972 kJ/mol. Mover un mol de catión monovalente a un medio más concentrado y positivo requiere energía. ΔG positivo es el trabajo mínimo en ese sentido. Con ΔG negativo el transporte es favorable. No incluye pérdidas del transportador.

## Renal

### Aclaramiento renal · Renal clearance

Analítico v1.0 · `clear` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

C = U × V / P

- Concentración urinaria (mg/dL), de 0 a 300, inicio 125, paso 1
- Flujo urinario (mL/min), de 0,1 a 8, inicio 1, paso 0,1
- Concentración plasmática (mg/dL), de 0,5 a 8, inicio 1, paso 0,1

Aclaramiento inicial = 125 mL/min. Volumen virtual de plasma depurado por minuto. Solo coincide con filtración para un marcador libremente filtrado sin secreción ni reabsorción. Plasma estable.

### Filtración glomerular · Glomerular filtration rate

Analítico v1.0 · `gfr` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

TFG = Kf × (PG − PB − πG)

- Presión glomerular (mmHg), de 50 a 70, inicio 55, paso 1
- Presión de Bowman (mmHg), de 10 a 18, inicio 15, paso 1
- Oncótica media (mmHg), de 20 a 32, inicio 30, paso 1
- Kf (mL/min/mmHg), de 5 a 15, inicio 12,5, paso 0,1

Filtración inicial = 125 mL/min. Presiones medias, proteínas despreciables en Bowman y Kf constante. No modela la autorregulación ni estima la función de una persona.

### Transporte tubular · Tubular transport

Analítico v1.0 · `tub` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

E = F (1 − R/100) + S

- Carga filtrada (mg/min), de 0 a 250, inicio 100, paso 1
- Reabsorción (%), de 0 a 100, inicio 98, paso 1
- Secreción (mg/min), de 0 a 80, inicio 0, paso 1

Excreción inicial = 2 mg/min. Balance de masa estacionario sin síntesis ni degradación. La reabsorción devuelve sustancia a la sangre y la secreción la añade al túbulo.

### Balance hídrico · Water balance

Analítico v1.0 · `water` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

ΔV = ingreso − orina − otras pérdidas

- Ingreso (mL/día), de 500 a 4000, inicio 2300, paso 10
- Orina (mL/día), de 300 a 3000, inicio 1500, paso 10
- Otras pérdidas (mL/día), de 300 a 1800, inicio 800, paso 10

Balance inicial = 0 mL/día. El ingreso incluye agua metabólica. Balance negativo indica pérdida neta en el intervalo. No determina el reparto entre compartimentos.

### Osmolaridad ideal · Ideal osmolarity

Analítico v1.0 · `osm` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

Osm ≈ 2 Na⁺ + glucosa + urea

- Sodio (mmol/L), de 120 a 160, inicio 140, paso 1
- Glucosa (mmol/L), de 2 a 25, inicio 5, paso 0,1
- Urea (mmol/L), de 1 a 20, inicio 5, paso 0,1

Osmolaridad inicial = 290 mOsm/L. Aproximación molar que cuenta los aniones acompañantes del sodio. La urea contribuye a la osmolaridad y puede atravesar membranas, por eso no equivale a tonicidad.

### Equilibrio ácido-base · Acid-base balance

Analítico v1.0 · `ph` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

pH = 6,1 + log₁₀(HCO₃⁻ / (0,03 PCO₂))

- Presión de CO₂ (mmHg), de 20 a 80, inicio 40, paso 1
- Bicarbonato (mmol/L), de 10 a 40, inicio 24, paso 0,1

pH inicial = 7,40103 pH. Henderson–Hasselbalch para plasma a 37 °C, solubilidad 0,03 mmol/L/mmHg. Variar CO₂ con bicarbonato fijo aísla un efecto, sin compensación renal.

### Gradiente corticomedular · Corticomedullary gradient

Conceptual v1.0 · `medulla` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

Osm = 300 + x (M − 300)

- Profundidad relativa (fracción), de 0 a 1, inicio 0,5, paso 0,01
- Máximo medular (mOsm/L), de 300 a 1200, inicio 900, paso 10

Osmolaridad local inicial = 600 mOsm/L. Interpolación espacial. El transporte de NaCl y el reciclaje de urea contribuyen al gradiente, que preservan los vasos rectos. El perfil real no es lineal ni constante.

### Acción de la ADH · Antidiuretic hormone

Conceptual v1.0 · `adh` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

U = U₀ + a (M − U₀)

- Equilibración por permeabilidad (fracción), de 0 a 1, inicio 0,4, paso 0,01
- Medio medular (mOsm/L), de 300 a 1200, inicio 900, paso 10
- Entrada al colector (mOsm/L), de 70 a 250, inicio 100, paso 5

Osmolaridad de salida inicial = 420 mOsm/L. Al aumentar la ADH se insertan acuaporinas y el fluido puede acercarse al equilibrio con la médula. Fracción de equilibrio ilustrativa, no concentración de hormona. Sin arrastre de solutos.

### Aclaramiento de agua libre · Free water clearance

Analítico v1.0 · `freewater` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

CH₂O = V (1 − Uosm / Posm)

- Osmolalidad urinaria (mOsm/kg), de 50 a 1200, inicio 600, paso 5
- Flujo urinario (mL/min), de 0,1 a 8, inicio 1, paso 0,1
- Osmolalidad plasmática (mOsm/kg), de 270 a 320, inicio 300, paso 1

Agua libre inicial = -1 mL/min. Se resta al flujo urinario el aclaramiento osmolar. Un valor negativo indica conservación renal de agua respecto a una excreción isoosmótica. Densidades aproximadas iguales.

## Nervioso

### Conducción axonal · Axonal conduction

Analítico v1.0 · `axon` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

t = 1000 L / v

- Distancia (m), de 0,1 a 2, inicio 1, paso 0,01
- Velocidad (m/s), de 1 a 120, inicio 50, paso 1

Latencia inicial = 20 ms. Un axón mielinizado regenera impulsos en los nodos de Ranvier. Cálculo para velocidad constante, sin retraso sináptico.

### Sumación temporal · Temporal summation

Analítico v1.0 · `sum` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

ΔV = A (1 + exp(−Δt / τ))

- Separación (ms), de 0 a 60, inicio 10, paso 1
- Amplitud (mV), de 1 a 10, inicio 5, paso 1
- Constante (ms), de 5 a 40, inicio 20, paso 1

Cambio de potencial inicial = 8,03265 mV. Dos entradas excitadoras idénticas de inicio instantáneo. Al llegar la segunda persiste parte de la primera. Suma lineal pasiva, sin umbral ni refractariedad.

### Transmisión sináptica · Synaptic transmission

Analítico v1.0 · `syn` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

I = g (Vm − Erev)

- Potencial (mV), de -90 a 40, inicio -60, paso 1
- Conductancia (nS), de 0 a 20, inicio 5, paso 0,1
- Inversión (mV), de -80 a 10, inicio 0, paso 1

Corriente inicial = -300 pA. Conductancia óhmica fija. Corriente negativa indica entrada neta de carga positiva equivalente. La inversión depende de la selectividad iónica.

### Arco reflejo · Reflex arc

Analítico v1.0 · `reflex` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

t = 1000 L (1/va + 1/ve) + d

- Longitud de cada rama (m), de 0,1 a 1,5, inicio 0,8, paso 0,01
- Velocidad aferente (m/s), de 10 a 110, inicio 80, paso 1
- Velocidad eferente (m/s), de 10 a 100, inicio 50, paso 1
- Retraso central (ms), de 0,5 a 5, inicio 1, paso 0,1

Latencia total inicial = 27 ms. La aferencia lleva información del receptor a médula y la eferencia transmite la orden. Dos trayectos de igual longitud. No incluye unión neuromuscular ni respuesta mecánica.

### Balance autónomo · Autonomic balance

Conceptual v1.0 · `autonomic` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

FC = 100 + 50 S − 40 P

- Actividad simpática (fracción), de 0 a 1, inicio 0,1, paso 0,01
- Actividad vagal (fracción), de 0 a 1, inicio 0,75, paso 0,01

Frecuencia sinusal inicial = 75 lpm. El simpático favorece el automatismo sinusal y el vago lo frena. La suma es una analogía de efectos opuestos con coeficientes arbitrarios, no una estimación de tono autónomo.

## Muscular

### Longitud y tensión · Length-tension relationship

Conceptual v1.0 · `tension` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

F = 100 exp(−((L − 2,2)/0,55)²) × a

- Longitud de sarcómero (µm), de 1,3 a 3,7, inicio 2,2, paso 0,01
- Activación (fracción), de 0 a 1, inicio 1, paso 0,01

Fuerza activa inicial = 100 %. El solapamiento de actina y miosina tiene un óptimo. Campana ilustrativa sin tensión pasiva, no ajustada a fibras medidas.

### Fuerza y velocidad · Force-velocity relationship

Analítico v1.0 · `force` · [Fuente de contexto](https://doi.org/10.1098/rspb.1938.0050 "The heat of shortening and the dynamic constants of muscle")

v = 100 a (1 − F)/(F + a)

- Carga relativa (fracción), de 0 a 1, inicio 0,5, paso 0,01
- Curvatura a (u. rel.), de 0,1 a 0,5, inicio 0,25, paso 0,01

Velocidad relativa inicial = 16,66667 %. Relación hiperbólica de Hill normalizada en acortamiento concéntrico. Con carga isométrica máxima no hay acortamiento. No modela alargamiento activo.

### Fatiga muscular · Muscle fatigue

Conceptual v1.0 · `fatigue` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

F = 100 exp(−t / τ)

- Tiempo (s), de 0 a 180, inicio 60, paso 0,1
- Constante de fatiga (s), de 30 a 300, inicio 120, paso 1

Fuerza restante inicial = 60,65307 %. Decaimiento ilustrativo bajo esfuerzo sostenido. No representa recuperación ni las distintas unidades motoras.

### Reclutamiento motor · Motor unit recruitment

Conceptual v1.0 · `recruit` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

F = n × f

- Unidades activas (unidades), de 0 a 100, inicio 20, paso 1
- Fuerza por unidad (N), de 0,1 a 2, inicio 0,5, paso 0,1

Fuerza total inicial = 10 N. El reclutamiento suma unidades motoras. Se han igualado sus fuerzas. En músculo real suelen activarse primero unidades pequeñas y resistentes a fatiga.

### Sumación y tétanos · Summation and tetanus

Conceptual v1.0 · `tetany` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

F = 100 f³ / (f³ + f₅₀³)

- Frecuencia de estímulo (Hz), de 0 a 100, inicio 40, paso 1
- Frecuencia media (Hz), de 15 a 50, inicio 25, paso 1

Tensión media relativa inicial = 80,37677 %. Los estímulos próximos dejan calcio residual. La suma mecánica alcanza una meseta. Analogía sigmoidal de fuerza media, no permite determinar la fusión completa de las sacudidas.

## Digestivo

### Enzimas digestivas · Digestive enzymes

Analítico v1.0 · `enzyme` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

v = Vmax S / (Km + S)

- Sustrato (mmol/L), de 0 a 20, inicio 4, paso 0,1
- Km (mmol/L), de 0,5 a 10, inicio 4, paso 0,1
- Velocidad máxima (mmol/L/min), de 1 a 20, inicio 10, paso 1

Velocidad inicial inicial = 5 mmol/L/min. Michaelis–Menten de un sustrato en estado cuasiestacionario. Km da la concentración a media velocidad máxima. Sin inhibición ni cambios de pH.

### Tránsito intestinal · Intestinal transit

Conceptual v1.0 · `transit` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

x = v t

- Tiempo (min), de 0 a 10, inicio 4, paso 0,1
- Velocidad media (cm/min), de 0,5 a 10, inicio 3, paso 0,1

Distancia inicial = 12 cm. Una onda propulsiva ideal avanza con velocidad constante. No representa segmentación, mezcla ni tiempo de tránsito total.

### Acidez gástrica · Gastric acidity

Analítico v1.0 · `acid` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

pH = −log₁₀([H⁺] / 1000)

- Protones libres (mmol/L), de 0,1 a 100, inicio 10, paso 0,1

pH inicial = 2 pH. Solución ideal sin tampones, actividad aproximada por concentración molar referida a 1 mol/L. Un cambio de una unidad equivale a un factor diez.

### Absorción intestinal · Intestinal absorption

Dinámico v1.0 · `absorb` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

F = 100 (1 − exp(−kt))

- Tiempo (min), de 0 a 180, inicio 45, paso 1
- Constante de absorción (min⁻¹), de 0,005 a 0,1, inicio 0,02, paso 0,005

Fracción absorbida inicial = 59,34303 %. Solución de dM/dt = −kM para un bolo luminal bien mezclado. No hay entrada nueva ni saturación. Se excluye metabolismo de primer paso.

### Inhibición de la secreción gástrica · Inhibition of gastric secretion

Conceptual v1.0 · `gastrin` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

G = Gmax / (1 + 10^(pH₅₀ − pH))

- Acidez luminal (pH), de 1 a 6, inicio 3, paso 0,1
- Punto medio (pH), de 2 a 4, inicio 3, paso 0,1
- Máximo (u. rel.), de 0,1 a 2, inicio 1, paso 0,1

Señal de gastrina inicial = 0,5 u. rel.. El ácido favorece liberación de somatostatina que frena gastrina. Curva conceptual de inhibición con punto medio ajustable, sin aporte nervioso ni proteínas alimentarias.

## Endocrino

### Respuesta posprandial · Postprandial response

Conceptual v1.0 · `gluc` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

G = A (t/τ) exp(1 − t/τ)

- Tiempo (min), de 0 a 240, inicio 60, paso 1
- Amplitud (u. rel.), de 0 a 5, inicio 1, paso 0,1
- Tiempo al pico (min), de 20 a 90, inicio 45, paso 1

Exceso de glucosa inicial = 0,95538 u. rel.. Pulso conceptual tras una comida. La absorción eleva la glucosa y la insulina favorece su retirada. La caída puede estimular glucagón. No estima niveles hormonales ni dosis.

### Ritmo circadiano · Circadian rhythm

Conceptual v1.0 · `circ` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

H = 1 + A cos(2π (t − pico)/24)

- Tiempo (h), de 0 a 24, inicio 8, paso 0,1
- Amplitud (u. rel.), de 0 a 1, inicio 0,6, paso 0,05
- Hora del pico (h), de 0 a 23, inicio 8, paso 1

Señal de cortisol inicial = 1,6 u. rel.. Cosinor ilustrativo con media unitaria, sin pulsos ultradianos. Alterar el pico desplaza la fase, no la media.

### Retroalimentación endocrina · Endocrine feedback

Conceptual v1.0 · `feedback` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

S = entrada / (1 + ganancia)

- Ganancia (u. rel.), de 0 a 10, inicio 3, paso 0,1
- Entrada (u. rel.), de 1 a 10, inicio 4, paso 1

Señal residual inicial = 1 u. rel.. En un lazo lineal negativo la salida se resta de la entrada. Analogía de la inhibición hipofisaria por hormonas periféricas. No incluye retardos.

### Eje hipotálamo-hipófisis-tiroides · Hypothalamic-pituitary-thyroid axis

Conceptual v1.0 · `thyroid` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

TSH = TRH / (1 + T²)

- Señal tiroidea T (u. rel.), de 0 a 3, inicio 1, paso 0,05
- Estímulo de TRH (u. rel.), de 0 a 3, inicio 2, paso 0,05

Señal de TSH inicial = 1 u. rel.. La TRH favorece secreción de TSH. El aumento de hormona tiroidea reduce esa señal. Relación estática normalizada con retroalimentación negativa. No estima valores séricos.

### Eje suprarrenal · Adrenal axis

Conceptual v1.0 · `stress` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

ΔC = A (1 − exp(−t / 10)) exp(−t / 60)

- Tiempo (min), de 0 a 240, inicio 30, paso 1
- Pulso de ACTH (u. rel.), de 0 a 4, inicio 2, paso 0,05

Cambio de cortisol inicial = 1,15267 u. rel.. La CRH estimula ACTH y esta estimula cortisol. Se representa una respuesta transitoria a un pulso con dos tiempos sintéticos en minutos. La caída resume retirada del estímulo y depuración.

### Calcio y paratiroides · Calcium and parathyroid hormone

Conceptual v1.0 · `calcium` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

PTH = 1 / (1 + (Ca / K)⁶)

- Calcio ionizado (mmol/L), de 0,8 a 1,6, inicio 1,2, paso 0,01
- Punto medio K (mmol/L), de 1 a 1,4, inicio 1,2, paso 0,01

Respuesta de PTH inicial = 0,5 u. rel.. Un aumento de calcio activa el receptor sensible al calcio y disminuye la secreción de PTH. Curva de respuesta normalizada sin remodelado óseo ni calcitriol.

## Hematológico

### Contenido arterial de O₂ · Arterial oxygen content

Analítico v1.0 · `cao` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

CaO₂ = 1,34 Hb S/100 + 0,003 PaO₂

- Hemoglobina (g/dL), de 5 a 20, inicio 15, paso 0,1
- Saturación (%), de 50 a 100, inicio 98, paso 1
- PO₂ (mmHg), de 0 a 110, inicio 95, paso 1

Contenido de O₂ inicial = 19,983 mL/dL. Se suma el O₂ ligado y el disuelto. Con saturación conservada puede haber poco contenido si baja Hb. Entradas independientes, sin dishemoglobinas.

### Hematocrito · Hematocrit

Analítico v1.0 · `hct` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

Hct = 100 V eritrocitos / V total

- Volumen eritrocitario (mL), de 1 a 4, inicio 2,2, paso 0,1
- Volumen de muestra (mL), de 4 a 8, inicio 5, paso 0,1

Fracción celular inicial = 44 %. Muestra ideal de sangre centrifugada, sin plasma atrapado. Es una fracción de volumen, no un recuento celular.

### Hematocrito y viscosidad · Blood viscosity

Conceptual v1.0 · `visc` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

ηr = (1 − H)⁻²

- Hematocrito (fracción), de 0,1 a 0,6, inicio 0,45, paso 0,01

Viscosidad relativa inicial = 3,30579 u. rel.. Al aumentar la fracción de células crece la resistencia al movimiento. Curva conceptual sin agregación ni deformación celular y sin dependencia de la velocidad de cizalla.

### Producción eritrocitaria · Red blood cell production

Conceptual v1.0 · `epo` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

M = 100 + A (1 − exp(−t / τ))

- Tiempo (días), de 0 a 120, inicio 30, paso 1
- Cambio sostenido de producción (%), de -30 a 30, inicio 15, paso 1
- Constante de renovación (días), de 50 a 150, inicio 100, paso 1

Masa relativa inicial = 103,88773 %. Una señal sostenida de eritropoyetina favorece la eritropoyesis. Compartimento con retirada proporcional y cambio de producción instantáneo. Sin retardo de maduración ni limitación de hierro.

## Reproductivo

### Ciclo ovárico · Ovarian cycle

Conceptual v1.0 · `ov` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

P = A exp(−((día − 21)/4)²)

- Día (día), de 1 a 28, inicio 21, paso 1
- Amplitud (u. rel.), de 0,1 a 2, inicio 1, paso 0,1

Señal de progesterona inicial = 1 u. rel.. Esquema de un ciclo ideal de 28 días. El cuerpo lúteo secreta progesterona tras la ovulación. No estima fertilidad ni predice fechas.

### Intercambio placentario · Placental exchange

Conceptual v1.0 · `plac` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

J = D (Cm − Cf)

- Concentración materna (u. rel.), de 0 a 10, inicio 6, paso 1
- Concentración fetal (u. rel.), de 0 a 10, inicio 4, paso 1
- Conductancia relativa (u. rel.), de 0 a 3, inicio 1, paso 0,1

Flujo neto inicial = 2 u. rel.. Soluto pasivo ideal. El signo positivo indica transferencia hacia el feto. No considera transporte activo ni mezcla de sangres.

### Señal ovulatoria · Ovulatory signal

Conceptual v1.0 · `lh` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

LH = 1 + A exp(−((día − d)/1,2)²)

- Día (día), de 1 a 28, inicio 14, paso 1
- Centro del pico d (día), de 11 a 17, inicio 14, paso 1
- Amplitud (u. rel.), de 1 a 8, inicio 5, paso 1

Actividad relativa de LH inicial = 6 u. rel.. Con estradiol alto sostenido, la respuesta hipofisaria puede pasar a retroalimentación positiva. El pico de LH favorece ovulación. Centro arbitrario, sin utilidad para estimar fertilidad.

## Inmunológico

### Memoria inmunitaria · Immunological memory

Conceptual v1.0 · `immune` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

R = A (1 − exp(−máx(0,t − L)/3))

- Tiempo (días), de 0 a 21, inicio 7, paso 0,1
- Latencia L (días), de 1 a 7, inicio 5, paso 1
- Amplitud A (u. rel.), de 1 a 3, inicio 1, paso 0,1

Respuesta adaptativa inicial = 0,48658 u. rel.. Curva conceptual con retraso. Acortar la latencia y aumentar la amplitud ilustra la memoria. No representa títulos, protección ni infección real.

## Metabolismo

### Consumo de oxígeno · Oxygen consumption

Analítico v1.0 · `vo` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

VO₂ = 10 GC (CaO₂ − CvO₂)

- Gasto cardíaco (L/min), de 2 a 20, inicio 5, paso 0,1
- Diferencia arteriovenosa (mL/dL), de 1 a 15, inicio 5, paso 0,1

VO₂ inicial = 250 mL/min. Principio de Fick en estado estable. Cada litro contiene diez decilitros. El consumo puede aumentar con el flujo o con la extracción.

### Cociente respiratorio · Respiratory quotient

Analítico v1.0 · `rq` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

RQ = VCO₂ / VO₂

- Producción de CO₂ (mL/min), de 150 a 400, inicio 200, paso 1
- Consumo de O₂ (mL/min), de 200 a 500, inicio 250, paso 1

Cociente inicial = 0,8 L/L. Gases referidos a las mismas condiciones. La oxidación de glucosa da 1. El intercambio pulmonar durante transitorios puede diferir del cociente metabólico.

### Producción de ATP · ATP production

Conceptual v1.0 · `atp` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

ATP = 2 G + 2,5 NADH + 1,5 FADH₂

- NADH mitocondrial (mmol), de 0 a 12, inicio 8, paso 1
- FADH₂ (mmol), de 0 a 4, inicio 2, paso 1
- Glucosa en glucólisis (mmol), de 0 a 2, inicio 1, paso 0,1

ATP equivalente inicial = 25 mmol. Se suman el ATP neto glucolítico y equivalentes aproximados de oxidación de coenzimas en la mitocondria. Entradas independientes, sin GTP ni lanzaderas. No representa el rendimiento total por glucosa.

## Termorregulación

### Balance térmico · Heat balance

Analítico v1.0 · `heat` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

Q = (M − W − pérdidas) t × 0,06

- Tiempo (min), de 0 a 60, inicio 10, paso 0,1
- Potencia metabólica (W), de 100 a 600, inicio 300, paso 1
- Trabajo externo (W), de 0 a 100, inicio 60, paso 1
- Pérdidas netas (W), de 0 a 500, inicio 200, paso 1

Calor acumulado inicial = 24 kJ. Balance energético a potencia constante. 1 W es 1 J/s. La evaporación puede limitar el almacenamiento. No se convierte en temperatura central.

## Integrada

### Entrega sistémica de oxígeno · Systemic oxygen delivery

Analítico v1.0 · `delivery` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

DO₂ = 10 GC CaO₂

- Gasto cardíaco (L/min), de 2 a 20, inicio 5, paso 0,1
- Contenido arterial (mL/dL), de 5 a 22, inicio 20, paso 0,1

Entrega de O₂ inicial = 1000 mL/min. El corazón transporta el oxígeno cargado en el pulmón. Entrega es el flujo disponible para tejidos y no el consumo. Supone contenido homogéneo.

## Sensorial

### Adaptación sensorial · Sensory adaptation

Conceptual v1.0 · `adapt` · [Fuente de contexto](https://openstax.org/details/books/anatomy-and-physiology-2e "OpenStax · Anatomy and Physiology 2e")

f = f₀ + A exp(−t/τ)

- Tiempo (s), de 0 a 10, inicio 2, paso 0,1
- Respuesta inicial adicional (Hz), de 0 a 100, inicio 70, paso 1
- Descarga sostenida (Hz), de 0 a 30, inicio 10, paso 1
- Constante (s), de 0,2 a 5, inicio 1, paso 0,1

Frecuencia de descarga inicial = 19,47347 Hz. Receptor hipotético ante un escalón mantenido. La descarga cae aunque el estímulo siga presente. No todos los receptores se adaptan igual.
