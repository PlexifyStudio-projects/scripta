import { HINGE } from '@/features/laptop/geometry';

export type Point = readonly [x: number, y: number, z: number];
/** Hacia dónde está girado el portátil, en radianes */
export interface Pose {
  yaw: number;
  pitch: number;
  /** La tapa: 0 cerrada, 1 abierta */
  lid: number;
}

/** Lo que mide de ancho por cada alto el hueco en el que se dibuja */
export const RATIO = 1.22;
const DISTANCE = 1.15;
const PITCH = 0.235;
const TARGET = 0.0975;
/** Cuánto llena el hueco */
const ZOOM = 7.5;
/** El lienzo es mayor que el hueco, para que quepa la sombra */
export const MARGIN = 1.24;
const CLOSED = -Math.PI / 2 + 0.012;
const OPEN = 0.25;

export const restPose: Pose = { yaw: 0, pitch: 0, lid: 1 };

/** El giro de la tapa, en radianes: 0 es de pie. */
export const lidAngle = (lid: number) => CLOSED + (OPEN - CLOSED) * lid;

/** La matriz que lleva un punto del portátil a la pantalla, por columnas. */
export function matrixOf({ yaw, pitch }: Pose): Float32Array {
  const up = PITCH + pitch;
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(up), Math.sin(up)];
  // Quien mira está en +X: su derecha es -Z.
  const row = {
    x: [sy, 0, -cy, 0],
    y: [-cy * sp, cp, -sy * sp, -TARGET * cp],
    depth: [-cy * cp, -sp, -sy * cp, DISTANCE + TARGET * sp],
  };
  const [near, far] = [0.4, 2.4];
  const a = (far + near) / (far - near);
  const b = (-2 * far * near) / (far - near);
  const matrix = new Float32Array(16);
  for (let column = 0; column < 4; column += 1) {
    const depth = row.depth[column] ?? 0;
    matrix[column * 4] = ((row.x[column] ?? 0) * ZOOM) / RATIO;
    matrix[column * 4 + 1] = (row.y[column] ?? 0) * ZOOM;
    matrix[column * 4 + 2] = depth * a + (column === 3 ? b : 0);
    matrix[column * 4 + 3] = depth;
  }
  return matrix;
}

/** Un punto de la tapa, girado sobre la bisagra. */
export function onLid([x, y, z]: Point, lid: number): Point {
  const angle = lidAngle(lid);
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const [dx, dy] = [x - HINGE[0], y - HINGE[1]];
  return [HINGE[0] + dx * c - dy * s, HINGE[1] + dx * s + dy * c, z];
}

/** Dónde cae un punto, de 0 a 1, dentro del hueco. */
export function project(
  matrix: Float32Array,
  [x, y, z]: Point,
): readonly [number, number] {
  const row = (index: number) =>
    (matrix[index] ?? 0) * x +
    (matrix[index + 4] ?? 0) * y +
    (matrix[index + 8] ?? 0) * z +
    (matrix[index + 12] ?? 0);
  const w = row(3);
  return [row(0) / w / 2 + 0.5, 0.5 - row(1) / w / 2];
}

/**
 * La transformación CSS que estira un rectángulo de `width` × `height` hasta esas cuatro
 * esquinas (en píxeles, desde arriba a la izquierda y en el sentido del reloj).
 */
export function stretchTo(
  [p0, p1, p2, p3]: readonly (readonly [number, number])[],
  width: number,
  height: number,
): string {
  if (!p0 || !p1 || !p2 || !p3) return 'none';
  const [dx1, dy1] = [p1[0] - p2[0], p1[1] - p2[1]];
  const [dx2, dy2] = [p3[0] - p2[0], p3[1] - p2[1]];
  const [sx, sy] = [p0[0] - p1[0] + p2[0] - p3[0], p0[1] - p1[1] + p2[1] - p3[1]];
  const size = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / size;
  const h = (dx1 * sy - sx * dy1) / size;
  const values = [
    (p1[0] - p0[0] + g * p1[0]) / width,
    (p1[1] - p0[1] + g * p1[1]) / width,
    0,
    g / width,
    (p3[0] - p0[0] + h * p3[0]) / height,
    (p3[1] - p0[1] + h * p3[1]) / height,
    0,
    h / height,
    0,
    0,
    1,
    0,
    p0[0],
    p0[1],
    0,
    1,
  ];
  return `matrix3d(${values.map((value) => value.toFixed(8)).join()})`;
}
