// Práctica guiada de equilibrio y dinámica: los 10 problemas de fuerzas del banco.
// Cada sólido lleva su geometría y sus fuerzas con valor, para dibujar el diagrama y comprobar que cierra (ΣF = 0, ΣM = 0).
// Fuerza: {id, t, at: punto, v: [x, y] en N, st: 'k' conocida | 'd' solo dirección | 'u' desconocida, dir, w: por qué}
// Par: {id, t, M: valor en N·m (+ antihorario), st, w}
// Pregunta numérica: {q, u, a: valor, alt: otros válidos, sen: opciones de sentido, sa: índice, er: [[valor, diagnóstico]], e}
(function(){
const R=Math.PI/180,G=9.81,P=(r,a)=>[r*Math.cos(a*R),r*Math.sin(a*R)],add=(...v)=>v.reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]),
 mul=(a,k)=>[a[0]*k,a[1]*k],neg=a=>mul(a,-1),sub=(a,b)=>add(a,neg(b)),cr=(a,b)=>a[0]*b[1]-a[1]*b[0],len=a=>Math.hypot(...a);
const f=(id,at,v,st,dir,w)=>({id,at,v,st,dir,w,t:/^F\d/.test(id)?'F<sub>'+id.slice(1)+'</sub>':id.replace(/^(Fi|Mi|Ti|W|F|P)(\d)$/,'$1<sub>$2</sub>').replace(/^F([A-Z])$/,'F<sub>$1</sub>')});
const m=(id,M,st,w)=>({id,M,st,w,t:id.replace(/^(Mi|Ti|M|T)(\d*)$/,'$1<sub>$2</sub>')});
const AH=['Antihorario','Horario'],ID=['Hacia la derecha','Hacia la izquierda'],AB=['Hacia arriba','Hacia abajo'],TC=['Tracción','Compresión'];
const X={};

/* ---------- 2025e-2 Punzonadora ---------- */
{const c=Math.SQRT1_2,L=mul([-c,c],.25),Q=mul([c,c],.4),M=add(L,[-.35,0]),F=[200*c,-200*c],f32=cr(Q,F)/(.25*c),F32=[f32,0];
 const b=Math.asin(.75),u4=[-.5,Math.cos(30*R)],u6=[-Math.sin(b),-Math.cos(b)],T=Math.abs(f32),f6=T/(.5*Math.cos(b)/Math.cos(30*R)+Math.sin(b)),f4=f6*Math.cos(b)/Math.cos(30*R),F45=mul(u4,-f4),Pz=-F45[1];
 X['2025e-2']={dirs:['Horizontal','Vertical','⊥ al pedal (45°)','Según la barra 4','Según la barra 6'],
 ord:{q:'¿Por dónde empiezas?',o:['Por el pedal 2','Por el punzón 5','Por el nudo M'],a:0,e:'En el pedal está el único dato (F = 200 N). La barra 3 solo tiene fuerzas en sus extremos, así que la dirección de F<sub>32</sub> ya se sabe: tomando momentos en O<sub>2</sub> queda una sola incógnita.',w:{1:'En el punzón no conoces nada todavía: ni P, ni la fuerza de la barra 4, ni la de la guía.',2:'En M llegan tres fuerzas y aún no conoces ninguna.'}},
 b:[{n:'Pedal 2',pts:{O2:[0,0],L,Q},ln:[['L','O2'],['O2','Q']],
  f:[f('F','Q',F,'k','⊥ al pedal (45°)','Es el dato: 200 N perpendicular al pedal, a 0,40 m de O2.'),f('F32','L',F32,'d','Horizontal','La barra 3 es de dos fuerzas: su fuerza va según la barra, que está horizontal.'),f('F12','O2',neg(add(F,F32)),'u','','Es una articulación a la bancada: no se sabe ni el módulo ni la dirección.')],
  x:[['F<sub>23</sub>','Es la que hace el pedal sobre la barra 3: va en el diagrama de la 3, no en el del pedal.'],['P','Actúa en el punzón 5.'],['W<sub>2</sub>','El enunciado desprecia la masa del pedal.']],
  eq:{q:'¿Qué ecuación da F<sub>32</sub> directamente?',o:['ΣM en O<sub>2</sub> = 0','ΣF<sub>x</sub> = 0','ΣM en L = 0'],a:0,e:'F<sub>12</sub> pasa por O<sub>2</sub> y no da momento: queda 200·0,40 = F<sub>32</sub>·0,25·sen 45°.',w:{1:'También aparece F<sub>12x</sub>, que no conoces.',2:'En L se va F<sub>32</sub>, justo la que buscas.'}},
  q:[{q:'Módulo de F<sub>32</sub>',u:'N',a:T,alt:[444.44],sen:ID,sa:1,er:[[200,'No es una transmisión 1 a 1: los brazos son distintos (0,40 y 0,25·sen 45°).'],[320,'Has usado 0,25 m como brazo. F32 es horizontal: su brazo es la altura de L, 0,25·sen 45°.']],e:'El examen redondea el brazo a 0,18 m y le sale 444,44 N; con más decimales son 452,5 N. Las dos valen.'}]},
 {n:'Nudo M',pts:{M:[0,0],N:mul(u4,-.6),O6:mul(u6,-.4),L:[.35,0]},ln:[['M','N'],['M','O6'],['M','L']],
  f:[f('F3M','M',[T,0],'k','Horizontal','Por acción y reacción, la barra 3 tira del pedal hacia la izquierda y del nudo hacia la derecha.'),f('F4M','M',mul(u4,f4),'d','Según la barra 4','La barra 4 es de dos fuerzas: va a 30° con la vertical.'),f('F6M','M',mul(u6,f6),'d','Según la barra 6','La barra 6 es de dos fuerzas. Su ángulo sale del teorema del seno: sen α = 0,60·sen 30°/0,40, α = 48,59°.')],
  x:[['F','Actúa en el pedal 2.'],['F<sub>12</sub>','Es la reacción del apoyo O<sub>2</sub> sobre el pedal.']],
  eq:{q:'¿Qué ecuaciones usas?',o:['ΣF<sub>x</sub> = 0 y ΣF<sub>y</sub> = 0','ΣM en M = 0'],a:0,e:'Las tres fuerzas pasan por M: los momentos se cumplen solos y quedan dos ecuaciones para dos incógnitas.',w:{1:'Todas pasan por M: esa ecuación da 0 = 0.'}},
  q:[{q:'Módulo de la fuerza de la barra 4',u:'N',a:f4,alt:[299.79],sen:TC,sa:1,er:[[T,'Falta descomponer: esa es la de la barra 3.'],[f6,'Esa es la de la barra 6.']],e:'La barra 4 empuja al nudo hacia arriba y a la izquierda: trabaja a compresión, y por eso empuja al punzón hacia abajo.'}]},
 {n:'Punzón 5, estático',pts:{N:[0,0]},box:'N',
  f:[f('F45','N',F45,'k','Según la barra 4','Es la opuesta a la que acabas de calcular.'),f('F15','N',[-F45[0],0],'d','Horizontal','La guía vertical solo empuja perpendicular a sí misma.'),f('Q','N',[0,Pz],'d','Vertical','Es lo que se resiste la pieza. La fuerza de punzonado P es la contraria.')],
  x:[['W<sub>5</sub>','En el apartado a) no se considera la masa del punzón.'],['F<sub>54</sub>','Es la que hace el punzón sobre la barra 4.']],
  eq:{q:'¿Qué ecuación da Q?',o:['ΣF<sub>y</sub> = 0','ΣF<sub>x</sub> = 0'],a:0,e:'La reacción de la guía es horizontal y no entra en ΣF<sub>y</sub>.',w:{1:'Esa da la reacción de la guía.'}},
  q:[{q:'Fuerza de punzonado P (estática)',u:'N',a:Pz,alt:[259.63],sen:AB,sa:1,er:[[f4,'Esa es la fuerza de la barra 4 entera: solo punzona su componente vertical.'],[f4/2,'Has usado sen 30°. El ángulo es con la vertical: la componente vertical lleva cos 30°.']],e:'P = F<sub>45</sub>·cos 30°, hacia abajo.'}]},
 {n:'Punzón 5, dinámico',pts:{N:[0,0]},box:'N',
  f:[f('F45','N',F45,'k','Según la barra 4','No cambia: las otras barras no tienen masa.'),f('W5','N',[0,-3*G],'k','Vertical','Ahora sí cuenta la masa: 3·9,81 N hacia abajo.'),f('Fi5','N',[0,9],'k','Vertical','−m·a: la aceleración va hacia abajo, así que la fuerza de inercia va hacia arriba.'),f('F15','N',[-F45[0],0],'d','Horizontal','La guía solo empuja en perpendicular.'),f('Q','N',[0,Pz+3*G-9],'d','Vertical','Resistencia de la pieza.')],
  x:[['Mi<sub>5</sub>','El punzón se traslada: α = 0 y no hay par de inercia.']],
  q:[{q:'Fuerza de punzonado P (dinámica)',u:'N',a:Pz+3*G-9,alt:[280.06],tol:.012,sen:AB,sa:1,er:[[Pz+3*G+9,'La inercia tiene el signo cambiado: va contra la aceleración, hacia arriba.'],[259.63+3*G+9,'La inercia tiene el signo cambiado: va contra la aceleración, hacia arriba.'],[Pz+3*G,'Te falta la fuerza de inercia.'],[259.63+3*G,'Te falta la fuerza de inercia.']],e:'Estática + peso − inercia.'}]}]};}

/* ---------- 2025o-2 Excéntrica ---------- */
{const C=[0,.025],A=add(C,P(.1,35)),u=P(1,-103.54+180),aC=[-20*.025,-100*.025],Fi=mul(aC,-5.55),W=[0,-5.55*G],Mi=-.62*20,f32=-(cr(C,Fi)+Mi)/cr(A,u),F32=mul(u,f32),F12=neg(add(Fi,W,F32)),B=add(A,P(.35,-103.54));
 X['2025o-2']={dirs:['Según la barra 3 (AB)','Vertical','Horizontal','Opuesta a la aceleración de C','Según OA'],
 pre:{t:'Antes de las fuerzas: la aceleración del centro de masas C y la inercia del disco. C está a 25 mm de O.',q:[
  {q:'Módulo de a<sub>C</sub>',u:'m/s²',a:len(aC),er:[[2.5,'Esa es solo la normal: falta la tangencial α2·OC = 0,5 m/s².'],[.5,'Esa es solo la tangencial: falta la normal ω2²·OC.'],[11.616,'Has usado OA. El centro de masas es C, a 25 mm de O.']],e:'Normal 100·0,025 = 2,5 hacia O y tangencial 20·0,025 = 0,5.'},
  {q:'Fuerza de inercia F<sub>i</sub>',u:'N',a:len(Fi),e:'m·a<sub>C</sub>, con sentido contrario a a<sub>C</sub>.'},
  {q:'Par de inercia M<sub>i</sub>',u:'N·m',a:12.4,sen:AH,sa:1,e:'I<sub>C</sub>·α<sub>2</sub>, contrario a α<sub>2</sub>: horario.'}]},
 ord:{q:'¿Por qué sólido empiezas?',o:['Por el pistón 4','Por el disco 2','Por la biela 3'],a:1,e:'En el disco se conocen el peso, la fuerza y el par de inercia. Con momentos en O queda solo F<sub>32</sub>.',w:{0:'En el pistón no se conoce ninguna fuerza todavía.',2:'La biela solo dice que sus dos fuerzas son iguales, opuestas y según AB: da la dirección, no el módulo.'}},
 b:[{n:'Disco 2',pts:{O:[0,0],C,A},ln:[['O','C'],['C','A']],circ:['C',.15],
  f:[f('W2','C',W,'k','Vertical','m2·g en el centro de masas C.'),f('Fi2','C',Fi,'k','Opuesta a la aceleración de C','−m2·a<sub>C</sub>, aplicada en C.'),f('F32','A',F32,'d','Según la barra 3 (AB)','La biela no tiene masa y solo recibe fuerzas en A y B: es de dos fuerzas.'),f('F12','O',F12,'u','','Articulación a la bancada: módulo y dirección desconocidos.')],
  m:[m('Mi2',Mi,'k','−I<sub>C</sub>·α<sub>2</sub>: horario, porque α<sub>2</sub> es antihoraria.')],
  x:[['F','La fuerza vertical actúa en B, sobre el pistón 4.'],['T motor','No hay par motor: lo que mueve el disco es la fuerza en B.']],
  eq:{q:'¿Qué ecuación da F<sub>32</sub> directamente?',o:['ΣM en O = 0','ΣM en C = 0','ΣF<sub>x</sub> = 0'],a:0,e:'En O se va F<sub>12</sub>. Ojo: F<sub>i</sub> está en C, así que sí da momento respecto de O (el peso no, porque C está en la vertical de O).',w:{1:'F<sub>12</sub> no pasa por C: aparecen dos incógnitas más.',2:'Aparece F<sub>12x</sub>.'}},
  q:[{q:'Módulo de F<sub>32</sub>',u:'N',a:f32,e:'0 = OA·F<sub>32</sub>·sen(31,3°) − 12,4 − 0,069.'},{q:'Módulo de F<sub>12</sub>',u:'N',a:len(F12),er:[[len(add(W,F32)),'Te falta la fuerza de inercia en la suma.'],[len(add(Fi,F32)),'Te falta el peso en la suma.']],e:'F<sub>12</sub> = −(F<sub>32</sub> + F<sub>i</sub> + W).'}]},
 {n:'Biela 3',pts:{A,B},ln:[['A','B']],
  f:[f('F23','A',neg(F32),'k','Según la barra 3 (AB)','Opuesta a F<sub>32</sub>, que ya conoces.'),f('F43','B',F32,'d','Según la barra 3 (AB)','Barra de dos fuerzas: igual y contraria a F<sub>23</sub>.')],
  x:[['F<sub>i3</sub>','La masa de la biela es despreciable.'],['F<sub>32</sub>','Esa actúa sobre el disco, no sobre la biela.']],
  q:[{q:'Fuerza en la biela',u:'N',a:f32,sen:TC,sa:1,e:'Las dos fuerzas aplastan la barra: compresión.'}]},
 {n:'Pistón 4',pts:{B:[0,0]},box:'B',
  f:[f('F34','B',neg(F32),'k','Según la barra 3 (AB)','Opuesta a F<sub>43</sub>.'),f('F14','B',[F32[0],0],'d','Horizontal','La guía es vertical: solo empuja en horizontal.'),f('F','B',[0,F32[1]],'d','Vertical','Lo dice el enunciado: es vertical.')],
  x:[['W<sub>4</sub>','La masa del pistón es despreciable.']],
  eq:{q:'¿Cuántas incógnitas y ecuaciones hay?',o:['2 incógnitas y 2 ecuaciones','3 incógnitas y 3 ecuaciones'],a:0,e:'F y F<sub>14</sub>, con ΣF<sub>x</sub> y ΣF<sub>y</sub>. Todas las fuerzas pasan por B.',w:{1:'F<sub>34</sub> ya es conocida, y al pasar todas por B los momentos no aportan nada.'}},
  q:[{q:'Fuerza F en B',u:'N',a:F32[1],sen:AB,sa:0,er:[[F32[0],'Esa es la reacción de la guía: has cruzado seno y coseno.']],tol:.015,e:'F = F<sub>32</sub>·sen 76,46°.'},{q:'Reacción de la guía F<sub>14</sub>',u:'N',a:F32[0],sen:ID,sa:0,er:[[F32[1],'Esa es F: has cruzado seno y coseno.']],e:'F<sub>14</sub> = F<sub>32</sub>·cos 76,46°.'}]}]};}

/* ---------- 2024e-3 Tijera ---------- */
{const g=9.8,W=[0,-228*g],A=[0,0],B=[2.286,0],C=[1.143,.889],D=[0,1.778],E=[2.286,1.778],Gp=[.762,1.778],H=[1.524,1.1684],f65=-W[1]*.762/2.286,f45=-W[1]-f65;
 const F24=2*f45,uF=P(1,180-Math.atan2(762,254)/R),F42=[0,-F24],F62=[0,-f65],fF=-(cr(C,F42)+cr(E,F62))/cr(H,uF),F=mul(uF,fF),F12=neg(add(F42,F62,F));
 X['2024e-3']={dirs:['Vertical','Horizontal','Según la barra','Según el cilindro (F)'],nota:'El examen trata F como una fuerza exterior aplicada en H.',
 ord:{q:'¿Por qué sólido empiezas?',o:['Por la barra ACE, donde actúa F','Por la plataforma DE','Por la barra BCD'],a:1,e:'En la plataforma está la carga, que es el único dato. Sus otras dos fuerzas salen con ΣM y ΣF.',w:{0:'Ahí F es una incógnita y además hay fuerzas en A, C y E: demasiadas incógnitas.',2:'Todavía no conoces la fuerza en D.'}},
 b:[{n:'Plataforma 5',pts:{D,E,G:Gp},ln:[['D','E']],
  f:[f('W','G',W,'k','Vertical','228 kg por g. G está encima de la barra, pero el peso es vertical: cuenta la distancia horizontal.'),f('F65','E',[0,f65],'d','Vertical','En E hay una corredera en ranura horizontal: solo empuja en perpendicular a la ranura.'),f('F45','D',[0,f45],'u','','En D hay una articulación: en principio no se sabe nada. Como las otras dos son verticales, saldrá vertical.')],
  x:[['F','Actúa en H, sobre la barra ACE.'],['F<sub>25</sub>','La barra 2 no toca directamente a la plataforma: lo hace a través de la corredera 6.'],['F<sub>54</sub>','Es la que hace la plataforma sobre la barra 4.']],
  eq:{q:'¿Qué ecuación da la fuerza en D directamente?',o:['ΣM en E = 0','ΣM en D = 0','ΣF<sub>y</sub> = 0'],a:0,e:'En E se va F<sub>65</sub>: F<sub>45</sub>·2,286 = W·1,524.',w:{1:'En D se va justo la que buscas.',2:'Quedan dos incógnitas verticales.'}},
  q:[{q:'Fuerza de BCD sobre DE (F<sub>45</sub>)',u:'N',a:f45,sen:AB,sa:0,er:[[f65,'Esa es la de E: revisa desde qué punto mides los brazos (G está a 762 mm de D).'],[-W[1]/2,'La carga no está centrada.'],[152,'Has dejado los kg sin multiplicar por g.']],e:'2234,4·1524/2286.'},{q:'Fuerza en E (F<sub>65</sub>)',u:'N',a:f65,sen:AB,sa:0,e:'W − F<sub>45</sub>.'}]},
 {n:'Barra 4 (BCD)',pts:{B,C,D},ln:[['B','D']],
  f:[f('F54','D',[0,-f45],'k','Vertical','Opuesta a F<sub>45</sub>.'),f('F34','B',[0,-f45],'d','Vertical','B lleva una corredera sobre guía horizontal: solo empuja en vertical.'),f('F24','C',[0,F24],'u','','Articulación con la barra 2. Saldrá vertical porque las otras dos lo son.')],
  x:[['W','El peso actúa sobre la plataforma: aquí ya llega como F<sub>54</sub>.'],['F<sub>42</sub>','Es la que hace esta barra sobre la 2.']],
  eq:{q:'¿Qué ecuación da la fuerza en C?',o:['ΣM en B = 0','ΣM en C = 0'],a:0,e:'BD es el doble de BC en horizontal, así que F<sub>24</sub> = 2·F<sub>54</sub>.',w:{1:'En C se va la que buscas.'}},
  q:[{q:'Fuerza de la barra 2 sobre la 4 en C',u:'N',a:F24,sen:AB,sa:0,er:[[f45,'El brazo de D respecto de B es el doble que el de C.']],e:'2·1489,6.'}]},
 {n:'Barra 2 (ACE)',pts:{A,C,E,H},ln:[['A','E']],
  f:[f('F42','C',F42,'k','Vertical','Opuesta a F<sub>24</sub>.'),f('F62','E',F62,'k','Vertical','Lo que carga la plataforma en E, hacia abajo.'),f('F','H',F,'d','Según el cilindro (F)','La dirección la da el dibujo: tan β = 762/254.'),f('F12','A',F12,'u','','Articulación a la bancada.')],
  x:[['F<sub>13</sub>','Es la reacción del suelo sobre la corredera 3.'],['F<sub>65</sub>','Es la que recibe la plataforma, no la barra 2.']],
  eq:{q:'¿Qué ecuación da F?',o:['ΣM en A = 0','ΣF<sub>y</sub> = 0','ΣM en H = 0'],a:0,e:'En A se va F<sub>12</sub>, con sus dos componentes.',w:{1:'También aparece F<sub>12y</sub>.',2:'En H se va F.'}},
  q:[{q:'Módulo de F',u:'N',a:fF,er:[[-(cr(C,F42)+cr(E,F62))/1.524/uF[1],'Al momento de F le falta la componente horizontal, que también tiene brazo (1,168 m).'],[-cr(C,F42)/cr(H,uF),'Te falta el momento de la fuerza en E.']],e:'5108,2 N·m entre un brazo de 1,815 m.'},{q:'Módulo de la reacción en A',u:'N',a:len(F12),er:[[F12[1],'Esa es solo la componente vertical.'],[F12[0],'Esa es solo la componente horizontal.']],e:'F<sub>12</sub> = 888 i + 1058 j.'}]}]};}

/* ---------- 2024o-3 Barra guiada ---------- */
{const A=P(.6,30),Gm=mul(A,.5),B=[0,0],W=[0,-10*G],Fi=[0,-1350],Ti=.3*389.712,F2=P(200,240),f23=-(cr(Gm,add(W,Fi))+cr(A,F2)+Ti)/A[0],F43=[-F2[0],0],F4=[0,-(W[1]+Fi[1]+F2[1]+f23)],mb=cr(Gm,add(W,Fi))+cr(A,F2);
 X['2024o-3']={dirs:['Vertical','Horizontal','60° con la horizontal','Según la barra AB'],
 pre:{t:'Primero la inercia. A no acelera, así que a<sub>G</sub> = −ω<sub>3</sub>²·AG + α<sub>3</sub> × AG, con ω<sub>3</sub> = 15 rad/s y α<sub>3</sub> = −389,7 rad/s².',q:[
  {q:'Módulo de a<sub>G</sub>',u:'m/s²',a:135,sen:AB,sa:0,er:[[67.5,'Esa es solo la normal ω²·AG.'],[116.9,'Esa es solo la tangencial α·AG.']],e:'Las componentes horizontales se anulan y queda 135 hacia arriba.'},
  {q:'Fuerza de inercia',u:'N',a:1350,sen:AB,sa:1,e:'−m·a<sub>G</sub>: hacia abajo.'},
  {q:'Par de inercia',u:'N·m',a:Ti,sen:AH,sa:0,e:'−I<sub>G</sub>·α<sub>3</sub>: como α<sub>3</sub> es horaria, el par es antihorario.'}]},
 ord:{q:'¿Qué sólido aíslas primero?',o:['La corredera 2','La barra 3, con las fuerzas F<sub>2</sub> y F<sub>4</sub> en sus extremos','La corredera 4'],a:1,e:'Las correderas no tienen masa: pasan F<sub>2</sub> y F<sub>4</sub> a la barra. En la barra hay 3 incógnitas (F<sub>23</sub>, F<sub>43</sub>, F<sub>4</sub>) y 3 ecuaciones.',w:{0:'Quedan sin saber la reacción de la guía y la fuerza de la barra.',2:'Ahí no hay ningún dato conocido.'}},
 b:[{n:'Barra 3',pts:{B,G:Gm,A},ln:[['B','A']],
  f:[f('P3','G',W,'k','Vertical','m·g: el plano es vertical.'),f('Fi3','G',Fi,'k','Vertical','−m·a<sub>G</sub>, hacia abajo.'),f('F2','A',F2,'k','60° con la horizontal','Dato: 200 N.'),f('F23','A',[0,f23],'d','Vertical','La guía de A es horizontal: su reacción es vertical.'),f('F43','B',F43,'d','Horizontal','La guía de B es vertical: su reacción es horizontal.'),f('F4','B',F4,'d','Vertical','Lo dice el enunciado.')],
  m:[m('Ti3',Ti,'k','−I<sub>G</sub>·α<sub>3</sub>.')],
  x:[['m·a<sub>G</sub> hacia arriba','La fuerza de inercia es −m·a<sub>G</sub>: va al revés que la aceleración.'],['F<sub>32</sub>','Es la que hace la barra sobre la corredera 2.']],
  eq:{q:'¿Con qué ecuación empiezas?',o:['ΣM en B = 0','ΣM en G = 0','ΣF<sub>y</sub> = 0'],a:0,e:'En B se van F<sub>43</sub> y F<sub>4</sub>: queda solo F<sub>23</sub>.',w:{1:'Aparecen las tres incógnitas a la vez.',2:'Aparecen F<sub>23</sub> y F<sub>4</sub>.'}},
  q:[{q:'Reacción en A (F<sub>23</sub>)',u:'N',a:f23,sen:AB,sa:0,er:[[-mb/A[0],'Te falta el par de inercia.'],[-(mb-Ti)/A[0],'El par de inercia tiene el signo cambiado: α3 es horaria, así que el par es antihorario.'],[-(cr(Gm,Fi)+cr(A,F2)+Ti)/A[0],'Te falta el peso.']],e:'ΣM en B, con el par de inercia antihorario.'},{q:'Fuerza F<sub>4</sub>',u:'N',a:F4[1],sen:AB,sa:0,er:[[F4[1]+W[1],'Te falta el peso.']],e:'ΣF<sub>y</sub>: peso + inercia + 200·sen 60° − F<sub>23</sub>.'},{q:'Reacción en B (F<sub>43</sub>)',u:'N',a:100,sen:ID,sa:0,er:[[173.2,'Has cruzado seno y coseno: la componente horizontal de F2 es 200·cos 60°.']],e:'ΣF<sub>x</sub>: equilibra a 200·cos 60°.'}]}]};}

/* ---------- 2023e-2 Barra suspendida ---------- */
{const u=P(1,60),aG=add(P(7.5,60),P(1.2,150)),Fi=mul(aG,-6),W=[0,-6*G],fb=-(Fi[1]+W[1])/2/u[1],FB=mul(u,fb),Pp=[-(2*FB[0]+Fi[0]),0];
 X['2023e-2']={dirs:['Según BE','Según CF','Vertical','Horizontal','Opuesta a la aceleración de G'],
 pre:{t:'BE y CF son paralelas e iguales: la barra AD se traslada y a<sub>G</sub> = a<sub>B</sub>.',q:[
  {q:'Módulo de a<sub>G</sub>',u:'m/s²',a:len(aG),tol:.012,er:[[7.5,'Esa es solo la normal ω²·BE.'],[1.2,'Esa es solo la tangencial α·BE.'],[8.7,'Normal y tangencial son perpendiculares: se suman como vectores, no como números.']],e:'√(7,5² + 1,2²).'},
  {q:'Fuerza de inercia',u:'N',a:len(Fi),e:'6 kg por a<sub>G</sub>, en sentido contrario.'}]},
 ord:{q:'¿Por qué sólido empiezas?',o:['Por la biela BE','Por la barra AD'],a:1,e:'Las bielas no tienen masa: son de dos fuerzas y solo dicen la dirección. En AD hay 3 incógnitas (F<sub>B</sub>, F<sub>C</sub>, P) y 3 ecuaciones.',w:{0:'De BE solo sacas que su fuerza va según la biela.'}},
 b:[{n:'Barra AD',pts:{A:[-.5,0],B:[-.3,0],G:[0,0],C:[.3,0],D:[.5,0]},ln:[['A','D']],
  f:[f('W3','G',W,'k','Vertical','m·g: el plano es vertical.'),f('Fi3','G',Fi,'k','Opuesta a la aceleración de G','−m·a<sub>G</sub>.'),f('FB','B',FB,'d','Según BE','La biela BE es de dos fuerzas.'),f('FC','C',FB,'d','Según CF','La biela CF es de dos fuerzas.'),f('P','D',Pp,'d','Horizontal','El dibujo da la dirección; el sentido saldrá del signo.')],
  x:[['M<sub>i3</sub>','AD se traslada: α = 0. El dato I<sub>G</sub> = 0,5 no hace falta.'],['F<sub>E</sub>','Es la reacción del techo sobre la biela, no sobre AD.']],
  eq:{q:'¿Qué te da ΣM en G = 0?',o:['Que F<sub>B</sub> = F<sub>C</sub>','El valor de P'],a:0,e:'P, W y F<sub>i</sub> no dan momento en G. Los brazos de F<sub>B</sub> y F<sub>C</sub> son iguales, así que las fuerzas también.',w:{1:'P pasa por la línea de G: no da momento.'}},
  q:[{q:'Fuerza en cada biela (F<sub>B</sub> = F<sub>C</sub>)',u:'N',a:fb,er:[[2*fb,'Esa es la suma de las dos bielas.'],[-W[1]/2/u[1],'Te falta la fuerza de inercia: eso es el equilibrio estático.'],[(-W[1]+Fi[1])/2/u[1],'La inercia tiene el signo cambiado.']],e:'ΣF<sub>y</sub>: 2·F<sub>B</sub>·sen 60° = 58,86 + 42,57.'},{q:'Fuerza P',u:'N',a:-Pp[0],sen:ID,sa:1,er:[[2*FB[0],'Te falta la componente horizontal de la inercia.'],[2*FB[0]-Fi[0],'La inercia tiene el signo cambiado.']],e:'ΣF<sub>x</sub>: 2·58,56·cos 60° − 16,26. Va al revés de como está dibujada.'}]},
 {n:'Biela BE',pts:{B:[-.15,-.26],E:[0,0]},ln:[['B','E']],
  f:[f('F3','B',neg(FB),'k','Según BE','Opuesta a F<sub>B</sub>: la barra AD tira de la biela hacia abajo.'),f('FE','E',FB,'d','Según BE','Dos fuerzas: igual y contraria a la otra.')],
  x:[['F<sub>i</sub>','La biela no tiene masa.'],['P','Actúa en D.']],
  q:[{q:'Reacción en E (igual que en F)',u:'N',a:fb,sen:['De B hacia E (arriba a la derecha)','De E hacia B (abajo a la izquierda)'],sa:0,e:'La biela trabaja a tracción: el techo tira de ella hacia arriba.'}]}]};}

/* ---------- 2023o-2 Ocho eslabones ---------- */
{const F=P(1000,-30),A=P(2.9,140),B=P(3.9,140),D=P(1.2,140),F54=[F[0],0],u=P(1,230),f34=-cr(B,F54)/cr(A,u),F34=mul(u,f34);
 // La 4 recibe F34; la 3 devuelve a la 2 la opuesta de F23, que es F43 = −F34.
 const on2=neg(F34),M12=-cr([0,.5],on2);
 X['2023o-2']={dirs:['Horizontal','Vertical','30° con la horizontal','Según la barra 7 (70°)','⊥ a la barra 4','Según la barra 4'],nota:'En la hoja de solución hay una errata: pone 74,86 N donde son 748,6 N (las componentes que da sí son correctas).',
 ord:{q:'¿Por qué sólido empiezas?',o:['Por la manivela 2','Por la corredera 6','Por la barra 4'],a:1,e:'En 6 está el dato F, y las otras dos fuerzas tienen dirección conocida: 2 incógnitas y 2 ecuaciones.',w:{0:'El par es justo lo último que se calcula.',2:'Todavía no conoces la fuerza de la barra 5.'}},
 b:[{n:'Corredera 6',pts:{C:[0,0]},box:'C',
  f:[f('F','C',F,'k','30° con la horizontal','Dato: 1000 N.'),f('F56','C',[-F[0],0],'d','Horizontal','La barra 5 es de dos fuerzas y está horizontal.'),f('F16','C',[0,-F[1]],'d','Vertical','La guía es horizontal: empuja en vertical.')],
  x:[['F<sub>65</sub>','Es la que hace la corredera sobre la barra 5.'],['M<sub>12</sub>','Actúa en el eslabón 2.']],
  q:[{q:'Reacción de la bancada F<sub>16</sub>',u:'N',a:500,sen:AB,sa:0,er:[[866.03,'Has cruzado seno y coseno: esa es la horizontal.']],e:'1000·sen 30°.'},{q:'Fuerza de la barra 5 (F<sub>56</sub>)',u:'N',a:F[0],sen:ID,sa:1,er:[[500,'Has cruzado seno y coseno: esa es la vertical.']],e:'1000·cos 30°.'}]},
 {n:'Corredera 8',pts:{E:[0,0]},box:'E',
  f:[f('F78','E',[0,0],'d','Según la barra 7 (70°)','La barra 7 es de dos fuerzas.'),f('F18','E',[0,0],'d','Horizontal','La guía es vertical: empuja en horizontal.')],
  x:[['W<sub>8</sub>','El enunciado no da masas.']],
  eq:{q:'Solo hay dos fuerzas y tienen direcciones distintas. ¿Qué concluyes?',o:['Que las dos son nulas','Que son iguales y opuestas'],a:0,e:'Dos fuerzas en equilibrio tienen que ir en la misma recta. Como no pueden, valen cero.',w:{1:'Para eso tendrían que ir en la misma recta, y una va a 70° y la otra horizontal.'}},
  q:[{q:'Reacción de la bancada F<sub>18</sub>',u:'N',a:0,e:'La rama 7–8 no trabaja en esta posición.'}]},
 {n:'Barra 4',pts:{O4:[0,0],D,A,B},ln:[['O4','B']],
  f:[f('F54','B',F54,'k','Horizontal','La fuerza de C llega entera a B a través de la barra 5.'),f('F34','A',F34,'d','⊥ a la barra 4','La corredera 3 desliza por la barra sin rozamiento: solo empuja en perpendicular.'),f('F14','O4',neg(add(F54,F34)),'u','','Articulación a la bancada.')],
  op:[['F<sub>74</sub>','Es nula, así que da igual ponerla: la corredera 8 no carga la barra 7.']],
  x:[['F','Actúa en C, sobre la corredera 6.'],['F<sub>43</sub>','Es la que hace la barra 4 sobre la corredera 3.']],
  eq:{q:'¿Qué ecuación da F<sub>34</sub>?',o:['ΣM en O<sub>4</sub> = 0','ΣF<sub>x</sub> = 0'],a:0,e:'En O<sub>4</sub> se va F<sub>14</sub>: 2,9·F<sub>34</sub> = 3,9·866·sen 40°.',w:{1:'Aparece F<sub>14x</sub>.'}},
  q:[{q:'Fuerza entre 4 y 3, módulo',u:'N',a:f34,sen:['La barra 4 empuja a la 3 hacia arriba a la derecha','La barra 4 empuja a la 3 hacia abajo a la izquierda'],sa:0,er:[[3.9*F[0]/2.9,'Te falta el sen 40°: F54 es horizontal y su brazo es la altura de B.'],[3.9*F[0]*Math.cos(40*R)/2.9,'Has usado cos 40°. El brazo de una fuerza horizontal es la altura: sen 40°.']],e:'F<sub>34</sub> va abajo a la izquierda (230°), y F<sub>43</sub> es la contraria.'}]},
 {n:'Manivela 2',pts:{O2:[0,0],A:[0,.5]},ln:[['O2','A']],
  f:[f('F32','A',on2,'k','⊥ a la barra 4','La corredera 3 transmite a la manivela la fuerza de la barra 4.'),f('F12','O2',neg(on2),'u','','Articulación a la bancada.')],
  m:[m('M12',M12,'u','El par que se pide.')],
  x:[['F<sub>23</sub>','Es la que hace la manivela sobre la corredera.']],
  q:[{q:'Par M<sub>12</sub>',u:'N·m',a:M12,sen:AH,sa:0,er:[[.5*f34,'Has multiplicado la fuerza entera por 0,5: el brazo es menor. Solo da momento la componente horizontal.'],[.5*on2[1],'La componente vertical pasa por O2 y no da momento: es la horizontal.']],e:'0,5·481,2.'}]}]};}

/* ---------- 2021-5 Disco, biela y collarín ---------- */
{const u=P(1,135),W4=[0,-25*G],Fi4=[0,-56.25],f34=(25*G+56.25)/u[1],F34=mul(u,f34),A=[.25,0],F32=neg(F34),W2=[0,-8*G],Mi=-1.25,T=-(cr(A,F32)+Mi);
 X['2021-5']={dirs:['Vertical','Horizontal','Según la barra 3','⊥ a la barra 3'],
 pre:{t:'Las inercias. El disco gira alrededor de su propio centro de masas O; el collarín se traslada con A<sub>B</sub> = 2,25 m/s² hacia arriba.',q:[
  {q:'Fuerza de inercia del collarín 4',u:'N',a:56.25,sen:AB,sa:1,e:'25·2,25, hacia abajo porque acelera hacia arriba.'},
  {q:'Fuerza de inercia del disco 2',u:'N',a:0,er:[[10,'Has usado la aceleración del borde. La fuerza de inercia usa la del centro de masas, y O no se mueve.']],e:'O es el centro de masas y está fijo.'},
  {q:'Par de inercia del disco 2',u:'N·m',a:1.25,sen:AH,sa:1,e:'0,25·5, contrario a ε<sub>2</sub>.'}]},
 ord:{q:'¿Por qué sólido empiezas?',o:['Por el disco 2','Por el collarín 4'],a:1,e:'En 4 se conocen el peso y la inercia, y las dos incógnitas tienen dirección conocida.',w:{0:'En el disco no conoces ni T ni la fuerza de la biela.'}},
 b:[{n:'Collarín 4',pts:{B:[0,0]},box:'B',
  f:[f('W4','B',W4,'k','Vertical','25·9,81 N.'),f('Fi4','B',Fi4,'k','Vertical','Contraria a la aceleración.'),f('F34','B',F34,'d','Según la barra 3','La biela no tiene masa: es de dos fuerzas.'),f('F14','B',[-F34[0],0],'d','Horizontal','La guía vertical empuja en horizontal.')],
  x:[['M<sub>i4</sub>','4 se traslada: su aceleración angular es 0.'],['T','Actúa en el disco 2.']],
  q:[{q:'Reacción F<sub>14</sub>',u:'N',a:-F34[0],sen:ID,sa:0,er:[[189,'La inercia tiene el signo cambiado: el collarín acelera hacia arriba y la inercia va hacia abajo, con el peso.'],[245.25,'Te falta la fuerza de inercia.'],[56.25,'Te falta el peso.']],e:'Con β = 45° las dos componentes son iguales: 245,25 + 56,25.'},{q:'Fuerza de la biela F<sub>34</sub>',u:'N',a:f34,e:'301,5/sen 45°. La biela empuja al collarín hacia arriba.'}]},
 {n:'Disco 2',pts:{O:[0,0],A},ln:[['O','A']],circ:['O',.25],
  f:[f('F32','A',F32,'k','Según la barra 3','Opuesta a F<sub>23</sub> e igual a −F<sub>34</sub>.'),f('W2','O',W2,'k','Vertical','8·9,81 N en O: no da momento en O, pero está.'),f('F12','O',neg(add(F32,W2)),'u','','Articulación a la bancada.')],
  m:[m('Mi2',Mi,'k','−I<sub>O</sub>·ε<sub>2</sub>: horario.'),m('T',T,'u','El par motor que se pide.')],
  x:[['F<sub>i2</sub>','El centro de masas O no se mueve: es nula.'],['F<sub>34</sub>','Actúa sobre el collarín.']],
  eq:{q:'¿Qué ecuación da T?',o:['ΣM en O = 0','ΣM en A = 0'],a:0,e:'En O se van F<sub>12</sub> y W<sub>2</sub>.',w:{1:'En A aparecen F<sub>12</sub> y W<sub>2</sub>.'}},
  q:[{q:'Par motor T',u:'N·m',a:T,tol:.004,sen:AH,sa:0,er:[[T-1.25,'Te falta el par de inercia del disco.'],[T-2.5,'El par de inercia tiene el signo cambiado.'],[.25*f34,'Has multiplicado la fuerza entera por R: solo da momento su componente vertical.']],e:'0,25·301,5 + 1,25.'}]}]};}

/* ---------- 2020-4 Pala de excavadora ---------- */
{const A=P(.1,160),B=P(.6,260),C=P(.3,213),aC=add(mul(C,-.25),[-C[1],C[0]]),Fi=mul(aC,-100),W=[0,-981],FH=[-1000,0],Ti=-102.5,u=P(1,250),s=cr(B,FH)+cr(C,add(Fi,W)),fA=-(s+Ti)/.1,F=mul(u,fA),Ro=neg(add(F,Fi,W,FH));
 X['2020-4']={dirs:['Vertical','Horizontal','⊥ O2A','Según O2A','Opuesta a la aceleración de C'],
 pre:{t:'La pala gira alrededor de O<sub>2</sub> con ω = 0,5 rad/s y α = 1 rad/s², las dos antihorarias. O<sub>2</sub>C = 0,3 m.',q:[
  {q:'Módulo de a<sub>C</sub>',u:'m/s²',a:len(aC),tol:.015,er:[[.3,'Esa es solo la tangencial α·O2C.'],[.075,'Esa es solo la normal ω²·O2C.']],e:'√(0,075² + 0,3²).'},
  {q:'Fuerza de inercia',u:'N',a:len(Fi),e:'100·0,309.'},{q:'Par de inercia',u:'N·m',a:102.5,sen:AH,sa:1,e:'I·α, contrario a α.'}]},
 b:[{n:'Pala 2',pts:{O2:[0,0],A,B,C},ln:[['O2','A'],['A','C'],['C','B'],['B','O2']],
  f:[f('P','C',W,'k','Vertical','m·g en el centro de masas.'),f('Fi','C',Fi,'k','Opuesta a la aceleración de C','−m·a<sub>C</sub>.'),f('FH','B',FH,'k','Horizontal','Resistencia del suelo: dato.'),f('F','A',F,'d','⊥ O2A','El enunciado da la dirección de la fuerza del pistón.'),f('R','O2',Ro,'u','','Reacción en la articulación O<sub>2</sub>.')],
  m:[m('Ti',Ti,'k','−I·α: horario.')],
  x:[['N del suelo','El enunciado solo da la fuerza horizontal F<sub>H</sub>.'],['m·a<sub>C</sub>','La fuerza de inercia es −m·a<sub>C</sub>.']],
  eq:{q:'¿En qué punto tomas momentos para sacar F?',o:['En O<sub>2</sub>','En C','En A'],a:0,e:'En O<sub>2</sub> se va la reacción, que tiene dos incógnitas.',w:{1:'Queda dentro la reacción de O<sub>2</sub>.',2:'En A se va F.'}},
  q:[{q:'Fuerza del pistón F',u:'N',a:fA,sen:['Hacia abajo a la izquierda','Hacia arriba a la derecha'],sa:0,er:[[-s/.1,'Te falta el par de inercia.'],[-(s-Ti)/.1,'El par de inercia tiene el signo cambiado.'],[-(cr(B,FH)+Ti)/.1,'Te faltan el peso y la inercia, que actúan en C.']],e:'(590,9 − 237,8 + 102,5)/0,1.'},{q:'Módulo de la reacción en O<sub>2</sub>',u:'N',a:len(Ro),er:[[Ro[1],'Esa es solo la componente vertical.'],[Ro[0],'Esa es solo la componente horizontal.']],e:'R = 2581 i + 5241 j.'}]}]};}

/* ---------- 2019-4 Barra semicircular ---------- */
{const A=[0,.4],B=[0,0],Gm=[.4/Math.PI,.2],aG=mul(Gm,-156.25),Fi=mul(aG,-1.5),p=-cr(sub(Gm,A),Fi)/.4,F23=[0,-Fi[1]],F43=[-Fi[0]-p,0];
 X['2019-4']={dirs:['Horizontal','Vertical','Opuesta a la aceleración de G','Según AB'],nota:'El examen no cuenta el peso: el enunciado no dice que el plano sea vertical.',
 pre:{t:'De la cinemática: ω<sub>3</sub> = 5/0,4 = 12,5 rad/s y α<sub>3</sub> = 0. B no acelera. G está a 2R/π de la línea AB y a media altura.',q:[
  {q:'Módulo de a<sub>G</sub>',u:'m/s²',a:len(aG),er:[[31.25,'Has usado solo la distancia vertical de G a B (0,2 m).'],[19.894,'Has usado solo la distancia horizontal de G a B.'],[62.5,'Esa es la aceleración de A.']],e:'ω<sub>3</sub>²·BG, dirigida de G hacia B.'},{q:'Par de inercia',u:'N·m',a:0,e:'α<sub>3</sub> = 0. La fórmula de I<sub>G</sub> del enunciado no hace falta.'}]},
 b:[{n:'Barra 3',pts:{A,B,G:Gm},arc:['A','B'],
  f:[f('Fi3','G',Fi,'k','Opuesta a la aceleración de G','−m·a<sub>G</sub>: 29,84 i + 46,88 j.'),f('P','B',[p,0],'d','Horizontal','Actúa según la guía horizontal; el sentido saldrá del signo.'),f('F23','B',F23,'d','Vertical','El bloque 2 va en una guía horizontal: su reacción es vertical.'),f('F43','A',F43,'d','Horizontal','El bloque 4 va en una guía vertical: su reacción es horizontal.')],
  op:[['Peso','Si el plano fuera vertical habría que ponerlo. El examen no lo considera, así que aquí no se cuenta.']],
  x:[['T<sub>i3</sub>','α<sub>3</sub> = 0: no hay par de inercia.'],['m·a<sub>B</sub>','B va a velocidad constante, y la inercia se calcula con a<sub>G</sub>.']],
  eq:{q:'¿En qué punto tomas momentos para sacar P?',o:['En A','En B','En G'],a:0,e:'En A se van F<sub>43</sub> (pasa por A) y F<sub>23</sub> (su línea AB pasa por A).',w:{1:'En B se va P.',2:'Aparecen las tres incógnitas.'}},
  q:[{q:'Fuerza P',u:'N',a:Math.abs(p),sen:ID,sa:1,er:[[14.92,'Solo has contado el momento de una componente de la inercia: las dos dan momento en A.']],e:'0,4·P = 5,968 + 5,968. Va hacia la izquierda, al revés que en el dibujo.'}]}]};}

/* ---------- 2018-4 Método gráfico ---------- */
X['2018-4']={dirs:['La del enunciado','Según la barra 3 (AB)','Según O4B','Según O2A'],graf:1,nota:'Es un problema gráfico: haz los polígonos en papel, a escala, y usa esta guía para no equivocarte de direcciones. En la hoja de solución la fuerza conocida de C se llama S.',
 ord:{q:'Hay dos fuerzas conocidas, P en la barra 4 y S en la barra 3. ¿Cómo lo atacas?',o:['Con superposición: primero solo P, luego solo S, y sumo F<sub>32</sub>','Dibujando un único polígono con P y S'],a:0,e:'Con una sola fuerza cada vez, una de las barras se queda con dos fuerzas y da una dirección conocida.',w:{1:'Con las dos a la vez ninguna barra es de dos fuerzas y no tienes ninguna dirección para empezar.'}},
 b:[{n:'Solo P: barra 4',
  f:[f('P','D',[0,1],'k','La del enunciado','Dato.'),f('F34','B',[1,0],'d','Según la barra 3 (AB)','Sin S, la barra 3 solo tiene fuerzas en A y B: es de dos fuerzas.'),f('F14','O4',[0,0],'u','','Articulación. Su dirección sale del punto donde se cortan las otras dos.')],
  x:[['S','En este paso S no actúa.'],['F<sub>43</sub>','Es la que hace la 4 sobre la 3.']],
  eq:{q:'¿Cómo sacas la dirección de F<sub>14</sub>?',o:['Tres fuerzas en equilibrio se cortan en un punto: uno O<sub>4</sub> con el corte de P y la barra 3','Es perpendicular a O<sub>4</sub>B'],a:0,e:'Ese corte es el punto K<sub>1</sub> de la solución. Con las tres direcciones se cierra el triángulo.',w:{1:'Una articulación no obliga a esa dirección.'}}},
 {n:'Solo S: barra 3',
  f:[f('S','C',[0,-1],'k','La del enunciado','Dato.'),f('F43','B',[1,0],'d','Según O4B','Sin P, la barra 4 solo tiene fuerzas en B y O4: es de dos fuerzas.'),f('F23','A',[0,0],'u','','Articulación con la barra 2: pasa por el corte de S con O<sub>4</sub>B.')],
  x:[['P','En este paso P no actúa.'],['F<sub>32</sub>','Es la que hace la 3 sobre la 2.']],
  eq:{q:'¿Qué haces con los dos resultados?',o:['Sumo como vectores F′<sub>32</sub> y F″<sub>32</sub>','Sumo sus módulos'],a:0,e:'Las fuerzas parciales tienen direcciones distintas: se suman con el paralelogramo.',w:{1:'Tienen direcciones distintas: los módulos no se suman.'}}},
 {n:'Barra 2',
  f:[],x:[],
  q:[{q:'En el dibujo F<sub>32</sub> mide 83 mm (30 N por mm) y su brazo hasta O<sub>2</sub> mide 35 mm (escala 1:5). Par T<sub>12</sub>',u:'N·m',a:435.75,sen:AH,sa:1,er:[[87.15,'Te falta la escala de longitudes: 35 mm del dibujo son 175 mm reales.'],[14.525,'Te falta la escala de fuerzas: 1 mm son 30 N.'],[2.905,'Faltan las dos escalas.']],e:'F<sub>32</sub> = 2490 N, brazo 0,175 m.'}]}]};

window.TMM_FZ=X;
if(typeof module!=='undefined')module.exports=X;
})();
