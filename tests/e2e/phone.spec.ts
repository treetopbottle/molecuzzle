// Run only by the phone project (playwright.config.ts): touch and the small screen.
import { test, expect } from "@playwright/test";
import { start, clickBond, bond, box, build, openPuzzle, status, viewport, PUZZLES } from "./helpers.ts";

test("Layout.02 tapping an empty Slot bonds, as a click does", async ({ page }) => {
  await start(page);
  await clickBond(page, "1,1", "2,1", { tap: true });
  await expect(bond(page, "1,1", "2,1")).toHaveAccessibleName("C 1,1 to C 2,1: single bond");
});

test("Panel.05 the key shows every Element's number of bonds, and fits a phone with no sideways scroll", async ({ page }) => {
  await start(page);
  const key = page.locator("#info figure");
  await expect(key).toHaveCount(4);
  await expect(page.getByRole("img", { name: "Carbon: 4 bonds" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Sulfur: 2 bonds" })).toBeVisible();
  const { width } = viewport(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  const last = await box(key.last());
  expect(last.x + last.width).toBeLessThanOrEqual(width);
});

test("Page.01 on a phone, the actions end within the screen", async ({ page }) => {
  await start(page);
  const actions = await box(page.locator(".actions"));
  expect(actions.y + actions.height).toBeLessThanOrEqual(viewport(page).height);
});

for (const [number, name, board] of [[77, "Glucose's", "Board, 3 by 5"], [24, "Citric acid's", "Board, 6 by 3"], [81, "N-Acetylglucosamine's", "Board, 5 by 5"], [83, "N-Acetylneuraminic acid's", "Board, 6 by 5"], [100, "Prostaglandin E2's, with 25 Atoms", "Board, 6 by 5"]] as const)
  test(`Layout.01, Puzzle.04 on a phone, the largest Grids fit: ${name}, with no sideways scroll, and the Board, its status line and its counts fit the screen`, async ({ page }) => {
    await start(page);
    await openPuzzle(page, number);
    await expect(page.getByRole("group", { name: board })).toBeVisible();
    const { width, height } = viewport(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const stage = await box(page.locator("#play .stage"));
    const status = await box(page.getByRole("status")), counts = await box(page.locator("#counts"));
    expect(counts.y).toBeGreaterThanOrEqual(status.y + status.height);
    expect(counts.y + counts.height - stage.y).toBeLessThanOrEqual(height);
  });

for (const [number, name, board] of [[77, "Glucose's", "Board, 3 by 5"], [100, "Prostaglandin E2's, with 25 Atoms", "Board, 6 by 5"]] as const)
  test(`Solution.01 on a phone, the solution view of ${name} doesn't scroll sideways`, async ({ page }) => {
    await start(page);
    await openPuzzle(page, number);
    await expect(page.getByRole("group", { name: board })).toBeVisible();
    await page.getByRole("button", { name: "Show solution" }).click();
    await expect(page.locator("#solutionCard")).toBeVisible();
    const { width } = viewport(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const card = await box(page.locator("#solutionCard"));
    expect(card.x + card.width).toBeLessThanOrEqual(width);
  });

test("Layout.01 on a phone, the longest name fits, once solved and on the solution view, with no sideways scroll", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 40);
  await build(page, PUZZLES[39]);
  await expect(status(page)).toHaveText("✓ Solved! It's Dicyclohexylcarbodiimide.");
  const scrollWidth = () => page.evaluate(() => document.documentElement.scrollWidth);
  expect(await scrollWidth()).toBeLessThanOrEqual(viewport(page).width);
  await page.getByRole("button", { name: "Show solution" }).click();
  await expect(page.locator("#solutionCard")).toBeVisible();
  expect(await scrollWidth()).toBeLessThanOrEqual(viewport(page).width);
});
