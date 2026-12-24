# Prototypes

These are throwaway try-outs of puzzle modes and of designs, outside the spec. Each is one HTML file. Open it in a browser.

- [drag-and-bond.html](drag-and-bond.html): the first version of the game. The player drags atoms freely and bonds them into a target molecule. There are 25 levels. Isomers are named and collected. Its spec and decisions are in git history.
- [bond-grid.html](bond-grid.html): atoms sit on a grid. The player bonds them along rows and columns without crossings, until every atom is complete and all join into one molecule. The puzzle is glycine. This grew into the game in `../src/`.
- [free-build.html](free-build.html): atoms with no target. Any valid molecule that uses them all counts. The page counts how many different ones each set can make. The sets are C₂H₆O (2), C₃H₆O (9) and C₄H₂ (7). It is built from copies of the code in `drag-and-bond.html`.
- [implicit-hydrogens.html](implicit-hydrogens.html): the bond grid without hydrogens on the Grid. Each atom's hydrogens are drawn small beside it and are already bonded. An atom needs its valence minus its hydrogens in bonds to other atoms. The reasoning is about the skeleton, its bond orders and its loops of dotted lines. The seven Puzzles go from acetic acid to glucose. Most are rings. The layouts are from `scripts/generate.js` with stand-in Elements. Each has exactly one solution.
- [fill-elements.html](fill-elements.html): a molecule's skeleton without elements or bond types. The player places the atoms so that every one can get its number of bonds. The puzzle is N-methylacetamide.
- [ui-redesign.html](ui-redesign.html): a redesign of the page in separate parts, to look at and not to play. The Board is drawn by one function for all parts. The 30 Puzzles are copied from `../src/puzzle/puzzles.js` and the Progress is made up. `?screen=puzzle`, `?screen=solution&variant=shown` and `&annotate` open a screen directly. The parts are:
  - an overview of the Puzzles as thumbnails of their Boards (solved, in progress, solution shown, new) or as numbers
  - a Puzzle screen with the Board and its actions, an Info part (Puzzle nav, the molecule, difficulty, status) and the instructions with the key
  - a solution view, also for a solution shown beside the Player's own Board
- [three-pages.html](three-pages.html): a playable redesign with an overview, a Puzzle page, a solution page and an instructions page, which share one menu. It uses the Puzzles, rules and Board drawing of `../src/` as they were on 2026-12-22. The Progress is made up and a reload brings it back. The browser remembers the last page and the chosen overview. `#puzzles`, `#puzzle-5`, `#solution-5` and `#how` open a page directly. The pages are:
  - an overview of the Puzzles by Collection, as numbers or as small Boards. `OVERVIEWS` in the script sets the choices for each page width
  - a Puzzle page with the Board
  - a solution page that looks the same as the Puzzle page
  - a page with the instructions

  The menu has the same spots on every page. The button of the page that shows leads back to the page the Player came from. So clicking the same spot twice goes there and back.

The bond grid and fill-elements puzzles were checked by trying every possibility. The bond grid has exactly one solution. In fill-elements only one molecule fits, placed either way round on its symmetric skeleton. If a mode is kept, it goes through the workflow: backlog, spec rules and a plan.
