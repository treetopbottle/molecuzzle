# Molecuzzle

A puzzle game in the browser where you bond atoms on a grid until they form a real molecule.

**Play it: <https://treetopbottle.github.io/molecuzzle/>** (built from `main`)

## Why?

Mission: create a fun puzzle game with atoms and molecules.

Vision: hundreds of puzzles to solve of varying difficulty levels.

## Who?

Roles, with an example that can be used in the specification. Roles are capitalized.

- Player: a person playing the game on a desktop or mobile browser; Tom, a chemist

## What?

Domain entities, with an example that can be used in the specification. Domain entities are capitalized.

- Atom: a single Element; C, the carbon atom
- Element: a type of Atom, with the number of Bonds it needs (its valence); Carbon, 4 Bonds
- Bond: a link between two Atoms, single, double or triple; a C=O double Bond
- Molecule: Atoms are connected by Bonds into one molecule; Acetic acid C₂H₄O₂
- Puzzle: Atoms on a Grid that can be bonded in exactly one way to form a molecule; Puzzle 3, Glycine, C₂H₅NO₂
- Grid: the rows and columns that the Atoms in a Puzzle can be on; Glycine's Grid of 3 rows and 2 columns
- Slot: a possible bond between an Atom and the nearest Atom in the same row or column; the dotted line from OH 1,1 to NH₂ 1,2 in Glycine
- Puzzle Progress: a Puzzle with all the Bonds the Player has made already; Acetic acid with only C═O
- Global Progress: the progress of all puzzles for a Player that is saved in the browser
- Bond Budget: the number of Bonds that the solution of a Puzzle uses, a double Bond counting as two bonds; Acetic acid, 4

## Where things are

- [CONTRIBUTING.md](CONTRIBUTING.md): the working agreement
- `src/`: the code, as ES modules: the components `puzzle/`, `storage/` and `ui/`, wired together by `browser.ts` and `app.ts`; see below
- `scripts/`: the build, publishing to GitHub Pages, the screenshot tests and finding layouts for new Puzzles
- `tests/`: `unit/`, `e2e/`, `helpers/`
- `prototypes/`: try-outs of other puzzle modes, outside the spec
- [docs/spec/](docs/spec/README.md): the specification for the software, with its schemas
- [docs/architecture.md](docs/architecture.md): the components of the project and how they are connected
- [docs/decisions.md](docs/decisions.md): any decisions made about the project
- [docs/plans/](docs/plans/README.md): the backlog, including specific plans for implementing features/slices
- [docs/workflow/](docs/workflow/): documentation of the development process

### How `src/` fits together

The three components ([decision 0011](docs/decisions.md#0011)) and the Glue, `browser.ts` and `app.ts`, which wires them together. An arrow is an import: the components don't import each other, only the Glue imports them. They are imported through `api.ts` ([decision 0028](docs/decisions.md#0028)). More details on the components can be found in [docs/architecture.md](docs/architecture.md).

```mermaid
flowchart TD
  glue["Glue<br/><code>src/app.ts</code>, <code>src/browser.ts</code>"]
  ui["UI<br/><code>src/ui/</code>"]
  puzzle["Puzzle<br/><code>src/puzzle/</code><br/>puzzles and the rules"]
  storage["Storage<br/><code>src/storage/</code>"]

  glue --> ui
  glue --> puzzle
  glue --> storage
```

## Development

Useful commands during development. The commands are run in this folder. Use Node.js 22.18 or newer (an even-numbered release) and Podman (or Docker) for the screenshots:

- Install: `npm install`
- Build: `npm run build` writes `dist/index.html`, the whole game in one file; open it in a browser, no server needed.
- Browser for the end-to-end tests: `npx playwright install chromium`, or set `CHROMIUM_PATH` to a Chromium already installed (e.g. `/usr/bin/chromium`).
- Type check: `npm run typecheck` checks the types with `tsc`; the build and the tests don't.
- Test: `npm test` (unit and component tests), `npm run test:e2e` (end-to-end tests; builds first), `npm run test:screenshots` (compares the page with `docs/spec/screenshots/`, in Playwright's image; `CONTAINER=docker` to use Docker).
- Look: the colours, font and corners of the page and the Atoms are in `src/ui/theme.ts` ([decision 0030](docs/decisions.md#0030)).
- Screenshots: after an intended change to the look, `npm run test:screenshots -- --update-snapshots` makes them again; look at each in the diff before committing ([decision 0013](docs/decisions.md#0013)).
- Check: `npm run check` checks the types, builds and runs all tests, the screenshots included.
- New Puzzle: `node scripts/generate.ts "<bonds>"` prints a layout with exactly one solution; see the comment at its top.

## Branch builds

Every push builds `dist/index.html` on GitHub Actions and publishes it to GitHub Pages via the `gh-pages` branch. GitHub Pages is the staging environment; there is no production yet. The checks don't run before publishing: run `npm run check` before merging to `main` ([decision 0010](docs/decisions.md#0010)).

- `main`: <https://treetopbottle.github.io/molecuzzle/>
- any other branch: `https://treetopbottle.github.io/molecuzzle/branches/<branch>/`, with characters other than letters, digits, `.`, `_` and `-` replaced by `-` (`feature/x` becomes `feature-x`); all of them are listed at <https://treetopbottle.github.io/molecuzzle/branches/>
- deleting a branch removes its build
