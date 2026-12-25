// @vitest-environment happy-dom
import { beforeEach, describe, expect, test, vi } from "vitest";
import { createBoard } from "../../../src/ui/board.ts";
import { createGame } from "../../../src/puzzle/game.ts";
import { PUZZLES } from "../../../src/puzzle/puzzles.ts";
import { ELEMENTS as VALENCES } from "../../../src/puzzle/elements.ts";
import { ELEMENTS as LOOKS } from "../../../src/ui/elements.ts";
import { click, build } from "../../helpers/draw.ts";
import { rgb, hue, lightness, inHue } from "../../helpers/colors.ts";
import { attr, one } from "../../helpers/dom.ts";
import { HALOTHANE, puzzle } from "../../helpers/puzzles.ts";

const aceticAcid = puzzle("acetic-acid");
let svg: SVGSVGElement;
beforeEach(() => {
  document.body.innerHTML = '<svg id="board"></svg>';
  svg = one<SVGSVGElement>(document, "#board");
});

const labels = (selector: string) => [...svg.querySelectorAll(selector)].map(e => e.getAttribute("aria-label"));
const edge = (name: string) => {
  const found = [...svg.querySelectorAll(".edge")].find(e => attr(e, "aria-label").startsWith(name));
  if (!found) throw new Error(`no Slot ${name}`);
  return found;
};

describe("Board", () => {
  test("Board.01, Board.04 every Element of the Puzzles has a look and a name", () => {
    expect(Object.keys(LOOKS).sort()).toEqual(Object.keys(VALENCES).sort());
  });

  test("Board.04 each Element's name", () => {
    expect(Object.fromEntries(Object.entries(LOOKS).map(([el, look]) => [el, look.name]))).toEqual({
      H: "Hydrogen", O: "Oxygen", N: "Nitrogen", C: "Carbon",
      S: "Sulfur", F: "Fluorine", Cl: "Chlorine", Br: "Bromine", I: "Iodine",
    });
  });

  test("Board.01 each Element's colour: O red, N blue, C dark grey, S yellow, F light green, Cl green, Br dark red, I violet", () => {
    const color = (el: keyof typeof LOOKS) => rgb(LOOKS[el].color);
    const red = inHue(345, 15), green = inHue(90, 150);
    expect(red(color("O"))).toBe(true);
    expect(inHue(200, 240)(color("N"))).toBe(true);
    expect(hue(color("C"))).toBeNull();
    expect(lightness(color("C"))).toBeLessThan(0.4);
    expect(inHue(52, 65)(color("S"))).toBe(true); // away from the orange of the counts line when over the Bond Budget
    expect(lightness(color("S"))).toBeGreaterThanOrEqual(0.5);
    expect(green(color("F")) && green(color("Cl"))).toBe(true);
    expect(lightness(color("F"))).toBeGreaterThan(lightness(color("Cl")) + 0.1);
    expect(red(color("Br"))).toBe(true);
    expect(lightness(color("Br"))).toBeLessThan(lightness(color("O")) - 0.1);
    expect(inHue(260, 300)(color("I"))).toBe(true);
  });

  test("Board.01, Board.04 names the Board, each Atom with its hydrogens and no word on what it needs, and each Slot", () => {
    createBoard(svg, createGame(aceticAcid), { onChange() {} });
    expect(svg.getAttribute("aria-label")).toBe("Board, 3 by 2");
    expect(labels(".atom")).toEqual([
      "Oxygen 1,2",
      "Carbon 2,1, with 3 hydrogens",
      "Carbon 2,2",
      "Oxygen 3,2, with 1 hydrogen",
    ]);
    expect(labels(".edge")).toEqual([
      "O 1,2 to C 2,2: no bond",
      "C 2,1 to C 2,2: no bond",
      "C 2,2 to O 3,2: no bond",
    ]);
    expect(svg.querySelectorAll(".edge .maybe")).toHaveLength(3);
  });

  test("Board.01 each Grid point has a small dot", () => {
    createBoard(svg, createGame(aceticAcid), { onChange() {} });
    expect(svg.querySelectorAll(".cell")).toHaveLength(3 * 2);
  });

  /** Where each of the Board's small balls is, its hydrogens by default: its Atom's place, and its centre in the svg. */
  const smallBalls = (selector = ".hydrogen") => [...svg.querySelectorAll(selector)].map(h => {
    const at = (g: Element) => {
      const m = attr(g, "transform").match(/translate\(([-\d.]+),([-\d.]+)\)/);
      if (!m) throw new Error("no translate");
      return m.slice(1).map(Number);
    };
    const atom = h.closest(".atom");
    if (!atom) throw new Error("a hydrogen outside an Atom");
    const [ax, ay] = at(atom), [dx, dy] = at(h);
    return { h, atom, x: ax + dx, y: ay + dy, dx, dy };
  });

  test("Board.01 an Atom's hydrogens are small white balls with an H, on thin lines on the diagonals below it and then above it on the left", () => {
    createBoard(svg, createGame(aceticAcid), { onChange() {} });
    const all = smallBalls();
    expect(all.map(({ atom }) => attr(atom, "aria-label").split(":")[0])).toEqual([
      "Carbon 2,1, with 3 hydrogens", "Carbon 2,1, with 3 hydrogens", "Carbon 2,1, with 3 hydrogens",
      "Oxygen 3,2, with 1 hydrogen",
    ]);
    expect(all.map(({ dx, dy }) => [Math.sign(dx), Math.sign(dy)])).toEqual([[-1, 1], [1, 1], [-1, -1], [-1, 1]]);
    for (const { h, atom } of all) {
      const ball = one(h, "circle");
      expect(Number(ball.getAttribute("r"))).toBe(8.5);
      expect(Number(ball.getAttribute("r"))).toBeLessThan(LOOKS.C.r / 2);
      expect(hue(rgb(attr(ball, "fill")))).toBeNull();
      expect(lightness(rgb(attr(ball, "fill")))).toBeGreaterThan(0.85);
      expect(one(h, "text").textContent).toBe("H");
      expect(ball.classList.contains("body")).toBe(false); // it doesn't pulse with its Atom
      expect(atom.querySelectorAll(".fixed")).toHaveLength(atom.querySelectorAll(".hydrogen").length);
    }
    expect(svg.querySelectorAll(".atom .fixed")).toHaveLength(4);
  });

  test("Board.01 Halothane: an Atom's halogens come after its hydrogens, as small balls of their Element's colour with its symbol, a little larger than a hydrogen", () => {
    createBoard(svg, createGame(HALOTHANE), { onChange() {} });
    const all = smallBalls(".hydrogen, .halogen");
    expect(all.map(({ h, atom, dx, dy }) => [
      attr(atom, "aria-label"), h.classList.contains("halogen") ? "halogen" : "hydrogen", one(h, "text").textContent, Math.sign(dx), Math.sign(dy),
    ])).toEqual([
      ["Carbon 1,1, with 3 fluorines", "halogen", "F", -1, 1],
      ["Carbon 1,1, with 3 fluorines", "halogen", "F", 1, 1],
      ["Carbon 1,1, with 3 fluorines", "halogen", "F", -1, -1],
      ["Carbon 1,2, with 1 hydrogen, 1 bromine and 1 chlorine", "hydrogen", "H", -1, 1],
      ["Carbon 1,2, with 1 hydrogen, 1 bromine and 1 chlorine", "halogen", "Br", 1, 1],
      ["Carbon 1,2, with 1 hydrogen, 1 bromine and 1 chlorine", "halogen", "Cl", -1, -1],
    ]);
    for (const { h, atom } of all.filter(({ h }) => h.classList.contains("halogen"))) {
      const ball = one(h, "circle"), symbol = one(h, "text").textContent as keyof typeof LOOKS;
      expect(Number(ball.getAttribute("r"))).toBe(10.5);
      expect([attr(ball, "fill"), attr(ball, "stroke"), attr(one(h, "text"), "fill")]).toEqual([LOOKS[symbol].color, LOOKS[symbol].stroke, LOOKS[symbol].text]);
      expect(ball.classList.contains("body")).toBe(false); // it doesn't pulse with its Atom
      expect(atom.querySelectorAll(".fixed")).toHaveLength(3);
    }
  });

  test("Board.01 on every Puzzle, and on Halothane, the hydrogens and halogens can't be clicked: they aren't focusable, and are outside every Slot's hit area", () => {
    let checked = 0;
    for (const p of [...PUZZLES, HALOTHANE]) {
      createBoard(svg, createGame(p), { onChange() {} });
      const hits = [...svg.querySelectorAll(".hit")].map(r => ["x", "y", "width", "height"].map(k => Number(r.getAttribute(k))));
      for (const { h, x, y } of smallBalls(".hydrogen, .halogen")) {
        checked++;
        expect(h.closest("[tabindex], [role=button], .edge")).toBeNull();
        const r = Number(one(h, "circle").getAttribute("r"));
        for (const [hx, hy, w, ht] of hits)
          expect(x + r <= hx || x - r >= hx + w || y + r <= hy || y - r >= hy + ht).toBe(true);
      }
    }
    expect(checked).toBe([...PUZZLES, HALOTHANE].reduce((n, p) => n + p.atoms.reduce((m, a) => m + a[3] + (a[4]?.length ?? 0), 0), 0));
  });

  test("Board.04 Acetic acid with C═O: its Atoms with their hydrogens, and its Slots and Bonds", () => {
    const game = createGame(aceticAcid);
    const board = createBoard(svg, game, { onChange() {} });
    click(game, "1,2", "2,2", 2);
    board.render();
    expect(labels(".atom")).toEqual([
      "Oxygen 1,2",
      "Carbon 2,1, with 3 hydrogens",
      "Carbon 2,2",
      "Oxygen 3,2, with 1 hydrogen",
    ]);
    expect(labels(".edge")).toEqual([
      "O 1,2 to C 2,2: double bond",
      "C 2,1 to C 2,2: no bond",
      "C 2,2 to O 3,2: no bond",
    ]);
  });

  test("Input.01, Input.02 clicks, right-clicks and keys on a Bond go to onChange", () => {
    const onChange = vi.fn();
    createBoard(svg, createGame(puzzle("acetonitrile")), { onChange });
    const bond = edge("C 1,1 to C 2,1");
    bond.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    bond.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
    for (const key of ["Enter", " ", "Backspace", "Delete", "-", "a"])
      bond.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    expect(onChange.mock.calls).toEqual([[0, 1], [0, -1], [0, 1], [0, 1], [0, -1], [0, -1], [0, -1]]);
    expect(bond.getAttribute("tabindex")).toBe("0");
    expect(bond.getAttribute("role")).toBe("button");
  });

  test("Board.01, Board.02, Board.04 render shows Bonds, and no badge or glow on an Atom, complete or not", () => {
    const game = createGame(aceticAcid);
    const board = createBoard(svg, game, { onChange() {} });
    game.change(0, 1);
    game.change(0, 1);
    board.render();
    expect(edge("O 1,2 to C 2,2").getAttribute("aria-label")).toBe("O 1,2 to C 2,2: double bond");
    expect(edge("O 1,2 to C 2,2").querySelectorAll(".vis")).toHaveLength(2);
    expect(labels(".atom")[0]).toBe("Oxygen 1,2"); // complete, and not said
    expect(svg.querySelectorAll(".atom.ok")).toHaveLength(0);
    expect(svg.querySelectorAll(".atom .badge")).toHaveLength(0);
    expect(svg.querySelectorAll(".atom .body")).toHaveLength(4); // the pulse of Board.03 stays
  });

  const classes = () => ["solved", "pulse"].filter(c => svg.classList.contains(c));

  test("Board.03 solving the Board marks it solved, and its Atoms pulse, also after another render", () => {
    const game = createGame(puzzle("acetonitrile"));
    const board = createBoard(svg, game, { onChange() {} });
    game.change(0, 1);
    board.render();
    expect(classes()).toEqual([]);
    for (let n = 0; n < 3; n++) game.change(1, 1);
    board.render();
    expect(classes()).toEqual(["solved", "pulse"]);
    board.render();
    expect(classes()).toEqual(["solved", "pulse"]);
  });

  test("Board.03 a Board created solved doesn't pulse, also on an svg that just pulsed; after Reset, neither, until it is solved again", () => {
    const first = createGame(puzzle("acetonitrile"));
    const board = createBoard(svg, first, { onChange() {} });
    build(first);
    board.render();
    expect(classes()).toEqual(["solved", "pulse"]);
    const solved = createGame(aceticAcid, { bonds: aceticAcid.solution, undo: [] });
    const again = createBoard(svg, solved, { onChange() {} });
    expect(classes()).toEqual(["solved"]);
    again.render();
    expect(classes()).toEqual(["solved"]);
    solved.reset();
    again.render();
    expect(classes()).toEqual([]);
    build(solved);
    again.render();
    expect(classes()).toEqual(["solved", "pulse"]);
  });
});

describe("Solution", () => {
  const glycine = puzzle("glycine");
  const drawing = () => createBoard(svg, createGame(glycine, { bonds: glycine.solution }), { solution: true });

  test("Solution.02 the drawing of Glycine's solution: its name, its Atoms as on the Board and its Bonds, and nothing for an empty Slot", () => {
    drawing();
    expect(svg.getAttribute("aria-label")).toBe("Solution, 3 by 2");
    expect(labels(".atom")).toEqual([
      "Oxygen 1,1, with 1 hydrogen",
      "Nitrogen 1,2, with 2 hydrogens",
      "Carbon 2,1",
      "Carbon 2,2, with 2 hydrogens",
      "Oxygen 3,1",
    ]);
    expect(labels(".bond")).toEqual([
      "O 1,1 to C 2,1: single bond",
      "N 1,2 to C 2,2: single bond",
      "C 2,1 to C 2,2: single bond",
      "C 2,1 to O 3,1: double bond",
    ]);
    expect([...svg.querySelectorAll(".bond")].every(b => b.getAttribute("role") === "img")).toBe(true);
    expect(svg.querySelectorAll(".bond .vis")).toHaveLength(5);
    expect(svg.querySelectorAll(".hydrogen")).toHaveLength(5); // drawn as on the Board
    expect(svg.innerHTML).not.toContain("O 1,1 to N 1,2");
    expect(svg.querySelectorAll(".maybe")).toHaveLength(0);
  });

  test("Solution.02 the drawing of Halothane's solution has its Atoms with their hydrogens and halogens, as on the Board", () => {
    createBoard(svg, createGame(HALOTHANE, { bonds: HALOTHANE.solution }), { solution: true });
    expect(labels(".atom")).toEqual(["Carbon 1,1, with 3 fluorines", "Carbon 1,2, with 1 hydrogen, 1 bromine and 1 chlorine"]);
    expect([...svg.querySelectorAll(".halogen text")].map(t => t.textContent)).toEqual(["F", "F", "F", "Br", "Cl"]);
    expect(svg.querySelectorAll(".hydrogen")).toHaveLength(1);
  });

  test("Solution.02 the drawing has no grid points, and nothing on it can be clicked, hovered or reached with Tab", () => {
    drawing();
    expect(svg.querySelectorAll(".cell")).toHaveLength(0);
    expect(svg.querySelectorAll("[tabindex]")).toHaveLength(0);
    expect(svg.querySelectorAll(".hit, .edge, [role=button]")).toHaveLength(0);
  });

  // It holds because a Board created solved never pulses (Board.03), and the drawing's model is created solved.
  test("Solution.02 the drawing doesn't pulse, although its model is solved, also after another render", () => {
    svg.classList.add("pulse"); // as the Board's svg would be just after solving
    const board = drawing();
    expect(svg.classList.contains("pulse")).toBe(false);
    board.render();
    expect(svg.classList.contains("pulse")).toBe(false);
  });
});

describe("Picture", () => {
  const glycine = puzzle("glycine");
  const picture = (bonds: [number, number, number][]) => createBoard(svg, createGame(glycine, { bonds }), { picture: true });

  test("List.05 a picture has the Atoms, the Grid points, the Bonds and the empty Slots, as on the Board", () => {
    const counts = () => [".atom", ".hydrogen", ".cell", ".vis", ".maybe"].map(s => svg.querySelectorAll(s).length);
    createBoard(svg, createGame(glycine, { bonds: glycine.solution }), { onChange: vi.fn() });
    const board = counts();
    picture(glycine.solution);
    expect(counts()).toEqual(board);
    expect(counts()).toEqual([5, 5, 6, 5, 1]);
    picture([]);
    expect(counts()).toEqual([5, 5, 6, 0, 5]);
  });

  test("List.05 nothing in a picture can be clicked or reached with Tab, a screen reader doesn't say it, and it doesn't pulse", () => {
    svg.classList.add("pulse");
    picture(glycine.solution).render();
    expect(svg.querySelectorAll("[tabindex], .hit, .edge, [role], [aria-label]")).toHaveLength(0);
    expect(svg.getAttribute("aria-hidden")).toBe("true");
    expect(svg.hasAttribute("role") || svg.hasAttribute("aria-label")).toBe(false);
    expect(svg.classList.contains("pulse")).toBe(false);
  });
});
