import { test, expect } from "@playwright/test";
import { start, openPuzzle } from "./helpers.ts";

test("Board.04, Panel.01, Panel.02 a puzzle starts with no Bonds and its name hidden", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 3);
  await expect(page.getByRole("complementary")).toMatchAriaSnapshot(`
    - complementary:
      - navigation "Puzzle":
        - button "Previous puzzle"
        - text: Puzzle 3 of 36
        - button "Next puzzle"
        - text: Unsolved
      - paragraph: Difficulty 7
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
  await expect(page.locator("#counter")).toHaveText("Puzzle 1 of 36");
  await expect(page.getByRole("button", { name: "Previous puzzle" })).toBeDisabled();
  await expect(page.locator("#difficulty")).toHaveText("Difficulty 2");
  await page.getByRole("button", { name: "Next puzzle" }).click();
  await expect(page.locator("#counter")).toHaveText("Puzzle 2 of 36");
  await openPuzzle(page, 36);
  await expect(page.locator("#counter")).toHaveText("Puzzle 36 of 36");
  await expect(page.locator("#difficulty")).toHaveText("Difficulty 67");
  await expect(page.locator("#badge")).toHaveText("Unsolved");
  await expect(page.getByRole("button", { name: "Next puzzle" })).toBeDisabled();
  await page.getByRole("button", { name: "Previous puzzle" }).click();
  await expect(page.locator("#counter")).toHaveText("Puzzle 35 of 36");
});

test("Panel.01, List.01, List.02 the list and the badge show what is solved", async ({ page }) => {
  await start(page, { puzzles: { acetonitrile: "solved" }, current: "glycine" });
  await expect(page.getByRole("list", { name: "Puzzles" })).toMatchAriaSnapshot(`
    - listitem:
      - 'button "Puzzle 1: Acetonitrile, solved"'
    - listitem:
      - button "Puzzle 2"
    - listitem:
      - button "Puzzle 3"
  `);
  await expect(page.getByRole("button", { name: "Puzzle 3", exact: true })).toHaveAttribute("aria-current", "true");
  await expect(page.locator("#badge")).toHaveText("Unsolved");
  await expect(page.locator("#score")).toHaveText("Solved 1 of 36");
  await page.getByRole("button", { name: "Puzzle 13", exact: true }).click();
  await expect(page.locator("#counter")).toHaveText("Puzzle 13 of 36");
  await openPuzzle(page, 1);
  await expect(page.locator("#badge")).toHaveText("✓ Solved");
  await openPuzzle(page, 2);
  await expect(page.locator("#badge")).toHaveText("Unsolved");
});
