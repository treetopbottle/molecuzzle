// Puzzle.10 in a file of its own, so that the other tests of the Puzzles
// still run if alike.ts can't be imported.
import { expect, test } from "vitest";
import { lookAlike, sharedPoints } from "../../../src/puzzle/alike.ts";
import { PUZZLES } from "../../../src/puzzle/puzzles.ts";
import { puzzle } from "../../helpers/puzzles.ts";

test("Puzzle.10 no two Puzzles are look-alikes", () => {
  const pairs: string[] = [];
  PUZZLES.forEach((a, i) => PUZZLES.slice(i + 1).forEach(b => {
    if (lookAlike(a.atoms, b.atoms)) pairs.push(`${a.name} and ${b.name}`);
  }));
  expect(pairs).toEqual([]);
}, 20_000);

test("Puzzle.10 Cystine and Glutathione share 10 points, which isn't more than half of Glutathione's 20 Atoms", () => {
  const [cystine, glutathione] = [puzzle("cystine").atoms, puzzle("glutathione").atoms];
  expect(glutathione).toHaveLength(20);
  expect(sharedPoints(cystine, glutathione)).toBe(10);
  expect(lookAlike(cystine, glutathione)).toBe(false);
});
