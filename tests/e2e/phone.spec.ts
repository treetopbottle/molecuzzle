// Run only by the phone project (playwright.config.ts): touch and the small screen.
import { test, expect } from "@playwright/test";
import { start, menu, clickBond, bond, box, build, openPuzzle, status, viewport, PUZZLES, openAddress } from "./helpers.ts";

test("Layout.02 tapping an empty Slot bonds, as a click does", async ({ page }) => {
  await start(page);
  await clickBond(page, "1,1", "2,1", { tap: true });
  await expect(bond(page, "1,1", "2,1")).toHaveAccessibleName("C 1,1 to C 2,1: single bond");
});

test("Panel.05 the key shows every Element's number of bonds, and fits a phone with no sideways scroll", async ({ page }) => {
  await start(page);
  for (const id of ["pagePuzzle", "pageHow"]) {
    if (id === "pageHow") await menu(page, "How to play").click();
    const key = page.locator(`#${id} figure`);
    await expect(key).toHaveCount(4);
    await expect(page.getByRole("img", { name: "Carbon: 4 bonds" })).toBeVisible();
    await expect(page.getByRole("img", { name: "Sulfur: 2 bonds" })).toBeVisible();
    const { width } = viewport(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const last = await box(key.last());
    expect(last.x + last.width).toBeLessThanOrEqual(width);
  }
});

for (const [number, name, board] of [[77, "Glucose's", "Board, 3 by 5"], [24, "Citric acid's", "Board, 6 by 3"], [81, "N-Acetylglucosamine's", "Board, 5 by 5"], [83, "N-Acetylneuraminic acid's", "Board, 6 by 5"], [100, "Prostaglandin E2's, with 25 Atoms", "Board, 6 by 5"]] as const)
  test(`Layout.01, Layout.03, Puzzle.04 on a phone, the largest Grids fit: ${name}, with no sideways scroll, and the Board, the buttons and the status box fit above the menu`, async ({ page }) => {
    await start(page);
    await openPuzzle(page, number);
    await expect(page.getByRole("group", { name: board })).toBeVisible();
    const { width } = viewport(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.locator("#status").evaluate(e => { // the longest text that it can have (Messages.01)
      e.textContent = "Every atom has its bonds, but they form more than one molecule. Everything must join up.";
    });
    await page.locator("#pagePuzzle .stage").evaluate(e => e.scrollIntoView({ block: "start" }));
    const [stage, actions, note, bar] = await Promise.all(["#pagePuzzle .stage", ".actions", "#note", "#menu"].map(s => box(page.locator(s).first())));
    expect(stage.y).toBeGreaterThan(-1); // the browser scrolls to whole pixels
    expect(actions.y).toBeGreaterThanOrEqual(stage.y + stage.height);
    expect(note.y + note.height).toBeLessThanOrEqual(bar.y);
    const atom = await box(page.locator("#board .atom .body").first());
    expect(atom.width).toBeGreaterThanOrEqual(34); // still large enough to tap next to (decision 0019)
  });

for (const [number, name, board] of [[77, "Glucose's", "Board, 3 by 5"], [100, "Prostaglandin E2's, with 25 Atoms", "Board, 6 by 5"]] as const)
  test(`Solution.01 on a phone, the solution page of ${name} doesn't scroll sideways`, async ({ page }) => {
    await start(page);
    await openPuzzle(page, number);
    await expect(page.getByRole("group", { name: board })).toBeVisible();
    await menu(page, "Solution").click();
    await expect(page.locator("#solutionCard")).toBeVisible();
    const { width } = viewport(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const card = await box(page.locator("#solutionCard"));
    expect(card.x + card.width).toBeLessThanOrEqual(width);
  });

test("Layout.01 on a phone, the longest name fits, once solved and on the solution page, with no sideways scroll", async ({ page }) => {
  await start(page);
  await openPuzzle(page, 40);
  await build(page, PUZZLES[39]);
  await expect(status(page)).toHaveText("✓ Solved! It's Dicyclohexylcarbodiimide.");
  const scrollWidth = () => page.evaluate(() => document.documentElement.scrollWidth);
  expect(await scrollWidth()).toBeLessThanOrEqual(viewport(page).width);
  await menu(page, "Solution").click();
  await expect(page.locator("#solutionCard")).toBeVisible();
  expect(await scrollWidth()).toBeLessThanOrEqual(viewport(page).width);
});

test("Layout.01, Layout.03 on a low screen the Board stays large enough to play, and the page scrolls", async ({ page }) => {
  await start(page);
  for (const [width, height] of [[667, 375], [800, 280], [1280, 400]]) {
    await page.setViewportSize({ width, height });
    await openPuzzle(page, 83);
    const atom = await box(page.locator("#board .atom .body").first());
    expect(atom.width, `an Atom at ${width}×${height}`).toBeGreaterThanOrEqual(28);
  }
});

test("Layout.01 a long name doesn't make a very narrow screen scroll sideways", async ({ page }) => {
  const { id } = PUZZLES[39]; // Dicyclohexylcarbodiimide, one long word
  await start(page, { puzzles: { [id]: "solved" }, current: id });
  await page.setViewportSize({ width: 320, height: 600 });
  for (const hash of ["#puzzle-40", "#solution-40"]) {
    await openAddress(page, hash);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), hash).toBeLessThanOrEqual(320);
  }
});

test("List.04 a phone has only numbers, and a screen that gets wider than 820 px has the choice", async ({ page }) => {
  await start(page, { puzzles: { ethanol: "solved" }, current: "acetic-acid" });
  await openAddress(page, "#puzzle-overview");
  const choice = page.locator("#choice"), pictures = page.locator("#puzzles svg");
  const numbersOnly = async () => {
    await expect(choice).toBeHidden();
    await expect(pictures).toHaveCount(0);
    await expect(page.locator("#puzzles button").first()).toHaveText("1 ✓");
  };
  await numbersOnly();
  await page.setViewportSize({ width: 821, height: 844 });
  await expect(choice).toBeVisible();
  await expect(pictures).toHaveCount(101);
  await page.setViewportSize({ width: 820, height: 844 });
  await numbersOnly();
});

test("List.04 the longest names fit their buttons with pictures", async ({ page }) => {
  await start(page, { puzzles: Object.fromEntries(PUZZLES.map(p => [p.id, "solved"])), current: "ethanol" });
  await openAddress(page, "#puzzle-overview");
  for (const width of [821, 900, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(page.locator("#puzzles svg")).toHaveCount(101);
    const tooWide = await page.locator("#puzzles li").evaluateAll(all => all.filter(li => li.scrollWidth > li.clientWidth).map(li => li.textContent));
    expect(tooWide, `at ${width}`).toEqual([]);
  }
});
