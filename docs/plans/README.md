# Plans

There is one folder per feature or slice of work, `NN-<slug>/`. The plan is its `README.md` and every review is a separate file. Finished plans stay as history.

The bond grid game, its tests and the move to the GAAD template's latest layout were done on request, without a plan. The [spec](../spec/README.md) and [decisions](../decisions.md) describe them as they are.

| Plan | Status |
|---|---|
| [02: Components](02-components/README.md) | Done (2026-11-21) |
| [03: Solved Puzzles keep their solution](03-keep-solved/README.md) | Done (2026-11-21) |
| [04: The halogens and sulfur](04-halogens-and-sulfur/README.md) | Done (2026-11-21) |
| [05: Larger and harder Puzzles](05-larger-puzzles/README.md) | Done (2026-11-21) |
| [06: Puzzles in order of difficulty, and fewer easy ones](06-difficulty/README.md) | Done (2026-11-21) |
| [07: Hydrogens on their Atoms, and Puzzles with loops](07-hydrogens-on-atoms/README.md) | Done (2026-11-22) |
| [08: Atoms don't show what they need, and a budget of Bonds](08-hidden-needs/README.md) | Done (2026-11-22) |
| [09: Ten more Puzzles, and the difficulty in the panel](09-more-puzzles/README.md) | Done (2026-11-24) |
| [10: The components' interfaces as types, then TypeScript](10-typescript/README.md) | Done (2026-11-28) |
| [11: Review of the backlog items of 2026-12-04](11-review-backlog-items/README.md) | Done (2026-12-04) |
| [12: Review of the storage and UI specs' overlap](12-review-storage-ui-spec/README.md) | Done (2026-12-04) |
| [13: Review of Reset's own storage rule](13-review-reset-rule/README.md) | Done (2026-12-04) |
| [14: Show solution opens a view of its own](14-solution-screen/README.md) | Done (2026-12-04) |
| [15: Halogens on their Atoms, and six Puzzles with them](15-halogens-on-atoms/README.md) | Done (2026-12-04) |
| [16: A tool that turns candidate Molecules into Puzzles](16-candidates/README.md) | Done (2026-12-05) |
| [17: Collections in the Puzzles list](17-collections/README.md) | Done (2026-12-05) |
| [18: Fifteen Puzzles in each Collection](18-fifteen-per-collection/README.md) | Done (2026-12-05) |
| [19: Review of the Collection and what a tutorial Puzzle teaches in the panel](19-review-panel-collection/README.md) | Done (2026-12-05) |
| [20: Review of Atoms that can't be clicked](20-review-atom-clicks/README.md) | Done (2026-12-05) |
| [21: Organize the UI spec by views and components](21-ui-spec-structure/README.md) | Done (2026-12-21) |

## Backlog

The backlog contains features, slices or small tasks to work on, in order of importance.

- Add formal interfaces (as TypeScript types?) for the different modules. Schemas could also be defined as TypeScript types and the JSON schema could be generated from this
- Warn the Player when progress isn't saved in the browser (UI element), for example when the browser does not support this.
- Deploy `main` automatically to a production environment. GitHub Pages is staging. Run `npm run check` on GitHub first, so that a failing check blocks the deploy.
- Try more seeds for well-known Molecules that got no layout with seeds 1 to 3, such as Cytosine, Cytidine, Testosterone and Artemisinin (plan 18).
- A hex grid with Atoms in the cell centres, or diagonals on the square grid. An Atom then has up to 6 (or 8) neighbours instead of 4. Atoms with 5 or 6 Bonds fit, such as P in PCl₅ and S in SF₆. Diagonals cross in every square. The hex grid doesn't have this problem, but every Puzzle's layout has to be generated again.
- A more complicated valence model with formal charges and Elements that have more than one valence (S 2, 4 or 6 and P 3 or 5). This allows Molecules such as carbon monoxide (⁻C≡O⁺), nitro groups and nitric acid. Each Atom still shows the one number of Bonds it needs (N⁺ needs 4, O⁻ needs 1), so Puzzles stay logic with one solution. If the Player could choose an Atom's valence, few Grids would have exactly one solution. This goes against [decision 0001](../decisions.md#0001).
- A difficulty from a solver that plays like a Player: the number of Slots that its obvious moves leave open ([decision 0024](../decisions.md#0024)). Plan 07 chose its Puzzles with such a script, which was not kept. As part of the game's tests, it could keep out a new Puzzle that the obvious moves alone solve.
- A hint that marks the Atoms with too few or too many Bonds, for [decision 0025](../decisions.md#0025). Hints are limited per Puzzle (3?) and the limit is shown on the button. Global Progress has a mark for a Puzzle solved with hints.
- Moving between Slots with the arrow keys instead of only Tab.
- Clicking the open Puzzle in the Puzzles list opens it again. This stops the pulse of a Puzzle that was just solved. The click could do nothing instead (review of step 2 of plan 03).
- The buttons of the Puzzles list keep one width. Now a solved one, "11 ✓", is wider. The buttons after it in its row are then out of line with the rows above and below (review of step 4 of plan 04).
- Rules for the names that a screen reader says for ‹, › and the group around them in the panel. The code has "Previous puzzle", "Next puzzle" and "Puzzle", but no rule says so (review of step 4 of plan 21).
- A test that each link to a rule of `ui.md` goes to the section that has the rule. The id of a rule doesn't tell its section ([decision 0044](../decisions.md#0044)). `21-ui-spec-structure/check-links.sh` does this check, but nothing runs it (review of the decisions of plan 21).
- Placeholders such as `<n>` in `docs/spec/` as code. Now they are plain text, and a Markdown renderer such as GitHub's may hide them as HTML tags (review of steps 5 to 7 of plan 21).
- The Puzzles list keeps focus. Now it rebuilds its buttons on every render, so the button that the Player clicked or tabbed to loses focus (review of step 7 of plan 02).
- Import and export Global Progress, e.g. as a file or a code to paste. The Player can then move it to another browser or device, or keep it when site data is cleared ([decision 0005](../decisions.md#0005)).
- `scripts/generate.ts` stops with a message for Bonds that don't join into one Molecule, such as `CH3:a-OH:a CH3:b-OH:b`. Now these end in a TypeError (review of step 3 of plan 04).
- Formatting and linting. There are none yet. Add a formatter and a linter (Biome alone, or Prettier with ESLint) and run them in `npm run check`.
- Use event sourcing for undo history.
- Detect cycles in the undo history. If the same actions are done in a row and lead to the same state as before, the latest actions are removed from the undo history. An example is cycling through zero, one, two and three Bonds between two Atoms.
- The rest of the redesign in `prototypes/ui-redesign.html`. Plan 14 took only its solution view. Left are the overview of all Puzzles, which could show the Collections as cards, the app bar with "← All puzzles", the folding "How to play" and the new layout of the panel. The solution view could also show a small picture of the Player's Board, which it now only names in words. A third view makes the browser's Back matter more, so look again at [decision 0035](../decisions.md#0035).