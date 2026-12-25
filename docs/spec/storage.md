# Storage

This file says what the game stores, when it saves it, where and how it is stored, and who can read it ([decision 0005](../decisions.md#0005)). What the Player sees of it is in [ui.md](ui.md).

### Global Progress

- What (GlobalProgress.01): Global Progress contains:
  - which Puzzles are marked solved
  - the open Puzzle, which is the one the Player sees on the page
  - the Puzzle Progress of each Puzzle that is in progress (GlobalProgress.05)

  A Puzzle is marked solved when it is solved ([Check.04](puzzle.md#check)). The mark is never removed. When a Puzzle opens, the game saves it as the open Puzzle.
- No storage (GlobalProgress.02): If the browser can't store data persistently, the game still works. It then keeps changes to the Global Progress only in memory. They are lost when the Player reloads or closes the page.
- How (GlobalProgress.03): Global Progress is stored in the browser's `localStorage` under the key `molecuzzle-v6`. Its format is described in [Global Progress](schemas.md#global-progress). If the value is missing or unreadable, it counts as empty. If a field or a Puzzle's entry doesn't fit the schema, only that part is left out.
- Who (GlobalProgress.04): Only the Player's browser has the Global Progress. The page sends nothing over the network. Pages from the same origin share the Global Progress. On GitHub Pages, this means that the build of `main` and every branch build read and write the same Global Progress.
- In progress (GlobalProgress.05): A Puzzle is in progress if it has Bonds or something to undo, and its status isn't solved ([Check.04](puzzle.md#check)). A Puzzle that is marked solved is also in progress from a Reset until it is solved again, even if it has no Bonds and nothing to undo. After every change and Undo, the game saves its Bonds and its undo history ([decision 0015](../decisions.md#0015)). The saved Bonds and undo history stay after a reload, a closed browser or a crash.
- Solved (GlobalProgress.06): If the status of a Puzzle is solved ([Check.04](puzzle.md#check)), the game marks it solved and removes its saved Puzzle Progress. When the Puzzle opens again, it shows the Bonds of its solution ([Puzzle.03](puzzle.md#puzzle), [decision 0044](../decisions.md#0044)).
- Reset (GlobalProgress.07): When the Player resets a Puzzle ([Bond.09](puzzle.md#bond)), the game removes its saved Puzzle Progress ([decision 0015](../decisions.md#0015)). Reset doesn't remove the solved mark. If the Puzzle is marked solved, the game saves a Puzzle Progress with no Bonds and an empty undo history instead. So the Puzzle opens with no Bonds and not with its solution ([decision 0044](../decisions.md#0044)).

Example (GlobalProgress.01): the solved mark and the open Puzzle are saved.

```
Given a new browser
When the Player solves Puzzle 27, Acetonitrile, and opens Puzzle 5, Acetic acid
Then the browser stores {"puzzles":{"acetonitrile":"solved"},"current":"acetic-acid"}
```

Example (GlobalProgress.03): wrong data is left out and the rest still loads.

```
Given the browser stores {"puzzles":{"acetonitrile":"solved","glycine":"seen"},"current":7}
When the game loads it
Then only Acetonitrile is marked solved: "seen" isn't a state, so Glycine's entry is left out
And there is no open Puzzle: 7 isn't a string, so current is left out
```

Example (GlobalProgress.04): nothing leaves the browser.

```
Given the game is opened, a Puzzle solved and the page reloaded
Then the only request the page made is for the page itself
```

Example (GlobalProgress.05): a Puzzle in progress and its undo history are kept after the browser closes.

```
Given Puzzle 27, Acetonitrile, with a Bond CH₃ 1,1 to C 2,1, and then Puzzle 5, Acetic acid, open
Then the browser stores {"puzzles":{},"current":"acetic-acid","puzzleProgress":{"acetonitrile":{"bonds":[[0,1,1]],"undo":[[]]}}}
When the Player closes the browser, opens the game again and opens Puzzle 27
Then it has that Bond, and Undo leaves no Bonds
```

Example (GlobalProgress.05): showing the solution saves nothing new.

```
Given Puzzle 5, Acetic acid, with a Bond CH₃ 2,1 to C 2,2
When the Player shows the solution and goes back to the Board
Then the browser still stores {"puzzles":{},"current":"acetic-acid","puzzleProgress":{"acetic-acid":{"bonds":[[1,2,1]],"undo":[[]]}}}
```

Example (GlobalProgress.06): a solved Puzzle keeps only its mark.

```
Given a new browser
When the Player solves Puzzle 27, Acetonitrile
Then the browser stores {"puzzles":{"acetonitrile":"solved"},"current":"acetonitrile"}
```

Example (GlobalProgress.07): Reset removes the Bonds of a solved Puzzle, but not its mark.

```
Given a new browser
When the Player solves Puzzle 27, Acetonitrile, and resets it
Then the browser stores {"puzzles":{"acetonitrile":"solved"},"current":"acetonitrile","puzzleProgress":{"acetonitrile":{"bonds":[],"undo":[]}}}
```
