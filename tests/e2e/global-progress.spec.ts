import { test, expect } from "@playwright/test";
import { start, openPuzzle, clickBond, bond, build, status, storedGlobalProgress, PUZZLES, GAME_URL } from "./helpers.ts";
import { schemaErrors } from "../helpers/schemas.ts";

test("GlobalProgress.01, GlobalProgress.03, Page.02 solved puzzles and the open puzzle are kept over a reload", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 27);
  await build(page, PUZZLES[26]);
  await openPuzzle(page, 5);
  await page.reload();
  await expect(page.locator("#counter")).toHaveText("Puzzle 5 of 101");
  await expect(page.getByRole("button", { name: "Puzzle 27: Acetonitrile, solved" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("Click a slot between two atoms to bond them.");
  expect(await storedGlobalProgress(page)).toEqual({ puzzles: { acetonitrile: "solved" }, current: "acetic-acid" });
});

test("GlobalProgress.03, Page.02 wrong data is left out, and Puzzle 1 opens when the open one is left out", async ({ page }) => {
  await start(page, { puzzles: { acetonitrile: "solved", glycine: "seen" }, current: 7 });
  await expect(page.locator("#counter")).toHaveText("Puzzle 1 of 101");
  await expect(page.getByRole("button", { name: "Puzzle 27: Acetonitrile, solved" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Puzzle 3", exact: true })).toBeVisible();
  await expect(page.locator("#score")).toHaveText("Solved 1 of 101");
});

test("GlobalProgress.04 the only request the page makes is for the page itself", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", request => requests.push(request.url()));
  await start(page);
  await openPuzzle(page, 27);
  await build(page, PUZZLES[26]);
  await expect(page.getByRole("status")).toHaveText("✓ Solved! It's Acetonitrile.");
  await page.reload();
  await expect(page.getByRole("button", { name: "Puzzle 27: Acetonitrile, solved" })).toBeVisible();
  expect(requests).toEqual([GAME_URL, GAME_URL]);
});

test("GlobalProgress.05 a Puzzle in progress, Undo included, is kept after the browser closes", async ({ page, context }) => {
  await start(page);
  await openPuzzle(page, 27);
  await clickBond(page, "1,1", "2,1");
  await openPuzzle(page, 5);
  expect(await storedGlobalProgress(page)).toEqual({
    puzzles: {}, current: "acetic-acid",
    puzzleProgress: { acetonitrile: { bonds: [[0, 1, 1]], undo: [[]] } },
  });
  await page.close();

  const again = await context.newPage();
  await start(again);
  await openPuzzle(again, 27);
  await expect(bond(again, "1,1", "2,1")).toHaveAccessibleName("C 1,1 to C 2,1: single bond");
  await expect(bond(again, "2,1", "3,1")).toHaveAccessibleName("C 2,1 to N 3,1: no bond");
  await again.getByRole("button", { name: "Undo" }).click();
  await expect(bond(again, "1,1", "2,1")).toHaveAccessibleName("C 1,1 to C 2,1: no bond");
  await expect(bond(again, "2,1", "3,1")).toHaveAccessibleName("C 2,1 to N 3,1: no bond");
});

test("GlobalProgress.05, Solution.06 showing the solution saves nothing new, and after a reload Acetic acid shows on the play view as it was", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 5);
  await bond(page, "2,1", "2,2").click();
  const stored = { puzzles: {}, current: "acetic-acid", puzzleProgress: { "acetic-acid": { bonds: [[1, 2, 1]], undo: [[]] } } };
  await page.getByRole("button", { name: "Show solution" }).click();
  await expect(page.locator("#solution")).toBeVisible();
  expect(await storedGlobalProgress(page)).toEqual(stored);
  await page.getByRole("button", { name: "← Back to my board" }).click();
  expect(await storedGlobalProgress(page)).toEqual(stored);
  await page.getByRole("button", { name: "Show solution" }).click();
  await page.reload();
  await expect(page.locator("#play")).toBeVisible();
  await expect(page.locator("#solution")).toBeHidden();
  await expect(bond(page, "2,1", "2,2")).toHaveAccessibleName("C 2,1 to C 2,2: single bond");
  await expect(bond(page, "1,2", "2,2")).toHaveAccessibleName("O 1,2 to C 2,2: no bond");
  await expect(status(page)).toHaveText("Not every atom has the right number of bonds yet.");
  await expect(page.locator("#badge")).toHaveText("Unsolved");
  await expect(page.locator("#score")).toHaveText("Solved 0 of 101");
});

test("GlobalProgress.03, GlobalProgress.05, GlobalProgress.07 what is stored is Global Progress", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 5);
  await clickBond(page, "2,1", "2,2");
  await clickBond(page, "2,2", "3,2");
  await page.getByRole("button", { name: "Undo" }).click();
  await openPuzzle(page, 27);
  await build(page, PUZZLES[26]);
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Reset" }).click();
  const stored = await storedGlobalProgress(page);
  expect(stored?.puzzleProgress).toEqual({
    "acetic-acid": { bonds: [[1, 2, 1]], undo: [[]] },
    acetonitrile: { bonds: [], undo: [] },
  });
  expect(schemaErrors("global-progress.schema.json", stored)).toEqual([]);
});

test("Page.03, GlobalProgress.06, GlobalProgress.07 a solved Puzzle opens again solved; after a reset it has no Bonds, also after a reload, and is still marked solved", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 27);
  await build(page, PUZZLES[26]);
  await openPuzzle(page, 5);
  await page.reload();
  await openPuzzle(page, 27);
  await expect(status(page)).toHaveText("✓ Solved! It's Acetonitrile.");
  await expect(bond(page, "1,1", "2,1")).toHaveAccessibleName("C 1,1 to C 2,1: single bond");
  await expect(bond(page, "2,1", "3,1")).toHaveAccessibleName("C 2,1 to N 3,1: triple bond");
  await expect(page.getByRole("button", { name: "Undo" })).toBeDisabled();

  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Reset" }).click();
  await openPuzzle(page, 5);
  await page.reload();
  await openPuzzle(page, 27);
  await expect(status(page)).toHaveText("Click a slot between two atoms to bond them.");
  await expect(page.locator("#badge")).toHaveText("✓ Solved");
  await expect(page.getByRole("button", { name: "Puzzle 27: Acetonitrile, solved" })).toBeVisible();
  expect(await storedGlobalProgress(page)).toEqual({
    puzzles: { acetonitrile: "solved" }, current: "acetonitrile",
    puzzleProgress: { acetonitrile: { bonds: [], undo: [] } },
  });
});
