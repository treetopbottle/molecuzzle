// @vitest-environment happy-dom
import { beforeEach, expect, test } from "vitest";
import { renderMenu } from "../../../src/ui/menu.ts";
import type { Page } from "../../../src/ui/api.ts";
import { indexBody } from "../../helpers/dom.ts";

let menu: HTMLElement;
beforeEach(() => {
  document.body.innerHTML = indexBody();
  const nav = document.querySelector("nav");
  if (!nav) throw new Error("no menu");
  menu = nav;
});

const buttons = () => [...menu.querySelectorAll("button")];
const names = () => buttons().map(b => b.getAttribute("aria-label") ?? b.textContent);
const disabled = () => buttons().filter(b => b.disabled).map(b => b.getAttribute("aria-label") ?? b.textContent);
const render = (page: Page, index = 4, turned = false) => renderMenu(menu, { page, index, count: 101, turned });

test("Menu.03 the buttons, in order, with the number of the open Puzzle", () => {
  render({ kind: "puzzle", index: 4 });
  expect(names()).toEqual(["Puzzle overview", "Previous puzzle", "Puzzle 5", "Next puzzle", "Solution", "How to play"]);
  expect(buttons().map(b => b.textContent)).toEqual(["Puzzle overview", "‹", "Puzzle 5", "›", "Solution", "How to play"]);
  render({ kind: "puzzle", index: 100 }, 100);
  expect(names()[2]).toBe("Puzzle 101");
});

test("Menu.03 the button of the open Puzzle is marked as the current page, only on the Puzzle page", () => {
  const current = () => buttons().filter(b => b.getAttribute("aria-current") === "page").map(b => b.textContent);
  render({ kind: "puzzle", index: 4 });
  expect(current()).toEqual(["Puzzle 5"]);
  for (const page of [{ kind: "solution", index: 4 }, { kind: "overview" }, { kind: "how" }] satisfies Page[]) {
    render(page);
    expect(current()).toEqual([]);
  }
});

test("Menu.05 on the Puzzle page, ‹ is disabled on the first Puzzle and › on the last", () => {
  render({ kind: "puzzle", index: 0 }, 0);
  expect(disabled()).toEqual(["Previous puzzle"]);
  render({ kind: "puzzle", index: 4 });
  expect(disabled()).toEqual([]);
  render({ kind: "puzzle", index: 100 }, 100);
  expect(disabled()).toEqual(["Next puzzle"]);
});

test("Menu.05 ‹ and › are disabled on every other page, and Solution on the Puzzle overview and How to play", () => {
  render({ kind: "solution", index: 4 }, 4, true); // it always has a way back
  expect(disabled()).toEqual(["Previous puzzle", "Next puzzle"]);
  for (const kind of ["overview", "how"] as const) {
    render({ kind });
    expect(disabled()).toEqual(expect.arrayContaining(["Previous puzzle", "Next puzzle", "Solution"]));
    expect(disabled()).not.toContain("Puzzle 5");
  }
});

test("Menu.05 Puzzle overview and How to play are disabled on their own page, unless they are turned", () => {
  render({ kind: "overview" });
  expect(disabled()).toEqual(["Puzzle overview", "Previous puzzle", "Next puzzle", "Solution"]);
  render({ kind: "overview" }, 4, true);
  expect(disabled()).toEqual(["Previous puzzle", "Next puzzle", "Solution"]);
  render({ kind: "how" });
  expect(disabled()).toEqual(["Previous puzzle", "Next puzzle", "Solution", "How to play"]);
  render({ kind: "how" }, 4, true);
  expect(disabled()).toEqual(["Previous puzzle", "Next puzzle", "Solution"]);
});

test("Menu.02 the button of the page turns into a way back to the open Puzzle, and back into itself", () => {
  const texts = () => buttons().map(b => b.textContent);
  for (const [page, at, name] of [[{ kind: "overview" }, 0, "Puzzle overview"], [{ kind: "solution", index: 4 }, 4, "Solution"], [{ kind: "how" }, 5, "How to play"]] satisfies [Page, number, string][]) {
    render(page, 4, true);
    expect(texts()[at]).toBe("← Puzzle 5");
    expect(names()[at]).toBe("Back to: Puzzle 5");
    expect(texts().filter(t => t.startsWith("←"))).toHaveLength(1);
    render({ kind: "puzzle", index: 4 });
    expect(texts()[at]).toBe(name);
    expect(names()[at]).toBe(name);
  }
});
