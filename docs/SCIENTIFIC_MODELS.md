# Métodos y alcance

Propósito exclusivamente docente. No introducir datos de pacientes. Los valores predeterminados son ejemplos sintéticos y no intervalos de referencia. Los colores y las amplitudes de las ilustraciones no tienen valor diagnóstico.

[Registro reproducible de 71 prácticas](REGISTRY.md) · [Bibliografía y límites de evidencia](REFERENCES.md) · [Pruebas](TESTING.md)

## Cómo leer el registro

Cada ficha corresponde a un modelo en `src/science/models.ts`, con identificador estable, versión, salida, tipo, parámetros en el orden de la función, límites, unidades y condiciones iniciales. Un modelo analítico aplica una identidad, balance o aproximación algebraica con supuestos. Un modelo dinámico describe evolución temporal por solución explícita o integración. Un modelo conceptual muestra una relación cualitativa mediante coeficientes ilustrativos. Ningún coeficiente ilustrativo ha sido ajustado a sujetos reales. Los intervalos limitan entradas independientes. Las combinaciones extremas no describen necesariamente estados realizables.

Al seleccionar una variable se calculan hasta 321 puntos entre sus límites, fijando las demás. La malla puede interpolar entre posiciones del deslizador. El resultado puntual se calcula con el valor elegido, sin interpolar. Las comparaciones conservan el eje y las unidades. Una curva idéntica se superpone a la otra si solo cambia la posición del punto en el mismo barrido.

## Comprobaciones dimensionales

- Gasto cardíaco, 75 latidos/min × 70 mL/latido = 5250 mL/min = 5,25 L/min.
- Ventilación alveolar, 12 ciclos/min × (500 − 150) mL/ciclo = 4,2 L/min.
- Aclaramiento, 125 mg/dL × 1 mL/min / (1 mg/dL) = 125 mL/min. El marcador debe filtrarse sin transporte tubular para representar TFG.
- Para Poiseuille se convierten mm a m, cm a m y mPa·s a Pa·s. La resistencia en Pa·s/m³ se divide por 133,322 y 60 000 para obtener mmHg·min/L. La prueba inversa exige que R × Q dé ΔP en las mismas unidades.
- En Nernst y GHK se usa R = 8,314462618 J/(mol·K) y F = 96485,33212 C/mol. Los logaritmos naturales se aplican a cocientes adimensionales. El potencial es interior menos exterior. Para calcular trabajo de transporte se usa destino menos origen. El pH usa logaritmo decimal.
- Windkessel durante el vaciado sin aporte resuelve dΔP/dt = −ΔP/(RC). Con R en mmHg·s/mL y C en mL/mmHg, τ está en segundos. El modelo de absorción también usa solución exacta.

## Tiempo y corazón

El ECG usa campanas gaussianas A exp(−((fase − μ)/w)²). Parámetros (A en mV, μ y w en fracción de ciclo) para P, Q, R, S y T respectivamente

| Onda | A | μ | w |
|---|---:|---:|---:|
| P | 0.12 | .18 | .035 |
| Q | −.15 | .36 | .012 |
| R | 1 | .39 | .014 |
| S | −.26 | .42 | .013 |
| T | .28 | .68 | .065 |

Es una señal didáctica original. No se deriva de corrientes miocárdicas. Las tres minicurvas del inicio son ilustrativas de morfología en reposo, sin eje temporal compartido. Usan este ECG, un coseno respiratorio y dos campanas de pulso. Los valores numéricos provienen del estado inicial del motor.

El bucle ventricular usa rampas r(a,b) = (1 − cos(π × limitar((fase − a)/(b − a),0,1)))/2. La contracción isovolumétrica ocupa [0,0.08), la eyección [0.08,0.42), la relajación a volumen constante [0.42,0.53) y el llenado sigue hasta 0.95, con pausa final. P = 6 + 74(r(0,.08) − r(.42,.53)) + 40 sen(πr(.08,.42)). V = VTD − (VTD − VTS)(r(.08,.42) − r(.53,.95)). La gráfica y la animación en cámara lenta comparten fase. Los tamaños ventriculares esquemáticos siguen la raíz cúbica de V/120. La presión se prescribe de forma independiente de la carga. El bucle y el ECG tienen orígenes de fase diferentes y se estudian por separado.

## Hodgkin-Huxley 1.0

Ver [implementación](../src/science/hh.ts) y publicación original. Axón de calamar a 6,3 °C, voltaje moderno interior relativo al exterior, en mV, tiempo en ms, conductancia en mS/cm². Capacitancia de 1 µF/cm². Estímulo uniforme de 0 a 30 µA/cm² aplicado en [5,30) ms, ejemplo 10. Intervalo total 40 ms. V inicial −65, m = 0,05293, h = 0,59612, n = 0,31768.

```text
C dV/dt = I − 120 m³ h (V − 50) − 36 n⁴ (V + 77) − 0.3 (V + 54.387)
dx/dt = αx (1 − x) − βx x
q(z) = z / (1 − exp(−z/10)), q(0) = 10
αm = .1 q(V+40)          βm = 4 exp(−(V+65)/18)
αh = .07 exp(−(V+65)/20) βh = 1 / (1+exp(−(V+35)/10))
αn = .01 q(V+55)         βn = .125 exp(−(V+65)/80)
```

Euler explícito simultáneo, paso de 0,01 ms en un worker, salida cada 0,05 ms. Se usa expm1 y el límite en las singularidades removibles. Se rechaza un potencial no finito o |V| > 150. La comparación de picos con paso 0,005 ms comprueba sensibilidad numérica, sin demostrar convergencia global para todos los estímulos.

## Organismo en vivo 1.1

[Motor y escenarios](../src/science/live.ts). Modelo conceptual determinista de respuestas medias. Once entradas relativas de 0 a 1, en orden esfuerzo e, estrés s, déficit de volumen v, hipoventilación h, altitud a, calor w, frío f, postura o, pérdida de contractilidad d, reducción de filtración k y aporte de glucosa i. Cada segundo se guardan las entradas aplicadas y se realizan cuatro pasos. Para cada variable se aplica x ← x + (objetivo − x) (1 − exp(−Δt/τ)) con objetivos congelados durante Δt = 0,25 s. Se actualiza primero la señal refleja B. La tabla indica las reglas diseñadas para esta actividad, sin valor predictivo.

| Variable | Inicial | Objetivo | τ (s) |
|---|---:|---|---:|
| B | 0 | limitar((93 + 18e − PAM)/28, −1, 1) | 3 |
| FC (lpm) | 72 | 72 + 90e + 22s + 16B + 11a + 10w | 5 |
| VS (mL) | 75 | (75 + 26e − 22v − 14o)(1 − .35d) | 2 |
| R (mmHg·min/L) | 16.5 | 16.5(1 + .23B + .12s − .12w + .18f)/(1 + 1.45e) | 6 |
| FR (rpm) | 12 | (12 + 19e + 3s + 5a)(1 − .36h) | 7 |
| VT (mL) | 500 | 500 + 710e | 7 |
| VO₂ (mL/min) | 250 | 250 + 1750e + 60f | 10 |
| PACO₂ (mmHg) | 40 | .863 × .8 × VO₂ / VA | 18 |
| Presión barométrica (mmHg) | 760 | 760 − 260a | 3 |
| Temperatura (°C) | 37 | 37 + 1.1e + .6w − .5f | 240 |
| Kf (mL/min/mmHg) | 12.5 | 12.5(1 − k) | 30 |
| Glucosa G (rel.) | 1 | 1 + i + .25(H − I) | 240 |
| Insulina I (rel.) | 1 | 1 + 1.2(G − 1) | 90 |
| Glucagón H (rel.) | 1 | 1 − .6(G − 1) | 120 |

GC = FC × VS / 1000, PAM = GC × R + 4, VA = FR × (VT − 150) / 1000. La presión alveolar de O₂ se aproxima por máx(0, 0.21(Pbar − 47) − PACO₂/0.8) y se transforma con Hill usando P₅₀ = 26,6 y n = 2,7. Se omite el gradiente alveoloarterial. El pH aproxima PCO₂ arterial por la alveolar y fija el bicarbonato en 24 mmol/L. La temperatura no es un modelo de conservación de calor.

La prueba renal aislada calcula TFG = 10 Kf con presión neta fija. El bucle de glucosa es una perturbación sostenida independiente. Estos dos subsistemas no modifican la circulación. No se simulan electrolitos en tiempo real, adaptación crónica ni regulación renal del volumen. El motor limita cada ensayo a 1800 s. Las curvas combinadas solo muestran las consecuencias de estas reglas. La reproducción recalcula desde reposo con las entradas guardadas por segundo. Los escenarios originales de ocho entradas se leen completando con ceros las tres entradas nuevas.
