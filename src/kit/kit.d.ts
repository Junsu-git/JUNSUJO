declare module './diagrams/diagram.js' {
  export interface DiagramInstance {
    destroy(): void;
  }
  const dg: {
    mount(el: HTMLElement, spec?: Record<string, unknown>, opts?: { iconBase?: string }): DiagramInstance;
    auto(root?: ParentNode, opts?: { iconBase?: string }): DiagramInstance[];
  };
  export default dg;
}

declare module './moments/line-carries-colour/moment.js' {
  export default function mountLineCarriesColour(
    root: HTMLElement,
    opts: Record<string, unknown>,
    lib: Record<string, unknown>
  ): { destroy?: () => void };
}

declare module './moments/letters-assemble/moment.js' {
  export default function mountLettersAssemble(
    root: HTMLElement,
    opts: Record<string, unknown>,
    lib: Record<string, unknown>
  ): { destroy?: () => void };
}

declare module './moments/lib.js' {
  export function reduced(): boolean;
  export function phone(): boolean;
  export function still(): boolean;
  export function coarse(): boolean;
  export function inCard(el: Element): boolean;
  export function clamp(v: number, a?: number, b?: number): number;
  export function lerp(a: number, b: number, t: number): number;
  export const ease: {
    out: (t: number) => number;
    quint: (t: number) => number;
    expo: (t: number) => number;
    inOut: (t: number) => number;
    smooth: (a: number, b: number, x: number) => number;
  };
  export function scrub(
    el: HTMLElement,
    fn: (p: number, r: DOMRect) => void,
    opts?: { mode?: string; margin?: string }
  ): { destroy: () => void; update: () => void };
  export function once(
    el: HTMLElement,
    fn: () => void,
    opts?: { threshold?: number; margin?: string; rescue?: number }
  ): { destroy: () => void };
  export function split(el: HTMLElement, unit?: 'words' | 'chars'): HTMLElement[];
  export function lines(words: HTMLElement[]): HTMLElement[][];
  export function fontsReady(ms?: number): Promise<void>;
  export function blocks(
    root: HTMLElement,
    skip?: HTMLElement[]
  ): {
    list: unknown[];
    measure: () => void;
    set: (fn: (b: { t: number }) => number) => void;
    release: () => void;
  };
}
