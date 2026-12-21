# UI

This file describes what the Player sees and does on the user interface of the game. The page shows the [Puzzle](puzzle.md)s with their rules and is initialized with the data from [Storage](storage.md).

The screenshots show how the page looks at 1280×800, or at 390×844 for a phone. A test compares the page with each screenshot, pixel for pixel with Playwright's default tolerance. The test runs in a container that is the same on every machine ([decision 0013](../decisions.md#0013)). Names in quotes are what a screen reader says.

The page has two views, the play view and the solution view. The table shows the sections of this file. The last column has the rules that say what a screen reader calls the things in that section.

| View | Section | What it is about | Names |
|---|---|---|---|
| Whole page | [Page](#page) | What the page shows and what it opens with | |
| Whole page | [Layout](#layout) | Where the Board and the panel are on a wide and on a narrow screen | |
| Whole page | [Header](#header) | The name of the game and how many Puzzles are solved | |
| Play view | [Board](#board) | The drawing where the Player makes Bonds | [Board.04](#board) |
| Play view | [Status box](#status-box) | The status line and the counts line, below the Board | [Board.05](#status-box) |
| Play view | [Message](#message) | Why a Bond isn't made | |
| Play view | [Panel](#panel) | The open Puzzle, the actions and the rules of the game | [Panel.05](#panel) |
| Play view | [Puzzles list](#puzzles-list) | A button for each Puzzle, in the panel | [List.01](#puzzles-list), [List.03](#puzzles-list) |
| Solution view | [Solution view](#solution-view) | The solution of the open Puzzle, and where its drawing and its card are on a wide and on a narrow screen | [Solution.02](#solution-view) |

## Page

- Parts (Page.01): The page has a header with "Molecuzzle" and "Solved <k> of <N>", where N is the number of Puzzles ([Puzzle.01](puzzle.md#puzzle)). Below the header is one of two views:
  - the play view, with the Board, a box below the Board with the status line and then the counts line ([Board.05](#status-box)), and the panel
  - the solution view ([Solution.01](#solution-view))

  The panel shows these in order, so that the actions are in view on a phone:
  - the number of the open Puzzle
  - its Collection and difficulty
  - what it teaches, if it is in Everyday molecules
  - the mystery molecule heading and its title
  - the actions
  - its formula or "Bond every atom to find out what it is."
  - the rules
  - the Puzzles list
- Open (Page.02): When the page opens, it shows the open Puzzle of the Global Progress ([GlobalProgress.01](storage.md#global-progress)). If that is missing or unknown, it shows Puzzle 1. Each Puzzle that opens shows its saved Puzzle Progress ([Puzzle.03](puzzle.md#puzzle)). So a solved Puzzle opens as solved and shows the Molecule the Player built. If a Puzzle is marked solved but has no saved Puzzle Progress, it shows no Bonds ([decision 0017](../decisions.md#0017)). Its button still has ✓ and the panel still shows "✓ Solved" ([List.01](#puzzles-list), [Panel.01](#panel)).

Example (Page.01): Puzzle 1 at the start and Puzzle 42 solved.

![The page with Puzzle 1, Ethanol, and no Bonds](screenshots/page-start.png)

![The page with Puzzle 42, Glycine, solved](screenshots/page-solved.png)

Example (Page.02): the open Puzzle and the solved Puzzles are shown again after a reload.

```
Given a new browser
When the Player solves Puzzle 27, opens Puzzle 5 and reloads the page
Then Puzzle 5 is open, with no Bonds, and the button "Puzzle 27: Acetonitrile, solved" shows
When the Player opens Puzzle 27
Then it is solved, as it was built, and Undo is disabled
  CH₃
  │
  C
  ⦀
  N
When the Player resets it, opens Puzzle 5 and opens Puzzle 27
Then it has no Bonds, and "✓ Solved" and "Puzzle 27: Acetonitrile, solved" still show
```

Example (Page.02): the open Puzzle is unknown.

```
Given the browser stores {"puzzles":{},"current":"no-such-puzzle"}
When the Player opens the game
Then Puzzle 1, Ethanol, is open
```

### Layout

- Screens (Layout.01): If the screen is wider than 820 px, the Board is left of the panel. Otherwise, the Board is above the panel. The page never scrolls sideways.

Example (Layout.01): the page on a phone.

![The page on a phone, the Board above the panel](screenshots/page-phone.png)

### Header

- Score (List.02): The header shows "Solved <k> of <N>", where k is the number of Puzzles in the game that are marked solved.

Its example is with [List.01](#puzzles-list).

## Play view

### Board

The Board is the drawing of the open Puzzle with its Puzzle Progress.

- Drawing (Board.01): The Board shows the Atoms, the Grid points, the Slots and the Bonds:
  - Each Atom is a ball with its Element's symbol. The ball has its Element's colour, as in the table below.
  - The Atom's hydrogens and then its halogens ([Puzzle.07](puzzle.md#puzzle)) are small balls. Each is on a short thin line from the Atom and has its own Element's colour and symbol. A halogen is a little larger than a hydrogen, so that two letters fit.
  - The small balls are drawn on the two diagonals below the Atom first and then on the diagonal above it on the left, as no Slot runs there.
  - Hydrogens and halogens can't be clicked and don't pulse with their Atom.
  - Each Grid point has a small dot. An Atom's ball covers its dot.
  - An empty Slot is drawn as a dotted line. A single Bond is one line, a double Bond two lines and a triple Bond three lines.

| Element | Colour |
|---|---|
| C | dark grey |
| N | blue |
| O | red |
| S | yellow |
| H | white |
| F | light green |
| Cl | green |
| Br | dark red |
| I | violet |

How many Bonds each Element needs is in the [table of valences](puzzle.md#bonding).

- Hidden (Board.02): An Atom doesn't show what it needs ([Valence.01](puzzle.md#valence)). It has no badge and it doesn't glow when it is complete ([Valence.02](puzzle.md#valence)). The Player counts its Bonds, hydrogens and halogens against the key of [Panel.05](#panel) ([decision 0025](../decisions.md#0025)).
- Solved (Board.03): When the Player solves the Puzzle ([Check.04](puzzle.md#check)), the Atoms pulse. If the browser asks for reduced motion, they don't pulse. A Puzzle that opens as solved ([Page.02](#page)) doesn't pulse either.
- Names (Board.04): A screen reader says these names:
  - The Board is "Board, <rows> by <cols>".
  - Each Atom is "<Element> <place>", with the Element's name (Oxygen, Nitrogen, Carbon, Sulfur). The name doesn't say what the Atom needs. If the Atom has hydrogens or halogens, ", with" and their counts come after the place:
    - Each count is "<n> <name>(s)", such as "3 hydrogens" or "1 chlorine". The names are hydrogen, fluorine, chlorine, bromine and iodine.
    - The hydrogens come first and then the halogens in alphabetical order of their symbols.
    - The last two counts are joined by "and" and the others by commas.
  - Each Slot is "<symbol> <place> to <symbol> <place>: <no, single, double or triple> bond". This is the same for an empty Slot and a Slot with a Bond.
- Click (Input.01): Clicking a Slot makes it stronger ([Bond.01–03](puzzle.md#bond)). Right-clicking it makes it weaker ([Bond.06](puzzle.md#bond)), so a right-click on an empty Slot makes a triple Bond. The Slot can be empty or have a Bond.
- Keys (Input.02): The table below says what each key does. "–" means that this spec doesn't say what the key does on that view.

| Key | Play view | Solution view |
|---|---|---|
| Tab | Reaches each Slot, empty or with a Bond | Reaches nothing on the drawing ([Solution.02](#solution-view)) |
| Enter, Space | Works as a click on the Slot that has focus | – |
| Backspace, Delete, `-` | Works as a right-click on the Slot that has focus | – |
| Ctrl+Z, Cmd+Z | Works as Undo | Does nothing |
| Escape | – | See [Solution.03](#solution-view) |

- Atoms (Input.06): Clicking, right-clicking or tapping an Atom doesn't change any Bond. A Slot runs to the middle of its two Atoms, but the part under their balls can't be clicked. Pointing at an Atom doesn't highlight a Slot. Right-clicking an Atom on the Board doesn't open the browser's menu.
- Touch (Layout.02): Tapping a Slot works as a click. The Slot can be empty or have a Bond.

Example (Board.01, Board.02): Puzzle 5, Acetic acid, with C═O.

![The Board of Acetic acid with a double Bond from C to O](screenshots/board.png)

Example (Board.01, Board.02): Puzzle 77, Glucose, with no Bonds.

![The Board of Glucose, its C and O Atoms with their hydrogens](screenshots/board-glucose.png)

Example (Board.01, Board.02): Puzzle 61, Halomon, with no Bonds.

![The Board of Halomon, its C Atoms with their hydrogens and their green Cl and dark red Br halogens](screenshots/board-halomon.png)

Example (Board.02, Board.04):

```
Given Puzzle 5, Acetic acid, with C═O
Then the Atoms are "Oxygen 1,2", "Carbon 2,1, with 3 hydrogens", "Carbon 2,2" and "Oxygen 3,2, with 1 hydrogen"
And no Atom has a badge or glows
And the Slots are "O 1,2 to C 2,2: double bond", "C 2,1 to C 2,2: no bond"
  and "C 2,2 to O 3,2: no bond"
```

Example (Board.01, Board.04): Halothane, the Grid of the [Puzzle.07](puzzle.md#puzzle) example, which isn't a Puzzle's.

```
Given CF₃ at 1,1 and CHBrCl at 1,2
Then the C at 1,1 has three light green F balls, below it on the left, below it on the right and above it on the left
And the C at 1,2 has an H below it on the left, a dark red Br below it on the right and a green Cl above it on the left
And the Atoms are "Carbon 1,1, with 3 fluorines" and "Carbon 1,2, with 1 hydrogen, 1 bromine and 1 chlorine"
```

Example (Input.01, Input.02):

```
Given Puzzle 27, Acetonitrile, with no Bonds
When the Player clicks C 2,1 to N 3,1 three times, then right-clicks it
Then it is a double Bond
When the Player tabs to it and presses Delete
Then it is a single Bond
When the Player presses Ctrl+Z
Then it is a double Bond
```

### Status box

- Status (Messages.01): After every change, the status line below the Board shows the text for the status ([Check](puzzle.md#check)). The texts are in the table below. The text of solved is green. The text of pieces is orange.

| Status | Text |
|---|---|
| empty | Click a slot between two atoms to bond them. |
| open | Not every atom has the right number of bonds yet. |
| pieces | Every atom has its bonds, but they form more than one molecule. Everything must join up. |
| solved | ✓ Solved! It's <name>. |

- Counts (Board.05): The box under the Board has the line "Bonds <used> of <bond budget>" ([Puzzle.09](puzzle.md#puzzle)). It is below the text of the status line and left aligned. It is a `role="img"` named "Bonds used, of the bond budget: <used> of <bond budget>". It has the colour of the status line, but it is orange while the Player uses more than the Bond Budget. The line is the same when the Puzzle is solved. The numbers of Atoms with too few or too many Bonds are not shown. They would change with every Bond and say at once whether it is right ([decision 0025](../decisions.md#0025)).

Example (Messages.01):

```
Given Puzzle 5, Acetic acid, with no Bonds
Then the status line is "Click a slot between two atoms to bond them."
When the Player bonds CH₃ 2,1 to C 2,2
Then it is "Not every atom has the right number of bonds yet."
```

Example (Board.05): Puzzle 5, Acetic acid, with a Bond Budget of 4.

```
Given no Bonds
Then the line is "Bonds 0 of 4"
When O≡C and C─OH are made
Then it is "Bonds 4 of 4", in the colour of the rest, although the Puzzle isn't solved
When C─OH is made a double Bond, and CH₃─C is made
Then it is "Bonds 6 of 4", in orange
```

### Message

- No Bond (Messages.02): When a Bond isn't made, a message shows for a moment. For `crossing` it is "Bonds can't cross." ([Bond.05](puzzle.md#bond)).

Example (Messages.02):

```
Given the Grid of the Grid.02 example, a made-up one, with a Bond CH₂ 2,1 to CH₂ 2,3
When the Player clicks the Slot O 1,2 to O 3,2
Then the message is "Bonds can't cross."
```

### Panel

The order of its parts is in [Page.01](#page).

- Puzzle (Panel.01): The panel shows which Puzzle is open:
  - "Puzzle <n> of <N>" is between ‹ and ›. These open the previous and the next Puzzle. ‹ is disabled on Puzzle 1 and › is disabled on the last Puzzle.
  - If the Puzzle is marked solved ([GlobalProgress.01](storage.md#global-progress)), "✓ Solved" is next to ›. Otherwise, "Unsolved" is there.
  - Under the number and the solved mark is "<Collection> · Difficulty <d>". The Collection is the one the open Puzzle is in ([Puzzle.11](puzzle.md#puzzle)). The number d is its difficulty ([Puzzle.05](puzzle.md#puzzle), decisions [0027](../decisions.md#0027) and [0041](../decisions.md#0041)).
- Mystery (Panel.02): Until the Puzzle Progress is solved, the panel shows "?" and "Bond every atom to find out what it is." under the heading "Mystery molecule".
- Named (Panel.03): Once the Puzzle Progress is solved, the panel shows the Molecule's name and its formula with subscripts in their place. Below them are its fact and "Next puzzle →", which opens the next Puzzle. The last Puzzle doesn't have "Next puzzle →".
- Rules (Panel.04): The panel lists the rules of the game, as in the screenshots. Two of them refer to other parts of the page:
  - The rule on valence points to the key: "Each atom needs exactly its number of bonds, as in the key below. The small atoms beside it are already bonded and count."
  - The rule after it is on the counts: "Under the board are the bonds you use, of the bonds the solution has. You may use more, but then it isn't solved."
- Key (Panel.05): After the rule on valence is a key of the Elements on the Grid: C, N, O and S. Each Element is a ball with its symbol, drawn as on the Board. Around it are as many short sticks as its number of bonds: 4, 3, 2 and 2. That number is beside it. Each is named "<Element>: <n> bond(s)" ([table of valences](puzzle.md#bonding)). The key gets its numbers from the Glue and draws that many sticks. On a phone the key wraps.
- New (Panel.06): If the open Puzzle is in Everyday molecules, the panel shows "New: <what it teaches>" under its Collection and difficulty ([Puzzle.11](puzzle.md#puzzle)). An example is "New: a triple bond". The line shows before and after the Puzzle is solved. A Puzzle of another Collection has no such line ([decision 0041](../decisions.md#0041)).
- Actions (Input.03): The actions are:
  - Undo ([Bond.08](puzzle.md#bond)), which is disabled if there is nothing to undo
  - Reset ([Bond.09](puzzle.md#bond)), which is disabled if there are no Bonds and nothing to undo
  - Show solution, which opens the solution view ([Help.01](puzzle.md#help))
- Confirm reset (Input.05): Reset asks "Reset this puzzle? Its bonds and undo history are removed." The Puzzle is reset only after OK, because a reset can't be undone ([Bond.09](puzzle.md#bond)).

Example (Panel.01, Panel.02, Panel.04, Panel.05, Panel.06): Puzzle 5, unsolved.

![The panel of Puzzle 5, a mystery molecule](screenshots/panel-mystery.png)

Example (Panel.01, Panel.03): Puzzle 42, solved.

![The panel of Puzzle 42, Glycine, with its formula and fact](screenshots/panel-solved.png)

Example (Panel.01):

```
Given Puzzle 1 is open
Then ‹ is disabled, and "Everyday molecules · Difficulty 2" shows
When the Player clicks › and then opens Puzzle 101
Then "Puzzle 101 of 101", "Nature's signals · Difficulty 69" and "Unsolved" show, and › is disabled
```

Example (Panel.06):

```
Given Puzzle 3 is open
Then "New: a triple bond" shows under "Everyday molecules · Difficulty 1"
When the Player solves it
Then "New: a triple bond" still shows
When the Player opens Puzzle 27
Then "In the lab · Difficulty 2" shows, and no line says what is new
```

Example (Input.05):

```
Given Puzzle 5, Acetic acid, with CH₃ 2,1 to C 2,2
When the Player clicks Reset and cancels
Then CH₃ 2,1 to C 2,2 is still there, and Undo is enabled
When the Player clicks Reset and confirms
Then there are no Bonds, and Undo is disabled
```

Example (Input.03): a Puzzle with Bonds and something to undo.

![The Undo, Reset and Show solution buttons](screenshots/actions.png)

### Puzzles list

- Buttons (List.01): Each Puzzle has a button with its number. The buttons are under the headings of their Collections ([List.03](#puzzles-list)). If the Puzzle is marked solved ([GlobalProgress.01](storage.md#global-progress)), the button also has ✓. The button is named "Puzzle <n>". If the Puzzle is marked solved, it is named "Puzzle <n>: <name>, solved" instead. The button of the open Puzzle is marked. Clicking a button opens its Puzzle.
- Collections (List.03): The Puzzles list is a group named "Puzzles". Each Collection ([Puzzle.11](puzzle.md#puzzle)) has a heading with its name and its range of difficulty, such as "Kitchen and fruit (difficulty 8–32)". The range is from its easiest Puzzle to its hardest ([Puzzle.05](puzzle.md#puzzle)). If they are the same, it is one number, such as "(difficulty 12)". The buttons of the Collection's Puzzles are under its heading. Their list is named by the heading.

Example (List.01): Puzzle 1 is solved and Puzzle 3 is open.

![The Puzzles list under the headings of the Collections, with 1 solved and 3 marked](screenshots/list.png)

Example (List.01, List.02):

```
Given Puzzle 1 is solved
When the Player opens the game
Then the list has "Puzzle 1: Ethanol, solved", "Puzzle 2", "Puzzle 3", and the header "Solved 1 of 101"
When the Player clicks "Puzzle 32"
Then Puzzle 32 opens
```

Example (List.03):

```
When the Player opens the game
Then the group "Puzzles" has the headings, in order:
  Everyday molecules (difficulty 1–24)
  Kitchen and fruit (difficulty 8–32)
  In the lab (difficulty 2–52)
  Building blocks of life (difficulty 7–52)
  Medicine cabinet (difficulty 11–55)
  Sugars (difficulty 11–57)
  Nature's signals (difficulty 11–69)
And under "In the lab (difficulty 2–52)" are the buttons "Puzzle 27" to "Puzzle 41"
```

## Solution view

- View (Solution.01): The solution view has, in order:
  - the heading "The solution of Puzzle <n>"
  - the drawing of the solution ([Solution.02](#solution-view))
  - a card with "Puzzle <n> · Difficulty <d>", the Molecule's name, its formula with subscripts, its fact, the line "Your board is kept as you left it." and the buttons "← Back to my board" and "Next puzzle →"

  The last Puzzle doesn't have "Next puzzle →". If the screen is wider than 820 px, the card is right of the drawing. Otherwise, the card is below the drawing. The page never scrolls sideways ([Layout.01](#layout)).
- Drawing (Solution.02): The drawing of the solution has the Atoms with their hydrogens and halogens as on the Board ([Board.01](#board)), and the Bonds of the solution. It has no dots on the Grid points and no empty Slots. Nothing on it can be clicked, hovered or reached with Tab. It doesn't pulse. A screen reader says "Solution, <rows> by <cols>" for the drawing. It says each Atom as on the Board ([Board.04](#board)). It says each Bond as "<symbol> <place> to <symbol> <place>: <single, double or triple> bond".
- Back (Solution.03): "← Back to my board" and Escape show the play view again. The Board, the status line, the counts and the panel are as before Show solution ([Help.01](puzzle.md#help)). The Board doesn't pulse again. Focus goes to Show solution.
- Next (Solution.04): "Next puzzle →" opens the next Puzzle on the play view, where it was left ([Page.02](#page)). Focus goes to Show solution.
- Focus (Solution.05): When the solution view opens, the page scrolls to the top and focus goes to "← Back to my board".
- Reload (Solution.06): The solution view isn't saved. After a reload the page shows the play view ([Page.02](#page)). The solution view has no entry in the browser's history. So the browser's Back leaves the page, as it does on the play view.

Example (Solution.01, Solution.02): the solution view of Puzzle 44, Serine.

![The solution view of Serine, the drawing left of the card](screenshots/solution.png)

Example (Solution.01, Solution.03, Solution.05, Input.02):

```
Given Puzzle 44, Serine, with a Bond NH₂ 1,1 to CH 2,1
When the Player clicks Show solution
Then the heading is "The solution of Puzzle 44", the card shows "Puzzle 44 · Difficulty 12", "Serine" and C₃H₇NO₃
And focus is on "← Back to my board"
When the Player presses Ctrl+Z
Then nothing changes
When the Player presses Escape
Then the Board has only the Bond NH₂ 1,1 to CH 2,1, Undo is enabled, and focus is on Show solution
```

Example (Solution.02): Glycine's solution leaves the Slot OH 1,1 to NH₂ 1,2 empty.

```
Given Puzzle 42, Glycine
When the Player shows the solution
Then the drawing is "Solution, 3 by 2", with the Bonds "O 1,1 to C 2,1: single bond",
  "N 1,2 to C 2,2: single bond", "C 2,1 to C 2,2: single bond" and "C 2,1 to O 3,1: double bond"
And it has nothing for O 1,1 to N 1,2, and nothing on it can be reached with Tab
```

Example (Solution.04, Solution.06):

```
Given Puzzle 27, Acetonitrile, with the solution view open
When the Player reloads the page
Then Puzzle 27 shows on the play view
When the Player shows the solution again and clicks "Next puzzle →"
Then Puzzle 28 shows on the play view
Given Puzzle 101, Anandamide
When the Player shows the solution
Then there is no "Next puzzle →"
```
