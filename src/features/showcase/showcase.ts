/** Color de un estado: resuelto, en espera, parado o solo informativo. */
export type Tone = 'ok' | 'wait' | 'stop' | 'info';

/** Un trozo de pantalla, descrito con datos. Todo su contenido es inventado. */
export type PeekData =
  | { kind: 'fields'; title: string; rows: readonly (readonly [string, string])[] }
  | {
      kind: 'rows';
      title: string;
      rows: readonly (readonly [
        name: string,
        detail: string,
        state?: string,
        tone?: Tone,
      ])[];
    }
  | {
      kind: 'meter';
      title: string;
      rows: readonly (readonly [
        name: string,
        share: number,
        value: string,
        tone?: Tone,
      ])[];
    }
  | {
      kind: 'notice';
      tone: Tone;
      title: string;
      text: string;
      actions: readonly string[];
    }
  | { kind: 'switches'; title: string; rows: readonly (readonly [string, boolean])[] }
  | { kind: 'chat'; title: string; rows: readonly (readonly ['in' | 'out', string])[] }
  | { kind: 'paper'; title: string; text: string; signer?: string; stamp?: string };

export interface ShowcaseItem {
  name: string;
  detail: string;
  peek: PeekData;
  /** Página donde se cuenta entero */
  to?: string;
}
