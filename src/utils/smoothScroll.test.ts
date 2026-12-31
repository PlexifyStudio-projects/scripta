import { describe, expect, it } from 'vitest';
import type { Follower, Push } from '@/utils/smoothScroll';
import { follow, isNotched, landing, restOf } from '@/utils/smoothScroll';

const story = { start: 1000, scene: 700, last: 3 };
const push = (from: number, delta: number, more: Partial<Push> = {}) =>
  landing({ from, delta, gliding: false, run: 1, ...more }, [story], 250);

describe('rueda con peso', () => {
  it('llega sin pasarse ni dar saltos', () => {
    let now: Follower = { place: 0, speed: 0, aim: 0 };
    for (let frame = 0; frame < 200; frame += 1) {
      const next = follow(now, 700, 16);
      expect(next.place).toBeGreaterThanOrEqual(now.place);
      expect(next.place).toBeLessThanOrEqual(700);
      expect(next.place - now.place).toBeLessThan(30);
      now = next;
    }
    expect(now.place).toBeCloseTo(700, 0);
  });

  it('toma impulso: no arranca de golpe', () => {
    const steps: number[] = [];
    let now: Follower = { place: 0, speed: 0, aim: 0 };
    for (let frame = 0; frame < 20; frame += 1) {
      const next = follow(now, 700, 16);
      steps.push(next.place - now.place);
      now = next;
    }
    const [first = 0, second = 0] = steps;
    expect(first).toBeLessThan(1);
    expect(second - first).toBeLessThan(2);
  });

  it('fuera de las historias, cada giro suma', () => {
    expect(push(100, 125)).toBe(225);
    expect(push(5000, -125)).toBe(4875);
  });

  it('por fuerte que sea el golpe, no se pasa la entrada de una historia', () => {
    expect(push(700, 900)).toBe(1000);
    expect(push(650, 125)).toBe(1000);
    expect(push(3400, -900)).toBe(3100);
  });

  it('dentro, un golpe es una escena, y otro golpe es otra', () => {
    expect(push(1000, 125)).toBe(1700);
    expect(push(1700, 125, { gliding: true, run: 4 })).toBe(1700);
    expect(push(1700, 125, { gliding: true })).toBe(2400);
    expect(push(1500, -125)).toBe(1000);
  });

  it('deja salir por los dos lados', () => {
    expect(push(3100, 125)).toBe(3225);
    expect(push(1000, -125)).toBe(875);
  });

  it('la portada también pasa de un golpe, en los dos sentidos', () => {
    const led = { ...story, start: 700, lead: 700 };
    const go = (from: number, delta: number) =>
      landing({ from, delta, gliding: false, run: 1 }, [led], 250);
    expect(go(0, 125)).toBe(700);
    expect(go(700, -125)).toBe(0);
    expect(go(300, -125)).toBe(0);
  });

  it('termina la escena que se deja a medias, hacia donde se iba', () => {
    expect(restOf(1200, 1, [story], 250)).toBe(1700);
    expect(restOf(1600, -1, [story], 250)).toBe(1000);
    expect(restOf(850, 1, [story], 250)).toBe(1000);
    expect(restOf(850, -1, [story], 250)).toBeUndefined();
    expect(restOf(1700, 1, [story], 250)).toBeUndefined();
    expect(restOf(9000, 1, [story], 250)).toBeUndefined();
  });

  it('distingue la rueda del panel táctil, con cualquier escala de pantalla', () => {
    const turn = (deltaY: number) => ({ deltaX: 0, deltaY, deltaMode: 0 });
    expect([100, 124.99, 80, -150].map((by) => isNotched(turn(by), true, false))).toEqual(
      [true, true, true, true],
    );
    // El dedo empieza despacio, y aunque luego acelere sigue siendo un dedo.
    expect(isNotched(turn(4), true, false)).toBe(false);
    expect(isNotched(turn(130), false, false)).toBe(false);
  });
});
