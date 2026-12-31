/** Un trozo de página que se cuenta por escenas. Medidas en píxeles desde arriba. */
export interface StoryPlace {
  /** Dónde está encajada la primera escena */
  start: number;
  /** Lo que hay de una escena a la siguiente */
  scene: number;
  last: number;
  /** Lo que hay delante y también va de un solo golpe, como la portada */
  lead?: number;
}
export interface Follower {
  place: number;
  speed: number;
  /** El destino, que también se acerca poco a poco: así la página toma impulso */
  aim: number;
}
export interface Push {
  /** Hacia dónde va ya la página, o dónde está si no se mueve */
  from: number;
  delta: number;
  gliding: boolean;
  /** Los giros seguidos de un mismo golpe de rueda, contando este */
  run: number;
}

/** Lo deprisa que la página alcanza su destino. Más bajo, más suave */
const PACE = 6.4;
/** Si el navegador se atasca, el movimiento espera en vez de saltar (ms) */
const LONGEST_FRAME = 34;
/** Con este silencio entre dos giros, el segundo ya es otro golpe (ms) */
const SLAP = 150;
/** Los giros de un mismo golpe que valen por una escena más */
const LONG_RUN = 8;
/** Sin tocar nada durante este rato, la escena empezada se termina (ms) */
const REST = 120;

/**
 * Un muelle sin rebote que persigue a un destino que también se mueve. Tirar del destino de
 * golpe se nota como un empujón; así sale despacio, llega despacio y puede cambiar de idea.
 */
export function follow(
  { place, speed, aim }: Follower,
  target: number,
  ms: number,
): Follower {
  const time = ms / 1000;
  const fade = Math.exp(-PACE * time);
  const next = target + (aim - target) * fade;
  const gap = place - next;
  const pull = (speed + PACE * gap) * time;
  return {
    place: next + (gap + pull) * fade,
    speed: (speed - PACE * pull) * fade,
    aim: next,
  };
}

const endOf = ({ start, scene, last }: StoryPlace) => start + scene * last;

/**
 * A dónde lleva un giro de rueda. Fuera de las historias suma camino, sin pasarse nunca de
 * largo la entrada de una. Dentro, cada golpe vale una escena, tenga los giros que tenga.
 */
export function landing(push: Push, stories: readonly StoryPlace[], reach = 0): number {
  const { from, delta, gliding, run } = push;
  const down = delta > 0;
  const story = stories.find((one) => from >= one.start - 2 && from <= endOf(one) + 2);
  if (story) {
    if (gliding && run > 1 && run % LONG_RUN) return from;
    const now = (from - story.start) / story.scene;
    const next = down ? Math.floor(now + 0.02) + 1 : Math.ceil(now - 0.02) - 1;
    if (next >= 0 && next <= story.last) return story.start + next * story.scene;
    if (next < 0 && story.lead) return story.start - story.lead;
    return from + delta;
  }
  const lead = stories.find(
    (one) => one.lead && from >= one.start - one.lead - 2 && from < one.start,
  );
  if (lead?.lead) {
    if (gliding && run > 1 && run % LONG_RUN) return from;
    // Desde arriba del todo, hacia arriba no hay a dónde ir.
    return down ? lead.start : lead.start - lead.lead;
  }
  const to = from + delta;
  const door = stories.find((one) =>
    down
      ? from < one.start && to > one.start - reach
      : from > endOf(one) && to < endOf(one) + reach,
  );
  if (door) return down ? door.start : endOf(door);
  return to;
}

/** La escena en la que acabar si se deja a medias, en la dirección en la que se iba. */
export function restOf(
  top: number,
  way: number,
  stories: readonly StoryPlace[],
  reach = 0,
): number | undefined {
  const story = stories.find(
    (one) => top > one.start - reach && top < endOf(one) + reach,
  );
  if (!story) return undefined;
  if (top < story.start) return way > 0 ? story.start : undefined;
  if (top > endOf(story)) return way < 0 ? endOf(story) : undefined;
  const now = (top - story.start) / story.scene;
  if (Math.abs(now - Math.round(now)) < 0.01) return undefined;
  return story.start + (way > 0 ? Math.ceil(now) : Math.floor(now)) * story.scene;
}

const stories = new Map<object, StoryPlace>();

/** Apunta una historia para que la rueda se encaje en sus escenas. */
export function registerStory(key: object, place: StoryPlace): void {
  stories.set(key, place);
}
export function forgetStory(key: object): void {
  stories.delete(key);
}

/** El primer giro de una rueda con muescas es grande; el panel táctil empieza despacio */
const NOTCH = 45;

/**
 * Si esto lo mueve una rueda con muescas. Se decide con el primer giro de cada golpe, porque
 * el tamaño exacto cambia con la escala de Windows. El panel táctil ya es suave: no se toca.
 */
export const isNotched = (
  { deltaX, deltaY, deltaMode }: Pick<WheelEvent, 'deltaX' | 'deltaY' | 'deltaMode'>,
  fresh: boolean,
  before: boolean,
): boolean =>
  deltaX === 0 && (deltaMode > 0 || (fresh ? Math.abs(deltaY) >= NOTCH : before));

/** Si hay algo dentro de la página que aún puede bajar por sí mismo, la rueda es suya. */
function scrollsInside(target: EventTarget | null, down: boolean): boolean {
  let node = target instanceof Element ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.scrollHeight > node.clientHeight + 1) {
      const { overflowY } = getComputedStyle(node);
      const room = down
        ? node.scrollTop + node.clientHeight < node.scrollHeight - 1
        : node.scrollTop > 1;
      if (room && (overflowY === 'auto' || overflowY === 'scroll')) return true;
    }
    node = node.parentElement;
  }
  return false;
}

/**
 * Da peso a la rueda del ratón en toda la página: cada giro empuja un destino y la página
 * lo alcanza con un muelle, sin saltos. Con el teclado o la barra manda el navegador, y solo se
 * ayuda a terminar la escena empezada. Con el dedo no se toca nada: empujar la página al
 * levantarlo se siente como un tirón. Devuelve cómo quitarlo.
 */
export function startSmoothScroll(): () => void {
  let now: Follower = { place: window.scrollY, speed: 0, aim: window.scrollY };
  let goal: number | undefined;
  let [request, drawnAt, wheelAt, run, way] = [0, 0, 0, 0, 1];
  let [seenAt, byFinger, notched] = [window.scrollY, false, false];
  let timer: ReturnType<typeof setTimeout> | undefined;

  const reach = () => window.innerHeight * 0.35;
  const stop = () => {
    cancelAnimationFrame(request);
    [request, goal] = [0, undefined];
  };
  const tick = (time: number) => {
    if (goal === undefined) return;
    now = follow(now, goal, Math.min(LONGEST_FRAME, Math.max(0, time - drawnAt)));
    drawnAt = time;
    const there = Math.abs(now.place - goal) < 0.4 && Math.abs(now.speed) < 12;
    window.scrollTo({ top: there ? goal : now.place, behavior: 'instant' });
    seenAt = window.scrollY;
    if (there) stop();
    else request = requestAnimationFrame(tick);
  };
  const glideTo = (top: number) => {
    const end = document.documentElement.scrollHeight - window.innerHeight;
    if (goal === undefined) {
      now = { place: window.scrollY, speed: 0, aim: window.scrollY };
      drawnAt = performance.now();
      request = requestAnimationFrame(tick);
    }
    goal = Math.min(end, Math.max(0, top));
  };

  const settle = () => {
    if (byFinger || goal !== undefined) return;
    const rest = restOf(window.scrollY, way, [...stories.values()], reach());
    if (rest !== undefined) glideTo(rest);
  };
  const settleSoon = () => {
    clearTimeout(timer);
    timer = setTimeout(settle, REST);
  };

  const onWheel = (event: WheelEvent) => {
    byFinger = false;
    if (event.defaultPrevented || event.ctrlKey || event.shiftKey) return;
    const down = event.deltaY > 0;
    const fresh = event.timeStamp - wheelAt > SLAP;
    wheelAt = event.timeStamp;
    notched = isNotched(event, fresh, notched);
    if (!notched || scrollsInside(event.target, down)) {
      stop();
      return;
    }
    event.preventDefault();
    const turned = way !== (down ? 1 : -1);
    way = down ? 1 : -1;
    run = turned || fresh ? 1 : run + 1;
    const delta = event.deltaMode > 0 ? way * 120 : event.deltaY;
    const push = {
      // Al dar la vuelta se cuenta desde donde se está, no desde donde se iba.
      from: turned ? window.scrollY : (goal ?? window.scrollY),
      delta,
      gliding: goal !== undefined && !turned,
      run,
    };
    if (turned) now.aim = now.place;
    glideTo(landing(push, [...stories.values()], reach()));
  };
  const onScroll = () => {
    const moved = window.scrollY - seenAt;
    seenAt = window.scrollY;
    if (Math.abs(moved) < 1.5) return;
    // La ha movido otra cosa: la barra, el teclado, un enlace.
    stop();
    way = Math.sign(moved);
    settleSoon();
  };
  const onTouch = () => {
    byFinger = true;
    stop();
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', stop);
  window.addEventListener('pointerdown', stop);
  window.addEventListener('touchstart', onTouch, { passive: true });
  return () => {
    stop();
    clearTimeout(timer);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('keydown', stop);
    window.removeEventListener('pointerdown', stop);
    window.removeEventListener('touchstart', onTouch);
  };
}
