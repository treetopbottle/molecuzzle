// The screenshots of docs/spec/ui.md, compared pixel for pixel. Only
// scripts/screenshots.sh runs these, in Playwright's image (decision 0013).
import { test, expect } from "@playwright/test";
import { start, box, menu, openPuzzle, clickBond, build, PUZZLES } from "./helpers.ts";

test.describe("at 1280×800", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("Page.01 Puzzle 1 at the start", async ({ page }) => {
    await start(page);
    await expect(page).toHaveScreenshot("page-start.png", { fullPage: true });
  });

  test("Page.01 Puzzle 42 solved", async ({ page }) => {
    await start(page);
    await openPuzzle(page, 42);
    await build(page, PUZZLES[41]);
    await expect(page).toHaveScreenshot("page-solved.png", { fullPage: true });
  });

  test("Board.01, Board.02 Acetic acid with C═O", async ({ page }) => {
    await start(page);
    await openPuzzle(page, 5);
    await clickBond(page, "1,2", "2,2", { times: 2 });
    await expect(page.locator("#pagePuzzle .stage")).toHaveScreenshot("board.png");
  });

  test("Board.01, Board.02 Glucose with no Bonds", async ({ page }) => {
    await start(page);
    await openPuzzle(page, 77);
    await expect(page.locator("#pagePuzzle .stage")).toHaveScreenshot("board-glucose.png");
  });

  test("Board.01, Board.02 Halomon with no Bonds: its halogens beside its Atoms", async ({ page }) => {
    await start(page);
    await openPuzzle(page, 61);
    await expect(page.locator("#pagePuzzle .stage")).toHaveScreenshot("board-halomon.png");
  });

  test("Input.03 the actions, with Bonds and something to undo", async ({ page }) => {
    await start(page);
    await openPuzzle(page, 5);
    await clickBond(page, "2,1", "2,2");
    await expect(page.locator(".actions")).toHaveScreenshot("actions.png");
  });

  test("Panel.01, Panel.02, Panel.05, Panel.06 the title and the key of Puzzle 5, unsolved", async ({ page }) => {
    await start(page);
    await openPuzzle(page, 5);
    await page.mouse.move(0, 0); // no button hovered in the screenshot
    await expect(page.locator("#pagePuzzle .top")).toHaveScreenshot("panel-mystery.png");
  });

  test("Panel.01, Panel.03 the title and the key of Puzzle 42, solved", async ({ page }) => {
    await start(page);
    await openPuzzle(page, 42);
    await build(page, PUZZLES[41]);
    await page.mouse.move(0, 0);
    await expect(page.locator("#pagePuzzle .top")).toHaveScreenshot("panel-solved.png");
    const { y } = await box(page.locator(".actions")), end = await box(page.locator("#found")), { x, width } = end;
    await expect(page).toHaveScreenshot("found.png", { fullPage: true, clip: { x, y, width, height: end.y + end.height - y } });
  });

  test("List.01 the Puzzle overview as numbers, with 1 solved and 3 open", async ({ page }) => {
    await start(page, { puzzles: { ethanol: "solved" }, current: "nitrogen" });
    await menu(page, "Puzzle overview").click();
    await page.getByRole("button", { name: "Numbers" }).click();
    await page.mouse.move(0, 0);
    await expect(page.locator("#puzzles").locator("..")).toHaveScreenshot("list.png");
  });

  test("List.04, List.05 the Puzzles as pictures, with 1 solved, a Bond in 5 and 3 open", async ({ page }) => {
    await start(page, { puzzles: { ethanol: "solved" }, current: "nitrogen", puzzleProgress: { "acetic-acid": { bonds: [[1, 2, 1]], undo: [] } } });
    await menu(page, "Puzzle overview").click();
    await page.mouse.move(0, 0);
    await expect(page).toHaveScreenshot("pictures.png");
  });

  test("Panel.04, Panel.05 How to play, with the key after the fourth rule", async ({ page }) => {
    await start(page);
    await menu(page, "How to play").click();
    await page.mouse.move(0, 0);
    await expect(page.locator("#pageHow")).toHaveScreenshot("how-to-play.png");
  });

  test("Solution.01, Solution.02 the solution page of Serine", async ({ page }) => {
    await start(page);
    await openPuzzle(page, 44);
    await menu(page, "Solution").click();
    await page.mouse.move(0, 0);
    await expect(page).toHaveScreenshot("solution.png", { fullPage: true });
  });

  test("Board.01, Board.03 with reduced motion, the solved Atoms don't pulse; their hydrogens never do", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await start(page);
    await openPuzzle(page, 27);
    await build(page, PUZZLES[26]);
    await expect(page.locator("#board")).toHaveClass(/\bpulse\b/);
    const animations = () => page.locator("#board .atom .body").evaluateAll(els => els.map(e => getComputedStyle(e).animationName));
    expect(await animations()).toEqual(["none", "none", "none"]);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    expect(await animations()).toEqual(["pulse", "pulse", "pulse"]);
    const hydrogens = () => page.locator("#board .hydrogen *").evaluateAll(els => els.map(e => getComputedStyle(e).animationName));
    expect(await hydrogens()).toEqual(Array(6).fill("none")); // 3 balls and their H, on the CH₃
    const glows = () => page.locator("#board .hydrogen circle").evaluateAll(els => els.map(e => getComputedStyle(e).filter));
    expect(await glows()).toEqual(Array(3).fill("none"));
  });

  test("Board.01, Board.03 Halomon's halogens never pulse with their solved Atoms", async ({ page }) => {
    await start(page);
    await openPuzzle(page, 61);
    await build(page, PUZZLES[60]);
    await expect(page.locator("#board")).toHaveClass(/\bpulse\b/);
    const halogens = () => page.locator("#board .halogen *").evaluateAll(els => els.map(e => getComputedStyle(e).animationName));
    expect(await halogens()).toEqual(Array(10).fill("none")); // 5 balls and their symbols: 3 Cl and 2 Br
  });
});

test.describe("on a phone, at 390×844", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("Layout.01 the menu at the bottom of the screen", async ({ page }) => {
    await start(page);
    await expect(page).toHaveScreenshot("page-phone.png");
  });
});
