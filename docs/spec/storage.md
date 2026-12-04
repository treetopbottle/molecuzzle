# Storage

This file says what the game stores, where and how it is stored, and who can read it ([decision 0005](../decisions.md#0005)).

### Global Progress

- What (GlobalProgress.01): Global Progress contains:
  - which Puzzles are marked solved
  - the open Puzzle, which is the one the Player sees on the page
  - the Puzzle Progress of each Puzzle that is in progress (GlobalProgress.05) or solved (GlobalProgress.06)

  A Puzzle is marked solved when it is solved ([Check.04](puzzle.md#check)). The mark is never removed. When the Player goes to another Puzzle, the game saves that one as the open Puzzle. When the game starts, it shows the saved open Puzzle again. If that is missing or unknown, the game shows Puzzle 1.
- No storage (GlobalProgress.02): If the browser can't store data persistently, the game still works. It then keeps changes to the Global Progress only in memory. They are lost when the Player reloads or closes the page.
- How (GlobalProgress.03): Global Progress is stored in the browser's `localStorage` under the key `molecuzzle-v6`. Its format is described in [Global Progress](schemas.md#global-progress). If the value is missing or unreadable, it counts as empty. If a field or a Puzzle's entry doesn't fit the schema, only that part is left out.
- Who (GlobalProgress.04): Only the Player's browser has the Global Progress. The page sends nothing over the network. Pages from the same origin share the Global Progress. On GitHub Pages, this means that the build of `main` and every branch build read and write the same Global Progress.
- In progress (GlobalProgress.05): A Puzzle is in progress if it has Bonds or something to undo, and its status isn't solved ([Check.04](puzzle.md#check)). After every change and Undo, the game saves its Bonds and its undo history.

  While the solution counts as shown ([Help.01](puzzle.md#help)), the game saves nothing for that Puzzle. What it saved before Show solution stays. If the Player reloads the page or comes back from another Puzzle, the Puzzle opens as it was before Show solution. A shown solution is never saved, so it can't count as solved after a reload ([decision 0031](../decisions.md#0031)).

  The Player can open another Puzzle and come back later to go on where they were ([Puzzle.03](puzzle.md#puzzle)). This also works after a reload, a closed browser or a crash. Reset ([Bond.09](puzzle.md#bond)) removes the saved Puzzle Progress, so the Puzzle opens again with no Bonds ([decision 0015](../decisions.md#0015)). When the Puzzle is solved, it is kept as a solved Puzzle (GlobalProgress.06).
- Solved (GlobalProgress.06): If the status of a Puzzle is solved ([Check.04](puzzle.md#check)), the game keeps its Bonds. The undo history is saved as empty, because solving removes it ([Bond.10](puzzle.md#bond)). The Puzzle opens again as solved and looks the way the Player built it. Reset ([Bond.09](puzzle.md#bond)) removes the saved Puzzle Progress but not the solved mark. If a Puzzle is marked solved but has no saved Puzzle Progress, it opens with no Bonds. This is also what happens after a reset ([decision 0017](../decisions.md#0017)).

Example (GlobalProgress.01): the solved Puzzles and the open Puzzle are kept after a reload.

```
Given a new browser
When the Player solves Puzzle 1, opens Puzzle 2 and reloads the page
Then Puzzle 2 is open, with no Bonds, and Puzzle 1 is solved
And the browser stores {"puzzles":{"acetonitrile":"solved"},"current":"acetic-acid","puzzleProgress":{"acetonitrile":{"bonds":[[0,1,1],[1,2,3]],"undo":[]}}}
```

Example (GlobalProgress.03): wrong data is left out and the rest still loads.

```
Given the browser stores {"puzzles":{"acetonitrile":"solved","glycine":"seen"},"current":7}
When the game opens
Then only Puzzle 1 is solved: "seen" isn't a state, so Glycine's entry is left out
And Puzzle 1 is open: 7 isn't a Puzzle's id, so current is left out
```

Example (GlobalProgress.04): nothing leaves the browser.

```
Given the game is opened, a Puzzle solved and the page reloaded
Then the only request the page made is for the page itself
```

Example (GlobalProgress.05): a Puzzle in progress and its undo history are kept after the browser closes.

```
Given Puzzle 1, with a Bond CH₃ 1,1 to C 2,1, and then Puzzle 2 open
When the Player closes the browser, opens the game again and opens Puzzle 1
Then it has that Bond, and Undo leaves no Bonds
And before that the browser stores {"puzzles":{},"current":"acetic-acid","puzzleProgress":{"acetonitrile":{"bonds":[[0,1,1]],"undo":[[]]}}}
```

Example (GlobalProgress.05): a shown solution isn't saved.

```
Given Puzzle 2, Acetic acid, with a Bond CH₃ 2,1 to C 2,2
When the Player shows the solution and reloads the page
Then Puzzle 2 has only the Bond CH₃ 2,1 to C 2,2, and it isn't solved
```

Example (GlobalProgress.06): a solved Puzzle opens again as solved until it is reset.

```
Given a new browser
When the Player solves Puzzle 1, Acetonitrile, opens Puzzle 2, reloads the page and opens Puzzle 1
Then it is solved, as it was built, and Undo is disabled
  CH₃
  │
  C
  ⦀
  N
When the Player resets it, opens Puzzle 2 and opens Puzzle 1
Then it has no Bonds, and it is still marked solved
And the browser stores {"puzzles":{"acetonitrile":"solved"},"current":"acetonitrile"}
```
