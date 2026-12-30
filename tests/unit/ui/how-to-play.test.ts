// @vitest-environment happy-dom
import { beforeEach, expect, test } from "vitest";
import { fillHowToPlay } from "../../../src/ui/how-to-play.ts";
import type { KeyElement } from "../../../src/ui/api.ts";
import { one } from "../../helpers/dom.ts";

// What the Glue gives: each Element's number of Bonds, in the order of the key.
const elements: KeyElement[] = [{ symbol: "C", valence: 4 }, { symbol: "N", valence: 3 }, { symbol: "O", valence: 2 }, { symbol: "S", valence: 2 }];
let rules: HTMLElement;
beforeEach(() => {
  document.body.innerHTML = "<ol></ol>";
  rules = one(document, "ol");
  fillHowToPlay(rules, elements);
});

test("Panel.04 the rules of the game, the one on valence pointing to the key, and one on the counts under the Board", () => {
  // The text of each rule itself, not of the key inside the rule on valence (Panel.05).
  const ownText = (li: Element) => [...li.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join("");
  expect([...rules.children].map(ownText)).toEqual([
    "Bonds run straight along a row or column, between atoms with nothing in between. The slots, drawn as dotted lines, show where they can go.",
    "Click a slot to bond. Click again for a double, then a triple bond; once more removes it. Right-click goes the other way.",
    "Bonds can't cross.",
    "Each atom needs exactly its number of bonds, as in the key below. The small atoms beside it are already bonded and count.",
    "Under the board are the bonds you use, of the bonds the solution has. You may use more, but then it isn't solved.",
    "All atoms join into one molecule. There is exactly one solution.",
  ]);
});

test("Panel.05 the key, in the rule on valence: each Element as a ball with as many sticks as bonds, and the number", () => {
  const key = rules.querySelectorAll("li:nth-child(4) figure");
  expect(rules.children[3].lastElementChild).toBe(rules.children[3].lastChild); // below the rule's text
  expect(rules.children[3].lastElementChild?.className).toBe("key");
  expect([...key].map(f => f.getAttribute("aria-label"))).toEqual([
    "Carbon: 4 bonds", "Nitrogen: 3 bonds", "Oxygen: 2 bonds", "Sulfur: 2 bonds",
  ]);
  expect([...key].map(f => f.querySelectorAll(".stick").length)).toEqual([4, 3, 2, 2]);
  expect([...key].map(f => one(f, ".sym").textContent)).toEqual(["C", "N", "O", "S"]);
  expect([...key].map(f => one(f, ".valence").textContent)).toEqual(["4", "3", "2", "2"]);
  expect([...key].every(f => f.getAttribute("role") === "img")).toBe(true);
  expect(rules.querySelectorAll("figure")).toHaveLength(4); // only in that rule
});
