import { test, expect, type Page } from "@playwright/test";
import { start, address, menu, puzzleButton, openPuzzle, clickBond, build, bond, status, colors, isGreen, isOrange, PUZZLES, viewport } from "./helpers.ts";

test.beforeEach(async ({ page }) => {
  await start(page);
});

test("Messages.01 the status line says what is left to do: Acetic acid", async ({ page }) => {
  await openPuzzle(page, 5);
  await expect(status(page)).toHaveText("Click a slot between two atoms to bond them.");
  await clickBond(page, "2,1", "2,2");
  await expect(status(page)).toHaveText("Not every atom has the right number of bonds yet.");
});

test("Messages.01 every Atom complete, but in two pieces, in orange: Glycerol with OH─OH apart", async ({ page }) => {
  await openPuzzle(page, 72);
  await clickBond(page, "1,1", "1,2");
  await clickBond(page, "1,2", "2,2");
  await clickBond(page, "2,1", "2,2", { times: 2 });
  await clickBond(page, "3,1", "3,2");
  await expect(status(page)).toHaveText("Every atom has its bonds, but they form more than one molecule. Everything must join up.");
  expect((await colors(status(page))).every(isOrange)).toBe(true);
});

test("Board.03, Messages.01, Panel.01, Panel.03, List.02, GlobalProgress.01 building the molecule solves the puzzle and names it", async ({ page }) => {
  await openPuzzle(page, 42);
  await build(page, PUZZLES[41]);
  await expect(status(page)).toHaveText("✓ Solved! It's Glycine.");
  await expect(page.locator("#board")).toHaveClass(/\bsolved\b/);
  await expect(page.locator("#info")).toMatchAriaSnapshot(`
    - heading "Glycine" [level=1]
    - text: C
    - subscript: "2"
    - text: H
    - subscript: "5"
    - text: "NO"
    - subscript: "2"
    - paragraph: Building blocks of life · Difficulty 7
    - text: ✓ Solved
    - paragraph: Glycine is the simplest amino acid, one of the building blocks of proteins. Traces have even been found in samples from comets.
    - button "Next puzzle →"
  `);
  await expect(page.locator("#score")).toHaveText("Solved 1 of 101");
  await page.getByRole("button", { name: "Next puzzle →" }).click();
  await expect(puzzleButton(page)).toHaveText("Puzzle 43");
});

test("Messages.01 the status line is green when solved", async ({ page }) => {
  await openPuzzle(page, 27);
  expect((await colors(status(page))).some(c => isGreen(c) || isOrange(c))).toBe(false);
  await build(page, PUZZLES[26]);
  await expect(status(page)).toHaveText("✓ Solved! It's Acetonitrile.");
  expect((await colors(status(page))).every(isGreen)).toBe(true);
});

test("Panel.03 the last puzzle has no Next puzzle button", async ({ page }) => {
  await openPuzzle(page, 101);
  await build(page, PUZZLES[100]);
  await expect(status(page)).toHaveText("✓ Solved! It's Anandamide.");
  await expect(page.getByRole("button", { name: "Next puzzle →" })).toBeHidden();
});

const showSolution = (page: Page) => menu(page, "Solution").click();
const back = (page: Page) => page.getByRole("button", { name: "← Back to my board" });

test("Page.01, List.02 the solution page opens at once, with no dialog, and never with the Puzzle page", async ({ page }) => {
  const dialogs: string[] = [];
  page.on("dialog", dialog => { dialogs.push(dialog.message()); void dialog.dismiss(); });
  await openPuzzle(page, 87);
  await expect(page.locator("#pageSolution")).toBeHidden();
  await showSolution(page);
  await expect(page.locator("#pageSolution")).toBeVisible();
  await expect(page.locator("#pagePuzzle")).toBeHidden();
  expect(await address(page)).toBe("#solution-87");
  await expect(page.locator("#score")).toHaveText("Solved 0 of 101");
  expect(dialogs).toEqual([]);
});

test("Solution.01, Solution.03, Page.05, Input.02 Serine: the solution page, Ctrl+Z does nothing there, and Escape goes back", async ({ page }) => {
  await openPuzzle(page, 44);
  await clickBond(page, "1,1", "2,1");
  await showSolution(page);
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toHaveText("The solution of Puzzle 44");
  await expect(page.locator("#solutionCard")).toMatchAriaSnapshot(`
    - paragraph: Puzzle 44 · Difficulty 12
    - heading "Serine" [level=2]
    - paragraph:
      - text: C
      - subscript: "3"
      - text: H
      - subscript: "7"
      - text: "NO"
      - subscript: "3"
    - paragraph: ${PUZZLES[43].fact}
    - paragraph: Your board is kept as you left it.
    - button "← Back to my board"
    - button "Next puzzle →"
  `);
  await expect(heading).toBeFocused();
  await page.keyboard.press("Control+z");
  await page.keyboard.press("Escape");
  await expect(page.locator("#pagePuzzle")).toBeVisible();
  await expect(page.locator("#pageSolution")).toBeHidden();
  await expect(bond(page, "1,1", "2,1")).toHaveAccessibleName("N 1,1 to C 2,1: single bond");
  await expect(page.locator('#board .edge:not([data-order="0"])')).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Undo" })).toBeEnabled();
  await expect(heading).toBeFocused();
});

test("Solution.02 Glycine's drawing: its Atoms and Bonds, nothing for the empty Slot OH 1,1 to NH₂ 1,2, and nothing to reach with Tab", async ({ page }) => {
  await openPuzzle(page, 42);
  await showSolution(page);
  const drawing = page.getByRole("group", { name: "Solution, 3 by 2" });
  await expect(drawing).toMatchAriaSnapshot(`
    - 'img "O 1,1 to C 2,1: single bond"'
    - 'img "N 1,2 to C 2,2: single bond"'
    - 'img "C 2,1 to C 2,2: single bond"'
    - 'img "C 2,1 to O 3,1: double bond"'
    - 'img "Oxygen 1,1, with 1 hydrogen"'
    - 'img "Nitrogen 1,2, with 2 hydrogens"'
    - 'img "Carbon 2,1"'
    - 'img "Carbon 2,2, with 2 hydrogens"'
    - 'img "Oxygen 3,1"'
  `);
  await expect(drawing.locator("[tabindex], button, [role=button]")).toHaveCount(0);
  await expect(drawing.locator(".cell, .maybe")).toHaveCount(0);
  const strokes = await drawing.locator(".bond .vis").evaluateAll(lines => lines.map(l => getComputedStyle(l).stroke));
  expect(strokes).toHaveLength(5);
  expect(strokes.every(s => s !== "none")).toBe(true); // the Bonds show
  await expect(drawing).not.toHaveClass(/\bpulse\b/);
});

test("Solution.04, Page.04 a reload shows the solution page again, Next puzzle → opens the next Puzzle where it was left, and the last Puzzle has none", async ({ page }) => {
  await openPuzzle(page, 28);
  await clickBond(page, "2,1", "3,1");
  await openPuzzle(page, 27);
  await showSolution(page);
  await page.reload();
  await expect(page.locator("#pageSolution")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The solution of Puzzle 27");
  await page.getByRole("button", { name: "Next puzzle →" }).click();
  await expect(page.locator("#pagePuzzle")).toBeVisible();
  await expect(puzzleButton(page)).toHaveText("Puzzle 28");
  await expect(bond(page, "2,1", "3,1")).toHaveAccessibleName("C 2,1 to C 3,1: single bond");
  await openPuzzle(page, 101);
  await showSolution(page);
  await expect(back(page)).toBeVisible();
  await expect(page.getByRole("button", { name: "Next puzzle →" })).toHaveCount(0);
});

test("Help.01, Help.02, Solution.03 Serine: after the solution, back on the Board, building it marks it solved", async ({ page }) => {
  await openPuzzle(page, 44);
  await clickBond(page, "1,1", "2,1");
  await showSolution(page);
  await back(page).click();
  await expect(status(page)).toHaveText("Not every atom has the right number of bonds yet.");
  await expect(page.locator("#badge")).toHaveText("Unsolved");
  await build(page, { ...PUZZLES[43], solution: PUZZLES[43].solution.filter(([a, b]) => !(a === 0 && b === 2)) }); // NH₂─CH is there already
  await expect(status(page)).toHaveText("✓ Solved! It's Serine.");
  await expect(page.locator("#badge")).toHaveText("✓ Solved");
  await expect(page.locator("#score")).toHaveText("Solved 1 of 101");
});

test("Board.03 a solved Puzzle that opens again doesn't pulse, also right after solving another", async ({ page }) => {
  await openPuzzle(page, 5);
  await build(page, PUZZLES[4]);
  await openPuzzle(page, 27);
  await build(page, PUZZLES[26]);
  await expect(page.locator("#board")).toHaveClass(/\bpulse\b/);
  await openPuzzle(page, 5);
  await expect(status(page)).toHaveText("✓ Solved! It's Acetic acid.");
  await expect(page.locator("#board")).toHaveClass(/\bsolved\b/);
  await expect(page.locator("#board")).not.toHaveClass(/\bpulse\b/);
});

test("Panel.04, Panel.05 How to play has its heading, the 6 rules, and the key after the fourth rule", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 5);
  await menu(page, "How to play").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("How to play");
  const rules = page.locator("#pageHow").getByRole("listitem");
  await expect(rules).toHaveCount(6);
  await expect(rules.nth(3).getByRole("img")).toHaveCount(4);
  for (const name of ["Carbon: 4 bonds", "Nitrogen: 3 bonds", "Oxygen: 2 bonds", "Sulfur: 2 bonds"])
    await expect(rules.nth(3).getByRole("img", { name })).toBeVisible();
});

test("List.04, List.05 pictures or numbers on a wide screen, and only numbers on a phone", async ({ page }) => {
  await start(page, { puzzles: { ethanol: "solved" }, current: "acetic-acid" });
  await clickBond(page, "2,1", "2,2");
  await menu(page, "Puzzle overview").click();
  const pictures = page.getByRole("button", { name: "Pictures" }), numbers = page.getByRole("button", { name: "Numbers" });
  const first = page.getByRole("button", { name: "Puzzle 1: Ethanol, solved" }), fifth = page.locator("#puzzles").getByRole("button", { name: "Puzzle 5", exact: true });
  if (viewport(page).width > 820) {
    await expect(pictures).toHaveAttribute("aria-pressed", "true");
    await expect(first.locator(".label")).toHaveText("1 ✓ Ethanol");
    await expect(first.locator("svg .vis")).toHaveCount(2);
    await expect(fifth.locator(".label")).toHaveText("5");
    await expect(fifth.locator("svg .vis")).toHaveCount(1);
    await numbers.click();
    await expect(numbers).toHaveAttribute("aria-pressed", "true");
  } else {
    await expect(pictures).toBeHidden();
    await expect(numbers).toBeHidden();
  }
  await expect(page.locator("#puzzles svg")).toHaveCount(0);
  await expect(first).toHaveText("1 ✓");
  await expect(fifth).toHaveText("5");
});
