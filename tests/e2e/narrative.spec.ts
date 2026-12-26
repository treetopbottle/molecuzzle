// The "First day" narrative from docs/spec/narratives.md, end to end.
import { test, expect } from "@playwright/test";
import { start, reopen, menu, puzzleButton, clickBond, build, status, bond, PUZZLES } from "./helpers.ts";

test("First day", async ({ page }) => {
  // Noor opens Molecuzzle: Puzzle 1, a mystery molecule of three atoms in a
  // column, a C with three small hydrogens, a C with two and an O with one.
  await start(page);
  await expect(puzzleButton(page)).toHaveText("Puzzle 1");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mystery molecule");
  await expect(status(page)).toHaveText("Click a slot between two atoms to bond them.");
  await expect(page.getByRole("group", { name: "Board, 3 by 1" })).toMatchAriaSnapshot(`
    - 'button "C 1,1 to C 2,1: no bond"'
    - 'button "C 2,1 to O 3,1: no bond"'
    - 'img "Carbon 1,1, with 3 hydrogens"'
    - 'img "Carbon 2,1, with 2 hydrogens"'
    - 'img "Oxygen 3,1, with 1 hydrogen"'
  `);
  await expect(page.locator("#board .hydrogen")).toHaveCount(6);

  // The top slot, then the other, and it is Ethanol.
  await clickBond(page, "1,1", "2,1");
  await expect(status(page)).toHaveText("Not every atom has the right number of bonds yet.");
  await expect(page.locator("#counts")).toHaveText("Bonds 1 of 2");
  await clickBond(page, "2,1", "3,1");
  await expect(status(page)).toHaveText("✓ Solved! It's Ethanol.");
  await expect(page.locator("#counts")).toHaveText("Bonds 2 of 2");
  await expect(page.locator("#board .atom.ok")).toHaveCount(0); // no glow
  await expect(page.getByText(PUZZLES[0].fact)).toBeVisible();

  // Next puzzle brings Ethylene: the slot between the two Cs takes two clicks.
  await page.getByRole("button", { name: "Next puzzle →" }).click();
  await clickBond(page, "1,1", "2,1", { times: 2 });
  await expect(bond(page, "1,1", "2,1")).toHaveAccessibleName("C 1,1 to C 2,1: double bond");
  await expect(status(page)).toHaveText("✓ Solved! It's Ethylene.");

  // Noor picks Puzzle 44 on the Puzzle overview. On Serine, an OH can be
  // bonded twice, which gives it one bond too many.
  await menu(page, "Puzzle overview").click();
  await expect(page.getByRole("button", { name: "Puzzle 2: Ethylene, solved" })).toBeVisible();
  await page.locator("#puzzles").getByRole("button", { name: "Puzzle 44", exact: true }).click();
  await clickBond(page, "1,2", "2,2");
  await clickBond(page, "1,1", "1,2");
  await expect(page.getByRole("alert")).toHaveText("");
  await expect(page.locator("#counts")).not.toContainText("many"); // nothing says the OH has one too many

  // Stuck, Noor reads the solution. Back on the board, Noor removes the extra
  // bond on the OH and builds the rest of Serine, which marks it solved.
  await menu(page, "Solution").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The solution of Puzzle 44");
  await expect(page.getByRole("heading", { name: "Serine" })).toBeVisible();
  await page.getByRole("button", { name: "← Back to my board" }).click();
  await expect(bond(page, "1,1", "1,2")).toHaveAccessibleName("N 1,1 to O 1,2: single bond");
  await expect(page.locator("#badge")).toHaveText("Unsolved");
  await clickBond(page, "1,1", "1,2", { button: "right" });
  await build(page, { ...PUZZLES[43], solution: PUZZLES[43].solution.filter(([a, b]) => !(a === 1 && b === 3)) }); // OH─CH₂ is there already
  await expect(page.locator("#badge")).toHaveText("✓ Solved");

  // The next day, in the same browser, the game opens on Puzzle 44, still showing Serine.
  await reopen(page);
  await expect(puzzleButton(page)).toHaveText("Puzzle 44");
  await expect(status(page)).toHaveText("✓ Solved! It's Serine.");
  await expect(page.locator("#score")).toHaveText("Solved 3 of 101");
});
