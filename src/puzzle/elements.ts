// The Elements a puzzle can use, with the number of Bonds each needs, and
// the Bonds an Atom takes from other Atoms.
import type { ElementSymbol, Halogen } from "./api.ts";

export const ELEMENTS: Record<ElementSymbol, { valence: number }> = {
  H: { valence: 1 },
  C: { valence: 4 },
  N: { valence: 3 },
  O: { valence: 2 },
  S: { valence: 2 },
  F: { valence: 1 },
  Cl: { valence: 1 },
  Br: { valence: 1 },
  I: { valence: 1 },
};

export const MAX_ORDER = 3;

/**
 * The Bonds an Atom takes from other Atoms: its valence minus its hydrogens
 * and its halogens, which are bonded to it from the start (Puzzle.07). If h
 * or halogens is left out, the Atom has none. Any Element will do, so the
 * solver's tests can put H on a Grid.
 */
export const room = ({ el, h = 0, halogens = [] }: { el: ElementSymbol; h?: number; halogens?: readonly Halogen[] }): number =>
  ELEMENTS[el].valence - h - halogens.length;
