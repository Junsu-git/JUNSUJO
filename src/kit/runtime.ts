import dg from './diagrams/diagram.js';
import * as lib from './moments/lib.js';
import lineCarriesColour from './moments/line-carries-colour/moment.js';
import lettersAssemble from './moments/letters-assemble/moment.js';

export function mountKitDiagram(el: HTMLElement, spec: Record<string, unknown>): () => void {
  const instance = dg.mount(el, spec, { iconBase: './assets/icons/' });
  return () => {
    instance?.destroy?.();
    el.innerHTML = '';
  };
}

export function mountKitLineCarriesColour(
  el: HTMLElement,
  opts: { from?: 'base' | 'surface' | 'inverse'; start?: number } = {}
): () => void {
  const isPhone = typeof window !== 'undefined' && window.innerWidth < 640;
  const scopedLib = {
    ...lib,
    reduced: () => lib.reduced() || isPhone
  };
  const instance = lineCarriesColour(el, opts, scopedLib);
  return () => instance?.destroy?.();
}

export function mountKitLettersAssemble(
  el: HTMLElement,
  opts: { heading?: string; spread?: number; from?: number; to?: number } = {}
): () => void {
  const isPhone = typeof window !== 'undefined' && window.innerWidth < 640;
  const scopedLib = {
    ...lib,
    reduced: () => lib.reduced() || isPhone
  };
  const instance = lettersAssemble(el, opts, scopedLib);
  return () => instance?.destroy?.();
}

export function isReducedMotion(): boolean {
  return lib.reduced() || (typeof window !== 'undefined' && window.innerWidth < 640);
}
