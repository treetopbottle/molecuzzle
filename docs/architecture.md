# Architecture

This file describes how the files in `src/` fit together. It is split by component ([decision 0011](decisions.md#0011)) with the addition of Glue that ties it all together.

Each component has an `api.ts`, which is its interface ([decision 0028](decisions.md#0028)). It contains, in the component's own terms:

- the types of what the component offers
- the types of what it needs from the other components
- the values that the Glue uses, re-exported

The Glue imports only `app.ts` and the `api.ts` files. A component imports only from its own folder. `tests/unit/imports.test.ts` checks both.

Each diagram shows the files of one component. An arrow is an import. Arrows are annotated with what happens at runtime (callbacks, the page loading files, the browser's storage). The files of a component take their types from its `api.ts`. The diagrams leave this out.

## Glue

`browser.ts` is the only file that uses the browser's globals. It makes the dependencies and starts `app.ts`, which wires the components together. The type `AppDeps` in `app.ts` is what it is given: the Collections with their Puzzles, `createGame`, the store and `createUi`. Each is typed by the `api.ts` of its component.

`tsc` checks that the types of the components fit each other where they meet:

- A game fits the UI's `BoardModel`.
- The Puzzle's status, counts and change result fit the UI's.
- A Puzzle and Global Progress fit what the UI shows of them.
- The Puzzle's `Saved` and Storage's `PuzzleProgressEntry` fit each other both ways.
- The UI has a look for each Element of the key, which is checked in `browser.ts`.

For Show solution, `app.ts` makes a second game from the Bonds of the Puzzle's solution. That game is solved, and the UI draws it on the solution view. The open game doesn't change ([decision 0035](decisions.md#0035)).

## UI

`index.html` is the page. It loads `style.css` and the Glue's `browser.ts`. Nothing imports these. `style.css` has no colours of its own. `theme.ts` holds the look ([decision 0030](decisions.md#0030)). It has the colours, font and corners, which `ui.ts` sets as CSS variables. It also has the colours and sizes of the balls, which `elements.ts` takes.

`ui.ts` owns all the interface components on the webpage. When the Player does something, it calls the handlers provided by `app.ts`. The page shows one of two views. The play view has the Board, the box with the status line and the counts, and the panel. The solution view has the drawing of the solution and a card. `solution.ts` fills the card and the view's heading.

`board.ts` draws in two modes. The Player's Board has Grid points and Slots, and it gives clicks and keys to the handlers. The drawing of a solution has only the Atoms with their hydrogens and halogens, and the Bonds. Nothing on it can be clicked or reached with Tab.

`api.ts` offers `createUi` and its `Ui`, the `Handlers` it calls and the `View` it renders. It needs a `BoardModel`, which is what the Board reads of a game. It also needs the status, counts, change result, Puzzles, Collections, Global Progress and key Elements, in the UI's terms. Its `LookSymbol` is the set of symbols that `elements.ts` has a look for. With it, `tsc` checks that the UI can draw each of the Puzzle's Elements.

```mermaid
flowchart TD
  api["<code>api.ts</code><br/>the UI's interface"]
  uijs["<code>ui.ts</code><br/>owns the page"]
  board["<code>board.ts</code><br/>the Board, or a solution, in SVG"]
  panel["<code>panel.ts</code><br/>the open Puzzle, the rules and the key"]
  solution["<code>solution.ts</code><br/>the heading and the card of the solution view"]
  list["<code>puzzle-list.ts</code><br/>the list of Puzzles, by Collection"]
  messages["<code>messages.ts</code><br/>the texts for the Player"]
  looks["<code>elements.ts</code><br/>how Elements look"]
  theme["<code>theme.ts</code><br/>the look: colours, font, corners"]

  api --> uijs
  api --> looks
  uijs --> board
  uijs --> panel
  uijs --> solution
  solution --> panel
  uijs --> list
  uijs --> messages
  board --> looks
  panel --> looks
  uijs --> theme
  looks --> theme
```

## Puzzle

This component has the Puzzles and the rules. `game.ts` keeps the Puzzle Progress. It gives the status, the counts, the Bond Budget and the reasons.

`solver.ts`, `generate.ts`, `smiles.ts` and `alike.ts` are not part of the game itself. They are not in `api.ts`:

- `scripts/generate.ts` uses `generate.ts` to find new layouts and `difficulty.ts` to score them.
- `scripts/candidates.ts` uses `smiles.ts` to read the SMILES of candidate Molecules. It also uses `generate.ts` to find their layouts, `alike.ts` to compare them with the Puzzles and `difficulty.ts` to score them.
- Both scripts use `scripts/layout-text.ts` to print a layout as a drawing and as the lines of an entry.
- The tests use the solver and the difficulty to check the Puzzles in `puzzles.ts`. They use `alike.ts` to check that no two Puzzles are look-alikes.

The Glue's `app.ts` also uses `difficulty.ts`, through `api.ts`. It needs this for the difficulty that the panel shows, and for the range of difficulty of each Collection in the Puzzles list.

`api.ts` offers the `Puzzle` and the `Game` that `createGame` makes of it, with its status, counts and change result. It also offers `Saved`, which is where a game was left, and the `Collection`, a group of Puzzles. It re-exports `COLLECTIONS`, `PUZZLES`, `createGame`, `ELEMENTS` and `difficulty`. It needs nothing from the others.

```mermaid
flowchart TD
  api["<code>api.ts</code><br/>the Puzzle's interface"]
  puzzles["<code>puzzles.ts</code><br/>the Puzzles, in Collections"]
  game["<code>game.ts</code><br/>a Puzzle being played"]
  solver["<code>solver.ts</code><br/>finds the solutions"]
  gen["<code>generate.ts</code><br/>finds layouts for new Puzzles"]
  smiles["<code>smiles.ts</code><br/>reads a SMILES into Bonds"]
  alike["<code>alike.ts</code><br/>how alike two layouts are"]
  diff["<code>difficulty.ts</code><br/>how hard a Puzzle is"]
  grid["<code>grid.ts</code><br/>where Bonds can go"]
  elements["<code>elements.ts</code><br/>the Elements, their valence<br/>and the room of an Atom"]

  api --> puzzles
  api --> game
  api --> elements
  api --> diff
  game --> elements
  game --> grid
  solver --> elements
  solver --> grid
  gen --> grid
  gen --> elements
  gen --> solver
  smiles --> elements
  alike --> elements
  diff --> grid
```

## Storage

This component has two files, so there is no diagram. `global-progress.ts` loads and updates the Global Progress in the storage it is given. `localStorage` is used at the moment. `api.ts` offers `markSolved` and the `GlobalProgress` with its `PuzzleProgressEntry`s. It also offers the `Store`, which `createGlobalProgressStore` makes. It needs a `KeyValueStorage`, which `localStorage` fits.
