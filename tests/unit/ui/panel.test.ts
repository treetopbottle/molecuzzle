// @vitest-environment happy-dom
import { beforeEach, expect, test } from "vitest";
import { renderPanel, formulaNodes } from "../../../src/ui/panel.ts";
import { one } from "../../helpers/dom.ts";

const puzzles = Array.from({ length: 13 }, (_, i) => ({ id: `p${i + 1}`, name: `Molecule ${i + 1}`, formula: "H2O", fact: `Fact ${i + 1}.` }));
puzzles[10] = { id: "glycine", name: "Glycine", formula: "C2H5NO2", fact: "Glycine is the simplest amino acid." };
const tutorial = ["single bonds", "a double bond", "a triple bond"];
const withTeaches: { id: string; name: string; formula: string; fact: string; teaches?: string }[] = puzzles.map((p, i) => i < 3 ? { ...p, teaches: tutorial[i] } : p);
// The first 3 Puzzles in a tutorial, the other 10 in one more Collection.
const collections = [{ name: "Everyday molecules", size: 3, easiest: 1, hardest: 2 }, { name: "Sweet", size: 10, easiest: 7, hardest: 67 }];

let panel: HTMLElement;
beforeEach(() => {
  document.body.innerHTML = '<div id="panel"></div>';
  panel = one(document, "#panel");
});

const view = (index: number, { solved = [], status = "open", difficulty = 7 }: { solved?: string[]; status?: "open" | "solved"; difficulty?: number } = {}) => ({
  puzzles: withTeaches, collections, index, difficulty, status: { kind: status },
  progress: { puzzles: Object.fromEntries(solved.map(id => [id, "solved"])), current: puzzles[index].id },
});
const button = (name: string) => {
  const found = panel.querySelector<HTMLButtonElement>(`button[aria-label="${name}"]`) ?? [...panel.querySelectorAll("button")].find(b => b.textContent === name);
  if (!found) throw new Error(`no button ${name}`);
  return found;
};
const shown = (el: HTMLElement | undefined) => el && !el.hidden;
const fact = () => [...panel.querySelectorAll("p")].find(p => p.textContent === "Glycine is the simplest amino acid.");

/** The line of the Collection and difficulty, with whether the Puzzle is solved next to it. */
const about = () => one(panel, ".about");

test("Panel.01 the open Puzzle's Collection and difficulty, changed in place", () => {
  renderPanel(panel, view(0, { difficulty: 2 }));
  const line = one(about(), "p");
  expect(line.textContent).toBe("Everyday molecules · Difficulty 2");
  renderPanel(panel, view(2, { difficulty: 1 }));
  expect(line.textContent).toBe("Everyday molecules · Difficulty 1");
  renderPanel(panel, view(3, { difficulty: 7 }));
  expect(line.textContent).toBe("Sweet · Difficulty 7");
  renderPanel(panel, view(12, { difficulty: 67 }));
  expect(one(about(), "p")).toBe(line);
  expect(line.textContent).toBe("Sweet · Difficulty 67");
});

test("Panel.06 under the Collection and difficulty, what a tutorial Puzzle teaches, before and after it is solved, and nothing for the others", () => {
  const line = () => about().nextElementSibling as HTMLElement;
  renderPanel(panel, view(2, { difficulty: 1 }));
  const shownLine = line();
  expect(shownLine.tagName).toBe("P");
  expect(shownLine.textContent).toBe("New: a triple bond");
  expect(shownLine.hidden).toBe(false);
  renderPanel(panel, view(2, { difficulty: 1, solved: ["p3"], status: "solved" }));
  expect(line()).toBe(shownLine);
  expect(shownLine.textContent).toBe("New: a triple bond");
  expect(shownLine.hidden).toBe(false);
  renderPanel(panel, view(3));
  expect(shownLine.hidden).toBe(true);
  expect(panel.textContent).not.toContain("New:");
  renderPanel(panel, view(0));
  expect(shownLine.textContent).toBe("New: single bonds");
  expect(shownLine.hidden).toBe(false);
});

test("Panel.01 next to it, whether the Puzzle is marked solved", () => {
  renderPanel(panel, view(10, { solved: ["glycine"], status: "solved" }));
  expect(one(about(), ".badge").textContent).toBe("✓ Solved");
  renderPanel(panel, view(11));
  expect(one(about(), ".badge").textContent).toBe("Unsolved");
});

test("Panel.02 until it is solved, a mystery molecule", () => {
  renderPanel(panel, view(10));
  expect(one(panel, "h1").textContent).toBe("Mystery molecule");
  expect(one(panel, "#formula").textContent).toBe("");
  expect(panel.textContent).toContain("Bond every atom to find out what it is.");
  expect(shown(fact())).toBeFalsy();
  expect(shown(button("Next puzzle →"))).toBeFalsy();
});

test("Panel.03 once it is, its name, its formula with subscripts, its fact and Next puzzle", () => {
  renderPanel(panel, view(10, { solved: ["glycine"], status: "solved" }));
  expect(one(panel, "h1").textContent).toBe("Glycine");
  expect(panel.textContent).not.toContain("Mystery molecule");
  expect(panel.textContent).not.toContain("Bond every atom to find out what it is.");
  expect(panel.innerHTML).toContain("C<sub>2</sub>H<sub>5</sub>NO<sub>2</sub>");
  expect(shown(fact())).toBe(true);
  expect(shown(button("Next puzzle →"))).toBe(true);
  expect(button("Next puzzle →").dataset.open).toBe("11");

  renderPanel(panel, view(12, { status: "solved" }));
  expect(shown(button("Next puzzle →"))).toBeFalsy();
});

test("Panel.03 formulas show their numbers as subscripts", () => {
  const p = document.createElement("p");
  p.append(...formulaNodes(document, "C2H5NO2"));
  expect(p.innerHTML).toBe("C<sub>2</sub>H<sub>5</sub>NO<sub>2</sub>");
});

