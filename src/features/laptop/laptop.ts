import { LOGO_STROKE } from '@/components/ui/Logo/logoStroke';
import type { Point, Pose } from '@/features/laptop/camera';
import {
  MARGIN,
  lidAngle,
  matrixOf,
  onLid,
  project,
  restPose,
  stretchTo,
} from '@/features/laptop/camera';
import {
  ENTER,
  HINGE,
  KEY_TOP,
  LETTERS,
  ROWS,
  SCREEN,
  STRIDE,
  UP_DOWN,
  buildLaptop,
  keys,
} from '@/features/laptop/geometry';
import { FRAGMENT, VERTEX } from '@/features/laptop/shaders';

export interface Laptop {
  /** Abre la tapa: 0 cerrada, 1 abierta */
  open: (lid: number) => void;
  /** Hacia dónde se gira, en radianes. Llega con suavidad */
  aim: (yaw: number, pitch: number) => void;
  /** Hunde una tecla, y el color sale de ella */
  press: (key: number) => void;
  /** La tecla que hay en ese punto (de 0 a 1), si hay alguna */
  keyAt: (x: number, y: number) => number;
  resize: () => void;
  destroy: () => void;
}

/** Lo que lleva encima cada tecla de dos signos */
const SHIFTED: Partial<Record<string, string>> = {
  '`': '~',
  '1': '!',
  '2': '@',
  '3': '#',
  '4': '$',
  '5': '%',
  '6': '^',
  '7': '&',
  '8': '*',
  '9': '(',
  '0': ')',
  '-': '_',
  '=': '+',
  '[': '{',
  ']': '}',
  '\\': '|',
  ';': ':',
  '’': '”',
  ',': '<',
  '.': '>',
  '/': '?',
};
/** Lo que dura la onda de color al pulsar, en segundos */
const WAVE = 1.4;

/** Las letras del teclado y el logo de la tapa, en un solo dibujo. */
function drawArt(): HTMLCanvasElement {
  const art = document.createElement('canvas');
  [art.width, art.height] = [2048, 1024];
  const pen = art.getContext('2d');
  if (!pen) return art;
  const [width, height] = [LETTERS.width * art.width, LETTERS.height * art.height];
  pen.fillStyle = 'white';
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  ROWS.forEach((row, line) => {
    let at = 0;
    row.forEach(([label, size]) => {
      const [from, to] = [at, at + size].map((place) => (place / 14.5) * width);
      if (from === undefined || to === undefined) return;
      const y = (part: number) => ((line + part) / 6) * height;
      const middle = (from + to) / 2;
      at += size;
      const write = (text: string, px: number, left: number, top: number) => {
        pen.font = `${px > 50 ? '500' : '600'} ${String(px)}px system-ui, sans-serif`;
        pen.fillText(text, left, top);
      };
      const second = SHIFTED[label];
      if (label === UP_DOWN) {
        write('▴', 34, middle, y(0.3));
        write('▾', 34, middle, y(0.72));
      } else if (label === '◂' || label === '▸') write(label, 34, middle, y(0.72));
      else if (second) {
        write(second, 44, middle, y(0.32));
        write(label, 44, middle, y(0.7));
      } else if (/^F\d/.test(label)) write(label, 34, middle, y(0.55));
      else if (label.length > 1) {
        // Los nombres largos, en la esquina de fuera, como en un teclado de verdad.
        const first = middle < width / 2;
        pen.textAlign = first ? 'left' : 'right';
        write(label, 32, first ? from + 26 : to - 26, y(0.72));
        pen.textAlign = 'center';
      } else write(label, 66, middle, y(0.52));
    });
  });
  // El logo, con los mismos trazos que en el resto del sitio.
  pen.translate(width, 0);
  pen.scale(192 / 40, 192 / 40);
  const ink = pen.createLinearGradient(0, 0, 0, 40);
  ink.addColorStop(0, 'rgb(22 169 224)');
  ink.addColorStop(1, 'rgb(0 74 153)');
  pen.fillStyle = ink;
  pen.beginPath();
  pen.roundRect(1, 1, 38, 38, 11);
  pen.fill();
  pen.strokeStyle = 'white';
  pen.lineWidth = 4;
  pen.lineCap = 'round';
  pen.stroke(new Path2D(LOGO_STROKE));
  return art;
}

function compile(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * El portátil, en su lienzo. `screen` es HTML de verdad, estirado hasta coincidir con la
 * pantalla. Solo se dibuja cuando algo cambia. Sin WebGL no devuelve nada.
 */
export function createLaptop(
  canvas: HTMLCanvasElement,
  screen: HTMLElement,
): Laptop | undefined {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
  const program = gl && compile(gl);
  if (!program) return undefined;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const shape = buildLaptop();
  gl.bufferData(gl.ARRAY_BUFFER, shape, gl.STATIC_DRAW);
  let offset = 0;
  for (const [name, size] of [
    ['aPoint', 3],
    ['aNormal', 3],
    ['aUv', 2],
    ['aKind', 2],
  ] as const) {
    const place = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(place);
    gl.vertexAttribPointer(place, size, gl.FLOAT, false, STRIDE * 4, offset * 4);
    offset += size;
  }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, drawArt());
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  // Las letras se miran muy de lado: sin esto se emborronan.
  const sharp = gl.getExtension('EXT_texture_filter_anisotropic');
  if (sharp)
    gl.texParameterf(
      gl.TEXTURE_2D,
      sharp.TEXTURE_MAX_ANISOTROPY_EXT,
      Math.min(16, Number(gl.getParameter(sharp.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),
    );
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const where = (name: string) => gl.getUniformLocation(program, name);
  const at = {
    view: where('uView'),
    lid: where('uLid'),
    press: where('uPress'),
    eye: where('uEye'),
    glow: where('uGlow'),
    wave: where('uWave'),
  };
  gl.uniform1f(where('uEnter'), ENTER);

  const pose: Pose = { ...restPose, lid: 0 };
  const goal = { yaw: 0, pitch: 0 };
  let pressed = { key: -9, at: -Infinity };
  let [width, height] = [0, 0];
  let request = 0;
  let last = 0;

  const paint = (time: number) => {
    request = 0;
    if (!width) return;
    const passed = Math.min(0.05, (time - last) / 1000);
    last = time;
    const ease = 1 - Math.exp(-passed * 7);
    pose.yaw += (goal.yaw - pose.yaw) * ease;
    pose.pitch += (goal.pitch - pose.pitch) * ease;
    const since = (time - pressed.at) / 1000;
    const view = matrixOf(pose);
    const angle = lidAngle(pose.lid);
    const key = keys[pressed.key];
    const down = Math.max(0, Math.min(since / 0.06, 1 - (since - 0.1) / 0.2));
    // El lienzo sobresale: lo de dentro se encoge lo mismo.
    gl.uniformMatrix4fv(
      at.view,
      false,
      view.map((value, index) => (index % 4 < 2 ? value / MARGIN : value)),
    );
    gl.uniform4f(at.lid, HINGE[0], HINGE[1], Math.cos(angle), Math.sin(angle));
    gl.uniform2f(at.press, pressed.key, down);
    gl.uniform3f(at.eye, Math.cos(pose.yaw), 0.42, Math.sin(pose.yaw));
    // La imagen aguanta hasta que la tapa casi toca el teclado, como en uno de verdad.
    const lit = Math.max(0, Math.min(1, (pose.lid - 0.03) / 0.12));
    gl.uniform1f(at.glow, Math.max(0, (pose.lid - 0.35) / 0.65));
    gl.uniform4f(at.wave, key?.x ?? 0, key?.z ?? 0, since, Math.max(0, 1 - since / WAVE));
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, shape.length / STRIDE);

    const corners = SCREEN.map((corner) => {
      const [x, y] = project(view, onLid(corner, pose.lid));
      return [x * width, y * height] as const;
    });
    const tall = (corners[3]?.[1] ?? 0) - (corners[0]?.[1] ?? 0);
    // Casi cerrada, la pantalla mira al teclado: aún no se ve.
    screen.style.visibility = tall > height * 0.015 ? 'visible' : 'hidden';
    screen.style.opacity = lit.toFixed(3);
    screen.style.transform = stretchTo(corners, screen.offsetWidth, screen.offsetHeight);

    const moving =
      Math.abs(goal.yaw - pose.yaw) + Math.abs(goal.pitch - pose.pitch) > 0.0004;
    if (moving || since < WAVE) ask();
  };
  const ask = () => {
    request ||= requestAnimationFrame(paint);
  };
  const resize = () => {
    [width, height] = [canvas.offsetWidth / MARGIN, canvas.offsetHeight / MARGIN];
    const dense = Math.min(2, window.devicePixelRatio || 1);
    [canvas.width, canvas.height] = [
      Math.round(canvas.offsetWidth * dense),
      Math.round(canvas.offsetHeight * dense),
    ];
    gl.viewport(0, 0, canvas.width, canvas.height);
    // Cambiar el tamaño borra el lienzo: se repinta en el mismo fotograma.
    cancelAnimationFrame(request);
    paint(performance.now());
  };

  return {
    open(lid) {
      if (lid === pose.lid) return;
      pose.lid = lid;
      ask();
    },
    aim(yaw, pitch) {
      [goal.yaw, goal.pitch] = [yaw, pitch];
      ask();
    },
    press(key) {
      pressed = { key, at: performance.now() };
      ask();
    },
    keyAt(x, y) {
      const view = matrixOf(pose);
      return keys.findIndex((key) => {
        const corner = (sideX: number, sideZ: number): Point => [
          key.x + key.halfX * sideX,
          KEY_TOP,
          key.z + key.halfZ * sideZ,
        ];
        const [left, top] = project(view, corner(-1, 1));
        const [right, low] = project(view, corner(1, -1));
        return x > left && x < right && y > top && y < low;
      });
    },
    resize,
    destroy() {
      cancelAnimationFrame(request);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
