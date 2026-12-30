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
  const entries = await page.evaluate(() => history.length);
  await puzzleButton(page).click();
  expect(await page.evaluate(() => history.length)).toBe(entries);
});

test("Menu.02, Menu.03, Menu.05 only a page opened from the Puzzle page has a way back", async ({ page }) => {
  await start(page, { puzzles: {}, current: "acetic-acid" });
  const buttons = page.getByRole("navigation", { name: "Menu" }).getByRole("button");
  await expect(buttons).toHaveText(["Puzzle overview", "‹", "Puzzle 5", "›", "Solution", "How to play"]);
  await menu(page, "Puzzle overview").click();
  await expect(heading(page)).toHaveText("Puzzle overview");
  await expect(buttons.nth(0)).toHaveText("← Puzzle 5");
  await menu(page, "How to play").click();
  await expect(heading(page)).toHaveText("How to play");
  await expect(menu(page, "How to play")).toBeDisabled();
  await menu(page, "Puzzle 5").click();
  await menu(page, "How to play").click();
  await menu(page, "Back to: Puzzle 5").click();
  await expect(page.locator("#pagePuzzle")).toBeVisible();
  await expect(menu(page, "How to play")).toBeEnabled();
});

test("Menu.02, Menu.04 a page opened by its address leads to the open Puzzle, and a way back still works after a reload", async ({ page }) => {
  await start(page, { puzzles: {}, current: "acetic-acid" });
  await page.goto("about:blank");
  await page.goto(`${GAME_URL}#instructions`);
  await menu(page, "Back to: Puzzle 5").click();
  await expect(page.locator("#pagePuzzle")).toBeVisible();
  await menu(page, "Puzzle overview").click();
  await page.reload();
  const entries = await page.evaluate(() => history.length);
  await menu(page, "Back to: Puzzle 5").click();
  await expect(page.locator("#pagePuzzle")).toBeVisible();
  expect(await page.evaluate(() => history.length)).toBe(entries);
  await page.goBack(); // the overview is after the Puzzle page now, so this is How to play
  await expect(heading(page)).toHaveText("How to play");
});

test("Menu.02, Menu.04 the turned button names the open Puzzle, also after the browser's Back", async ({ page }) => {
  await start(page, { puzzles: {}, current: "acetic-acid" });
  await menu(page, "Puzzle overview").click();
  await page.locator("#puzzles").getByRole("button", { name: "Puzzle 27", exact: true }).click();
  await page.goBack();
  await expect(heading(page)).toHaveText("Puzzle overview");
  await expect(menu(page, "Back to: Puzzle 27")).toHaveText("← Puzzle 27");
});

test("Menu.04 switching back and forth adds no entries for Back", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 5);
  await openPuzzle(page, 6);
  for (let n = 0; n < 2; n++) {
    await menu(page, "Solution").click();
    await menu(page, "Back to: Puzzle 6").click();
    await expect(page.locator("#pagePuzzle")).toBeVisible();
  }
  await expect(puzzleButton(page)).toHaveText("Puzzle 6");
  await page.goBack();
  await expect(puzzleButton(page)).toHaveText("Puzzle 5");
});

test("Page.05 another page shows from its top with focus on its heading, and › keeps focus until it is disabled", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 99);
  await menu(page, "Next puzzle").click();
  await expect(menu(page, "Next puzzle")).toBeFocused();
  await menu(page, "Next puzzle").click();
  await expect(menu(page, "Next puzzle")).toBeDisabled();
  await expect(heading(page)).toHaveText("Mystery molecule");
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
