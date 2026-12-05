// Reads a SMILES into the Bonds that findLayout reads (Generate.04). For the
// developer, through scripts/candidates.ts: its errors are not for the Player.
// It reads only the part of SMILES that PubChem gives for the game's Molecules
// (decisions 0037 and 0040).
import { ELEMENTS } from "./elements.ts";
import type { ElementSymbol } from "./api.ts";

/** A SMILES that readSmiles can't read (Generate.05), with the reason why. */
export class SmilesError extends Error {
  readonly reason: string;
  constructor(smiles: string, reason: string) {
    super(`can't read ${smiles}: ${reason}`);
    this.name = "SmilesError";
    this.reason = reason;
  }
}

type Order = 1 | 2 | 3;
/** An atom of the SMILES: its Element, and its hydrogens if it is in brackets. */
type SmilesAtom = { el: ElementSymbol; h: number | null };

const ORDERS: Record<string, Order | null> = { "-": 1, "=": 2, "#": 3, "/": null, "\\": null };
const SIGNS = { 1: "-", 2: "=", 3: "#" } as const;
const isSymbol = (s: string): s is ElementSymbol => Object.hasOwn(ELEMENTS, s);
const valence = (el: ElementSymbol) => ELEMENTS[el].valence;
/** What may follow a Bond sign: an atom or a ring number. */
const AFTER_SIGN = /[A-Z[bcnops0-9%]/;

/**
 * The Bonds of the Molecule as findLayout reads them, with each Atom of the
 * Grid labelled by its Element, hydrogens and halogens and `:` its number
 * among them. Also its formula, C, then H, then the others in alphabetical
 * order, and the number of its Atoms on the Grid. Throws a SmilesError if it
 * can't read the SMILES.
 */
export function readSmiles(text: string): { bonds: string; formula: string; atoms: number } {
  const fail = (reason: string): never => { throw new SmilesError(text, reason); };
  const char = (at: number) => fail(`character ${text[at]} at ${at + 1}`);

  const atoms: SmilesAtom[] = [];
  const bonds: { a: number; b: number; order: Order }[] = [];
  const rings = new Map<number, { atom: number; order: Order | null }>();
  const branches: number[] = [];
  const bonded = (x: number, y: number) => bonds.some(e => (e.a === x && e.b === y) || (e.a === y && e.b === x));
  let prev = -1; // the atom that the next atom or ring number is bonded to
  let sign: Order | null = null; // the order of the Bond sign before it, if there is one

  function add(atom: SmilesAtom) {
    atoms.push(atom);
    if (prev >= 0) bonds.push({ a: prev, b: atoms.length - 1, order: sign ?? 1 });
    prev = atoms.length - 1;
    sign = null;
  }

  for (let i = 0; i < text.length;) {
    const ch = text[i];
    if (ch === "[") {
      const end = text.indexOf("]", i);
      if (end < 0 || text.slice(i + 1, end).includes("[")) fail("bracket not closed");
      const inside = text.slice(i + 1, end), whole = text.slice(i, end + 1);
      if (/^[a-z]/.test(inside)) fail(`aromatic atom ${whole}`);
      const m = inside.match(/^([A-Z][a-z]?)(@@?)?(H(\d)?)?$/);
      if (!m) return fail(`atom ${whole}`);
      const [, el, stereo, hs, count] = m;
      if (!isSymbol(el)) return fail(`Element ${el}`);
      if (valence(el) === 1 && (stereo || hs)) fail(`atom ${whole}`);
      add({ el, h: hs ? Number(count ?? 1) : 0 });
      i = end + 1;
    } else if (/[A-Z]/.test(ch)) {
      const el = ["Cl", "Br"].includes(text.slice(i, i + 2)) ? text.slice(i, i + 2) : ch;
      if (el === "H") char(i);
      if (!isSymbol(el)) return fail(`Element ${el}`);
      add({ el, h: null });
      i += el.length;
    } else if ("bcnops".includes(ch)) {
      fail(`aromatic atom ${ch}`);
    } else if (Object.hasOwn(ORDERS, ch)) {
      if (prev < 0 || !AFTER_SIGN.test(text[i + 1] ?? "")) char(i);
      sign = ORDERS[ch];
      i++;
    } else if (ch === "(") {
      if (prev < 0) char(i);
      branches.push(prev);
      i++;
    } else if (ch === ")") {
      const back = branches.pop();
      if (back === undefined) return char(i);
      prev = back;
      i++;
    } else if (/[0-9%]/.test(ch)) {
      const digits = ch === "%" ? text.slice(i + 1, i + 3) : ch;
      if (prev < 0 || !/^\d+$/.test(digits) || digits.length !== (ch === "%" ? 2 : 1)) char(i);
      const n = Number(digits), open = rings.get(n);
      if (!open) {
        rings.set(n, { atom: prev, order: sign });
      } else {
        if (open.atom === prev || bonded(open.atom, prev)) char(i);
        if (sign && open.order && sign !== open.order) fail(`ring ${n} has two kinds of Bond`);
        bonds.push({ a: prev, b: open.atom, order: sign ?? open.order ?? 1 });
        rings.delete(n);
      }
      sign = null;
      i += ch === "%" ? 3 : 1;
    } else if (ch === ".") {
      fail("more than one Molecule");
    } else {
      char(i);
    }
  }
  if (branches.length) fail("branch not closed");
  for (const n of rings.keys()) fail(`ring ${n} not closed`);

  // The Molecule: halogens and [H] first, then the Bonds of each Atom of the Grid.
  const onGrid = (i: number) => valence(atoms[i].el) > 1;
  const partners = atoms.map((_, i) => bonds.filter(e => e.a === i || e.b === i).map(e => ({ to: e.a === i ? e.b : e.a, order: e.order })));
  atoms.forEach(({ el }, i) => {
    const p = partners[i];
    if (!onGrid(i) && !(p.length === 1 && p[0].order === 1 && onGrid(p[0].to)))
      fail(`${el} ${i + 1} isn't on an Atom of the Grid with a single Bond`);
  });
  const sum = (i: number) => partners[i].reduce((t, p) => t + p.order, 0);
  const total = (i: number) => (atoms[i].h === null ? Math.max(valence(atoms[i].el), sum(i)) : sum(i) + (atoms[i].h ?? 0));
  const grid = atoms.map((_, i) => i).filter(onGrid);
  for (const fewer of [false, true])
    for (const i of grid) {
      const { el } = atoms[i];
      if (fewer ? total(i) < valence(el) : total(i) > valence(el)) fail(`${el} ${i + 1} has ${total(i)} Bond${total(i) === 1 ? "" : "s"}, not ${valence(el)}`);
    }
  if (grid.length === 0) fail("no Atom on the Grid");
  if (grid.length === 1) fail("one Atom on the Grid");

  // Each Atom of the Grid with its hydrogens and halogens, counted into the formula.
  const counts = new Map<string, number>();
  const tally = (el: string, n = 1) => counts.set(el, (counts.get(el) ?? 0) + n);
  const times = (el: string, n: number) => (n ? el + (n > 1 ? n : "") : "");
  const labels = new Map<number, string>();
  grid.forEach((i, k) => {
    const { el, h } = atoms[i], ones = partners[i].filter(p => !onGrid(p.to)).map(p => atoms[p.to].el);
    const hydrogens = (h ?? valence(el) - sum(i)) + ones.filter(x => x === "H").length;
    const halogens = ones.filter(x => x !== "H").sort();
    tally(el); tally("H", hydrogens);
    for (const x of halogens) tally(x);
    const groups = [...new Set(halogens)].map(x => times(x, halogens.filter(y => y === x).length));
    labels.set(i, `${el}${times("H", hydrogens)}${groups.join("")}:${k + 1}`);
  });
  const order = ["C", "H", ...[...counts.keys()].filter(x => x !== "C" && x !== "H").sort()];
  return {
    bonds: bonds
      .filter(e => onGrid(e.a) && onGrid(e.b))
      .map(e => `${labels.get(e.a)}${SIGNS[e.order]}${labels.get(e.b)}`)
      .join(" "),
    formula: order.map(x => times(x, counts.get(x) ?? 0)).join(""),
    atoms: grid.length,
  };
}
