// Planteamiento guiado de velocidades y aceleraciones de los problemas de examen, y páginas de solución.
// Términos: 'V:X' velocidad, 'A:X' aceleración, 'An:X' normal, 'At:X' tangencial, 'Ac:X' Coriolis.
// Cada paso: L y R (lados de la ecuación), x (términos de distracción), d (direcciones posibles),
// k: {término: [módulo 'k' conocido | 'u' desconocido | '0' nulo, dirección, por qué]}.
(function(){
const PL={
'2025e-1':{dat:'ω<sub>2</sub> = 10 rad/s constante. El pasador A va en la barra 2 y desliza por la ranura recta de la rueda 3, que apunta a O<sub>3</sub>.',
 d:['⊥ O2A','∥ O2A','⊥ O3A','∥ O3A (ranura)'],
 s:[{t:'Velocidades',L:['V:A2'],R:['V:A3','V:A2/3'],x:['V:A3/2','V:O3','V:A2O2'],
   k:{'V:A2':['k','⊥ O2A','A gira con la barra 2 alrededor de O2: ω2·O2A, perpendicular a O2A.'],'V:A3':['u','⊥ O3A','A3 es el punto de la rueda 3 bajo el pasador: gira alrededor de O3 con ω3 desconocida.'],'V:A2/3':['u','∥ O3A (ranura)','El pasador desliza por la ranura, que va según O3A.']}},
  {t:'Aceleraciones',L:['A:A2'],R:['An:A3O3','At:A3O3','An:A2/3','At:A2/3','Ac:A2A3'],x:['At:A2O2','Ac:A3A2'],
   k:{'A:A2':['k','∥ O2A','ω2 es constante: A2 solo tiene aceleración normal ω2²·O2A, hacia O2.'],'An:A3O3':['k','∥ O3A (ranura)','ω3²·O3A hacia O3, con la ω3 que acabas de calcular (la ranura apunta a O3, así que va según ella).'],'At:A3O3':['u','⊥ O3A','α3·O3A: α3 es lo que piden.'],'An:A2/3':['0','','La ranura es recta (ρ → ∞): no hay normal relativa.'],'At:A2/3':['u','∥ O3A (ranura)','Aceleración del pasador a lo largo de la ranura, desconocida.'],'Ac:A2A3':['k','⊥ O3A','2·ω3 × V_A2/3: se conocen ω3 y V_A2/3; es perpendicular a la ranura.']}}]},
'2025o-1':{dat:'La barra 2 gira a 2 rad/s constante. El pasador P es de la barra 2 y desliza por la ranura circular (centro C, R = 0,2 m) de la placa 3, que solo se traslada en horizontal.',
 d:['⊥ O2P','∥ O2P','Horizontal','Vertical','⊥ CP (tangente a la ranura)','∥ CP'],
 s:[{t:'Velocidades',L:['V:P2'],R:['V:P3','V:P2/3'],x:['V:P3/2','V:C'],
   k:{'V:P2':['k','⊥ O2P','P gira con la barra 2: ω2·O2P, perpendicular a O2P.'],'V:P3':['u','Horizontal','La placa 3 se traslada en horizontal: todos sus puntos tienen la misma velocidad horizontal.'],'V:P2/3':['u','⊥ CP (tangente a la ranura)','Visto desde la placa, P recorre la ranura circular: la velocidad relativa es tangente a ella.']}},
  {t:'Aceleraciones',L:['A:P2'],R:['A:P3','An:P2/3','At:P2/3','Ac:P2P3'],x:['At:P2O2','An:P3'],
   k:{'A:P2':['k','∥ O2P','ω2 constante: solo normal ω2²·O2P hacia O2.'],'A:P3':['u','Horizontal','La placa traslada en horizontal: aceleración horizontal, desconocida.'],'An:P2/3':['k','∥ CP','V²_P2/3/R hacia C: la ranura es curva, así que hay normal relativa.'],'At:P2/3':['u','⊥ CP (tangente a la ranura)','Tangencial relativa, desconocida.'],'Ac:P2P3':['0','','La placa 3 no gira (ω3 = 0): Coriolis es nula.']}}]},
'2024e-1':{dat:'El disco 2 gira a 1 rad/s constante. La corredera 3 va en el pasador P del disco y desliza por la ranura vertical del yugo 4, que se traslada en horizontal. A es del yugo; las barras 5 y 6 llevan las correderas verticales B y C.',
 d:['⊥ OP','∥ OP','Horizontal','Vertical','⊥ AB','∥ AB'],
 s:[{t:'Velocidad del yugo',L:['V:P3'],R:['V:P4','V:P3/4'],x:['V:P4/3','V:O'],
   k:{'V:P3':['k','⊥ OP','La corredera está articulada al disco en P: V_P3 = V_P2 = ω2·OP, perpendicular a OP.'],'V:P4':['u','Horizontal','El yugo se traslada en horizontal.'],'V:P3/4':['u','Vertical','La corredera desliza por la ranura vertical del yugo.']}},
  {t:'Velocidad de B',L:['V:B'],R:['V:A','V:BA'],x:['V:AB','V:P4'],
   k:{'V:B':['u','Vertical','B va en la corredera 7, que solo se mueve en vertical.'],'V:A':['k','Horizontal','A es del yugo: V_A = V_P4, que ya conoces.'],'V:BA':['u','⊥ AB','Giro de B alrededor de A en la barra 5, con ω5 desconocida.']}},
  {t:'Aceleración del yugo',L:['A:P3'],R:['A:P4','An:P3/4','At:P3/4','Ac:P3P4'],x:['At:P2O'],
   k:{'A:P3':['k','∥ OP','ω2 constante: normal ω2²·OP hacia O.'],'A:P4':['u','Horizontal','El yugo traslada en horizontal.'],'An:P3/4':['0','','La ranura es recta.'],'At:P3/4':['u','Vertical','Aceleración a lo largo de la ranura.'],'Ac:P3P4':['0','','El yugo no gira: Coriolis nula.']}},
  {t:'Aceleración de B',L:['A:B'],R:['A:A','An:BA','At:BA'],x:['Ac:BA'],
   k:{'A:B':['u','Vertical','B solo puede moverse en vertical.'],'A:A':['k','Horizontal','A es del yugo: A_A = A_P4, ya calculada.'],'An:BA':['k','∥ AB','ω5²·AB hacia A.'],'At:BA':['u','⊥ AB','α5·AB, con α5 desconocida.']}}]},
'2024o-1':{dat:'La rueda 2 rueda sin deslizar con v<sub>O</sub> = 3 m/s y a<sub>O</sub> = 1,5 m/s². La clavija B es de la rueda y desliza por la ranura de la barra 3, que gira alrededor de A.',
 d:['Horizontal','Vertical','⊥ OB','∥ OB','⊥ AB','∥ AB','La de la suma (ya calculada)'],
 s:[{t:'Velocidad de la clavija',L:['V:B2'],R:['V:O','V:B2O'],x:['V:B3','V:A'],
   k:{'V:B2':['k','La de la suma (ya calculada)','Sale de sumar los dos vectores conocidos.'],'V:O':['k','Horizontal','Dato: el centro avanza en horizontal a 3 m/s.'],'V:B2O':['k','⊥ OB','ω2 sale de la rodadura (ω2 = v_O/r): ω2·OB, perpendicular a OB.']}},
  {t:'Velocidades en la ranura',L:['V:B2'],R:['V:B3','V:B2/3'],x:['V:B3/2','V:O'],
   k:{'V:B2':['k','La de la suma (ya calculada)','La has calculado en el paso anterior.'],'V:B3':['u','⊥ AB','B3 es el punto de la barra 3 bajo la clavija: gira alrededor de A con ω3 desconocida.'],'V:B2/3':['u','∥ AB','La clavija desliza por la ranura, que va según AB.']}},
  {t:'Aceleración de la clavija',L:['A:B2'],R:['A:O','An:B2O','At:B2O'],x:['Ac:B2O'],
   k:{'A:B2':['k','La de la suma (ya calculada)','Suma de los tres conocidos.'],'A:O':['k','Horizontal','Dato: a_O = 1,5 m/s².'],'An:B2O':['k','∥ OB','ω2²·OB hacia O.'],'At:B2O':['k','⊥ OB','α2 = a_O/r por la rodadura: α2·OB.']}},
  {t:'Aceleraciones en la ranura',L:['A:B2'],R:['An:B3A','At:B3A','An:B2/3','At:B2/3','Ac:B2B3'],x:['Ac:B3B2','A:O'],
   k:{'A:B2':['k','La de la suma (ya calculada)','Del paso anterior.'],'An:B3A':['k','∥ AB','ω3²·AB hacia A.'],'At:B3A':['u','⊥ AB','α3·AB, con α3 desconocida.'],'An:B2/3':['0','','La ranura es recta.'],'At:B2/3':['u','∥ AB','Aceleración relativa a lo largo de la ranura.'],'Ac:B2B3':['k','⊥ AB','2·ω3 × V_B2/3: la guía (barra 3) gira, así que hay Coriolis.']}}]},
'2023e-1':{dat:'C se mueve a la derecha a 100 mm/s constante. La barra 4 (de C a A) se traslada en horizontal; la corredera 3 está articulada a 4 en A y desliza por la barra 2, que gira alrededor de O<sub>2</sub>.',
 d:['Horizontal','Vertical','⊥ O2A','∥ O2A (barra 2)'],
 s:[{t:'Velocidades',L:['V:A3'],R:['V:A2','V:A3/2'],x:['V:A2/3','V:O2'],
   k:{'V:A3':['k','Horizontal','La corredera está articulada a la barra 4, que traslada: V_A3 = V_A4 = V_C = 100 mm/s.'],'V:A2':['u','⊥ O2A','Punto de la barra 2 bajo la corredera: gira alrededor de O2 con ω2 desconocida.'],'V:A3/2':['u','∥ O2A (barra 2)','La corredera desliza a lo largo de la barra 2.']}},
  {t:'Aceleraciones',L:['A:A3'],R:['An:A2O2','At:A2O2','An:A3/2','At:A3/2','Ac:A3A2'],x:['Ac:A2A3','A:C'],
   k:{'A:A3':['0','','V_C es constante y la barra 4 traslada: A_A3 = A_C = 0.'],'An:A2O2':['k','∥ O2A (barra 2)','ω2²·O2A hacia O2, con la ω2 calculada.'],'At:A2O2':['u','⊥ O2A','α2·O2A: α2 es lo que piden.'],'An:A3/2':['0','','La barra 2 es recta (ρ → ∞).'],'At:A3/2':['u','∥ O2A (barra 2)','Aceleración relativa a lo largo de la barra.'],'Ac:A3A2':['k','⊥ O2A','2·ω2 × V_A3/2: la barra 2 gira.']}}]},
'2023o-3':{dat:'El disco 2 gira alrededor de O a 10,53 rad/s (se toma constante: el enunciado no da α<sub>2</sub>). La corredera 3 desliza por la ranura AC del disco y está articulada en B a la barra 4, que solo se mueve en horizontal.',
 d:['Horizontal','Vertical','⊥ OB','∥ OB','⊥ AC','∥ AC (ranura)'],
 s:[{t:'Velocidades',L:['V:B3'],R:['V:B2','V:B3/2'],x:['V:B2/3','V:O'],
   k:{'V:B3':['u','Horizontal','La corredera está articulada a la barra 4, que solo se mueve en horizontal.'],'V:B2':['k','⊥ OB','B2 es el punto del disco bajo la corredera: ω2·OB, perpendicular a OB.'],'V:B3/2':['u','∥ AC (ranura)','La corredera desliza por la ranura AC.']}},
  {t:'Aceleraciones',L:['A:B3'],R:['An:B2O','At:B2O','An:B3/2','At:B3/2','Ac:B3B2'],x:['Ac:B2B3'],
   k:{'A:B3':['u','Horizontal','B se mueve con la barra 4, en horizontal.'],'An:B2O':['k','∥ OB','ω2²·OB hacia O.'],'At:B2O':['0','','Con ω2 constante no hay tangencial.'],'An:B3/2':['0','','Ranura recta.'],'At:B3/2':['u','∥ AC (ranura)','Aceleración a lo largo de la ranura.'],'Ac:B3B2':['k','⊥ AC','2·ω2 × V_B3/2: el disco gira.']}}]},
'2021-4':{dat:'ω<sub>2</sub> = 200 rad/s (se toma constante). El extremo A de la barra 2 desliza por la guía recta de la barra 3, que gira alrededor de O<sub>3</sub>: es el par de 2 GDL en A.',
 d:['⊥ O2A','∥ O2A','⊥ O3A','∥ O3A','∥ guía de la barra 3 (BA)','⊥ guía de la barra 3'],
 s:[{t:'Velocidades',L:['V:A2'],R:['V:A3','V:A2/3'],x:['V:A3/2','V:B'],
   k:{'V:A2':['k','⊥ O2A','ω2·O2A, perpendicular a O2A.'],'V:A3':['u','⊥ O3A','Punto de la barra 3 que coincide con A: gira alrededor de O3, ω3 desconocida.'],'V:A2/3':['u','∥ guía de la barra 3 (BA)','A desliza por la guía de la barra 3.']}},
  {t:'Aceleraciones',L:['A:A2'],R:['An:A3O3','At:A3O3','An:A2/3','At:A2/3','Ac:A2A3'],x:['At:A2O2'],
   k:{'A:A2':['k','∥ O2A','ω2 constante: solo normal ω2²·O2A hacia O2.'],'An:A3O3':['k','∥ O3A','ω3²·O3A hacia O3.'],'At:A3O3':['u','⊥ O3A','α3·O3A, con α3 desconocida.'],'An:A2/3':['0','','La guía es recta.'],'At:A2/3':['u','∥ guía de la barra 3 (BA)','A lo largo de la guía.'],'Ac:A2A3':['k','⊥ guía de la barra 3','2·ω3 × V_A2/3.']}}]},
'2020-2':{dat:'ω<sub>2</sub> = 10 rad/s y α<sub>2</sub> = 15 rad/s², ambas horarias. La barra 3 (A-B-C) lleva la corredera horizontal C; la barra 4 (B-D) lleva la corredera vertical D.',
 d:['⊥ O2A','∥ O2A','⊥ AC (barra 3)','∥ AC (barra 3)','⊥ BD','∥ BD','Horizontal','Vertical','La de B (ya calculada)'],
 s:[{t:'Velocidad de C',L:['V:C'],R:['V:A','V:CA'],x:['V:AC','V:B'],
   k:{'V:C':['u','Horizontal','La corredera 5 solo se mueve en horizontal.'],'V:A':['k','⊥ O2A','ω2·O2A, perpendicular a la manivela.'],'V:CA':['u','⊥ AC (barra 3)','Giro de C alrededor de A en la barra 3.']}},
  {t:'Velocidad de D',L:['V:D'],R:['V:B','V:DB'],x:['V:BD','V:A'],
   k:{'V:D':['u','Vertical','La corredera 6 solo se mueve en vertical.'],'V:B':['k','La de B (ya calculada)','B es de la barra 3: sale de la imagen de velocidades (en el polígono, b está en el segmento ac, en el punto medio porque AB = BC).'],'V:DB':['u','⊥ BD','Giro de D alrededor de B en la barra 4.']}},
  {t:'Aceleración de C',L:['A:C'],R:['An:AO2','At:AO2','An:CA','At:CA'],x:['Ac:CA'],
   k:{'A:C':['u','Horizontal','C solo se mueve en horizontal.'],'An:AO2':['k','∥ O2A','ω2²·O2A hacia O2.'],'At:AO2':['k','⊥ O2A','α2·O2A: α2 = 15 rad/s² es dato.'],'An:CA':['k','∥ AC (barra 3)','ω3²·AC hacia A, con ω3 del polígono de velocidades.'],'At:CA':['u','⊥ AC (barra 3)','α3·AC, desconocida.']}},
  {t:'Aceleración de D',L:['A:D'],R:['A:B','An:DB','At:DB'],x:['Ac:DB'],
   k:{'A:D':['u','Vertical','D solo se mueve en vertical.'],'A:B':['k','La de B (ya calculada)','Por la imagen de aceleraciones de la barra 3.'],'An:DB':['k','∥ BD','ω4²·BD hacia B.'],'At:DB':['u','⊥ BD','α4·BD, desconocida.']}}]},
'2020-3':{dat:'El disco 2 gira alrededor de O. La bola 3 se mueve sobre él con velocidad relativa constante de 1,2 m/s por una trayectoria circular de centro C y radio ρ = R. En A la velocidad absoluta de la bola es horizontal, y el disco frena a 3 rad/s².',
 d:['Horizontal','Vertical','⊥ OA','∥ OA','⊥ CA (tangente a la trayectoria)','∥ CA','Desconocida (módulo y dirección)'],
 s:[{t:'Velocidades',L:['V:A3'],R:['V:A2','V:A3/2'],x:['V:A2/3','V:C'],
   k:{'V:A3':['u','Horizontal','Dato: la velocidad absoluta de la bola en A solo tiene componente horizontal.'],'V:A2':['u','⊥ OA','Punto del disco bajo la bola: ω·OA con ω desconocida (es lo que piden).'],'V:A3/2':['k','⊥ CA (tangente a la trayectoria)','1,2 m/s, tangente a la trayectoria circular de centro C.']}},
  {t:'Aceleraciones',L:['A:A3'],R:['An:A2O','At:A2O','An:A3/2','At:A3/2','Ac:A3A2'],x:['Ac:A2A3'],
   k:{'A:A3':['u','Desconocida (módulo y dirección)','Es lo que piden: sus dos componentes son las incógnitas.'],'An:A2O':['k','∥ OA','ω²·OA hacia O, con la ω del apartado a.'],'At:A2O':['k','⊥ OA','α·OA, con α = 3 rad/s² (frenando).'],'An:A3/2':['k','∥ CA','V²_rel/ρ hacia C: la trayectoria relativa es curva.'],'At:A3/2':['0','','La velocidad relativa es constante en módulo.'],'Ac:A3A2':['k','∥ CA','2·ω × V_A3/2, perpendicular a la velocidad relativa: según CA.']}}]},
'2019-2':{dat:'El disco 2 rueda sin deslizar a ω<sub>2</sub> = 2 rad/s horaria constante. A es del disco (CA = 0,75 m, sobre C). La barra 3 está articulada en A y desliza por el bloque 4, que gira alrededor del punto fijo B: ω<sub>4</sub> = ω<sub>3</sub>.',
 d:['Horizontal','Vertical','⊥ AB (barra 3)','∥ AB (barra 3)'],
 s:[{t:'Velocidades',L:['V:A','V:B3A'],R:['V:B3/4'],x:['V:B4','V:C'],
   k:{'V:A':['k','Horizontal','El CIR del disco es el contacto O; A está en la vertical de O, así que V_A = ω2·OA en horizontal.'],'V:B3A':['u','⊥ AB (barra 3)','Giro de B3 alrededor de A en la barra 3, con ω3 desconocida.'],'V:B3/4':['u','∥ AB (barra 3)','V_B3 = V_B4 + V_B3/4 y V_B4 = 0 (B es fijo): la barra solo desliza por el bloque, según AB.']}},
  {t:'Aceleraciones',L:['A:A','An:B3A','At:B3A'],R:['At:B3/4','Ac:B3B4'],x:['An:B3/4','A:B4'],
   k:{'A:A':['k','Vertical','ω2 constante y C con velocidad constante: A_A = ω2²·CA, hacia C (vertical).'],'An:B3A':['k','∥ AB (barra 3)','ω3²·AB hacia A.'],'At:B3A':['u','⊥ AB (barra 3)','α3·AB, con α3 desconocida.'],'At:B3/4':['u','∥ AB (barra 3)','Deslizamiento de la barra en el bloque.'],'Ac:B3B4':['k','⊥ AB (barra 3)','2·ω4 × V_B3/4, con ω4 = ω3: el bloque gira.']}}]},
'2019-4':{dat:'La barra semicircular 3 tiene A en una guía vertical y B en una horizontal; B va a la derecha a 5 m/s constante. A, C y B están en la misma vertical.',
 d:['Horizontal','Vertical'],
 s:[{t:'Velocidades',L:['V:A'],R:['V:B','V:AB'],x:['V:BA','V:C'],
   k:{'V:A':['u','Vertical','A va en la guía vertical.'],'V:B':['k','Horizontal','Dato: 5 m/s a la derecha.'],'V:AB':['u','Horizontal','Perpendicular a AB, que aquí es vertical. Por eso sale V_A = 0 y ω3 = V_B/AB.']}},
  {t:'Aceleraciones',L:['A:A'],R:['A:B','An:AB','At:AB'],x:['Ac:AB'],
   k:{'A:A':['u','Vertical','A solo se mueve en vertical.'],'A:B':['0','','B va a velocidad constante en línea recta.'],'An:AB':['k','Vertical','ω3²·AB, de A hacia B (según AB, vertical).'],'At:AB':['u','Horizontal','α3·AB, perpendicular a AB.']}}]},
'2018-2':{dat:'La barra 4 gira alrededor de O<sub>4</sub> a 1 rad/s constante. El pistón 3 desliza por el tramo recto (horizontal) de la barra 4 y está articulado en A a la placa triangular 2, que gira alrededor de O<sub>2</sub>.',
 d:['⊥ O4A','⊥ O2A','∥ barra 4 (horizontal)','Vertical','⊥ O2B','⊥ AB','La de A (ya calculada)'],
 s:[{t:'Velocidad de A',L:['V:A3'],R:['V:A4','V:A3/4'],x:['V:A4/3','V:O2'],
   k:{'V:A3':['u','⊥ O2A','El pistón está articulado a la placa 2: V_A3 = V_A2, perpendicular a O2A, con ω2 desconocida.'],'V:A4':['k','⊥ O4A','Punto de la barra 4 que coincide con A: ω4·O4A.'],'V:A3/4':['u','∥ barra 4 (horizontal)','El pistón desliza a lo largo de la barra 4.']}},
  {t:'Velocidad de B',L:['V:B'],R:['V:A2','V:BA'],x:['V:AB','V:A4'],
   k:{'V:B':['u','⊥ O2B','B es de la placa 2, que gira alrededor de O2.'],'V:A2':['k','La de A (ya calculada)','Del paso anterior.'],'V:BA':['u','⊥ AB','Giro de B alrededor de A en la placa (en el polígono, la imagen de la placa).']}}]},
'2018-3':{dat:'La placa 2 gira alrededor de A con ω = 6 rad/s y α = 20 rad/s². El pasador P (3) recorre la ranura circular (centro C, radio 4 cm) con u = 16 cm/s constante respecto de la placa.',
 d:['⊥ AP','∥ AP','⊥ CP (tangente a la ranura)','∥ CP','Desconocida (módulo y dirección)'],
 s:[{t:'Velocidades',L:['V:P3'],R:['V:P2','V:P3/2'],x:['V:P2/3','V:C'],
   k:{'V:P3':['u','Desconocida (módulo y dirección)','Es lo que piden.'],'V:P2':['k','⊥ AP','Punto de la placa bajo el pasador: ω·AP, perpendicular a AP.'],'V:P3/2':['k','⊥ CP (tangente a la ranura)','u = 16 cm/s, tangente a la ranura.']}},
  {t:'Aceleraciones',L:['A:P3'],R:['An:P2A','At:P2A','An:P3/2','At:P3/2','Ac:P3P2'],x:['Ac:P2P3'],
   k:{'A:P3':['u','Desconocida (módulo y dirección)','Es lo que piden.'],'An:P2A':['k','∥ AP','ω²·AP hacia A.'],'At:P2A':['k','⊥ AP','α·AP, con α = 20 rad/s².'],'An:P3/2':['k','∥ CP','u²/r hacia C: la ranura es circular.'],'At:P3/2':['0','','u es constante.'],'Ac:P3P2':['k','∥ CP','2·ω × V_P3/2: perpendicular a la velocidad relativa, es decir, según CP.']}}]},
'2024o-3':{dat:'La barra AB tiene A en una guía horizontal, que se mueve a velocidad constante, y B en una vertical. Datos: ω<sub>3</sub> = 15 rad/s y α<sub>3</sub> = −389,7 rad/s².',
 d:['Horizontal','Vertical','⊥ AB','∥ AB','La de la suma (ya calculada)'],
 s:[{t:'Velocidades',L:['V:B'],R:['V:A','V:BA'],x:['V:AB','V:G'],
   k:{'V:B':['u','Vertical','B va en la guía vertical.'],'V:A':['k','Horizontal','A se mueve en horizontal (dato).'],'V:BA':['u','⊥ AB','Giro de B alrededor de A; con este paso se comprueba ω3.']}},
  {t:'Aceleración de G',L:['A:G'],R:['A:A','An:GA','At:GA'],x:['Ac:GA'],
   k:{'A:G':['k','La de la suma (ya calculada)','Sale de sumar los términos conocidos.'],'A:A':['0','','A se mueve a velocidad constante en línea recta.'],'An:GA':['k','∥ AB','ω3²·AG hacia A.'],'At:GA':['k','⊥ AB','α3·AG, con α3 dato.']}}]},
'2025o-2':{dat:'El disco 2 gira alrededor de O (no de su centro C) con ω<sub>2</sub> = 10 rad/s y α<sub>2</sub> = 20 rad/s². La biela 3 une A con el pistón 4, que se mueve en vertical.',
 d:['⊥ OA','∥ OA','⊥ AB','∥ AB','Horizontal','Vertical'],
 s:[{t:'Velocidades',L:['V:B'],R:['V:A','V:BA'],x:['V:AB','V:C'],
   k:{'V:B':['u','Vertical','El pistón solo se mueve por su guía vertical.'],'V:A':['k','⊥ OA','A gira alrededor de O: ω2·OA, perpendicular a OA.'],'V:BA':['u','⊥ AB','Giro de B alrededor de A en la biela.']}},
  {t:'Aceleraciones',L:['A:B'],R:['An:AO','At:AO','An:BA','At:BA'],x:['Ac:BA'],
   k:{'A:B':['u','Vertical','El pistón solo acelera en vertical.'],'An:AO':['k','∥ OA','ω2²·OA hacia O.'],'At:AO':['k','⊥ OA','α2·OA, con α2 = 20 rad/s².'],'An:BA':['k','∥ AB','ω3²·AB hacia A.'],'At:BA':['u','⊥ AB','α3·AB, desconocida.']}}]},
'2023e-2':{dat:'BE y CF miden 300 mm y forman el mismo ángulo γ: con AD forman un paralelogramo. BE gira a 5 rad/s antihoraria y frena a 4 rad/s².',
 d:['⊥ EB','∥ EB','⊥ FC','∥ FC','⊥ BC (barra AD)','∥ BC (barra AD)','La de B (ya calculada)'],
 s:[{t:'Velocidades',L:['V:C'],R:['V:B','V:CB'],x:['V:BC','V:E'],
   k:{'V:C':['u','⊥ FC','C gira con la biela CF alrededor de F.'],'V:B':['k','⊥ EB','ω_BE·EB, perpendicular a EB.'],'V:CB':['u','⊥ BC (barra AD)','Giro de C alrededor de B en la barra AD. Como EB ∥ FC, sale V_CB = 0: la barra AD no gira, se traslada.']}},
  {t:'Aceleración de G',L:['A:G'],R:['A:B','An:GB','At:GB'],x:['Ac:GB'],
   k:{'A:G':['k','La de B (ya calculada)','La barra AD se traslada: todos sus puntos tienen la misma aceleración que B.'],'A:B':['k','La de B (ya calculada)','A_B = ω²·EB (hacia E) + α·EB (⊥ EB), con los datos de BE.'],'An:GB':['0','','ω_AD = 0.'],'At:GB':['0','','α_AD = 0 (el paralelogramo se mantiene).']}}]}
};
// Páginas de cada problema (enunciado y solución) dentro de img/sol/.
const SOL={
'2025e-1':['25e-0','25e-1','25e-2'],'2025e-2':['25e-2','25e-3','25e-4','25e-5'],'2025e-3':['25e-6','25e-7'],
'2025o-1':['25o-0','25o-1','25o-2'],'2025o-2':['25o-3','25o-4'],'2025o-3':['25o-5','25o-6'],
'2024e-1':['24e-3','24e-4','24e-5'],'2024e-2':['24e-6','24e-7','24e-8','24e-9'],'2024e-3':['24e-10','24e-11','24e-12','24e-13'],
'2024o-1':['24o-0','24o-1'],'2024o-2':['24o-2'],'2024o-3':['24o-3'],
'2023e-1':['23e-4','23e-5','23e-6'],'2023e-2':['23e-7','23e-8'],'2023e-3':['23e-9','23e-10'],
'2023o-1':['23o-0','23o-1','23o-2','23o-3'],'2023o-2':['23o-4','23o-5'],'2023o-3':['23o-6','23o-8'],
'2021-1':['21-0'],'2021-2':['21-1'],'2021-3':['21-2'],'2021-4':['21-2','21-3'],'2021-5':['21-4','21-5'],
'2020-1':['20-0'],'2020-2':['20-1'],'2020-3':['20-2','20-3'],'2020-4':['20-3','20-4'],
'2019-1':['19-0'],'2019-2':['19-1','19-2'],'2019-3':['19-3','19-4','19-5'],'2019-4':['19-5','19-6','19-7'],
'2018-1':['18-0'],'2018-2':['18-1','18-2'],'2018-3':['18-3'],'2018-4':['18-4','18-5']};
window.TMM_PL=PL;window.TMM_SOL=SOL;

const MOD={k:'Conocido',u:'Desconocido','0':'Nulo'};
const tn=s=>{const[k,x]=s.split(':');const sub=`<sub>${x}</sub>`;return k==='V'?'V'+sub:k==='A'?'A'+sub:'A<sup>'+k[1]+'</sup>'+sub;};
const tt=s=>tn(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
let D,st;
const PR=window.TMM_PR,EN=new Set(['2025e-1','2025e-2','2025e-3','2025o-1','2025o-2','2025o-3','2024e-1','2024e-2','2024e-3','2024o-1','2024o-2','2024o-3','2023e-1','2023e-2','2023e-3','2023o-1','2023o-2','2023o-3']);
window.TMM_EN=EN;
const plSt={};// estado del planteamiento por problema mientras la página está abierta
const MET={rel:'Movimiento relativo: ecuación vectorial de velocidades y aceleraciones',eq:'Equilibrio: diagrama de sólido libre, con inercia si hay aceleración',cir:'CIR o polígonos a escala',gdl:'Contar barras y pares: Kutzbach o Grashof',tr:'Relación de transmisión y potencia'};
const KIND=['No supe empezar','Planteamiento','Dirección de un vector','Signo o sentido','Cálculo o unidades'];
const fig=k=>EN.has(k)?`<div class="plfig en"><img src="img/en/${k}.jpg" alt="Enunciado del examen"></div>`:`<div class="plfig"><img src="img/ex/${k}.jpg" alt="Figura del enunciado"></div>`;
function css(){if(document.getElementById('plcss'))return;const s=document.createElement('style');s.id='plcss';s.textContent=`
#pldlg{border:0;padding:0;border-radius:16px;width:min(920px,96vw);max-height:94vh;background:var(--panel);color:var(--ink)}
#pldlg::backdrop{background:#0008}
.plh{position:sticky;top:0;background:var(--panel);display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--line);z-index:2}
.plh h2{margin:0;font-size:20px;line-height:1.2}
@media(max-width:560px){.plh{display:block;padding:10px 14px}.plh>div:first-child{padding-right:48px}.plh .btns{flex-wrap:nowrap;margin-top:8px}.plh .btns .b{padding:6px 8px;font-size:13px}.plh [data-pl=close]{position:absolute;top:10px;right:14px;min-width:42px}}
.plb{padding:12px 16px 20px}
.plfig{background:#fff;border-radius:10px;padding:6px;text-align:center}.plfig img{max-width:100%;max-height:42vh}
.pltabs{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 6px}
.pltabs button{min-height:40px;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:500 14px Geist,system-ui,sans-serif;cursor:pointer}
.pltabs button[aria-pressed=true]{background:var(--l3);border-color:var(--l3);color:#fff}
.pltabs button.done::after{content:' ✓'}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}
.chips button{min-height:40px;padding:4px 10px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:500 16px Geist,system-ui,sans-serif;cursor:pointer}
.chips button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.pleq{font-size:20px;padding:10px 12px;background:var(--bg);border-radius:10px;margin:8px 0;min-height:48px}
.plt{border-collapse:collapse;width:100%;font-size:15px}.plt td,.plt th{text-align:left;padding:6px 4px;border-bottom:1px solid var(--line)}.plt select{width:100%}
.plsol img{width:100%;border:1px solid var(--line);border-radius:6px;margin-bottom:10px;background:#fff}
.plnote{font-size:14px;color:var(--mute)}
.plfig.en img{max-height:none;width:100%}
.plb h3{margin:16px 0 4px;font-size:17px}
.fzo{display:flex;flex-direction:column;gap:6px;margin:6px 0}.fzo .b{text-align:left;font-size:15px}.b.fok{border-color:var(--l4);box-shadow:inset 0 0 0 2px var(--l4)}.b.fko{border-color:#d1342f;box-shadow:inset 0 0 0 2px #d1342f}
.fzo .b.fok:disabled{opacity:1}.b:disabled{opacity:.5;cursor:default}
.fzq{padding:10px 0;border-bottom:1px solid var(--line)}.fzn{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.fzn input,.plta{font:17px Geist,system-ui,sans-serif;min-height:44px;padding:6px 10px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}.fzn input{width:130px}.plta{width:100%;font-size:16px}
.fzd{width:100%;max-width:560px;height:auto;background:var(--bg);border-radius:10px;display:block;margin:10px 0 0}`;document.head.appendChild(s);}
function dlg(){css();if(!D){D=document.createElement('dialog');D.id='pldlg';D.setAttribute('aria-label','Problema de examen');document.body.appendChild(D);D.addEventListener('click',onClick);D.addEventListener('change',onChange);}return D;}
function open(key,mode,meta){st={key,mode,meta,step:0,steps:plSt[key]=plSt[key]||{},sp:0,hide:mode==='id'};draw();const d=dlg();if(!d.open)d.showModal();d.scrollTop=0;}
function head(){const m=st.meta;return`<div class="plh"><div><p class="plnote" style="margin:0">${m.conv} · ${m.pp}</p><h2>${st.hide?'Problema sorpresa':m.tit}</h2></div><div class="btns">${st.mode==='id'?'':`${PL[st.key]?`<button class="b ${st.mode==='pl'?'p':''}" data-pl="mode" data-m="pl">Velocidades y aceleraciones</button>`:''}${window.TMM_FZ[st.key]?`<button class="b ${st.mode==='fz'?'p':''}" data-pl="mode" data-m="fz">Fuerzas</button>`:''}<button class="b ${st.mode==='sol'?'p':''}" data-pl="mode" data-m="sol">Solución</button>`}<button class="b" data-pl="close" aria-label="Cerrar">✕</button></div></div>`;}
function draw(){const d=dlg(),m=st.meta;let h=head()+'<div class="plb">';
 if(st.mode==='sol')h+=solHTML();
 else if(st.mode==='id')h+=idHTML();
 else if(st.mode==='fz')h+=fig(st.key)+window.TMM_FZUI.html(st.key);
 else{const P=PL[st.key];h+=fig(st.key)+`<p style="margin:8px 0 0">${P.dat}</p><p class="plnote" style="margin:2px 0 0"><b>Piden:</b> ${m.pide}</p>`;
  h+=`<div class="pltabs">${P.s.map((s,i)=>`<button data-pl="step" data-i="${i}" aria-pressed="${i===st.step}" class="${(st.steps[i]||{}).ok?'done':''}">${i+1}. ${s.t}</button>`).join('')}</div>`;
  h+=stepHTML(P,st.step);}
 d.innerHTML=h+'</div>';}
function solHTML(){const k=st.key,pg=SOL[k],r=PR.get(k)||{};
 if(!st.sol){if(!(PR.prof()||r.lv||st.seen)){const done=Object.values(st.steps).some(x=>x&&x.ok);
   return fig(k)+`<h3>Antes de abrirla, cuenta qué te ha salido a ti</h3><p class="plnote">Escribe tu resultado o en qué punto te has atascado. ${done?'Ya has hecho parte del planteamiento: sigue en papel desde ahí. ':''}Mirar la solución sin haberlo intentado da sensación de saberlo, pero luego no sale en el examen.</p><textarea class="plta" id="pltry" rows="3" aria-label="Mi resultado o dónde me he atascado">${PR.esc(r.try||'')}</textarea><div class="btns" style="margin-top:8px"><button class="b p" data-pl="unlock">Abrir la solución</button></div><p class="fb ko" id="plerr" role="status"></p>`;}
  st.sol=true;}
 const all=st.sp>=pg.length-1;
 let h=`<p class="plnote">Solución del examen, página ${st.sp+1} de ${pg.length}. ${r.try?`Tú escribiste: «${PR.esc(r.try)}»`:''}</p><div class="plsol">${pg.slice(0,st.sp+1).map(p=>`<img src="img/sol/${p}.jpg" alt="Página de la solución">`).join('')}</div>`;
 if(!all)h+=`<p class="plnote">Si ya ves el paso que te faltaba, vuelve al papel y termina tú antes de seguir.</p><div class="btns"><button class="b p" data-pl="nextp">Ver la página siguiente</button></div>`;
 if(st.graded)h+=`<div class="exp" style="margin-top:12px">${st.graded}</div>`;
 else h+=`<h3>¿Cómo te ha salido?</h3><div class="chips">${[['solo','Bien y sin ayuda'],['ayuda','Bien, con ayuda'],['mal','Con fallos o a medias']].map(([v,t])=>`<button data-pl="g" data-v="${v}" aria-pressed="${st.g===v}">${t}</button>`).join('')}</div>`+(st.g&&st.g!=='solo'?`<p style="margin:10px 0 0">¿Qué ha fallado?</p><div class="chips">${KIND.map(t=>`<button data-pl="kind" data-v="${t}" aria-pressed="${st.kd===t}">${t}</button>`).join('')}</div><input class="plta" id="plnota" maxlength="240" aria-label="Mi error en una frase" placeholder="Tu error en una frase" value="${PR.esc(st.nota||'')}">`:'')+(st.g?`<div class="btns" style="margin-top:8px"><button class="b p" data-pl="gsave">Guardar</button></div>`:'')+'<p class="fb ko" id="plerr" role="status"></p>';
 return h;}
function idHTML(){const tm=st.meta.tm,ok=st.idv===tm;return fig(st.key)+`<p class="plnote"><b>Piden:</b> ${st.meta.pide}</p><h3>¿Con qué método lo atacas?</h3><p class="plnote">En el examen nadie te dice el tema. Decídelo tú antes de empezar.</p><div class="fzo">${Object.entries(MET).map(([k,t])=>`<button class="b${st.idv===k?(k===tm?' fok':' fko'):''}" data-pl="met" data-v="${k}"${ok?' disabled':''}>${t}</button>`).join('')}</div>`+(st.idv==null?'':ok?`<p class="fb ok">Sí. Es «${st.meta.tit}», ${st.meta.conv}.</p><div class="btns">${PL[st.key]?'<button class="b p" data-pl="mode" data-m="pl">Plantear velocidades y aceleraciones</button>':''}${window.TMM_FZ[st.key]?'<button class="b p" data-pl="mode" data-m="fz">Plantear las fuerzas</button>':''}<button class="b" data-pl="mode" data-m="sol">Hacerlo en papel y comparar</button></div>`:'<p class="fb ko">No es el camino corto. Mira qué te piden: ¿velocidades, fuerzas, grados de libertad, una relación de giro?</p>');}
function hintEq(s,S){return`Pista: a la izquierda va ${s.L.map(tn).join(' + ')}, y a la derecha hay ${s.R.length} término${s.R.length>1?'s':''}. Uno de ellos es ${tn(s.R[0])}.`;}
function stepHTML(P,i){const s=P.s[i],S=st.steps[i]=st.steps[i]||{l:[],r:[],ph:1};
 const all=[...new Set([...s.L,...s.R,...s.x])].sort();
 const row=(side)=>`<div class="chips" role="group" aria-label="Lado ${side==='l'?'izquierdo':'derecho'}">${all.map(t=>`<button data-pl="chip" data-side="${side}" data-t="${t}" aria-pressed="${S[side].includes(t)}">${tn(t)}</button>`).join('')}</div>`;
 const eq=(S.l.length?S.l.map(tn).join(' + '):'…')+' = '+(S.r.length?S.r.map(tn).join(' + '):'…');
 let h=`<h3 style="margin:10px 0 4px">a) Escribe la ecuación vectorial</h3><p class="plnote">Pulsa los vectores de cada lado. Un mismo punto con subíndice 3/2 es el movimiento de 3 visto desde 2.</p><p style="margin:6px 0 0">Lado izquierdo</p>${row('l')}<p style="margin:6px 0 0">Lado derecho</p>${row('r')}<div class="pleq">${eq}</div><div class="btns"><button class="b p" data-pl="c1">Comprobar ecuación</button>${S.ph>=2?'':`<button class="b" data-pl="hint1"${(S.n1||0)>=1||PR.prof()?'':' disabled'}>Pista</button><button class="b" data-pl="show1"${(S.n1||0)>=2||PR.prof()?'':' disabled'}>Ver la ecuación</button>`}</div>${S.ph>=2||PR.prof()?'':'<p class="plnote" style="margin:4px 0 0">La pista se abre tras un intento, y la ecuación, tras dos.</p>'}<p class="fb">${S.f1||''}</p>`;
 if(S.ph>=2){const terms=[...s.L,...s.R];
  h+=`<h3 style="margin:14px 0 4px">b) ¿Qué sabes de cada vector?</h3><div class="tw"><table class="plt"><thead><tr><th>Vector</th><th>Módulo</th><th>Dirección</th><th></th></tr></thead><tbody>`+
  terms.map((t,j)=>{const r=(S.tb||{})[t]||{};return`<tr><td>${tn(t)}</td><td><select data-row="${j}" data-f="m" aria-label="Módulo de ${tt(t)}"><option value="">elige</option>${Object.entries(MOD).map(([k,v])=>`<option value="${k}"${r.m===k?' selected':''}>${v}</option>`).join('')}</select></td><td>${r.m==='0'?'<span class="plnote">—</span>':`<select data-row="${j}" data-f="d" aria-label="Dirección de ${tt(t)}"><option value="">elige</option>${P.d.map(x=>`<option${r.d===x?' selected':''}>${x}</option>`).join('')}</select>`}</td><td>${r.ok===true?'<span class="ok">✓</span>':r.ok===false?'<span class="ko">✗</span>':''}</td></tr>`;}).join('')+
  `</tbody></table></div><div class="btns" style="margin-top:8px"><button class="b p" data-pl="c2">Comprobar tabla</button>${S.ok?'':`<button class="b" data-pl="show2"${(S.n2||0)>=2||PR.prof()?'':' disabled'}>Ver la tabla${(S.n2||0)>=2||PR.prof()?' resuelta':' (tras 2 intentos)'}</button>`}</div><div>${S.f2||''}</div>`;}
 if(S.ok){const unk=[...s.L,...s.R].filter(t=>s.k[t][0]==='u');
  h+=`<div class="exp" style="margin-top:10px">${unk.length?'Incógnitas: ':''}${unk.map(t=>s.k[t][1].startsWith('Desconocida')?'módulo y dirección de '+tn(t):'módulo de '+tn(t)).join(' y ')}${unk.length?'. ':''}${unk.length?`Una ecuación vectorial en el plano da dos ecuaciones escalares (x e y), así que con dos incógnitas se resuelve. Proyecta en x e y, o dibuja el polígono.`:'No hay incógnitas: el vector sale de sumar los conocidos. Lo usarás en el paso siguiente.'}</div><div class="btns" style="margin-top:8px">${i<PL[st.key].s.length-1?`<button class="b p" data-pl="step" data-i="${i+1}">Siguiente: ${PL[st.key].s[i+1].t} →</button>`:''}<button class="b" data-pl="mode" data-m="sol">Resuélvelo en papel y compara</button></div>`;}
 return h;}
function same(a,b){return a.length===b.length&&a.every(x=>b.includes(x));}
function onChange(ev){const e=ev.target;if(e.dataset.fz){if(window.TMM_FZUI.change(e))draw();return;}if(!e.dataset.row)return;const P=PL[st.key],s=P.s[st.step],S=st.steps[st.step],t=[...s.L,...s.R][+e.dataset.row];S.tb=S.tb||{};S.tb[t]=S.tb[t]||{};S.tb[t][e.dataset.f]=e.value;delete S.tb[t].ok;if(e.dataset.f==='m')draw();}
function onClick(ev){const z=ev.target.closest('button[data-fz]');if(z){if(window.TMM_FZUI.click(z)){draw();if(z.dataset.fz==='tab'){const t=D.querySelector('.pltabs');if(t)t.scrollIntoView({block:'nearest'});}}return;}
 const b=ev.target.closest('[data-pl]');if(!b)return;const a=b.dataset.pl;
 const keep=()=>{const n=document.getElementById('plnota');if(n)st.nota=n.value;};
 if(a==='unlock'){const v=document.getElementById('pltry').value.trim();if(v.length<4){document.getElementById('plerr').textContent='Escribe algo antes: un número, una ecuación o dónde te paras.';return;}PR.touch(st.key,{try:v.slice(0,400),t:Date.now()});st.seen=true;st.sol=true;draw();return;}
 if(a==='nextp'){keep();st.sp++;draw();return;}
 if(a==='g'){keep();st.g=b.dataset.v;draw();return;}
 if(a==='kind'){keep();st.kd=b.dataset.v;draw();return;}
 if(a==='gsave'){keep();if(st.g!=='solo'&&!st.kd){document.getElementById('plerr').textContent='Elige qué ha fallado.';return;}PR.problem(st.key,st.g);if(st.g!=='solo')PR.error(st.key,st.kd,st.nota);st.graded=st.g==='solo'?'Guardado: resuelto solo.':`Guardado. Este problema volverá a salir en ${st.g==='mal'?2:3} días.`;draw();return;}
 if(a==='met'){st.idv=b.dataset.v;if(st.idv===st.meta.tm)st.hide=false;draw();return;}
 if(a==='close')return D.close();
 if(a==='mode'){st.mode=b.dataset.m;st.hide=false;draw();D.scrollTop=0;return;}
 if(a==='step'){st.step=+b.dataset.i;draw();return;}
 const P=PL[st.key],s=P.s[st.step],S=st.steps[st.step];
 if(a==='chip'){const side=b.dataset.side,t=b.dataset.t,o=side==='l'?'r':'l';S[side]=S[side].includes(t)?S[side].filter(x=>x!==t):[...S[side],t];S[o]=S[o].filter(x=>x!==t);draw();return;}
 if(a==='hint1'){S.h=1;S.f1=hintEq(s,S);draw();return;}
 if(a==='c1'&&!(S.l.length&&S.r.length)){S.f1='<span class="ko">Pon al menos un vector a cada lado.</span>';draw();return;}
 if(a==='c1'||a==='show1'){if(a==='show1'){S.h=1;S.l=[...s.L];S.r=[...s.R];}
  const ok=(same(S.l,s.L)&&same(S.r,s.R))||(same(S.l,s.R)&&same(S.r,s.L));
  if(ok){S.ph=Math.max(S.ph,2);S.f1='<span class="ok">Correcta.</span>';}
  else{S.n1=(S.n1||0)+1;const want=[...s.L,...s.R],have=[...S.l,...S.r],extra=have.filter(t=>!want.includes(t)),miss=want.filter(t=>!have.includes(t));
   S.f1=`<span class="ko">No es correcta.</span> `+(extra.length?`Sobra algún término (${extra.map(tn).join(', ')}). `:'')+(miss.length?`Falta${miss.length>1?'n':''} ${miss.length} término${miss.length>1?'s':''}. `:'')+(!extra.length&&!miss.length?'Los términos están bien, pero no en el lado correcto.':'');}
  draw();return;}
 if(a==='c2'&&[...s.L,...s.R].some(t=>{const r=(S.tb||{})[t]||{};return!r.m||(r.m!=='0'&&!r.d);})){S.f2='<p class="fb ko">Rellena todas las filas antes de comprobar.</p>';draw();return;}
 if(a==='c2'||a==='show2'){let all=true,msg='';S.tb=S.tb||{};if(a==='show2')S.h=1;
  [...s.L,...s.R].forEach(t=>{const k=s.k[t];if(a==='show2')S.tb[t]={m:k[0],d:k[1]};const r=S.tb[t]=S.tb[t]||{};const ok=r.m===k[0]&&(k[0]==='0'||r.d===k[1]);r.ok=ok;if(!ok){all=false;msg+=`<p class="exp"><b>${tn(t)}</b>: ${r.m!==k[0]?'revisa el módulo. ¿Es un dato, se calcula con lo anterior o se anula?':'revisa la dirección. ¿Ese punto gira, desliza o se traslada?'}</p>`;}});
  if(all){S.ok=true;PR.touch(st.key,{pl:P.s.every((_,j)=>(st.steps[j]||{}).ok)?1:0,t:Date.now()});S.f2='<p class="fb ok">Todo correcto.</p>'+[...s.L,...s.R].map(t=>`<p class="exp"><b>${tn(t)}</b>: ${s.k[t][2]}</p>`).join('');}
  else{S.ok=false;S.n2=(S.n2||0)+1;S.f2='<p class="fb ko">Revisa las filas con ✗.</p>'+msg;}
  draw();return;}
}
window.TMM_open=open;
})();
