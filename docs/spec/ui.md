# UI

This file describes what the Player sees and does on the one page of the game. The page shows the [Puzzle](puzzle.md)s with their rules and what [Storage](storage.md) keeps in the browser.

The screenshots show how the page looks at 1280×800, or at 390×844 for a phone. A test compares the page with each screenshot, pixel for pixel with Playwright's default tolerance. The test runs in a container that is the same on every machine ([decision 0013](../decisions.md#0013)). Names in quotes are what a screen reader says.

## Page

### Page

- Parts (Page.01): The page has three parts:
  - a header with "Molecuzzle" and "Solved <k> of <N>", where N is the number of Puzzles ([Puzzle.01](puzzle.md#puzzle))
  - the Board, with a box below it that has the status line and then the counts line ([Board.05](#board))
  - the panel

  The panel shows these in order, so that the actions are in view on a phone:
  - the number of the open Puzzle
  - its difficulty
  - the mystery molecule heading and its title
  - the actions
  - its formula or "Bond every atom to find out what it is."
  - the rules
  - the Puzzles list
- Open (Page.02): When the page opens, it shows the open Puzzle of the Global Progress ([GlobalProgress.01](storage.md#global-progress)). If that is missing or unknown, it shows Puzzle 1. Each Puzzle that opens shows its saved Puzzle Progress ([Puzzle.03](puzzle.md#puzzle)). So a solved Puzzle opens as solved and shows the Molecule the Player built. If a Puzzle is marked solved but has no saved Puzzle Progress, it shows no Bonds ([decision 0017](../decisions.md#0017)). Its button still has ✓ and the panel still shows "✓ Solved" ([List.01](#list), [Panel.01](#panel)).

Example (Page.01): Puzzle 1 at the start and Puzzle 3 solved.

![The page with Puzzle 1, Acetonitrile, and no Bonds](screenshots/page-start.png)

![The page with Puzzle 3, Glycine, solved](screenshots/page-solved.png)

Example (Page.02): the open Puzzle and the solved Puzzles are shown again after a reload.

```
Given a new browser
When the Player solves Puzzle 1, opens Puzzle 2 and reloads the page
Then Puzzle 2 is open, with no Bonds, and the button "Puzzle 1: Acetonitrile, solved" shows
When the Player opens Puzzle 1
Then it is solved, as it was built, and Undo is disabled
  CH₃
  │
  C
  ⦀
  N
When the Player resets it, opens Puzzle 2 and opens Puzzle 1
Then it has no Bonds, and "✓ Solved" and "Puzzle 1: Acetonitrile, solved" still show
```

Example (Page.02): the open Puzzle is unknown.

```
Given the browser stores {"puzzles":{},"current":"no-such-puzzle"}
When the Player opens the game
Then Puzzle 1 is open
```

### Layout

- Screens (Layout.01): If the screen is wider than 820 px, the Board is left of the panel. Otherwise, the Board is above the panel. The page never scrolls sideways.
- Touch (Layout.02): Tapping a Slot works as a click. The Slot can be empty or have a Bond.

Example (Layout.01): the page on a phone.

![The page on a phone, the Board above the panel](screenshots/page-phone.png)

## Board

The Board is the drawing of the open Puzzle with its Puzzle Progress.

### Board

- Drawing (Board.01): Each Atom is a ball with its Element's symbol: O red, N blue, C dark grey, S yellow, F light green, Cl green, Br dark red and I violet. Its hydrogens ([Puzzle.07](puzzle.md#puzzle)) are small white balls with an H. Each hydrogen is on a short thin line from the Atom. They are drawn on the two diagonals below the Atom first and then on the diagonal above it on the left, as no Slot runs there. Hydrogens can't be clicked and don't pulse with their Atom. An empty Slot is drawn as a dotted line. A single Bond is one line, a double Bond two lines and a triple Bond three lines.
- Hidden (Board.02): An Atom doesn't show what it needs ([Valence.01](puzzle.md#valence)). It has no badge and it doesn't glow when it is complete ([Valence.02](puzzle.md#valence)). The Player counts its Bonds and hydrogens against the key of [Panel.05](#panel) ([decision 0025](../decisions.md#0025)).
- Solved (Board.03): When the Player solves the Puzzle ([Check.04](puzzle.md#check)), the Atoms pulse. If the browser asks for reduced motion, they don't pulse. A Puzzle that opens as solved ([Page.02](#page)) doesn't pulse either.
- Counts (Board.05): The box under the Board has the line "Bonds <used> of <bond budget>" ([Puzzle.09](puzzle.md#puzzle)). It is below the text of the status line and left aligned. It is a `role="img"` named "Bonds used, of the bond budget: <used> of <bond budget>". It has the colour of the status line, but it is orange while the Player uses more than the Bond Budget. The line is the same when the Puzzle is solved. The numbers of Atoms with too few or too many Bonds are not shown. They would change with every Bond and say at once whether it is right ([decision 0025](../decisions.md#0025)).
- Names (Board.04): A screen reader says these names:
  - The Board is "Board, <rows> by <cols>".
  - Each Atom is "<Element> <place>", with the Element's name (Oxygen, Nitrogen, Carbon, Sulfur, Fluorine, Chlorine, Bromine, Iodine). If the Atom has hydrogens, ", with <h> hydrogen(s)" comes after the place. The name doesn't say what the Atom needs.
  - Each Slot is "<symbol> <place> to <symbol> <place>: <no, single, double or triple> bond". This is the same for an empty Slot and a Slot with a Bond.

Example (Board.01, Board.02, Board.05): Puzzle 2, Acetic acid, with C═O.

![The Board of Acetic acid with a double Bond from C to O](screenshots/board.png)

Example (Board.01, Board.02, Board.05): Puzzle 12, Glucose, with no Bonds.

![The Board of Glucose, its C and O Atoms with their hydrogens](screenshots/board-glucose.png)

Example (Board.02, Board.04):

```
Given Puzzle 2, Acetic acid, with C═O
Then the Atoms are "Oxygen 1,2", "Carbon 2,1, with 3 hydrogens", "Carbon 2,2" and "Oxygen 3,2, with 1 hydrogen"
And no Atom has a badge or glows
And the Slots are "O 1,2 to C 2,2: double bond", "C 2,1 to C 2,2: no bond"
  and "C 2,2 to O 3,2: no bond"
```

Example (Board.05): Puzzle 2, Acetic acid, with a Bond Budget of 4.

```
Given no Bonds
Then the line is "Bonds 0 of 4"
When O≡C and C─OH are made
Then it is "Bonds 4 of 4", in the colour of the rest, although the Puzzle isn't solved
When C─OH is made a double Bond, and CH₃─C is made
Then it is "Bonds 6 of 4", in orange
```

### Input

- Click (Input.01): Clicking a Slot makes it stronger ([Bond.01–03](puzzle.md#bond)). Right-clicking it makes it weaker ([Bond.06](puzzle.md#bond)), so a right-click on an empty Slot makes a triple Bond. The Slot can be empty or have a Bond.
- Keys (Input.02): Tab reaches each Slot, empty or with a Bond. Enter and Space work as a click. Backspace, Delete and - work as a right-click. Ctrl+Z and Cmd+Z work as Undo.
- Actions (Input.03): The actions are:
  - Undo ([Bond.08](puzzle.md#bond)), which is disabled if there is nothing to undo
  - Reset ([Bond.09](puzzle.md#bond)), which is disabled if there are no Bonds and nothing to undo
  - Show solution
- Confirm (Input.04): Show solution asks "Show the solution?". The solution is shown only after OK ([Help.01](puzzle.md#help)).
- Confirm reset (Input.05): Reset asks "Reset this puzzle? Its bonds and undo history are removed." The Puzzle is reset only after OK, because a reset can't be undone ([Bond.09](puzzle.md#bond)).

Example (Input.01, Input.02):

```
Given Puzzle 1, Acetonitrile, with no Bonds
When the Player clicks C 2,1 to N 3,1 three times, then right-clicks it
Then it is a double Bond
When the Player tabs to it and presses Delete
Then it is a single Bond
When the Player presses Ctrl+Z
Then it is a double Bond
```

Example (Input.05):

```
Given Puzzle 2, Acetic acid, with CH₃ 2,1 to C 2,2
When the Player clicks Reset and cancels
Then CH₃ 2,1 to C 2,2 is still there, and Undo is enabled
When the Player clicks Reset and confirms
Then there are no Bonds, and Undo is disabled
```

Example (Input.03): a Puzzle with Bonds and something to undo.

![The Undo, Reset and Show solution buttons](screenshots/actions.png)

### Messages

- Status (Messages.01): After every change, the status line below the Board shows the text for the status ([Check](puzzle.md#check), [Help](puzzle.md#help)). The texts are in the table below. The texts of solved and revealed are green. The text of pieces is orange.
- No Bond (Messages.02): When a Bond isn't made, a message shows for a moment. For `crossing` it is "Bonds can't cross." ([Bond.05](puzzle.md#bond)).

| Status | Text |
|---|---|
| empty | Click a slot between two atoms to bond them. |
| open | Not every atom has the right number of bonds yet. |
| pieces | Every atom has its bonds, but they form more than one molecule. Everything must join up. |
| solved | ✓ Solved! It's <name>. |
| revealed | Here is <name>. Reset and build it yourself to mark it solved. |

Example (Messages.01):

```
Given Puzzle 2, Acetic acid, with no Bonds
Then the status line is "Click a slot between two atoms to bond them."
When the Player bonds CH₃ 2,1 to C 2,2
Then it is "Not every atom has the right number of bonds yet."
```

Example (Messages.02):

```
Given the Grid of the Grid.02 example, a made-up one, with a Bond CH₂ 2,1 to CH₂ 2,3
When the Player clicks the Slot O 1,2 to O 3,2
Then the message is "Bonds can't cross."
```

## Panel

### Panel

- Puzzle (Panel.01): The panel shows "Puzzle <n> of <N>" between ‹ and ›. These open the previous and the next Puzzle. ‹ is disabled on Puzzle 1 and › is disabled on the last Puzzle. If the Puzzle is marked solved ([GlobalProgress.01](storage.md#global-progress)), next to › is "✓ Solved". Otherwise it is "Unsolved". Under these is "Difficulty <d>", where d is the open Puzzle's difficulty ([Puzzle.05](puzzle.md#puzzle), [decision 0027](../decisions.md#0027)).
- Mystery (Panel.02): Until the Puzzle Progress is solved or shows the solution, the panel shows "?" and "Bond every atom to find out what it is." under the heading "Mystery molecule".
- Named (Panel.03): Once the Puzzle Progress is solved or shows the solution, the panel shows the Molecule's name and its formula with subscripts in their place. Below them are its fact and "Next puzzle →", which opens the next Puzzle. The last Puzzle doesn't have "Next puzzle →".
- Rules (Panel.04): The panel lists the rules of the game, as in the screenshots. Two of them refer to other parts of the page:
  - The rule on valence points to the key: "Each atom needs exactly its number of bonds, as in the key below. Its small hydrogens are already bonded and count."
  - The rule after it is on the counts: "Under the board are the bonds you use, of the bonds the solution has. You may use more, but then it isn't solved."
- Key (Panel.05): After the rule on valence is a key of the Elements that the Puzzles use: C, N, O and S. Each Element is a ball with its symbol, drawn as on the Board. Around it are as many short sticks as its number of bonds: 4, 3, 2 and 2. That number is beside it. Each is named "<Element>: <n> bond(s)" ([table of valences](puzzle.md#bonding)). The key gets its numbers from the Glue and draws that many sticks. On a phone the key wraps.

Example (Panel.01, Panel.02, Panel.04, Panel.05): Puzzle 2, unsolved.

![The panel of Puzzle 2, a mystery molecule](screenshots/panel-mystery.png)

Example (Panel.01, Panel.03): Puzzle 3, solved.

![The panel of Puzzle 3, Glycine, with its formula and fact](screenshots/panel-solved.png)

Example (Panel.01):

```
Given Puzzle 1 is open
Then ‹ is disabled, and "Difficulty 2" shows
When the Player clicks › and then opens Puzzle 30
Then "Puzzle 30 of 30", "Difficulty 67" and "Unsolved" show, and › is disabled
```

### List

- Buttons (List.01): Each Puzzle has a button with its number. If the Puzzle is marked solved ([GlobalProgress.01](storage.md#global-progress)), the button also has ✓. The button is named "Puzzle <n>". If the Puzzle is marked solved, it is named "Puzzle <n>: <name>, solved" instead. The button of the open Puzzle is marked. Clicking a button opens its Puzzle.
- Score (List.02): The header shows "Solved <k> of <N>", where k is the number of Puzzles in the game that are marked solved.

Example (List.01): Puzzle 1 is solved and Puzzle 3 is open.

![The Puzzles list, with 1 solved and 3 marked](screenshots/list.png)

Example (List.01, List.02):

```
Given Puzzle 1 is solved
When the Player opens the game
Then the list has "Puzzle 1: Acetonitrile, solved", "Puzzle 2", "Puzzle 3", and the header "Solved 1 of 30"
When the Player clicks "Puzzle 13"
Then Puzzle 13 opens
```
