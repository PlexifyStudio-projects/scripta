import { BLUR, GRAIN, PLANE, POINT, SUM, TRAIL } from '@/features/ops/cloud/shaders';

/** Lo que ScriptaAI está haciendo. La nube cambia de forma y de color con ello. */
export type Mood = 'rest' | 'think' | 'speak' | 'ask' | 'done';

type Tone = readonly [number, number, number];
/** Sombra, cuerpo, cresta, lazo, polvo y el acento que circula por dentro */
const tones: Record<Mood, readonly Tone[]> = {
  rest: [
    [0.04, 0.08, 0.95],
    [0.04, 0.34, 1],
    [0.16, 0.8, 1],
    [0.62, 0.92, 1],
    [0.66, 0.8, 1],
    [0.46, 0.16, 1],
  ],
  think: [
    [0.14, 0.04, 0.86],
    [0.32, 0.13, 1],
    [0.56, 0.36, 1],
    [0.74, 0.62, 1],
    [0.72, 0.64, 1],
    [0.06, 0.42, 1],
  ],
  speak: [
    [0, 0.26, 0.78],
    [0.02, 0.6, 0.92],
    [0.22, 0.96, 0.86],
    [0.82, 1, 0.97],
    [0.7, 0.97, 0.94],
    [0.12, 0.42, 1],
  ],
  ask: [
    [0.9, 0.11, 0.01],
    [1, 0.25, 0.02],
    [1, 0.5, 0.05],
    [1, 0.78, 0.34],
    [0.95, 0.7, 0.56],
    [1, 0.6, 0.06],
  ],
  done: [
    [0, 0.36, 0.24],
    [0.01, 0.72, 0.4],
    [0.22, 0.95, 0.48],
    [0.5, 1, 0.68],
    [0.74, 1, 0.84],
    [0.06, 0.7, 0.9],
  ],
};
const shapes: Record<
  Mood,
  { amp: number; turn: number; speed: number; think: number; fire: number; talk: number }
> = {
  rest: { amp: 0.17, turn: 0.14, speed: 0.85, think: 0, fire: 0, talk: 0 },
  think: { amp: 0.2, turn: 0.95, speed: 1.35, think: 1, fire: 0, talk: 0 },
  speak: { amp: 0.18, turn: 0.25, speed: 0.95, think: 0, fire: 0, talk: 1 },
  ask: { amp: 0.15, turn: 0.2, speed: 0.95, think: 0, fire: 1, talk: 0 },
  done: { amp: 0.13, turn: 0.3, speed: 0.85, think: 0, fire: 0, talk: 0 },
};
/** Los granos en una pantalla grande. En una pequeña van menos */
const GRAINS = 40_000;
const MAX_PIXELS = 1_400_000;

interface Program {
  program: WebGLProgram;
  at: (name: string) => WebGLUniformLocation | null;
}
interface Target {
  texture: WebGLTexture;
  frame: WebGLFramebuffer;
  width: number;
  height: number;
}

export interface Cloud {
  setMood: (mood: Mood) => void;
  /** Hacia dónde mira, de -1 a 1 */
  look: (x: number, y: number) => void;
  play: () => void;
  pause: () => void;
  destroy: () => void;
}

/** Prepara la nube en un lienzo. Sin WebGL no hay nube, y queda el fondo. */
export function createCloud(
  canvas: HTMLCanvasElement,
  still: boolean,
): Cloud | undefined {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false });
  if (!gl) return undefined;

  const build = (vertex: string, fragment: string): Program => {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) continue;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, vertex === GRAIN ? 'a' : 'p');
    if (vertex === GRAIN) gl.bindAttribLocation(program, 1, 'b');
    gl.linkProgram(program);
    const places = new Map<string, WebGLUniformLocation | null>();
    return {
      program,
      at: (name) => {
        if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name));
        return places.get(name) ?? null;
      },
    };
  };
  const grain = build(GRAIN, POINT);
  const trail = build(PLANE, TRAIL);
  const blur = build(PLANE, BLUR);
  const sum = build(PLANE, SUM);

  const grains = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, grains);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    Float32Array.from({ length: GRAINS * 5 }, () => Math.random()),
    gl.STATIC_DRAW,
  );
  const plane = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, plane);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );

  const makeTarget = (width: number, height: number): Target => {
    const texture = gl.createTexture();
    const frame = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      width,
      height,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      null,
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      texture,
      0,
    );
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { texture, frame, width, height };
  };

  let targets: { now: Target; before: Target; glow: Target; spare: Target } | undefined;
  let ratio = 1;
  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    ratio = Math.min(
      2,
      window.devicePixelRatio || 1,
      Math.sqrt(MAX_PIXELS / (width * height)),
    );
    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);
    if (targets && canvas.width === w && canvas.height === h) return;
    canvas.width = w;
    canvas.height = h;
    if (targets)
      Object.values(targets).forEach(({ texture, frame }) => {
        gl.deleteTexture(texture);
        gl.deleteFramebuffer(frame);
      });
    const small = [Math.ceil(w / 5), Math.ceil(h / 5)] as const;
    targets = {
      now: makeTarget(w, h),
      before: makeTarget(w, h),
      glow: makeTarget(...small),
      spare: makeTarget(...small),
    };
  };

  const activate = ({ program }: Program, target: Target | null) => {
    gl.useProgram(program);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target?.frame ?? null);
    gl.viewport(0, 0, target?.width ?? canvas.width, target?.height ?? canvas.height);
  };
  const image = (unit: number, target: Target, place: WebGLUniformLocation | null) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, target.texture);
    gl.uniform1i(place, unit);
  };
  const cover = () => {
    gl.bindBuffer(gl.ARRAY_BUFFER, plane);
    gl.enableVertexAttribArray(0);
    gl.disableVertexAttribArray(1);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  let mood: Mood = 'rest';
  let from = tones.rest;
  let mixed = 1;
  const shape = { ...shapes.rest };
  const eye = { x: 0, y: 0, toX: 0, toY: 0 };
  let time = 11;
  let turn = 0;
  let last = 0;
  let request = 0;
  let playing = false;

  const draw = (seconds: number) => {
    if (!targets) return;
    const { now, before, glow, spare } = targets;
    const keep = still ? 0 : Math.pow(0.5, Math.max(0.4, seconds * 60));
    gl.disable(gl.BLEND);
    activate(trail, now);
    image(0, before, trail.at('uImage'));
    gl.uniform1f(trail.at('uKeep'), keep);
    cover();

    const scale = Math.min(canvas.width * 0.135, canvas.height * 0.36);
    const count = Math.round(
      GRAINS * Math.min(1, Math.max(0.25, (scale / ratio / 170) ** 1.4)),
    );
    const point = Math.max(1.15, Math.min(2.6, scale * 0.0075));
    const full = Math.min(
      1.25,
      Math.max(0.4, ((scale ** 2 / (count * point ** 2)) * 3.7) ** 0.8),
    );
    const talk = shape.talk * (0.35 + 0.35 * Math.sin(time * 7) * Math.sin(time * 3.1));
    activate(grain, now);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.uniform2f(grain.at('uSize'), canvas.width, canvas.height);
    gl.uniform2f(grain.at('uLook'), eye.x, eye.y);
    const values = {
      uScale: scale,
      uTime: time,
      uTurn: turn,
      uAmp: shape.amp,
      uThink: shape.think,
      uFire: shape.fire,
      uPoint: point,
      uLight: full * 0.8 * (1 - keep) ** 0.78,
      uBreath: Math.sin(time * 1.2),
      uMix: mixed,
      uSpeak: talk,
    };
    Object.entries(values).forEach(([name, value]) => {
      gl.uniform1f(grain.at(name), value);
    });
    gl.uniform3fv(grain.at('uTo'), tones[mood].flat());
    gl.uniform3fv(grain.at('uFrom'), from.flat());
    gl.bindBuffer(gl.ARRAY_BUFFER, grains);
    gl.enableVertexAttribArray(0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 20, 0);
    gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 20, 16);
    gl.drawArrays(gl.POINTS, 0, count);

    gl.disable(gl.BLEND);
    const passes = [
      [now, spare, 1, 0],
      [spare, glow, 0, 1],
      [glow, spare, 2.2, 0],
      [spare, glow, 0, 2.2],
    ] as const;
    passes.forEach(([source, target, x, y]) => {
      activate(blur, target);
      image(0, source, blur.at('uImage'));
      gl.uniform2f(blur.at('uStep'), x / target.width, y / target.height);
      cover();
    });
    activate(sum, null);
    image(0, now, sum.at('uImage'));
    image(1, glow, sum.at('uGlow'));
    cover();
    targets = { now: before, before: now, glow, spare };
  };

  // Preparar los programas puede tardar un segundo: se espera sin parar la página.
  const parallel = gl.getExtension('KHR_parallel_shader_compile') as {
    COMPLETION_STATUS_KHR: number;
  } | null;
  let ready = !parallel;
  const prepared = () => {
    ready ||= [grain, trail, blur, sum].every(
      ({ program }) =>
        gl.getProgramParameter(program, parallel?.COMPLETION_STATUS_KHR ?? 0) === true,
    );
    return ready;
  };

  const tick = (at: number) => {
    if (!prepared()) {
      last = at;
      request = playing ? requestAnimationFrame(tick) : 0;
      return;
    }
    const seconds = Math.min(0.05, Math.max(0.001, (at - last) / 1000));
    last = at;
    const goal = shapes[mood];
    const ease = Math.min(1, seconds * 3.2);
    (Object.keys(shape) as (keyof typeof shape)[]).forEach((name) => {
      shape[name] += (goal[name] - shape[name]) * ease;
    });
    mixed = Math.min(1.2, mixed + seconds * 0.9);
    eye.x += (eye.toX - eye.x) * ease;
    eye.y += (eye.toY - eye.y) * ease;
    time += seconds * shape.speed;
    turn += seconds * shape.turn;
    resize();
    draw(seconds);
    canvas.dataset.ready = '';
    request = playing ? requestAnimationFrame(tick) : 0;
  };

  return {
    setMood: (next) => {
      if (next === mood) return;
      from = tones[mood];
      mood = next;
      mixed = 0;
      if (still) {
        mixed = 1.2;
        Object.assign(shape, shapes[next]);
        resize();
        draw(0.016);
      }
    },
    look: (x, y) => {
      eye.toX = x;
      eye.toY = y;
    },
    play: () => {
      if (still) {
        resize();
        draw(0.016);
        canvas.dataset.ready = '';
        return;
      }
      if (playing) return;
      playing = true;
      last = performance.now();
      request = requestAnimationFrame(tick);
    },
    pause: () => {
      playing = false;
      cancelAnimationFrame(request);
    },
    destroy: () => {
      playing = false;
      cancelAnimationFrame(request);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
