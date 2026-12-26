import { expect, test } from "vitest";
import { addressOf, pageAt, type Page } from "../../../src/ui/pages.ts";

const PAGES: [string, Page][] = [
  ["#puzzle-5", { kind: "puzzle", index: 4 }],
  ["#solution-101", { kind: "solution", index: 100 }],
  ["#puzzle-overview", { kind: "overview" }],
  ["#instructions", { kind: "how" }],
];

test("Page.01 each page has its own address", () => {
  for (const [address, page] of PAGES) {
    expect(addressOf(page)).toBe(address);
    expect(pageAt(address, 101)).toEqual(page);
  }
});

test("Page.02 an address that isn't a page's gives no page", () => {
  for (const address of ["", "#", "#puzzle-0", "#puzzle-102", "#puzzle-999", "#solution-102", "#puzzle-05", "#puzzle-5x", "#puzzle-", "#puzzles", "puzzle-5", "#Puzzle-5"])
    expect(pageAt(address, 101)).toBeNull();
});
