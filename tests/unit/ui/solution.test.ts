// @vitest-environment happy-dom
import { beforeEach, expect, test } from "vitest";
import { renderSolution } from "../../../src/ui/solution.ts";
import { difficulty } from "../../../src/puzzle/difficulty.ts";
import { PUZZLES } from "../../../src/puzzle/puzzles.ts";
import { one } from "../../helpers/dom.ts";

let title: HTMLElement, card: HTMLElement;
beforeEach(() => {
  document.body.innerHTML = '<h2 id="title"></h2><section id="card"></section>';
  title = one(document, "#title");
  card = one(document, "#card");
});

const view = (index: number) => ({ puzzles: PUZZLES, index, difficulty: difficulty(PUZZLES[index]) });
/** The card's parts in order: each element's text, with a formula's subscripts marked as _n. */
const parts = () => [...card.children].map(e => e.innerHTML.replace(/<sub>(\d+)<\/sub>/g, "_$1"));

test("Solution.01 the heading, and the card of Serine in order, with the line and both buttons inside it", () => {
  renderSolution(title, card, view(18));
  expect(title.textContent).toBe("The solution of Puzzle 19");
  expect(parts()).toEqual([
    "Puzzle 19 · Difficulty 12",
    "Serine",
    "C_3H_7NO_3",
    PUZZLES[18].fact,
    "Your board is kept as you left it.",
    expect.stringContaining("← Back to my board"),
  ]);
  const buttons = [...card.querySelectorAll("button")];
  expect(buttons.map(b => b.textContent)).toEqual(["← Back to my board", "Next puzzle →"]);
  expect(buttons[0].id).toBe("btnBack");
  expect(buttons[1].dataset.open).toBe("19");
});

test("Solution.01 the last Puzzle has no Next puzzle →", () => {
  renderSolution(title, card, view(44));
  expect(title.textContent).toBe("The solution of Puzzle 45");
  expect(card.textContent).toContain("Prostaglandin E2");
  expect([...card.querySelectorAll("button")].map(b => b.textContent)).toEqual(["← Back to my board"]);
});

test("Solution.01 a second render replaces the card", () => {
  renderSolution(title, card, view(44));
  renderSolution(title, card, view(18));
  expect(card.querySelectorAll("#btnBack")).toHaveLength(1);
  expect(card.textContent).not.toContain("Prostaglandin E2");
});
