// The rules on How to play, with the key in the rule on valence.
import type { KeyElement } from "./api.ts";
import { keyOf } from "./key.ts";

const RULES = [
  "Bonds run straight along a row or column, between atoms with nothing in between. The slots, drawn as dotted lines, show where they can go.",
  "Click a slot to bond. Click again for a double, then a triple bond; once more removes it. Right-click goes the other way.",
  "Bonds can't cross.",
  "Each atom needs exactly its number of bonds, as in the key below. The small atoms beside it are already bonded and count.",
  "Under the board are the bonds you use, of the bonds the solution has. You may use more, but then it isn't solved.",
  "All atoms join into one molecule. There is exactly one solution.",
];
const ON_VALENCE = 3; // the rule that the key is in

/** Fills the list of rules (Panel.04). */
export function fillHowToPlay(rules: HTMLElement, elements: KeyElement[]): void {
  const doc = rules.ownerDocument;
  rules.replaceChildren(...RULES.map((rule, i) => {
    const li = doc.createElement("li");
    li.textContent = rule;
    if (i === ON_VALENCE) li.append(keyOf(doc, elements));
    return li;
  }));
}
