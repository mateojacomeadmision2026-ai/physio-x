import {find} from '../science/models'
import type { Question } from './content'
type Exercise=[string,string,string,string,string,string?,number?]
const items:Exercise[]=[
['wind','¿Qué porcentaje de la presión inicial persiste a los 1,65 s?','Cerca del 37 %','Se cumple t = RC. La función exponencial toma el valor 1/e y todavía hay flujo sin nueva eyección.','Cerca del 63 %','Cerca del 5 %'],
['r','Si se pasa de 1 a 0,5 mm de radio, ¿cómo varía la resistencia?','Se multiplica por 16','El radio figura a la cuarta potencia en el denominador. El efecto es muy desigual en los dos extremos de la curva.','Se duplica','Se divide por 16'],
['hill','¿Qué intervalo presenta una mayor caída de saturación al perder 20 mmHg de PO₂?','De 40 a 20','La pendiente es más pronunciada alrededor de P₅₀. La meseta amortigua cambios de presión alta.','De 100 a 80','De 90 a 70'],
['spiro','La curva se aplana al final. ¿Qué cantidad se aproxima a cero?','Flujo espiratorio','El flujo es la pendiente del volumen espirado en el tiempo. El volumen acumulado se aproxima a la capacidad vital.','Volumen ya espirado','Capacidad vital'],
['nernst','Con las escalas mostradas, ¿en qué tramo es mayor la pendiente?','1 a 3 mmol/L','El logaritmo responde a cambios relativos. Triplicar una concentración produce mayor cambio que pasar de 15 a 17.','15 a 17 mmol/L','La pendiente es uniforme'],
['osmo','¿Dónde es igual el volumen final al inicial?','A 300 mOsm/L','El agua deja de tener un flujo neto cuando se igualan las osmolaridades efectivas.','A 150 mOsm/L','A 450 mOsm/L'],
['ph','¿Qué valor cambia en sentido opuesto al pH a bicarbonato fijo?','Presión de CO₂','El CO₂ disuelto figura en el denominador de la relación tampón.','Concentración de bicarbonato','Solubilidad del CO₂ en esta gráfica'],
['sum','Si aumenta mucho el intervalo entre pulsos, ¿qué valor límite predice el modelo?','5 mV','La señal anterior decae. En el límite solo queda la amplitud propia del segundo pulso.','0 mV','10 mV'],
['tension','¿Qué ocurre al aumentar la longitud por encima de 2,2 µm?','Disminuye la tensión activa','Se reduce el solapamiento aprovechable. La curva representa tensión activa y no suma tensión elástica.','Aumenta la tensión activa','No cambia el solapamiento'],
['enzyme','Cuando se duplica S desde Km hasta 2 Km, ¿qué fracción de Vmax se alcanza?','Dos tercios','Al sustituir S = 2 Km se obtiene 2 Km / (3 Km). La respuesta es saturable.','Un medio','Uno'],
['circ','¿A qué hora aparece el valle de la señal?','20 h','Un coseno con período diario invierte su extremo a las 12 horas del pico.','14 h','0 h'],
['ov','¿Qué interpretación corresponde al máximo de la señal?','Actividad del cuerpo lúteo','El máximo simulado sigue a la ovulación y corresponde a progesterona en fase lútea.','Inicio de la menstruación','Pico preovulatorio de LH'],
['immune','¿Qué rasgo permite distinguir una respuesta con latencia?','Un tramo inicial sin señal','En el modelo la respuesta empieza tras cinco días y se aproxima después a una meseta.','Una señal máxima desde el inicio','Una caída exponencial desde el día cero'],
['heat','¿Qué representa la pendiente del calor acumulado?','Potencia neta almacenada','Una cantidad de energía por tiempo es potencia. La pendiente de 2,4 kJ/min equivale a 40 W.','Temperatura media','Energía total al final'],
['adapt','¿Qué permanece tras decaer la parte transitoria?','Actividad tónica','La señal se aproxima a la frecuencia basal sostenida de 10 Hz.','Solo ruido','Una señal que crece sin límite']
]
const visual:Exercise[]=[
['fe','¿Qué cavidad de este órgano origina la aorta?','Ventrículo izquierdo','La sangre sale por la válvula aórtica tras aumentar la presión del ventrículo izquierdo.','Aurícula izquierda','Ventrículo derecho',0],
['va','¿Qué estructura terminal de este sistema contiene neumocitos de tipo II?','Alvéolo','Estas células producen surfactante, que disminuye la tensión superficial.','Tráquea','Pleura parietal',1],
['axon','¿Qué estructura posterior e inferior de este conjunto coordina la precisión motora?','Cerebelo','Integra información sensorial y motora para ajustar el movimiento.','Lóbulo frontal','Hipotálamo',2],
['gfr','¿Dónde se localizan los corpúsculos que inician la filtración en este órgano?','Corteza','Los glomérulos están en la corteza renal. Las asas pueden penetrar en la médula.','Papila','Pelvis',3]
]
const reasoning:Exercise[]=[
['ecg','La onda T representa directamente la eyección de sangre.','Falso','Representa repolarización ventricular. La actividad mecánica se estudia con presión y volumen.','Verdadero'],
['ve','Durante la inspiración tranquila el diafragma se acorta y desciende.','Verdadero','Al aumentar el volumen torácico, cambia la presión pleural y el aire entra.','Falso'],
['pump','La bomba Na⁺/K⁺ es eléctricamente neutra.','Falso','Salen tres cargas positivas y entran dos por ATP.','Verdadero'],
['water','¿Qué cambio facilita conservar agua en el conducto colector?','Inserción apical de acuaporina 2','La ADH aumenta la permeabilidad al agua a través de receptores V2 y señalización por AMPc.','Pérdida del gradiente medular','Retirada de acuaporinas'],
['syn','Alcanzar el potencial de inversión obliga a cerrar el canal.','Falso','Puede existir conductancia aunque la fuerza impulsora neta sea cero.','Verdadero'],
['force','¿Qué evento permite separar la cabeza de miosina de la actina?','Unión de ATP','La unión reduce la afinidad por actina. La hidrólisis posterior prepara la cabeza para otro ciclo.','Unión de calcio a la troponina','Liberación de fosfato'],
['acid','¿Qué pareja ayuda a neutralizar el quimo ácido?','Secretina y bicarbonato pancreático','La llegada de ácido estimula la liberación de secretina duodenal, que favorece secreción de bicarbonato.','Gastrina y ácido gástrico','Pepsina y bilis como proteasa'],
['gluc','¿Qué cambio favorece mantener glucosa plasmática entre comidas?','Glucagón y glucogenólisis hepática','La movilización de glucógeno hepático aporta glucosa a la circulación.','Insulina y síntesis de glucógeno','Captación muscular por insulina'],
['cao','¿Qué paso estabiliza el tapón plaquetario?','Formación de fibrina','La trombina escinde fibrinógeno y la fibrina forma una red. La plasmina participa en su eliminación.','Degradación por plasmina','Síntesis de eritropoyetina'],
['plac','Las sangres materna y fetal deben mezclarse para intercambiar O₂.','Falso','El oxígeno atraviesa la barrera placentaria según gradientes de presión parcial.','Verdadero'],
['immune','¿Qué descendientes de los linfocitos B secretan grandes cantidades de anticuerpo?','Células plasmáticas','Los linfocitos B activados pueden diferenciarse en células plasmáticas o de memoria.','Neutrófilos','Macrófagos'],
['rq','El O₂ se consume directamente en la glucólisis.','Falso','En respiración aerobia acepta electrones al final de la cadena de transporte.','Verdadero'],
['heat','Ante el frío, ¿qué respuesta reduce el transporte de calor a la piel?','Vasoconstricción cutánea','Disminuye la perfusión superficial y se limita la transferencia desde el núcleo.','Vasodilatación cutánea','Sudoración'],
['delivery','¿Qué señal compensa de forma rápida la menor presión al ponerse de pie?','Aumento de la actividad simpática','Menor estiramiento arterial reduce descarga aferente de barorreceptores y favorece la salida simpática.','Mayor descarga de barorreceptores','Aumento del tono vagal cardíaco'],
['adapt','¿Cuál es el estímulo más directamente asociado con los canales semicirculares?','Aceleración angular','La inercia de la endolinfa desvía la cúpula al cambiar el movimiento de rotación.','Presión luminosa','Concentración de sodio plasmático']
]
export const applied:Question[]=[...items,...visual,...reasoning].map(([lesson,question,correct,why,b,c,image],i)=>{
const graph=i<items.length
return {id:(graph?'graph':image===undefined?'reason':'image')+lesson,sys:find(lesson).system,lesson,question,correct,why,b,c,image,graph}
})
