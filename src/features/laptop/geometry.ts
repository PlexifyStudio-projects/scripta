type Point = readonly [x: number, y: number, z: number];

const ORIGIN: Point = [0, 0, 0];

/** De qué está hecho cada trozo. El dibujo (`shaders.ts`) los distingue por este número. */
export const MATTER = {
  shadow: 0,
  metal: 1,
  dark: 2,
  key: 3,
  glass: 4,
  pad: 5,
  logo: 6,
  well: 7,
  holes: 8,
} as const;
/** A qué va pegado: la base, la tapa o, desde cero, a una tecla */
export const BASE = -1;
export const LID = -2;

/** Medidas en metros. El frente mira a +X, y la izquierda de quien lo usa es +Z. */
export const HINGE: Point = [-0.1105, 0.0137, 0];
const TOP = 0.0128;
const KEYS = { back: -0.0865, depth: 0.1095, half: 0.1375 };
/** La parte de la textura que ocupan las letras; lo que queda a la derecha es el logo */
export const LETTERS = { width: 1856 / 2048, height: 768 / 1024 };

/** Teclas de tamaño normal, separadas por espacios */
const single = (labels: string) => labels.split(' ').map((label) => [label, 1] as const);

/** Dos medias teclas, una sobre otra */
export const UP_DOWN = '▴▾';

/** El ancho de cada tecla, por filas: un teclado de Estados Unidos. */
export const ROWS: readonly (readonly (readonly [label: string, width: number])[])[] = [
  [
    ['esc', 1.5],
    ...Array.from({ length: 12 }, (_, index) => [`F${String(index + 1)}`, 1] as const),
    ['', 1],
  ],
  [...single('` 1 2 3 4 5 6 7 8 9 0 - ='), ['delete', 1.5]],
  [['tab', 1.5], ...single('Q W E R T Y U I O P [ ] \\')],
  [['caps lock', 1.75], ...single('A S D F G H J K L ; ’'), ['return', 1.75]],
  [['shift', 2.25], ...single('Z X C V B N M , . /'), ['shift', 2.25]],
  [
    ['fn', 1],
    ['control', 1],
    ['option', 1],
    ['command', 1.25],
    ['', 5],
    ['command', 1.25],
    ['option', 1],
    ['◂', 1],
    [UP_DOWN, 1],
    ['▸', 1],
  ],
];

export interface Key {
  label: string;
  /** El centro y las medias medidas de su cara */
  x: number;
  z: number;
  halfX: number;
  halfZ: number;
}

const pitchX = KEYS.depth / 6;
const pitchZ = (2 * KEYS.half) / 14.5;
export const keys: readonly Key[] = ROWS.flatMap((row, line) => {
  let at = 0;
  return row.flatMap(([label, width]) => {
    const z = KEYS.half - (at + width / 2) * pitchZ;
    at += width;
    const [x, halfX] = [KEYS.back + (line + 0.5) * pitchX, pitchX / 2 - 0.0012];
    const key = { label, x, z, halfX, halfZ: (width * pitchZ) / 2 - 0.0012 };
    // Las flechas son medias teclas, apoyadas abajo.
    const low = { ...key, x: x + halfX / 2 + 0.0003, halfX: halfX / 2 - 0.0003 };
    if (label === UP_DOWN)
      return [
        { ...low, label: '▴', x: x - halfX / 2 - 0.0003 },
        { ...low, label: '▾' },
      ];
    return label === '◂' || label === '▸' ? [low] : [key];
  });
});
export const ENTER = keys.findIndex(({ label }) => label === 'return');
export const KEY_TOP = TOP + 0.0009;

/** La pantalla, en la tapa abierta a 90 grados: sus cuatro esquinas desde arriba a la izquierda */
/** De alto; de ancho, 0.302 */
const TALL = 0.1965;
const bottom = HINGE[1] + 0.003 + 0.1075 - TALL / 2 + 0.0034;
const face = HINGE[0] + 0.00026;
export const SCREEN: readonly Point[] = [
  [face, bottom + TALL, 0.151],
  [face, bottom + TALL, -0.151],
  [face, bottom, -0.151],
  [face, bottom, 0.151],
];

/** Números por vértice: posición, normal, textura, materia y a qué va pegado */
export const STRIDE = 10;

/** El portátil entero, en triángulos. Es el modelo de nuestro taller, aligerado. */
export function buildLaptop(): Float32Array {
  const data: number[] = [];
  let put = (point: Point): Point => point;
  let turn = (normal: Point): Point => normal;
  let part: number = BASE;
  const vertex = (point: Point, normal: Point, matter: number, uv: readonly number[]) =>
    data.push(...put(point), ...turn(normal), uv[0] ?? 0, uv[1] ?? 0, matter, part);
  const none = () => [0, 0];

  /**
   * Una placa de esquinas redondas. `profile` va de abajo arriba: cuánto se mete el borde y
   * a qué altura.
   */
  const plate = (
    [x, z, halfX, halfZ, radius]: readonly [number, number, number, number, number],
    profile: readonly (readonly [inset: number, height: number])[],
    matter: number,
    {
      top = matter,
      uv = none,
      smooth = 8,
    }: {
      top?: number;
      uv?: (point: Point) => readonly number[];
      smooth?: number;
    } = {},
  ) => {
    const corners = [
      [0, 1, -1],
      [1, -1, -1],
      [2, -1, 1],
      [3, 1, 1],
    ] as const;
    const around = corners.flatMap(([quarter, sideX, sideZ]) =>
      Array.from({ length: smooth + 1 }, (_, step) => {
        const angle = ((quarter + step / smooth) * Math.PI) / 2;
        return { sideX, sideZ, out: [Math.cos(angle), -Math.sin(angle)] as const };
      }),
    );
    const ring = ([inset, height]: readonly [number, number]) =>
      around.map(({ sideX, sideZ, out }): Point => {
        const bend = Math.max(radius - inset, 1e-5);
        return [
          x + sideX * (halfX - radius) + bend * out[0],
          height,
          z + sideZ * (halfZ - radius) + bend * out[1],
        ];
      });
    const rings = profile.map(ring);
    rings.slice(1).forEach((upper, level) => {
      const lower = rings[level] ?? [];
      const [from, to] = [profile[level] ?? [0, 0], profile[level + 1] ?? [0, 0]];
      const [rise, lean] = [to[1] - from[1], to[0] - from[0]];
      const size = Math.hypot(rise, lean) || 1;
      const normals = around.map(({ out }): Point => [
        (out[0] * rise) / size,
        lean / size,
        (out[1] * rise) / size,
      ]);
      upper.forEach((_, index) => {
        const next = (index + 1) % upper.length;
        for (const [list, at] of [
          [lower, index],
          [lower, next],
          [upper, next],
          [lower, index],
          [upper, next],
          [upper, index],
        ] as const)
          vertex(list[at] ?? ORIGIN, normals[at] ?? ORIGIN, matter, none());
      });
    });
    for (const [list, height, up, kind] of [
      [rings[0], profile[0]?.[1], -1, matter],
      [rings.at(-1), profile.at(-1)?.[1], 1, top],
    ] as const) {
      const middle: Point = [x, height ?? 0, z];
      list?.forEach((point, index) => {
        const next = list[(index + 1) % list.length] ?? ORIGIN;
        for (const corner of [point, next, middle])
          vertex(corner, [0, up, 0], kind, up > 0 ? uv(corner) : none());
      });
    }
  };
  const quad = (
    corners: readonly Point[],
    normal: Point,
    matter: number,
    uvs: readonly (readonly number[])[],
  ) => {
    for (const index of [0, 1, 2, 0, 2, 3])
      vertex(corners[index] ?? ORIGIN, normal, matter, uvs[index] ?? []);
  };

  // La sombra en el suelo, lo primero: todo lo demás se pinta encima.
  quad(
    [
      [-0.26, -0.001, 0.24],
      [-0.26, -0.001, -0.24],
      [0.24, -0.001, -0.24],
      [0.24, -0.001, 0.24],
    ],
    [0, 1, 0],
    MATTER.shadow,
    [
      [-0.26, 0.24],
      [-0.26, -0.24],
      [0.24, -0.24],
      [0.24, 0.24],
    ],
  );
  plate(
    [0, 0, 0.1105, 0.156, 0.011],
    [
      [0.01, 0.0002],
      [0.005, 0.0008],
      [0.0018, 0.0026],
      [0.0004, 0.0052],
      [0, 0.0075],
      [0, TOP - 0.0009],
      [0.0003, TOP - 0.0003],
      [0.001, TOP],
    ],
    MATTER.metal,
    { smooth: 12 },
  );
  const { back, depth, half } = KEYS;
  const flat = (above: number) =>
    [
      [0, TOP - 0.0001],
      [0, TOP + above],
    ] as const;
  plate(
    [back + depth / 2, 0, depth / 2 + 0.0008, half + 0.0008, 0.0026],
    flat(0.00008),
    MATTER.well,
  );
  // El panel táctil, grande y del mismo aluminio: solo lo separa una rendija.
  plate([0.0668, 0, 0.0402, 0.0722, 0.0046], flat(0.00005), MATTER.dark);
  plate([0.0668, 0, 0.0398, 0.0718, 0.0042], flat(0.00012), MATTER.pad);
  // La muesca para levantar la tapa y la bisagra.
  plate([0.1094, 0, 0.0014, 0.021, 0.0013], flat(0.00006), MATTER.dark);
  plate([-0.1032, 0, 0.0042, 0.131, 0.002], flat(0.00006), MATTER.dark);
  // Los altavoces, a los lados del teclado.
  for (const side of [-1, 1])
    plate(
      [back + depth / 2, side * 0.1458, depth / 2, 0.0056, 0.0006],
      flat(0.00004),
      MATTER.metal,
      { top: MATTER.holes, smooth: 2 },
    );
  keys.forEach(({ x, z, halfX, halfZ }, index) => {
    part = index;
    plate(
      [x, z, halfX, halfZ, 0.0019],
      [
        [0, TOP + 0.0001],
        [0, TOP + 0.0006],
        [0.0002, TOP + 0.0008],
        [0.0005, KEY_TOP],
      ],
      MATTER.dark,
      {
        top: MATTER.key,
        smooth: 4,
        uv: ([px, , pz]) => [
          ((half - pz) / (2 * half)) * LETTERS.width,
          ((px - back) / depth) * LETTERS.height,
        ],
      },
    );
  });

  // La tapa se hace acostada y se pone de pie sobre la bisagra.
  part = LID;
  const middle = HINGE[1] + 0.003 + 0.1075;
  put = ([x, y, z]) => [HINGE[0] + y, middle - x, z];
  turn = ([x, y, z]) => [y, -x, z];
  plate(
    [0, 0, 0.1075, 0.156, 0.011],
    [
      [0.0022, -0.0052],
      [0.0008, -0.0048],
      [0, -0.0035],
      [0, -0.0006],
      [0.0004, -0.0002],
    ],
    MATTER.metal,
    { smooth: 12 },
  );
  plate(
    [0, 0, 0.1062, 0.1547, 0.0097],
    [
      [0, -0.0003],
      [0.0002, 0.0002],
    ],
    MATTER.glass,
    { smooth: 12 },
  );
  // El logo, por fuera: se lee con la tapa cerrada.
  const size = 0.021;
  quad(
    [
      [size, -0.0054, size],
      [size, -0.0054, -size],
      [-size, -0.0054, -size],
      [-size, -0.0054, size],
    ],
    [0, -1, 0],
    MATTER.logo,
    [
      [LETTERS.width, 0],
      [1, 0],
      [1, 192 / 1024],
      [LETTERS.width, 192 / 1024],
    ],
  );
  return new Float32Array(data);
}
