// The pages, their addresses and the browser's history, in the built file opened from disk.
import { test, expect } from "@playwright/test";
import { start, address, menu, puzzleButton, openAddress, openPuzzle, clickBond, bond, GAME_URL } from "./helpers.ts";

const heading = (page: import("@playwright/test").Page) => page.getByRole("heading", { level: 1 });

test("Page.01, Page.02 each page opens by its address", async ({ page }) => {
  for (const [hash, id] of [["#puzzle-5", "pagePuzzle"], ["#solution-5", "pageSolution"], ["#puzzle-overview", "pageOverview"], ["#instructions", "pageHow"]]) {
    await page.goto("about:blank");
    await page.goto(GAME_URL + hash);
    await expect(page.locator("main:visible")).toHaveId(id);
    await expect(page.getByRole("navigation", { name: "Menu" })).toBeVisible();
    await expect(puzzleButton(page)).toHaveText("Puzzle 5");
    expect(await address(page)).toBe(hash);
  }
});

test("Page.02 the address counts before the open Puzzle, and an unknown one opens the open Puzzle", async ({ page }) => {
  await start(page, { puzzles: {}, current: "acetic-acid" });
  await expect(puzzleButton(page)).toHaveText("Puzzle 5");
  await openAddress(page, "#puzzle-27");
  await expect(puzzleButton(page)).toHaveText("Puzzle 27");
  await openAddress(page, "#puzzle-999");
  await expect(puzzleButton(page)).toHaveText("Puzzle 27");
  expect(await address(page)).toBe("#puzzle-27");
});

test("Page.02 an unknown open Puzzle opens Puzzle 1", async ({ page }) => {
  await start(page, { puzzles: {}, current: "no-such-puzzle" });
  await expect(puzzleButton(page)).toHaveText("Puzzle 1");
});

test("Page.02, Page.04 Back works from the first page on", async ({ page }) => {
  await start(page);
  expect(await address(page)).toBe("#puzzle-1");
  await menu(page, "Next puzzle").click();
  await expect(puzzleButton(page)).toHaveText("Puzzle 2");
  expect(await address(page)).toBe("#puzzle-2");
  await page.goBack();
  await expect(puzzleButton(page)).toHaveText("Puzzle 1");
});

test("Page.04 Back shows the page before it, with its Bonds, and a reload shows the same page", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 5);
  await clickBond(page, "2,1", "2,2");
  await menu(page, "Next puzzle").click();
  await menu(page, "How to play").click();
  await page.reload();
  await expect(heading(page)).toHaveText("How to play");
  await page.goBack();
  await expect(puzzleButton(page)).toHaveText("Puzzle 6");
  await page.goBack();
  await expect(puzzleButton(page)).toHaveText("Puzzle 5");
  await expect(bond(page, "2,1", "2,2")).toHaveAccessibleName("C 2,1 to C 2,2: single bond");
  await page.goForward();
  await expect(puzzleButton(page)).toHaveText("Puzzle 6");
});

test("Page.04 opening the page that shows adds no entry", async ({ page }) => {
  await start(page);
  await menu(page, "How to play").click();
  const entries = await page.evaluate(() => history.length);
  await menu(page, "How to play").click();
  expect(await page.evaluate(() => history.length)).toBe(entries);
});

test("Page.05 another page shows from its top with focus on its heading, and › keeps focus until it is disabled", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 99);
  await menu(page, "Next puzzle").click();
  await expect(menu(page, "Next puzzle")).toBeFocused();
  await menu(page, "Next puzzle").click();
  await expect(menu(page, "Next puzzle")).toBeDisabled();
  await expect(heading(page)).toBeFocused();
  await menu(page, "Puzzle overview").click();
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await page.goBack();
  await expect(heading(page)).toBeFocused();
  await page.goForward();
  await expect(heading(page)).toHaveText("Puzzle overview");
  await expect(heading(page)).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(0);
});
