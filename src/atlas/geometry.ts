import * as T from 'three'
import {cycle} from '../science/core'
export const atlas=['Organismo','Corazón','Pulmones','Cerebro','Neurona','Sinapsis','Riñones','Nefrona','Tubo digestivo','Glándulas','Membrana celular','Mitocondria','Sarcómero','Alvéolo','Eritrocito','Vaso sanguíneo']
type V=[number,number,number]
export type Part={name:string,note:string,system:number,color:string,mesh:T.Mesh,points:V[],radius:V,move?:(phase:number)=>void}
const red='#fa566c',pink='#ed90ad',blue='#4289e8',cyan='#4edbf5',violet='#be87fe',amber='#ffae52',mint='#3ce4b1'
export function build(name:string,detail=24,ed=120,es=50,tidal=500){
const parts:Part[]=[]
function shape(label:string,note:string,system:number,color:string,points:V[],r:V,custom?:T.BufferGeometry){
const vectors=points.map(p=>new T.Vector3(...p))
const geometry=custom??(points.length===1?new T.SphereGeometry(1,detail,detail/2):new T.TubeGeometry(new T.CatmullRomCurve3(vectors),Math.max(12,points.length*5),r[0],10,false))
const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.42,metalness:.14,side:T.DoubleSide}))
if(points.length===1){mesh.position.copy(vectors[0]);mesh.scale.set(...r)}
const part:Part={mesh,name:label,note,system,color,points,radius:r};parts.push(part);return part
}
const ball=(label:string,note:string,s:number,c:string,pt:V,r:V)=>shape(label,note,s,c,[pt],r)
const tube=(label:string,note:string,s:number,c:string,w:number,...a:V[])=>shape(label,note,s,c,a,[w,w,w])
function pulse(p:Part,amount:number,fn:(t:number)=>number){p.move=t=>p.mesh.scale.set(...p.radius).multiplyScalar(1+amount*fn(t))}
function particle(label:string,note:string,s:number,color:string,path:V[],offset=0){
const curve=new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a)))
const b=ball(label,note,s,color,path[0],[.07,.07,.07])
b.move=t=>b.mesh.position.copy(curve.getPoint((t+offset)%1))
}
function brain(x=0,y=0,k=1){
for(const side of [-1,1]){
ball('Hemisferios','Integran información sensorial y motora.',4,violet,[x+side*k*.52,y,0],[k*.57,k*.83,k*.86])
for(let j=-2;j<3;j++){
const a=j*.27
tube('Corteza','Las circunvoluciones amplían la superficie cortical.',4,'#d6a6e9',.11*k,[x+.14*side*k,y+a*k,.6*k],[x+side*.5*k,y+(a+.09)*k,(.86-a*a)*k],[x+side*.87*k,y+a*k,(.53-a*a)*k])
}}
ball('Tronco encefálico','Participa en el control de la respiración.',4,blue,[x,y-.88*k,-.18*k],[.23*k,.44*k,.25*k])
}
function lungs(y=0,k=1){
for(const i of [-1,1]){
const b=ball(i<0?'Pulmón derecho':'Pulmón izquierdo','Los alvéolos intercambian gases con capilares.',1,blue,[i*.69*k,y-.13*k,0],[.52*k,.97*k,.55*k]);b.mesh.rotation.z=i*.19
pulse(b,.08*tidal/500,t=>-.5*Math.cos(2*Math.PI*t))
for(let j=-1;j<=1;j++)tube('Bronquios','Distribuyen el aire hacia las unidades respiratorias.',1,cyan,.055*k,[0,y+.55*k,.4*k],[i*.5*k,y+.24*k,.51*k],[i*(.71+j*.21)*k,y-.43*k,.56*k])
}
tube('Tráquea','Conduce el aire. Su luz se mantiene por cartílago.',1,cyan,.12*k,[0,y+.5*k,.4*k],[0,y+1.5*k,.25*k])
}
function kidneys(y=0,k=1){
for(const i of [-1,1]){
const a=ball('Corteza renal','Alberga los glomérulos y los túbulos contorneados.',3,red,[i*.75*k,y,0],[.55*k,.84*k,.47*k])
a.mesh.rotation.z=i*.2
ball('Médula','El gradiente de solutos permite concentrar orina.',3,amber,[i*.7*k,y,.27*k],[.38*k,.62*k,.28*k])
tube('Uréteres','Transportan orina hacia la vejiga.',3,'#ffd27b',.07*k,[i*.65*k,y,.53*k],[i*.32*k,y-.24*k,.55*k],[i*.27*k,y-1.25*k,0])
}}
function gut(y=0,k=1){
const pt=(a:number,b:number,z=0):V=>[a*k,y+b*k,z*k]
ball('Boca','Masticación y amilasa salival.',6,pink,pt(0,1.48),[.17*k,.11*k,.14*k])
tube('Esófago','El peristaltismo propulsa el bolo.',6,pink,.1*k,pt(0,1.42),pt(.05,.87),pt(.41,.59))
ball('Hígado','Produce bilis y procesa nutrientes de la vena porta.',6,'#b14c61',pt(-.47,.54),[.62*k,.37*k,.48*k])
tube('Estómago','El ácido favorece la digestión de proteínas.',6,pink,.28*k,pt(.43,.61),pt(.56,.27),pt(.24,.04),pt(-.13,.04))
ball('Páncreas','Libera enzimas y bicarbonato al duodeno.',6,amber,pt(.12,-.11,.24),[.51*k,.13*k,.17*k])
tube('Intestino delgado','Principal superficie de absorción.',6,amber,.09*k,...Array.from({length:29},(_,i)=>pt(.53*Math.sin(i*.6),-.4-i*.03,.13)))
tube('Intestino grueso','Recupera agua y electrolitos.',6,pink,.135*k,pt(-.87,-1.28),pt(-.87,-.35),pt(-.48,-.24),pt(.86,-.35),pt(.86,-1.2),pt(0,-1.43),pt(0,-1.65))
}
switch(name){
case 'Organismo':{
ball('Cabeza','Contiene el encéfalo y órganos sensoriales.',4,'#40709b',[0,1.31,-.12],[.266,.34,.18])
ball('Tronco','Conecta los sistemas torácicos y abdominales.',13,'#255480',[0,.33,-.23],[.51,.82,.23])
for(const i of [-1,1]){
tube('Músculos','Transforman energía química en tensión y movimiento.',5,'#447fa8',.105,[i*.37,.84,-.08],[i*.61,.78,0],[i*.69,.25,.04],[i*.82,-.31,.14])
tube('Piernas','El músculo activo incrementa la extracción de oxígeno.',5,'#386e9a',.143,[i*.24,-.2,-.12],[i*.23,-.91,-.1],[i*.24,-1.65,-.11])
tube('Nervios','Conducen señales motoras y sensoriales.',4,amber,.019,[0,1,.08],[i*.57,.74,.13],[i*.8,-.27,.25])
tube('Arterias','Distribuyen el gasto cardíaco.',0,red,.025,[0,.41,.26],[0,-.25,.26],[i*.23,-.62,.07],[i*.25,-1.61,.05])
}
brain(0,1.39,.2);lungs(.62,.32);kidneys(.02,.31);gut(.02,.29)
ball('Tiroides','Sus hormonas regulan el metabolismo.',7,mint,[0,.95,.18],[.105,.05,.07])
const heart=ball('Corazón','Impulsa sangre a dos circuitos en serie.',0,red,[.09,.49,.28],[.135,.178,.115]);pulse(heart,.15,t=>cycle(t,1,0).v-1)
break}
case 'Corazón':
for(const i of [-1,1]){
const side=i<0?'derech':'izquierd'
ball('Aurícula '+side+'a',i<0?'Recibe retorno venoso sistémico.':'Recibe sangre de las venas pulmonares.',0,i<0?blue:pink,[i*.49,.52,-.05],[.52,.51,.52])
const b=ball('Ventrículo '+side+'o',i<0?'Bombea hacia la arteria pulmonar.':'Genera la presión sistémica.',0,i<0?'#9177bd':red,[i*.42,-.36,.1],[.57,i<0?.75:.94,.61])
b.mesh.rotation.z=.23;pulse(b,1,t=>Math.cbrt(cycle(t,ed,es).v/120)-1)
tube(i===1?'Aorta':'Tronco pulmonar',i===1?'Amortigua la eyección con su elasticidad.':'Lleva sangre hacia el pulmón.',0,i===1?red:blue,.17,[i*.22,.15,.36],[i*.12,1.04,.38],[i*.54,1.31,.17],[i*.83,.95,-.4])
const semilunar=ball(i===1?'Aórtica':'Pulmonar','Válvula de salida abierta en eyección.',0,amber,[i*.16,.79,.56],[.14,.04,.05])
semilunar.move=t=>{semilunar.mesh.rotation.z=t>=.08&&t<.42?i*1.25:0}
const valve=ball(i===1?'Mitral':'Tricúspide','Válvula de entrada abierta en el llenado.',0,cyan,[i*.46,.15,.61],[.26,.065,.065])
valve.move=t=>{valve.mesh.rotation.z=t>.53?i*1.25:0}
}break
case 'Pulmones':lungs();break
case 'Riñones':kidneys();break
case 'Cerebro':brain();break
case 'Tubo digestivo':gut();break
case 'Neurona':{
ball('Soma','Integra señales de las dendritas.',4,violet,[-1,0,0],[.41,.37,.34])
for(let i=-2;i<=2;i++)tube('Dendritas','Reciben entradas de otras células.',4,violet,.045,[-1,0,0],[-1.4,i*.32,.2],[-1.65,i*.51,0])
const path:V[]=[[-.75,0,0],[0,.08,0],[1.25,-.06,0]]
tube('Axón','Conduce el potencial de acción.',4,cyan,.055,...path)
for(let j=0;j<4;j++)ball('Mielina','Favorece la conducción saltatoria.',4,blue,[-.44+j*.45,.065,0],[.18,.115,.115])
particle('Impulso','La despolarización se propaga.',4,amber,path.map(([x,y])=>[x,y,.13]))
for(const i of [-1,0,1])tube('Terminal','Libera neurotransmisores.',4,violet,.055,[1.25,-.06,0],[1.56,i*.36,0])
break}
case 'Sinapsis':
ball('Terminal','La entrada de calcio facilita exocitosis.',4,violet,[0,.85,0],[.91,.62,.62])
ball('Membrana postsináptica','Los receptores cambian la respuesta eléctrica.',4,blue,[0,-.69,0],[1.22,.32,.78])
for(let i=-2;i<=2;i++)particle('Neurotransmisor','Difunde a través de la hendidura.',4,amber,[[.25*i,.49,.35],[.28*i,-.38,.26]],(i+2)/6)
break
case 'Nefrona':{
const blood:V[]=[[-1.65,1.2,0],[-.85,.95,.22],[-.67,1.23,.15],[-1,1.31,.3],[-.6,.95,.21],[-.57,1.42,0]]
tube('Glomérulo','Filtra plasma por diferencia de presiones.',3,red,.09,...blood)
particle('Sangre','El plasma y las células entran por la arteriola aferente.',3,pink,blood)
const path:V[]=[[-.9,.9,0],[-1.22,.5,.06],[-.62,.65,0],[-.34,.23,0],[-.35,-1.2,0],[.14,-1.2,0],[.2,.6,0],[.54,1.18,0],[.88,.82,0],[.7,.51,.2],[1.24,.56,0],[1.24,-1.5,0]]
;[['Proximal','Reabsorbe nutrientes y gran parte del sodio.',amber,0,4],['Asa descendente','Alta permeabilidad al agua.',blue,3,6],['Asa ascendente','Sale sal sin acompañamiento de agua.',cyan,5,7],['Distal','Ajusta electrolitos.',mint,6,11],['Colector','La ADH aumenta la permeabilidad al agua.',violet,10,12]].forEach(([l,n,c,i,j])=>tube(String(l),String(n),3,String(c),.094,...path.slice(+i,+j)))
particle('Filtrado','El contenido tubular cambia en cada tramo.',3,'#ffffff',path.map(([x,y])=>[x,y,.13]))
break}
case 'Glándulas':
for(const [l,n,x,y] of [['Hipófisis','Regula otras glándulas mediante hormonas tróficas.',0,1.4],['Tiroides','Sintetiza T₃ y T₄.',0,.82],['Suprarrenales','La corteza produce cortisol.',-.58,0],['Suprarrenales','La médula libera catecolaminas.',.58,0],['Páncreas','Los islotes secretan insulina y glucagón.',0,-.39],['Gónadas','Producen esteroides sexuales.',0,-1.22]] as const)ball(l,n,7,y<0?amber:mint,[x,y,0],[l==='Páncreas'?.6:.24,.16,.2])
break
case 'Membrana celular':
for(const j of [-1,1])for(let i=-5;i<=5;i++)if(i){
ball('Cabeza polar','Contacta con el agua.',2,cyan,[i*.29,j*.51,0],[.14,.14,.14])
tube('Colas lipídicas','El núcleo hidrófobo dificulta el paso de iones.',2,blue,.056,[i*.29,j*.47,0],[i*.29,j*.06,0])}
for(const i of [-1,1])ball('Canal','El poro selectivo permite difusión facilitada.',2,violet,[i*.18,0,.22],[.104,.81,.29])
particle('Ion','Flujo ilustrativo a favor del gradiente.',2,amber,[[0,1.23,.2],[0,-1.23,.2]])
break
case 'Mitocondria':
ball('Matriz','Sede de reacciones del ciclo de Krebs.',11,'#cf674e',[0,0,0],[1.53,.83,.53])
tube('Membrana externa','Delimita el orgánulo.',11,pink,.065,...Array.from({length:31},(_,i):V=>[1.52*Math.cos(i*Math.PI/15),.84*Math.sin(i*Math.PI/15),.07]))
tube('Crestas','La membrana interna contiene la cadena respiratoria y ATP sintasa.',11,amber,.078,...Array.from({length:17},(_,i):V=>[(i-8)*.15,Math.sin(i*1.57)*.47,.53]))
break
case 'Sarcómero':
for(const i of [-1,1]){
const z=tube('Disco Z','Ancla los filamentos finos.',5,violet,.06,[i*1.5,-.64,0],[i*1.5,.64,0])
for(const j of [-1,1]){const a=tube('Actina','Se desliza respecto de la miosina.',5,cyan,.07,[i*1.5,j*.35,0],[i*.55,j*.35,0])
a.move=z.move=t=>{z.mesh.position.x=a.mesh.position.x=-i*.35*(1-Math.cos(2*Math.PI*t))*.5}}
}
tube('Miosina','Los puentes cruzados transmiten fuerza.',5,red,.13,[-.96,0,0],[.96,0,0])
for(let i=-4;i<=4;i++)tube('Puentes','La unión de ATP permite la separación.',5,pink,.035,[i*.2,0,0],[i*.2+.08,i%2?.31:-.31,0])
break
case 'Alvéolo':{
const a=ball('Saco alveolar','Superficie de intercambio de O₂ y CO₂.',1,cyan,[0,.2,0],[.9,.89,.88])
pulse(a,.09,t=>Math.sin(2*Math.PI*t))
tube('Bronquiolo','Permite la renovación de aire.',1,blue,.17,[0,.83,0],[0,1.56,0])
tube('Capilar','La sangre capilar recoge O₂.',1,red,.13,[-1.56,.21,0],[-.89,-.6,.33],[0,-.87,.5],[.96,-.64,.22],[1.59,.19,0])
for(let j=-1;j<=1;j++)particle('Oxígeno','Difunde siguiendo su gradiente de presión.',1,'#fff',[[j*.38,.15,.88],[j*.43,-.89,.62]],(j+1)/3)
break}
case 'Vaso sanguíneo':
for(const [name,n,c,r,len] of [['Adventicia','Tejido de soporte.',pink,.77,1],['Media','El músculo liso regula calibre.',red,.62,1.27],['Íntima','La superficie endotelial está en contacto con sangre.',amber,.51,1.5]] as const){
const a=shape(name,n,0,c,[[0,0,0]],[1,1,1],new T.CylinderGeometry(r,r,2*len,detail,1,true,0,4.8));a.mesh.rotation.z=1.57;a.mesh.rotation.y=.7
}
particle('Flujo','El caudal responde al gradiente de presión.',0,cyan,[[-1.7,0,0],[1.7,0,0]])
break
case 'Eritrocito':{
const v=Array.from({length:49},(_,i)=>{const a=i*Math.PI/48,r=Math.sin(a);return new T.Vector2(r*1.35,Math.cos(a)*(.16+.78*r*r))})
const b=shape('Disco bicóncavo','Su forma favorece el intercambio y la deformabilidad.',8,red,[[0,0,0]],[1,1,1],new T.LatheGeometry(v,detail*2))
b.mesh.rotation.x=.65;break}
}
return parts
}
