import { test, expect } from "@playwright/test";
import { start, menu, puzzleButton, openPuzzle, build, PUZZLES } from "./helpers.ts";

test("Board.04, Panel.01, Panel.02 a puzzle starts with no Bonds and its name hidden", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 42);
  await expect(page.locator("#info")).toMatchAriaSnapshot(`
    - heading "Mystery molecule" [level=1]
    - paragraph: Building blocks of life · Difficulty 7
    - text: Unsolved
  `);
  await expect(page.locator("#found")).toHaveText("Bond every atom to find out what it is.");
  await expect(page.getByRole("group", { name: "Board, 3 by 2" })).toMatchAriaSnapshot(`
    - 'button "O 1,1 to N 1,2: no bond"'
    - 'button "O 1,1 to C 2,1: no bond"'
    - 'button "N 1,2 to C 2,2: no bond"'
    - 'button "C 2,1 to C 2,2: no bond"'
    - 'button "C 2,1 to O 3,1: no bond"'
    - 'img "Oxygen 1,1, with 1 hydrogen"'
    - 'img "Nitrogen 1,2, with 2 hydrogens"'
    - 'img "Carbon 2,1"'
    - 'img "Carbon 2,2, with 2 hydrogens"'
    - 'img "Oxygen 3,1"'
  `);
});

test("Panel.01, List.01 any puzzle opens from the overview, or with previous and next", async ({ page }) => {
  await start(page);
  await expect(puzzleButton(page)).toHaveText("Puzzle 1");
  await expect(menu(page, "Previous puzzle")).toBeDisabled();
  await expect(page.locator("#difficulty")).toHaveText("Everyday molecules · Difficulty 2");
  await menu(page, "Next puzzle").click();
  await expect(puzzleButton(page)).toHaveText("Puzzle 2");
  await menu(page, "Puzzle overview").click();
  await page.locator("#puzzles").getByRole("button", { name: "Puzzle 101", exact: true }).click();
  await expect(page.locator("#pagePuzzle")).toBeVisible();
  await expect(puzzleButton(page)).toHaveText("Puzzle 101");
  await expect(page.locator("#difficulty")).toHaveText("Nature's signals · Difficulty 69");
  await expect(page.locator("#badge")).toHaveText("Unsolved");
  await expect(menu(page, "Next puzzle")).toBeDisabled();
  await menu(page, "Previous puzzle").click();
  await expect(puzzleButton(page)).toHaveText("Puzzle 100");
});

test("Panel.01, List.01, List.02 the list and the badge show what is solved", async ({ page }) => {
  await start(page, { puzzles: { ethanol: "solved" }, current: "nitrogen" });
  await expect(page.locator("#badge")).toHaveText("Unsolved");
  await menu(page, "Puzzle overview").click();
  await expect(page.getByRole("list", { name: "Everyday molecules (difficulty 1–24)" })).toMatchAriaSnapshot(`
    - listitem:
      - 'button "Puzzle 1: Ethanol, solved"'
    - listitem:
      - button "Puzzle 2"
    - listitem:
      - button "Puzzle 3"
  `);
  const puzzles = page.locator("#puzzles");
  await expect(puzzles.getByRole("button", { name: "Puzzle 3", exact: true })).toHaveAttribute("aria-current", "true");
  await expect(page.locator("#score")).toHaveText("Solved 1 of 101");
  await puzzles.getByRole("button", { name: "Puzzle 32", exact: true }).click();
  await expect(puzzleButton(page)).toHaveText("Puzzle 32");
  await openPuzzle(page, 1);
  await expect(page.locator("#badge")).toHaveText("✓ Solved");
  await openPuzzle(page, 2);
  await expect(page.locator("#badge")).toHaveText("Unsolved");
});

test("List.03 the Puzzles are under the headings of their Collections, with their ranges of difficulty", async ({ page }) => {
  await start(page);
  await menu(page, "Puzzle overview").click();
  const group = page.getByRole("group", { name: "Puzzle overview" });
  await expect(group.getByRole("heading", { level: 2 })).toHaveText([
    "Everyday molecules (difficulty 1–24)",
    "Kitchen and fruit (difficulty 8–32)",
    "In the lab (difficulty 2–52)",
    "Building blocks of life (difficulty 7–52)",
    "Medicine cabinet (difficulty 11–55)",
    "Sugars (difficulty 11–57)",
    "Nature's signals (difficulty 11–69)",
  ]);
  const names = await group.getByRole("list", { name: "In the lab (difficulty 2–52)" }).getByRole("button").evaluateAll(all => all.map(b => b.getAttribute("aria-label")));
  expect(names).toEqual(Array.from({ length: 15 }, (_, i) => `Puzzle ${27 + i}`));
});

test("Panel.06 Nitrogen says what it teaches, also once solved, and Acetonitrile says nothing of it", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 3);
  const line = page.getByText(/^New:/);
  await expect(line).toHaveText("New: a triple bond");
  await expect(page.locator("#difficulty")).toHaveText("Everyday molecules · Difficulty 1");
  await build(page, PUZZLES[2]);
  await expect(page.getByRole("status")).toHaveText("✓ Solved! It's Nitrogen.");
  await expect(line).toHaveText("New: a triple bond");
  await openPuzzle(page, 27);
  await expect(page.locator("#difficulty")).toHaveText("In the lab · Difficulty 2");
  await expect(line).toBeHidden();
});
