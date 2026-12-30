// The Board: draws a game's Atoms and Slots as SVG, and turns
// clicks and keys on a Slot into onChange(slot, +1 or -1). It also draws the
// solution of a Puzzle, which has no Grid points or empty Slots, and the small
// pictures of the Puzzle overview. Neither of those can be clicked.
import type { BoardModel, LookSymbol } from "./api.ts";
import { ELEMENTS } from "./elements.ts";

const SVGNS = "http://www.w3.org/2000/svg";
export const CELL = 84, PAD = 46, SCALE = 1.25, HIT = 22;
const ORDER_NAMES = ["no bond", "single bond", "double bond", "triple bond"];
const OFFSETS = [[], [0], [-4.5, 4.5], [-8, 0, 8]];
// Where an Atom's hydrogens and then its halogens go: on the diagonals
// below-left, below-right and above-left, where no Slot runs. A halogen's
// ball is larger, so that "Cl" and "Br" fit.
const HYDROGENS = [[-1, 1], [1, 1], [-1, -1]], H_R = 8.5, HALOGEN_R = 10.5, H_AT = 28;

/** What is bonded to an Atom from the start, in the order it is drawn: its hydrogens, then its halogens. */
const smallOf = (a: BoardModel["atoms"][number]): LookSymbol[] => [...Array<LookSymbol>(a.h).fill("H"), ...a.halogens];

/** An Atom's hydrogens and halogens, for its name: "1 hydrogen, 1 bromine and 1 chlorine". */
function countsOf(symbols: LookSymbol[]): string {
  const counts = [...new Set(symbols)].map(s => {
    const n = symbols.filter(x => x === s).length;
    return `${n} ${ELEMENTS[s].name.toLowerCase()}${n > 1 ? "s" : ""}`;
  });
  return counts.length > 1 ? `${counts.slice(0, -1).join(", ")} and ${counts[counts.length - 1]}` : counts.join("");
}

/** A point on the Grid: its row and column. */
type Point = { r: number; c: number };

function el(tag: string, attrs: Record<string, string | number>, parent: Element): SVGElement {
  const e = parent.ownerDocument.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  parent.appendChild(e);
  return e;
}

/** Where an Atom is, for people: row and column counted from 1. */
export const place = (a: Point): string => `${a.r + 1},${a.c + 1}`;

/**
 * The Player's Board gives its clicks and keys to onChange. The drawing of a
 * solution and a picture on the Puzzle overview have nothing to click, and a
 * screen reader doesn't say a picture.
 */
export type BoardOptions = { onChange: (slot: number, dir: 1 | -1) => void } | { solution: true } | { picture: true };

export function createBoard(svg: SVGSVGElement, game: BoardModel, options: BoardOptions): { render(): void } {
  const { puzzle, atoms, slots } = game;
  const onChange = "onChange" in options ? options.onChange : undefined;
  const solution = "solution" in options, picture = "picture" in options;
  const xy = (a: Point): [number, number] => [PAD + a.c * CELL, PAD + a.r * CELL];
  svg.replaceChildren();
  svg.classList.remove("solved", "pulse");
  let wasSolved = game.status().kind === "solved"; // a Board created solved doesn't pulse
  const width = PAD * 2 + (puzzle.cols - 1) * CELL, height = PAD * 2 + (puzzle.rows - 1) * CELL;
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("width", String(width * SCALE));
  if (picture) svg.setAttribute("aria-hidden", "true");
  else {
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", `${solution ? "Solution" : "Board"}, ${puzzle.rows} by ${puzzle.cols}`);
  }

  const cells = el("g", { "aria-hidden": "true" }, svg), edgesLayer = el("g", {}, svg), atomsLayer = el("g", {}, svg);
  if (!solution)
    for (let r = 0; r < puzzle.rows; r++)
      for (let c = 0; c < puzzle.cols; c++) el("circle", { class: "cell", cx: PAD + c * CELL, cy: PAD + r * CELL, r: 2.5 }, cells);

  const edgeEls = slots.map((e, k) => {
    if (!onChange) { // its lines only, and in the solution nothing for an empty Slot
      if (solution && !game.order[k]) return undefined;
      const g = el("g", { class: "bond", ...!picture && { role: "img" } }, edgesLayer);
      return { g, lines: g };
    }
    const g = el("g", { class: "edge", role: "button", tabindex: 0, "data-slot": k }, edgesLayer);
    const lines = el("g", {}, g);
    const [x1, y1] = xy(atoms[e.a]), [x2, y2] = xy(atoms[e.b]);
    el("rect", e.horizontal
      ? { class: "hit", x: x1, y: y1 - HIT / 2, width: x2 - x1, height: HIT }
      : { class: "hit", x: x1 - HIT / 2, y: y1, width: HIT, height: y2 - y1 }, g);
    g.addEventListener("click", () => onChange(k, +1));
    g.addEventListener("contextmenu", ev => { ev.preventDefault(); onChange(k, -1); });
    g.addEventListener("keydown", ev => {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); onChange(k, +1); }
      else if (ev.key === "Backspace" || ev.key === "Delete" || ev.key === "-") { ev.preventDefault(); onChange(k, -1); }
    });
    return { g, lines };
  });

  const atomEls = atoms.map(a => {
    const E = ELEMENTS[a.el], [x, y] = xy(a);
    const g = el("g", { class: "atom", ...!picture && { role: "img" }, transform: `translate(${x},${y})` }, atomsLayer);
    if (onChange) g.addEventListener("contextmenu", ev => ev.preventDefault()); // as on a Slot, so a missed right-click opens no menu
    // Its hydrogens and then its halogens, already bonded: inside the Atom's
    // group, so not clickable, and drawn first, under it. They aren't .body, so
    // they don't glow or pulse.
    smallOf(a).forEach((symbol, i) => {
      const [dx, dy] = HYDROGENS[i], look = ELEMENTS[symbol], hydrogen = symbol === "H";
      el("line", { class: "fixed", x1: dx * E.r * .7, y1: dy * E.r * .7, x2: dx * (H_AT - 3), y2: dy * (H_AT - 3) }, g);
      const h = el("g", { class: hydrogen ? "hydrogen" : "halogen", transform: `translate(${dx * H_AT},${dy * H_AT})` }, g);
      el("circle", { r: hydrogen ? H_R : HALOGEN_R, fill: look.color, stroke: look.stroke }, h);
      el("text", { "text-anchor": "middle", "dominant-baseline": "central", fill: look.text, y: .5 }, h).textContent = symbol;
    });
    el("circle", { class: "body", r: E.r, fill: E.color, stroke: E.stroke }, g);
    el("circle", { class: "shine", r: E.r * .42, cx: -E.r * .32, cy: -E.r * .36 }, g);
    const t = el("text", { class: "sym", "text-anchor": "middle", "dominant-baseline": "central", fill: E.text, y: 1 }, g);
    t.textContent = a.el;
    return { g };
  });

  function render() {
    const order = game.order;
    slots.forEach((e, k) => {
      const edge = edgeEls[k];
      if (!edge) return;
      const A = atoms[e.a], B = atoms[e.b], [x1, y1] = xy(A), [x2, y2] = xy(B), o = order[k];
      const [nx, ny] = e.horizontal ? [0, 1] : [1, 0];
      const { g, lines } = edge;
      lines.replaceChildren();
      if (!o) el("line", { class: "maybe", x1, y1, x2, y2 }, lines);
      for (const d of OFFSETS[o])
        el("line", { class: "vis", x1: x1 + nx * d, y1: y1 + ny * d, x2: x2 + nx * d, y2: y2 + ny * d }, lines);
      g.setAttribute("data-order", String(o));
      if (!picture) g.setAttribute("aria-label", `${A.el} ${place(A)} to ${B.el} ${place(B)}: ${ORDER_NAMES[o]}`);
    });
    atoms.forEach((a, i) => {
      const { g } = atomEls[i];
      const small = smallOf(a);
      if (!picture) g.setAttribute("aria-label", `${ELEMENTS[a.el].name} ${place(a)}${small.length ? `, with ${countsOf(small)}` : ""}`);
    });
    const solved = game.status().kind === "solved";
    svg.classList.toggle("solved", solved);
    // Pulses when a render finds it solved and the one before didn't; stays until it isn't solved.
    if (!solved) svg.classList.remove("pulse");
    else if (!wasSolved) svg.classList.add("pulse"); // so a solution or a picture, created solved, never pulses
    wasSolved = solved;
  }

  render();
  return { render };
}
