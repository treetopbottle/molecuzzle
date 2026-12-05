import { test, expect } from "@playwright/test";
import { start, openPuzzle, build, PUZZLES } from "./helpers.ts";

test("Board.04, Panel.01, Panel.02 a puzzle starts with no Bonds and its name hidden", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 18);
  await expect(page.getByRole("complementary")).toMatchAriaSnapshot(`
    - complementary:
      - navigation "Puzzle":
        - button "Previous puzzle"
        - text: Puzzle 18 of 45
        - button "Next puzzle"
        - text: Unsolved
      - paragraph: Building blocks of life · Difficulty 7
      - text: Mystery molecule
      - heading "?" [level=1]
      - text: Bond every atom to find out what it is.
  `);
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

test("Panel.01, List.01 any puzzle opens from the list, or with previous and next", async ({ page }) => {
  await start(page);
  await expect(page.locator("#counter")).toHaveText("Puzzle 1 of 45");
  await expect(page.getByRole("button", { name: "Previous puzzle" })).toBeDisabled();
  await expect(page.locator("#difficulty")).toHaveText("Everyday molecules · Difficulty 2");
  await page.getByRole("button", { name: "Next puzzle" }).click();
  await expect(page.locator("#counter")).toHaveText("Puzzle 2 of 45");
  await openPuzzle(page, 45);
  await expect(page.locator("#counter")).toHaveText("Puzzle 45 of 45");
  await expect(page.locator("#difficulty")).toHaveText("Nature's signals · Difficulty 67");
  await expect(page.locator("#badge")).toHaveText("Unsolved");
  await expect(page.getByRole("button", { name: "Next puzzle" })).toBeDisabled();
  await page.getByRole("button", { name: "Previous puzzle" }).click();
  await expect(page.locator("#counter")).toHaveText("Puzzle 44 of 45");
});

test("Panel.01, List.01, List.02 the list and the badge show what is solved", async ({ page }) => {
  await start(page, { puzzles: { ethanol: "solved" }, current: "nitrogen" });
  await expect(page.getByRole("list", { name: "Everyday molecules (difficulty 1–24)" })).toMatchAriaSnapshot(`
    - listitem:
      - 'button "Puzzle 1: Ethanol, solved"'
    - listitem:
      - button "Puzzle 2"
    - listitem:
      - button "Puzzle 3"
  `);
  await expect(page.getByRole("button", { name: "Puzzle 3", exact: true })).toHaveAttribute("aria-current", "true");
  await expect(page.locator("#badge")).toHaveText("Unsolved");
  await expect(page.locator("#score")).toHaveText("Solved 1 of 45");
  await page.getByRole("button", { name: "Puzzle 13", exact: true }).click();
  await expect(page.locator("#counter")).toHaveText("Puzzle 13 of 45");
  await openPuzzle(page, 1);
  await expect(page.locator("#badge")).toHaveText("✓ Solved");
  await openPuzzle(page, 2);
  await expect(page.locator("#badge")).toHaveText("Unsolved");
});

test("List.03 the Puzzles are under the headings of their Collections, with their ranges of difficulty", async ({ page }) => {
  await start(page);
  const group = page.getByRole("group", { name: "Puzzles" });
  await expect(group.getByRole("heading", { level: 3 })).toHaveText([
    "Everyday molecules (difficulty 1–24)",
    "In the lab (difficulty 2–9)",
    "Kitchen and fruit (difficulty 17–27)",
    "Building blocks of life (difficulty 7–52)",
    "Medicine cabinet (difficulty 11–42)",
    "Sugars (difficulty 11–57)",
    "Nature's signals (difficulty 11–67)",
  ]);
  await expect(group.getByRole("list", { name: "In the lab (difficulty 2–9)" })).toMatchAriaSnapshot(`
    - listitem:
      - button "Puzzle 12"
    - listitem:
      - button "Puzzle 13"
    - listitem:
      - button "Puzzle 14"
  `);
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
  await openPuzzle(page, 12);
  await expect(page.locator("#difficulty")).toHaveText("In the lab · Difficulty 2");
  await expect(line).toBeHidden();
});
