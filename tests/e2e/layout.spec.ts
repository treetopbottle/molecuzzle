import { test, expect, type Page } from "@playwright/test";
import { start, box, menu, openAddress, openPuzzle, viewport, PUZZLES, build, bond } from "./helpers.ts";
import { COLLECTIONS } from "../../src/puzzle/puzzles.ts";
import { difficulty } from "../../src/puzzle/difficulty.ts";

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

test("Layout.01 the menu is at the bottom up to 820 px wide and at the top from 821 px, and its texts and the score fit", async ({ page }) => {
  await start(page, { puzzles: Object.fromEntries(PUZZLES.map(p => [p.id, "solved"])), current: "anandamide" });
  const nav = page.getByRole("navigation", { name: "Menu" });
  for (const width of [320, 360, 820, 821, 900]) {
    await page.setViewportSize({ width, height: 640 });
    for (const hash of ["#puzzle-101", "#solution-101", "#puzzle-overview", "#instructions"]) {
      await openAddress(page, hash);
      const place = await box(nav);
      if (width > 820) expect(place.y).toBeLessThan(20);
      else expect(Math.round(place.y + place.height)).toBe(640);
      const tooLarge = await page.locator("#menu button").evaluateAll(all => all.filter(b => b.scrollWidth > b.clientWidth || b.scrollHeight > b.clientHeight).map(b => b.textContent));
      expect(tooLarge, `${hash} at ${width}`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      expect((await box(page.locator("#score"))).height, `one line at ${width}`).toBeLessThan(30);
    }
  }
});

test("Layout.01 on a narrow screen, what has focus isn't behind the menu", async ({ page }) => {
  await start(page);
  await page.setViewportSize({ width: 390, height: 640 });
  await openAddress(page, "#puzzle-overview");
  const top = (await box(page.getByRole("navigation", { name: "Menu" }))).y;
  const buttons = page.locator("#puzzles button");
  await buttons.first().focus();
  for (let n = 1; n < 101; n++) {
    await page.keyboard.press("Tab");
    const bottom = await page.evaluate(() => document.activeElement?.getBoundingClientRect().bottom ?? 0);
    expect(bottom, `Puzzle ${n + 1}`).toBeLessThanOrEqual(top);
  }
  await expect(buttons.last()).toBeFocused();
});

test("Layout.03 the Puzzle page has, from top to bottom, the title, the key, the Board, the buttons, the status box and what is found out, with the key right of the title on a wide screen", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 5);
  const [title, key, board, actions, note, found] = await Promise.all(["#info", "#key", "#pagePuzzle .stage", ".actions", "#note", "#found"].map(s => box(page.locator(s).first())));
  const under = (a: typeof title, b: typeof title) => expect(b.y).toBeGreaterThanOrEqual(a.y + a.height);
  if (viewport(page).width > 820) expect(key.x).toBeGreaterThanOrEqual(title.x + title.width);
  else under(title, key);
  under(title, board);
  under(key, board);
  under(board, actions);
  under(actions, note);
  under(note, found);
});

test("Layout.03 the Board stays in its place when a Puzzle is solved, and Next puzzle is next to Reset", async ({ page }) => {
  for (const [number, id] of [[1, "ethanol"], [42, "glycine"], [83, "n-acetylneuraminic-acid"]] as const) {
    const puzzle = PUZZLES[number - 1];
    expect(puzzle.id).toBe(id);
    await start(page, { puzzles: {}, current: id });
    const stage = page.locator("#pagePuzzle .stage");
    await stage.evaluate(e => e.scrollIntoView({ block: "start" }));
    await build(page, { ...puzzle, solution: puzzle.solution.slice(0, -1) });
    const before = await box(stage);
    const [a, b, o] = puzzle.solution[puzzle.solution.length - 1], at = (i: number) => `${puzzle.atoms[i][1] + 1},${puzzle.atoms[i][2] + 1}`;
    for (let n = 0; n < o; n++) await bond(page, at(a), at(b)).press("Enter");
    await expect(page.getByRole("status")).toContainText("Solved!");
    expect(await box(stage), `Puzzle ${number}`).toEqual(before);
    const next = await box(page.getByRole("button", { name: "Next puzzle →" })), reset = await box(page.getByRole("button", { name: "Reset" }));
    expect(next.y).toBe(reset.y);
    expect(next.x).toBeGreaterThan(reset.x);
  }
});

test("Layout.03 the title part of every Puzzle keeps its height when it is solved, from 320 px wide", async ({ page }) => {
  await start(page);
  const puzzles = COLLECTIONS.flatMap(c => c.puzzles.map(p => ({ name: p.name, line: `${c.name} · Difficulty ${difficulty(p)}` })));
  for (const width of [320, 360, 390, 821, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    const moved = await page.locator("#info").evaluate((info, all) => {
      const part = (id: string) => info.querySelector(`#${id}`) as HTMLElement;
      const height = (title: string, badge: string, look: string) => {
        part("title").textContent = title;
        part("badge").textContent = badge;
        part("badge").className = look;
        return info.getBoundingClientRect().height;
      };
      return all.filter(({ name, line }) => {
        part("difficulty").textContent = line;
        return height("Mystery molecule", "Unsolved", "badge ") !== height(name, "✓ Solved", "badge solved");
      }).map(p => p.name);
    }, puzzles);
    expect(moved, `at ${width}`).toEqual([]);
  }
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
