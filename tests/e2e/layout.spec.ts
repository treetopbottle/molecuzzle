import { test, expect, type Page } from "@playwright/test";
import { start, box, menu, openAddress, openPuzzle, viewport } from "./helpers.ts";

/** The places of the menu's buttons on the screen, rounded to whole pixels. */
const places = (page: Page) => page.getByRole("navigation", { name: "Menu" }).getByRole("button")
  .evaluateAll(buttons => buttons.map(b => {
    const { x, y, width, height } = b.getBoundingClientRect();
    return [x, y, width, height].map(Math.round);
  }));

test("Layout.01, Menu.01 wide screens have the menu at the top, narrow ones at the bottom of the screen, also after a scroll, on every page", async ({ page }) => {
  await start(page);
  const { width, height } = viewport(page), nav = page.getByRole("navigation", { name: "Menu" });
  for (const hash of ["#puzzle-83", "#solution-83", "#puzzle-overview", "#instructions"]) {
    await openAddress(page, hash);
    await expect(page.locator("header")).toContainText("Molecuzzle");
    await expect(page.locator("#score")).toHaveText("Solved 0 of 101");
    const place = await box(nav);
    if (width > 820) {
      const main = await box(page.locator("main:visible"));
      expect(place.y + place.height).toBeLessThanOrEqual(main.y);
    } else {
      expect(Math.round(place.y + place.height)).toBe(height);
      await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
      expect(await box(nav)).toEqual(place);
      const last = await page.locator("main:visible").evaluate(m => m.getBoundingClientRect().bottom);
      expect(Math.round(last)).toBeLessThanOrEqual(Math.round(place.y)); // the menu hides nothing at the end of the page
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test("Menu.03 the buttons stay in the same spot on every page and with any number, and their texts fit", async ({ page }) => {
  await start(page);
  const first = await places(page);
  expect(first).toHaveLength(6);
  for (const hash of ["#solution-1", "#puzzle-overview", "#instructions", "#puzzle-101", "#solution-101", "#puzzle-overview", "#instructions"]) {
    await openAddress(page, hash); // opened by its address, so its button is turned (Menu.02)
    await expect(page.locator("#menu")).toContainText(hash.startsWith("#puzzle-1") ? "Puzzle 101" : "←");
    expect(await places(page), hash).toEqual(first);
    const tooWide = await page.locator("#menu button").evaluateAll(all => all.filter(b => b.scrollWidth > b.clientWidth).map(b => b.textContent));
    expect(tooWide, hash).toEqual([]);
  }
});

test("Layout.03 the Puzzle page has, from top to bottom, the title, the key, the Board, the buttons and the status box, with the key right of the title on a wide screen", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 5);
  const [title, key, board, actions, note] = await Promise.all(["#info", "#key", "#pagePuzzle .stage", ".actions", "#note"].map(s => box(page.locator(s).first())));
  const under = (a: typeof title, b: typeof title) => expect(b.y).toBeGreaterThanOrEqual(a.y + a.height);
  if (viewport(page).width > 820) expect(key.x).toBeGreaterThanOrEqual(title.x + title.width);
  else under(title, key);
  under(title, board);
  under(key, board);
  under(board, actions);
  under(actions, note);
});

test("Solution.01 wide screens have the card of the solution page right of the drawing, narrow ones below it", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 101);
  await menu(page, "Solution").click();
  const drawing = await box(page.locator("#pageSolution .stage"));
  const card = await box(page.locator("#solutionCard"));
  const width = viewport(page).width;
  if (width > 820) expect(drawing.x + drawing.width).toBeLessThanOrEqual(card.x);
  else expect(drawing.y + drawing.height).toBeLessThanOrEqual(card.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
});
