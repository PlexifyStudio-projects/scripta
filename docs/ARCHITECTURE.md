# Arquitectura

## Carpetas

```text
.github/workflows/  Verificación y publicación en GitHub Pages
docs/               Documentación
public/             Archivos servidos tal cual (favicon)
tools/              Scripts que generan datos; no se publican
src/
  app/              Arranque y rutas
  pages/            Una carpeta por página
  features/         Funcionalidades con lógica propia
  components/
    ui/             Piezas reutilizables (botones, campos)
    layout/         Estructura común de las páginas
  hooks/            Hooks compartidos
  utils/            Funciones puras
  config/           Datos del sitio y rutas
  types/            Tipos compartidos
  test/             Preparación de las pruebas
  assets/
    images/         Imágenes importadas desde un componente
    media/          Fotos y videos de los espacios reservados
    icons/          Iconos SVG
    fonts/          Tipografías
  styles/           Todo el SCSS
```

## Capas

`app` → `pages` → `features` → `components` → `hooks`, `utils`, `config`, `types`

Cada capa solo importa de las que están a su derecha. ESLint lo comprueba.
Para subir de carpeta se usa el alias `@/`, nunca `../`.

## SCSS

- Todo vive en `src/styles` y entra por `main.scss`, que solo importa `src/main.tsx`.
- `abstracts` tiene tokens y mixins; `base`, los estilos globales; `layout`,
  `components` y `pages`, un archivo por bloque.
- Cada archivo nuevo se añade al `_index.scss` de su carpeta.
- Clases en BEM: `bloque__elemento--modificador`.
- Los colores se definen en `abstracts/_tokens.scss` y se usan como `var(--color-…)`.
- Mobile-first con `@include from('md')`.

## Imágenes

- Las fotos van en `src/assets/images`, en subcarpetas por página si hacen falta.
- Nombres en minúsculas con guiones: `portada-taller.webp`.
- Formato WebP o AVIF; se importan desde el componente para que Vite les ponga un nombre con hash.
- Toda imagen lleva `alt`, `width` y `height`.

## Espacios para fotos y videos

Guarda el archivo en `src/assets/media` con el nombre indicado y aparece solo, sin
tocar código. Sirven `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.mp4` y `.webm`.
Mientras falta, se ve un color liso; en desarrollo, además, una etiqueta con el nombre.

| Nombre              | Medida      | Dónde aparece                 |
| ------------------- | ----------- | ----------------------------- |
| `clinic-team`       | 1600 × 1200 | Inicio, clínicas y hospitales |
| `staffing-office`   | 1600 × 1200 | Inicio, agencias de staffing  |
| `therapist-at-home` | 1600 × 1200 | Inicio, terapeutas            |

Las tres fotos ya están puestas. De dónde salen y de quién son: [CREDITS.md](CREDITS.md).
Para cambiar una, deje el archivo nuevo con el mismo nombre; para repetir el recorte y el
tratamiento de color, `python tools/grade_photos.py <carpeta con los originales>`.

## Movimiento

- Curvas y tiempos son tokens (`$eases`, `$times` en `_tokens.scss`): `var(--ease-out)`,
  `var(--ease-spring)`, `var(--time-base)`… No se escriben curvas sueltas en los bloques.
- Entradas al llegar a la pantalla: se marca la pieza con `data-reveal` (`rise`, `group`,
  `words`, `stage`, `steps`, `shot`) y `hooks/useReveal` le pone `data-revealed`. Las reglas
  están en `base/_motion.scss`. Solo se esconde algo si `<html>` lleva la clase `motion`
  (`utils/motion.ts`): con movimiento reducido o sin JavaScript, todo se ve en su estado final.
- `components/ui/SplitText` parte un título en palabras para que entren una a una.
- `hooks/usePointerLight` deja `--pointer-x` y `--pointer-y` en un elemento: la luz de la
  portada, de las secciones de noche y de la prueba de IA sigue al ratón.
- Lo que depende del desplazamiento usa `@include on-scroll-view` (barra de lectura de la
  cabecera, fotos que se deslizan en su marco). Donde el navegador no lo tiene, queda quieto.
- De una página a otra, los enlaces llevan `viewTransition` y la página nueva sube desde abajo.

- **Una sola manera de moverse**: lo nuevo llega de cerca y lo que pasa se va al fondo. Con el
  scroll solo se animan `transform` y `opacity`; nunca `clip-path`, `filter` ni una variable
  heredada, que repintan o recalculan la sección entera en cada fotograma.
- Para que el scroll no se pare: lo costoso (WebGL) espera con `utils/whenStill`, y
  `utils/warmUp` pinta de antemano lo que lleva `data-warm` mientras se mira la portada.
- La rueda pasa por `utils/smoothScroll` (se instala en `SiteLayout`): un golpe de rueda es una
  escena, y dos o tres seguidos caen siempre bien colocados. `hooks/useScrollStory` registra las
  escenas de `features/connect` y `features/ops/OfficeStory`.
- `features/connect/board` reparte las fichas en una cuadrícula de 6×6 (6×4 en un teléfono),
  distinta en cada visita, y busca los caminos de las líneas por las calles, sin que se toquen.
  En `ConnectScene` siempre hay una ficha activa: conecta otras (4, 4, 3, 5 y 3, y vuelta a
  empezar), empezando por las que llevan más tiempo sin salir, y la última pasa a ser la activa.
  La pregunta de la izquierda (`tileStories`) es la de la ficha activa.
- `features/connect/StoryLine` es una sola línea: llega a Scripta desde la portada, rodea las
  palabras de cada escena y dibuja el teléfono, la ventana y la casa (`silhouettes.ts`).
- `components/layout/Section/Arrival` es el dibujo de entrada de cada sección, uno distinto por
  sección; el contenido entra según `data-enter`.
- La nube de ScriptaAI (`features/ops/cloud`, WebGL) se prepara antes de llegar a ella y solo se
  mueve abierta y a la vista.
- Las ventanas de escritorio van dentro de `components/ui/Fit`: se reducen enteras, para que
  quepan en portátiles pequeños.

## Pantallas del producto

- `features/suite/Suite` es Scripta en el escritorio, con una agencia inventada. Las
  pantallas están en `views/` y sus datos en `suiteData.ts`; cada subpágina la abre por
  la suya con `initial`.
- `features/phone` son los teléfonos; en la portada, la firma cambia la visita en `Suite`.
- `features/chart/LiveChart` es la ficha completa de una paciente.
- `features/suite/SuiteWindow` es la ventana con menú; la usan el EMR (`features/suite`) y
  Operations (`features/ops`).
- `features/showcase`: cada dato con su trozo de pantalla. Los textos están en `content/`, y
  se presentan con `Explorer`, `Mosaic` o `Reel`.
- `features/ai-demo`: la prueba de dictado. Reproduce visitas inventadas; no graba. Empieza
  sola al llegar a ella y, desde que alguien la toca, manda esa persona.
- `features/moments`: `Moments` son las fotos de la visita, con su pie (en los
  móviles, dos columnas que se cruzan); `PhotoBand`, una sola
  foto a todo lo ancho para abrir una sección de una subpágina.
- Los iconos son trazos propios en `components/ui/Icon`, y la marca, en `components/ui/Logo`.
- `python tools/build_map.py <carpeta geo>` genera `src/features/staff-map/region.json` (formas
  del Censo de EE. UU.) y `people.json` (personas inventadas). Nunca poner nombres reales.
- Todo usa datos inventados.

## Nombres

- Componentes: `PascalCase.tsx`, en una carpeta propia y con exportación nombrada.
- Funciones y hooks: `camelCase.ts`; los hooks empiezan por `use`.
- Pruebas: junto al archivo que prueban, `Nombre.test.tsx`.

## Antes de subir cambios

`npm run check` debe terminar sin errores. GitHub ejecuta lo mismo antes de publicar.

## El inicio

- `features/journey`: al bajar, la página avanza de lado; en los móviles cada escena sube y tapa
  a la anterior. Es CSS (`view-timeline`) en
  `_journey.scss`; `steps.ts` guarda los mismos tiempos para que la barra salte a cada escena.
  Sin esa función del navegador, o con movimiento reducido, se desliza de lado a mano.
- `features/staff-map`: el mapa del equipo con los colores de la aplicación
  (`$staff-map` y `$disciplines` en `_tokens.scss`). Se descarga aparte.
- `features/audience`: una pestaña por público, con su pantalla y su foto.

## En los móviles

- El menú está arriba (`SiteHeader`) y se despliega debajo de la barra.
- El dedo siempre mueve la página: las zonas con desplazamiento propio usan el mixin
  `inner-scroll`, que con el dedo lo quita. Lo que haya que enseñar se recorre solo
  (`ReferralView`).
- Las pantallas dibujadas a un tamaño fijo se reducen con `hooks/useZoom`, no con divisiones de
  CSS, que Safari no calcula igual.
- Lo que se cuenta en pareja (ventana y teléfono, voz y nota, ScriptaAI y sus respuestas) cabe a
  la vez en una pantalla.

## Las pantallas de Operations

- `MessagesView` son los chats: `ChatList` (por turno, con quien más espera en grande),
  `ChatThread` (lo escrito se puede parar durante cinco segundos) y `ChatCase` (el caso, con
  su mapa). Las conversaciones, inventadas, están en `threads.ts`.
- `BoardView` es la hoja: `SheetFilters` (día, estado y qué hacer), `SheetRow` y el mapa, que se
  abre encima en la casa del paciente.
- `AllWindow` lista `modules.ts`: cada módulo abre su pantalla, lleva a su página del sitio o
  sale con candado.
