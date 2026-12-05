import { test, expect } from "@playwright/test";
import { start, box, openPuzzle, viewport } from "./helpers.ts";

test("Layout.01 wide screens have the Board left of the panel, narrow ones above it", async ({ page }) => {
  await start(page);
  const board = await box(page.locator("#play .stage"));
  const panel = await box(page.locator(".panel"));
  const width = viewport(page).width;
  if (width > 820) expect(board.x + board.width).toBeLessThanOrEqual(panel.x);
  else expect(board.y + board.height).toBeLessThanOrEqual(panel.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});

test("Solution.01 wide screens have the card of the solution view right of the drawing, narrow ones below it", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 101);
  await page.getByRole("button", { name: "Show solution" }).click();
  const drawing = await box(page.locator("#solution .stage"));
  const card = await box(page.locator("#solutionCard"));
  const width = viewport(page).width;
  if (width > 820) expect(drawing.x + drawing.width).toBeLessThanOrEqual(card.x);
  else expect(drawing.y + drawing.height).toBeLessThanOrEqual(card.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});
