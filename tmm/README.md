# Mecanismos en movimiento (TMM)

Web para preparar Teoría de Máquinas y Mecanismos (ETSIDI-UPM). El alumno intenta primero, en papel, y las ayudas se abren después de un intento.

- **Hoy te toca**: plan diario con repaso espaciado y temas mezclados, ordenado según el diagnóstico.
- **Los 3 básicos**: biela-manivela, cuadrilátero y guía-deslizadera, resueltos, con huecos y en blanco con otros datos.
- **De la máquina real al esquema**: contar eslabones y GDL, dibujar el esquema en papel y compararlo.
- **Mecanismos en movimiento**: 8 mecanismos; el alumno predice antes de animar y ve los vectores por capas.
- **Problemas de examen**: los 35 problemas de 2018 a 2025, con planteamiento guiado de velocidades, aceleraciones y fuerzas, y la solución del examen.
- **Test** (`test.html`), **simulacro completo** (`simulacro.html`) y **diagnóstico** (`diagnostico.html`).

El modo profesor, en «Mis errores y ajustes», abre las ayudas sin intento previo.

## Archivos

- `progreso.js`: progreso y repaso espaciado en `localStorage` (`tmm-prog-v1`; el test usa `tmm-test-v1` y el simulacro `tmm-sim-v1`). Se guarda solo en cada dispositivo.
- `plantear.js`: ventana de cada problema. `fuerzas.js` y `fuerzas-data.js`: práctica de equilibrio. `descomp.js`: descomposición en básicos.
- `img/en/`: enunciados. `img/ex/`: figuras. `img/sol/`: soluciones.

## Uso

Abrir `index.html` en el navegador. No necesita compilación ni servidor.

## Nota sobre las imágenes

Las imágenes de `img/` están recortadas de exámenes resueltos de la asignatura y son solo para uso privado. Antes de publicar la app hay que sustituirlas por imágenes propias o con licencia libre.
