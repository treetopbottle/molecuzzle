// @vitest-environment happy-dom
import { expect, test, vi } from "vitest";
import { renderPuzzleList } from "../../../src/ui/puzzle-list.ts";
import { one } from "../../helpers/dom.ts";

const puzzles = [{ id: "acetonitrile", name: "Acetonitrile" }, { id: "acetic-acid", name: "Acetic acid" }, { id: "glycine", name: "Glycine" }];

test("List.01 one button per puzzle, with its state, the open one marked", () => {
  document.body.innerHTML = "<div></div>";
  const group = one(document, "div"), onPick = vi.fn();
  renderPuzzleList(group, puzzles, [{ name: "Small ones", size: 3, easiest: 2, hardest: 7 }], { puzzles: { acetonitrile: "solved" } }, 2, onPick);
  const buttons = [...group.querySelectorAll("button")];
  expect(buttons.map(b => `${b.textContent} | ${b.getAttribute("aria-label")} | ${b.getAttribute("aria-current")}`))
    .toMatchInlineSnapshot(`
      [
        "1 ✓ | Puzzle 1: Acetonitrile, solved | null",
        "2 | Puzzle 2 | null",
        "3 | Puzzle 3 | true",
      ]
    `);
  buttons[1].click();
  expect(onPick).toHaveBeenCalledWith(1);
});

test("List.03 each Collection has a heading with its range of difficulty, and a list of its buttons named by it, numbered on across the Collections", () => {
  document.body.innerHTML = "<div></div>";
  const group = one(document, "div"), onPick = vi.fn();
  const collections = [{ name: "In the lab", size: 2, easiest: 2, hardest: 9 }, { name: "Sweet", size: 1, easiest: 12, hardest: 12 }];
  renderPuzzleList(group, puzzles, collections, { puzzles: {} }, 0, onPick);
  expect([...group.children].map(e => e.tagName)).toEqual(["H3", "OL", "H3", "OL"]);
  const headings = [...group.querySelectorAll("h3")];
  expect(headings.map(h => h.textContent)).toEqual(["In the lab (difficulty 2–9)", "Sweet (difficulty 12)"]);
  const lists = [...group.querySelectorAll("ol")];
  expect(lists.map(l => [...l.querySelectorAll("button")].map(b => b.textContent))).toEqual([["1", "2"], ["3"]]);
  lists.forEach((l, i) => {
    const id = l.getAttribute("aria-labelledby");
    expect(id).toBeTruthy();
    expect(headings[i].id).toBe(id);
  });
  expect(new Set(headings.map(h => h.id)).size).toBe(2);
  lists[1].querySelector("button")?.click();
  expect(onPick).toHaveBeenCalledWith(2);
});
