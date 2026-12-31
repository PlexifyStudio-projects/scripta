/** Un sitio de la historia, en píxeles */
export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}
/**
 * Un contorno que se empieza por el lado izquierdo, a la altura `entry`, y se cierra abajo,
 * al centro. Va en dos trazos a la vez: uno por abajo y otro dando la vuelta por arriba.
 */
export interface Outline {
  sides: (box: Box, entry: number) => readonly [under: string, over: string];
  /** El objeto llena el contorno: al terminar, la línea se apaga */
  fades?: boolean;
  /** Dónde está ese lado, y entre qué alturas se puede entrar */
  door: (box: Box) => { x: number; from: number; to: number };
}

const px = (value: number) => value.toFixed(1);
/** Las esquinas de la izquierda del portátil, y su borde de abajo, en tantos por ciento */
export const LAPTOP = {
  front: [4.9, 88.2],
  hinge: [12.5, 66.6],
  top: [12.5, 2.5],
  foot: 92.4,
} as const;
/** Lo que se redondea la línea al girar, y lo que se separa de las palabras */
const BEND = 26;
const GAP = 26;

/** Un rectángulo redondeado: un teléfono o una ventana. */
export const frame = (corner: number): Outline => {
  const radiusOf = ({ width, height }: Box) => Math.min(corner, width / 2, height / 2);
  return {
    door: (box) => ({
      x: box.x,
      from: box.y + radiusOf(box),
      to: box.y + box.height - radiusOf(box),
    }),
    sides: (box, entry) => {
      const { x, y, width, height } = box;
      const radius = radiusOf(box);
      const [right, bottom, middle] = [x + width, y + height, x + width / 2];
      const turn = (sweep: 0 | 1, toX: number, toY: number) =>
        `A${px(radius)} ${px(radius)} 0 0 ${String(sweep)} ${px(toX)} ${px(toY)}`;
      const start = `M${px(x)} ${px(entry)}`;
      return [
        `${start}V${px(bottom - radius)}${turn(0, x + radius, bottom)}H${px(middle)}`,
        [
          `${start}V${px(y + radius)}${turn(1, x + radius, y)}`,
          `H${px(right - radius)}${turn(1, right, y + radius)}`,
          `V${px(bottom - radius)}${turn(1, right - radius, bottom)}H${px(middle)}`,
        ].join(''),
      ];
    },
  };
};

/**
 * El portátil abierto: la base, que se ensancha hacia quien mira, y la tapa. Son las esquinas
 * del modelo de `features/laptop` en su postura de reposo; una prueba comprueba que coinciden.
 */
export const laptop: Outline = {
  fades: true,
  door: ({ x, y, width, height }) => {
    const at = y + (height * LAPTOP.front[1]) / 100;
    return { x: x + (width * LAPTOP.front[0]) / 100, from: at, to: at };
  },
  sides: ({ x, y, width, height }) => {
    const at = ([left, top]: readonly [number, number], mirror = false) =>
      `${px(x + (width * (mirror ? 100 - left : left)) / 100)} ${px(y + (height * top) / 100)}`;
    const { front, hinge, top, foot } = LAPTOP;
    // El redondeo de las esquinas de la tapa.
    const [side, over]: readonly (readonly [number, number])[] = [
      [top[0] - 0.1, top[1] + 4.5],
      [top[0] + 3.4, top[1]],
    ];
    if (!side || !over) return ['', ''];
    const bottom = `${px(x + width / 2)} ${px(y + (height * foot) / 100)}`;
    return [
      `M${at(front)}L${at([front[0] + 0.8, foot])}L${bottom}`,
      [
        `M${at(front)}L${at(hinge)}L${at(side)}Q${at(top)} ${at(over)}`,
        `L${at(over, true)}Q${at(top, true)} ${at(side, true)}`,
        `L${at(hinge, true)}L${at(front, true)}L${at([front[0] + 0.8, foot], true)}L${bottom}`,
      ].join(''),
    ];
  },
};

/** De dónde sale la línea hacia abajo, y lo que dibuja antes */
export interface Departure {
  x: number;
  y: number;
  before: string;
}

/** Por debajo de un dibujo, en su centro. */
export const below = ({ x, y, width, height }: Box): Departure => ({
  x: x + width / 2,
  y: y + height,
  before: `M${px(x + width / 2)} ${px(y + height)}`,
});

/**
 * El camino hasta un dibujo: baja del anterior, rodea las palabras por la izquierda y entra
 * en él de lado. Devuelve también la altura de la entrada, donde empieza su contorno.
 */
export function wayTo(start: Departure, words: Box, box: Box, outline: Outline) {
  const door = outline.door(box);
  const { x: startX, y: startY, before } = start;
  const beside = words.x + words.width < box.x + 1;
  // En un teléfono no hay margen que gastar.
  const side = Math.max(5, words.x - (beside ? GAP : 9));
  const top = Math.max(startY + BEND, Math.min(words.y - GAP, box.y - 14));
  const lowest = beside ? words.y + words.height + GAP : door.from + 40;
  const entry = Math.min(door.to, Math.max(door.from, lowest));
  const curve = (toX: number, toY: number, x: number, y: number) =>
    `Q${px(toX)} ${px(toY)} ${px(x)} ${px(y)}`;
  const path = [
    `${before}V${px(top - BEND)}`,
    curve(startX, top, startX - BEND, top),
    `H${px(side + BEND)}`,
    curve(side, top, side, top + BEND),
    `V${px(entry - BEND)}`,
    curve(side, entry, side + BEND, entry),
    `H${px(door.x)}`,
  ].join('');
  return { path, entry };
}
