# UI

This file describes the user interface of the game. The interface shows the [Puzzle](puzzle.md)s and is initialized with the data from [Storage](storage.md).

This file contains screenshots of desktop (1280×800) and phone (390×844) resolutions. These are used in regression testing.

The game has these pages with these components:

- [The puzzle page](#puzzle-page)
  - [Main menu](#main-menu)
  - Puzzle title
  - [Valence key](#valence-key)
  - The Puzzle itself
    - Atoms and bonds
    - Buttons: undo, reset, next puzzle
  - What the Player finds out about the Molecule
- [The puzzle solution page](#solution-page)
  - [Main menu](#main-menu)
  - The solved puzzle
- [The Puzzle overview](#puzzle-overview)
  - [Main menu](#main-menu)
  - [Collections](#collections)
  - [Links to Puzzles](#links-to-puzzles), as numbers or as pictures
- [The instruction page](#how-to-play)
  - [Main menu](#main-menu)
  - Puzzle instructions, with the [valence key](#valence-key)

## Main menu

- Parts (Menu.01): Every page has the game title, the number of solved puzzles, and a menu.
- Score (List.02): The menu shows "Solved <k> of <N>", where k is the number of Puzzles in the game that are marked solved.
- Buttons (Menu.03): The menu has these buttons, in order. They stay in the same spot on every page. A button keeps its width when its text changes:
  - "Puzzle overview" opens the Puzzle overview
  - ‹, named "Previous puzzle", opens the previous Puzzle
  - "Puzzle <n>" opens the Puzzle page of the open Puzzle, where n is its number. On that page, the button is marked as the current page.
  - ›, named "Next puzzle", opens the next Puzzle
  - "Solution" opens the solution page of the open Puzzle ([Help.01](puzzle.md#help))
  - "How to play" opens How to play
- Screens (Layout.01): If the screen is wider than 820 px, the menu is at the top of the page. Otherwise, its buttons are at the bottom of the screen and stay there when the page scrolls. The page never scrolls sideways.
- There and back (Menu.02): The buttons "Puzzle overview", "Solution" and "How to play" each open a page. If the Player goes to that page from the Puzzle page, its button turns into a way back while the page shows. It then has an arrow and the number of the open Puzzle, such as "← Puzzle 5". Clicking it leads to the Puzzle page of the open Puzzle. So clicking the same spot twice goes there and back. A screen reader says "Back to: Puzzle 5".
  - If the Player opens the page by its address, its button also turns. It leads to the open Puzzle.
  - If the Player comes from any other page, the button doesn't turn.
- Back in the history (Menu.04): If the entry before this one in the browser's history is the page that a turned button names, the button goes back to that entry. Otherwise, it adds an entry, as any other button does. It also adds an entry if the Player opened the page by its address.
- Disabled (Menu.05): A button that can't be used is disabled:
  - ‹ and › on every page except the Puzzle page. On the Puzzle page, ‹ is disabled on the first Puzzle and › on the last.
  - "Solution" on the Puzzle overview and on How to play
  - "Puzzle overview" and "How to play" on their own page, if they aren't turned into a way back

Example (Layout.01): the page on a phone.

![The Puzzle page on a phone](screenshots/page-phone.png)

Example (Menu.02, Menu.03, Menu.05): only a page opened from the Puzzle page has a way back.

```
Given Puzzle 5 is open
Then the buttons are "Puzzle overview", ‹, "Puzzle 5", ›, "Solution" and "How to play"
When the Player clicks "Puzzle overview"
Then the Puzzle overview shows, and its button is "← Puzzle 5"
When the Player clicks "How to play"
Then How to play shows, and its button is "How to play" and is disabled
When the Player clicks "Puzzle 5"
Then Puzzle 5 is open
When the Player clicks "How to play"
Then How to play shows, and its button is "← Puzzle 5"
When the Player clicks "← Puzzle 5"
Then Puzzle 5 is open, and the button is "How to play" again
```

Example (Menu.02): How to play is opened by its address.

```
Given Puzzle 5 is the open Puzzle of the Global Progress
When the Player opens the game with #instructions
Then How to play shows, and its button is "← Puzzle 5"
```

Example (Menu.02, Menu.04): the turned button names the open Puzzle, also after the browser's Back.

```
Given Puzzle 5 is open
When the Player clicks "Puzzle overview", opens Puzzle 27 there and clicks the browser's Back
Then the Puzzle overview shows, and its button is "← Puzzle 27"
```

Example (Menu.04): switching back and forth adds no entries for Back.

```
Given the Player opened Puzzle 5 and then Puzzle 6
When the Player clicks "Solution" and "← Puzzle 6", twice
Then Puzzle 6 is open, and the browser's Back opens Puzzle 5
```

Example (Menu.05):

```
Given Puzzle 1 is open
Then ‹ is disabled
When the Player opens Puzzle 101
Then › is disabled
When the Player clicks "Puzzle overview"
Then ‹, › and "Solution" are disabled
```

## Navigation

These rules hold for every page.

- Pages (Page.01): Every page has the menu ([Menu.01](#main-menu)). Each page has its own address, where n is the number of a Puzzle:

| Page | Address | What it is for |
|---|---|---|
| Puzzle page | `#puzzle-<n>` | Solving the Puzzle on its Board |
| Solution page | `#solution-<n>` | Seeing the solution of the Puzzle |
| Puzzle overview | `#puzzle-overview` | Choosing a Puzzle |
| How to play | `#instructions` | Reading the rules of the game |

- Open (Page.02): If the address is that of a page, that page opens. Otherwise, the Puzzle page of the open Puzzle of the Global Progress opens ([GlobalProgress.01](storage.md#global-progress)). If that is missing or unknown, Puzzle 1 opens. So a new Player starts on Puzzle 1. The page's own address then replaces the address in the same entry of the browser's history. The Puzzle page and the solution page of a Puzzle make it the open Puzzle. The Puzzle overview and How to play don't change which Puzzle is open.
- History (Page.04): Each page that the Player opens gets an entry in the browser's history ([decision 0045](../decisions.md#0045)). If the page already shows, opening it again adds no entry. The browser's Back shows the page before it. Bonds are not in the history, so Back never changes a Board. A reload shows the same page again.
- Focus (Page.05): When the Player goes to another page, it scrolls to the top and focus goes to its heading. If the Player uses ‹ or › in the menu, focus stays on that button, so they can press it again. If the button is then disabled, focus goes to the heading.

Example (Page.01): Puzzle 1 at the start and Puzzle 42 solved.

![The page with Puzzle 1, Ethanol, and no Bonds](screenshots/page-start.png)

![The page with Puzzle 42, Glycine, solved](screenshots/page-solved.png)

Example (Page.02): the open Puzzle is unknown.

```
Given the browser stores {"puzzles":{},"current":"no-such-puzzle"}
When the Player opens the game
Then Puzzle 1, Ethanol, is open
```

Example (Page.02): the address counts before the open Puzzle.

```
Given Puzzle 5 is the open Puzzle of the Global Progress
When the Player opens the game with #puzzle-27
Then Puzzle 27 is open
When the Player opens the game with #puzzle-999
Then Puzzle 27 is open, as it is now the open Puzzle
```

Example (Page.02, Page.04): Back works from the first page on.

```
Given a new browser
When the Player opens the game without an address after the #
Then Puzzle 1 is open, and the address ends in #puzzle-1
When the Player opens Puzzle 2 with › and clicks the browser's Back
Then Puzzle 1 is open
```

Example (Page.05):

```
Given Puzzle 99 is open
When the Player opens Puzzle 100 with ›
Then focus is on ›
When the Player opens Puzzle 101 with ›
Then › is disabled, and focus is on the heading "Mystery molecule"
```

Example (Page.04):

```
Given Puzzle 5 is open, with a Bond CH₃ 2,1 to C 2,2
When the Player opens Puzzle 6 with › and clicks the browser's Back
Then Puzzle 5 is open and still has that Bond
```

## Puzzle page

- Progress (Page.03): Each Puzzle that opens shows its saved Puzzle Progress ([Puzzle.03](puzzle.md#puzzle)). If a Puzzle is marked solved and has no saved Puzzle Progress, it opens as solved and shows the Bonds of its solution ([decision 0044](../decisions.md#0044)). If the Player reset a solved Puzzle, it opens with the Bonds made since then, or with no Bonds ([GlobalProgress.07](storage.md#global-progress)).

Example (Page.03, Page.04): the open Puzzle and the solved Puzzles are kept after a reload.

```
Given a new browser
When the Player solves Puzzle 27, opens Puzzle 5 and reloads the page
Then Puzzle 5 is open, with no Bonds, and the menu shows "Solved 1 of 101"
When the Player opens Puzzle 27
Then it is solved, with the Bonds of its solution, and Undo is disabled
  CH₃
  │
  C
  ⦀
  N
When the Player resets it, opens Puzzle 5 and opens Puzzle 27
Then it has no Bonds, and the menu still shows "Solved 1 of 101"
```

- Order (Layout.03): The Puzzle page has, from top to bottom, the title, the [valence key](#valence-key), the Board, the buttons, the status box and what the Player finds out about the Molecule. If the screen is wider than 820 px, the key is right of the title. On a phone of 390×844, the Board, the buttons and the status box fit on the screen together, between the top of the screen and the menu. This also holds for a Grid of 6 rows and 5 columns. The Board stays in its place when the Puzzle is solved. This holds for screens from 320 px wide. Above the Board only the name and "✓ Solved" change, and they take no more room than before. Everything else that appears is below the Board.

### Title

The title is at the top of the page. What the Player finds out about the Molecule is at the end of the page, below the status box.

- Puzzle (Panel.01): The page shows which Puzzle is open. Its number is in the menu ([Menu.03](#main-menu)).
  - The line "<Collection> · Difficulty <d>" shows the Collection that the open Puzzle is in ([Puzzle.11](puzzle.md#puzzle)). The number d is its difficulty ([Puzzle.05](puzzle.md#puzzle), decisions [0027](../decisions.md#0027) and [0041](../decisions.md#0041)).
  - If the Puzzle is marked solved ([GlobalProgress.01](storage.md#global-progress)), "✓ Solved" is next to that line. Otherwise, "Unsolved" is there.
- Mystery (Panel.02): Until the Puzzle Progress is solved, the heading of the page is "Mystery molecule". Below the status box is "Bond every atom to find out what it is."
- Named (Panel.03): Once the Puzzle Progress is solved, the heading of the page is the Molecule's name. Below the status box are the Molecule's formula, with subscripts in their place, and its fact. "Next puzzle →" is next to Undo and Reset ([Input.03](#buttons)), and opens the next Puzzle. The last Puzzle doesn't have "Next puzzle →".
- New (Panel.06): If the open Puzzle is in Everyday molecules, the page shows "New: <what it teaches>" under its Collection and difficulty ([Puzzle.11](puzzle.md#puzzle)). An example is "New: a triple bond". The line shows before and after the Puzzle is solved. A Puzzle of another Collection has no such line ([decision 0041](../decisions.md#0041)).

Example (Panel.01, Panel.02, Panel.06): Puzzle 5, unsolved.

![Puzzle 5, a mystery molecule](screenshots/panel-mystery.png)

Example (Panel.01, Panel.03): Puzzle 42, solved.

![The title of Puzzle 42, Glycine](screenshots/panel-solved.png)

![The buttons, the status box, the formula and the fact of Puzzle 42](screenshots/found.png)

Example (Panel.01):

```
Given Puzzle 1 is open
Then "Everyday molecules · Difficulty 2" and "Unsolved" show
When the Player opens Puzzle 101
Then "Nature's signals · Difficulty 69" and "Unsolved" show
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

### Valence key

- Key (Panel.05): The key shows how many Bonds each Element on the Grid needs: C, N, O and S. Both the Puzzle page and How to play show the key. On How to play it is after the rule on valence ([Panel.04](#how-to-play)). Each Element is a ball with its symbol, drawn as on the Board. Around it are as many short sticks as its number of bonds: 4, 3, 2 and 2. That number is beside it. Each is named "<Element>: <n> bond(s)" ([table of valences](puzzle.md#bonding)). The key gets its numbers from the Glue and draws that many sticks. On a phone the key wraps.

### Puzzle

#### Board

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
- Hidden (Board.02): An Atom doesn't show what it needs ([Valence.01](puzzle.md#valence)). It has no badge and it doesn't glow when it is complete ([Valence.02](puzzle.md#valence)). The Player counts its Bonds, hydrogens and halogens against the key of [Panel.05](#valence-key) ([decision 0025](../decisions.md#0025)).
- Solved (Board.03): When the Player solves the Puzzle ([Check.04](puzzle.md#check)), the Atoms pulse. If the browser asks for reduced motion, they don't pulse. A Puzzle that opens as solved ([Page.03](#puzzle-page)) doesn't pulse either. The Atoms also don't pulse again when the Player comes back to the Puzzle page from another page.
- Names (Board.04): A screen reader says these names:
  - The Board is "Board, <rows> by <cols>".
  - Each Atom is "<Element> <place>", with the Element's name (Oxygen, Nitrogen, Carbon, Sulfur). The name doesn't say what the Atom needs. If the Atom has hydrogens or halogens, ", with" and their counts come after the place:
    - Each count is "<n> <name>(s)", such as "3 hydrogens" or "1 chlorine". The names are hydrogen, fluorine, chlorine, bromine and iodine.
    - The hydrogens come first and then the halogens in alphabetical order of their symbols.
    - The last two counts are joined by "and" and the others by commas.
  - Each Slot is "<symbol> <place> to <symbol> <place>: <no, single, double or triple> bond". This is the same for an empty Slot and a Slot with a Bond.
- Click (Input.01): Clicking a Slot makes it stronger ([Bond.01–03](puzzle.md#bond)). Right-clicking it makes it weaker ([Bond.06](puzzle.md#bond)), so a right-click on an empty Slot makes a triple Bond. The Slot can be empty or have a Bond.
- Keys (Input.02): The table below says what each key does. "–" means that this spec doesn't say what the key does on that page.

| Key | Puzzle page | Solution page | Puzzle overview and How to play |
|---|---|---|---|
| Tab | Reaches each Slot, empty or with a Bond | Reaches nothing on the drawing ([Solution.02](#solution-page)) | – |
| Enter, Space | Works as a click on the Slot that has focus | – | – |
| Backspace, Delete, `-` | Works as a right-click on the Slot that has focus | – | – |
| Ctrl+Z, Cmd+Z | Works as Undo | Does nothing | Does nothing |
| Escape | – | See [Solution.03](#solution-page) | – |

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

#### Buttons

- Actions (Input.03): The Puzzle has these buttons, in order:
  - Undo ([Bond.08](puzzle.md#bond)), which is disabled if there is nothing to undo
  - Reset ([Bond.09](puzzle.md#bond)), which is disabled if there are no Bonds and nothing to undo
  - "Next puzzle →" ([Panel.03](#title)), which shows only once the Puzzle is solved
- Confirm reset (Input.05): Reset asks "Reset this puzzle? Its bonds and undo history are removed." The Puzzle is reset only after OK, because a reset can't be undone ([Bond.09](puzzle.md#bond)).

Example (Input.03): a Puzzle with Bonds and something to undo.

![The buttons of a Puzzle with Bonds](screenshots/actions.png)

Example (Input.05):

```
Given Puzzle 5, Acetic acid, with CH₃ 2,1 to C 2,2
When the Player clicks Reset and cancels
Then CH₃ 2,1 to C 2,2 is still there, and Undo is enabled
When the Player clicks Reset and confirms
Then there are no Bonds, and Undo is disabled
```

#### Status box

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

#### Message

- No Bond (Messages.02): When a Bond isn't made, a message shows for a moment. For `crossing` it is "Bonds can't cross." ([Bond.05](puzzle.md#bond)).

Example (Messages.02):

```
Given the Grid of the Grid.02 example, a made-up one, with a Bond CH₂ 2,1 to CH₂ 2,3
When the Player clicks the Slot O 1,2 to O 3,2
Then the message is "Bonds can't cross."
```

## Solution page

- Page (Solution.01): The solution page has, in order:
  - the heading "The solution of Puzzle <n>"
  - the drawing of the solution ([Solution.02](#solution-page))
  - a card with "Puzzle <n> · Difficulty <d>", the Molecule's name, its formula with subscripts, its fact, the line "Your board is kept as you left it." and the buttons "← Back to my board" and "Next puzzle →"

  The last Puzzle doesn't have "Next puzzle →". If the screen is wider than 820 px, the card is right of the drawing. Otherwise, the card is below the drawing. The page never scrolls sideways ([Layout.01](#main-menu)).
- Drawing (Solution.02): The drawing of the solution has the Atoms with their hydrogens and halogens as on the Board ([Board.01](#board)), and the Bonds of the solution. It has no dots on the Grid points and no empty Slots. Nothing on it can be clicked, hovered or reached with Tab. It doesn't pulse. A screen reader says "Solution, <rows> by <cols>" for the drawing. It says each Atom as on the Board ([Board.04](#board)). It says each Bond as "<symbol> <place> to <symbol> <place>: <single, double or triple> bond".
- Back (Solution.03): "← Back to my board" and Escape open the Puzzle page of the same Puzzle. They work as the turned Solution button of the menu ([Menu.02](#main-menu), [Menu.04](#main-menu)). The Board, the status line and the counts are as the Player left them ([Help.01](puzzle.md#help)).
- Next (Solution.04): "Next puzzle →" opens the Puzzle page of the next Puzzle, where it was left ([Page.03](#puzzle-page)).

Example (Solution.01, Solution.02): the solution page of Puzzle 44, Serine.

![The solution page of Serine, the drawing left of the card](screenshots/solution.png)

Example (Solution.01, Solution.03, Page.05, Input.02):

```
Given Puzzle 44, Serine, with a Bond NH₂ 1,1 to CH 2,1
When the Player clicks "Solution"
Then the heading is "The solution of Puzzle 44", the card shows "Puzzle 44 · Difficulty 12", "Serine" and C₃H₇NO₃
And focus is on the heading
When the Player presses Ctrl+Z
Then nothing changes
When the Player presses Escape
Then the Board has only the Bond NH₂ 1,1 to CH 2,1, Undo is enabled, and focus is on the heading "Mystery molecule"
```

Example (Solution.02): Glycine's solution leaves the Slot OH 1,1 to NH₂ 1,2 empty.

```
Given Puzzle 42, Glycine
When the Player shows the solution
Then the drawing is "Solution, 3 by 2", with the Bonds "O 1,1 to C 2,1: single bond",
  "N 1,2 to C 2,2: single bond", "C 2,1 to C 2,2: single bond" and "C 2,1 to O 3,1: double bond"
And it has nothing for O 1,1 to N 1,2, and nothing on it can be reached with Tab
```

Example (Solution.04, Page.04):

```
Given the solution page of Puzzle 27, Acetonitrile, is open
When the Player reloads the page
Then the solution page of Puzzle 27 shows again
When the Player clicks "Next puzzle →"
Then the Puzzle page of Puzzle 28 shows
Given Puzzle 101, Anandamide
When the Player opens its solution page
Then there is no "Next puzzle →"
```

## Puzzle overview

### Collections

- Collections (List.03): The page has the heading "Puzzle overview". Below it is a group with the same name. In the group, each Collection ([Puzzle.11](puzzle.md#puzzle)) has a heading with its name and its range of difficulty, such as "Kitchen and fruit (difficulty 8–32)". The range is from its easiest Puzzle to its hardest ([Puzzle.05](puzzle.md#puzzle)). If they are the same, it is one number, such as "(difficulty 12)". The buttons of the Collection's Puzzles are under its heading. Their list is named by the heading.

Example (List.03):

```
When the Player opens the Puzzle overview
Then the group "Puzzle overview" has the headings, in order:
  Everyday molecules (difficulty 1–24)
  Kitchen and fruit (difficulty 8–32)
  In the lab (difficulty 2–52)
  Building blocks of life (difficulty 7–52)
  Medicine cabinet (difficulty 11–55)
  Sugars (difficulty 11–57)
  Nature's signals (difficulty 11–69)
And under "In the lab (difficulty 2–52)" are the buttons "Puzzle 27" to "Puzzle 41"
```

### Links to Puzzles

- Buttons (List.01): Each Puzzle has a button with its number. The button is a number or a picture ([List.04](#links-to-puzzles)). The buttons are under the headings of their Collections ([List.03](#collections)). If the Puzzle is marked solved ([GlobalProgress.01](storage.md#global-progress)), the button also has ✓. The button is named "Puzzle <n>". If the Puzzle is marked solved, it is named "Puzzle <n>: <name>, solved" instead. The button of the open Puzzle is marked. Clicking a button opens the Puzzle page of its Puzzle.
- Numbers or pictures (List.04): The Puzzle overview shows the Puzzles in one of two ways:
  - Numbers: each button has only the number and ✓. This takes little space.
  - Pictures: each button also has a small drawing of the Puzzle's Board. If the Puzzle is marked solved, the Molecule's name is next to the number.

  If the screen is wider than 820 px, the buttons "Pictures" and "Numbers" are above the Collections, and the Player can switch between them. Pictures show first. The choice lasts until the page is reloaded or closed. Otherwise, the Puzzle overview shows numbers and doesn't have these two buttons.
- Picture (List.05): The picture shows the Board as it is when the Puzzle opens ([Page.03](#puzzle-page)). It has the Atoms, the Grid points, the Bonds and the empty Slots, drawn as on the Board ([Board.01](#board)). Nothing in the picture can be clicked or reached with Tab on its own, and it doesn't pulse. A screen reader doesn't say it, as the button already has a name ([List.01](#links-to-puzzles)).

Example (List.04, List.05): Puzzle 1 is solved, Puzzle 3 is open and Puzzle 5 has one Bond.

![The Puzzles as pictures of their Boards, with 1 solved and 3 marked](screenshots/pictures.png)

Example (List.01, List.04): the same Puzzles as numbers. Puzzle 1 is solved and Puzzle 3 is open.

![The Puzzles under the headings of the Collections, with 1 solved and 3 marked](screenshots/list.png)

Example (List.01, List.02):

```
Given Puzzle 1 is solved
When the Player opens the Puzzle overview
Then it has "Puzzle 1: Ethanol, solved", "Puzzle 2", "Puzzle 3", and the menu shows "Solved 1 of 101"
When the Player clicks "Puzzle 32"
Then the Puzzle page of Puzzle 32 opens
```

Example (List.04, List.05):

```
Given a screen of 1280×800, Puzzle 1 is solved, and Puzzle 5 has a Bond CH₃ 2,1 to C 2,2
When the Player opens the Puzzle overview
Then "Pictures" is chosen
And the picture of Puzzle 1 shows its solution, with "Ethanol" and ✓
And the picture of Puzzle 5 shows that Bond, and no name
When the Player clicks "Numbers"
Then the buttons have only their numbers, and Puzzle 1 also has ✓
```

Example (List.04): a phone has only numbers.

```
Given a screen of 390×844
When the Player opens the Puzzle overview
Then the buttons have only their numbers, and there is no button "Pictures" or "Numbers"
```

## How to play

- Rules (Panel.04): How to play has the heading "How to play" and lists the rules of the game:
  1. "Bonds run straight along a row or column, between atoms with nothing in between. The slots, drawn as dotted lines, show where they can go."
  2. "Click a slot to bond. Click again for a double, then a triple bond; once more removes it. Right-click goes the other way."
  3. "Bonds can't cross."
  4. "Each atom needs exactly its number of bonds, as in the key below. The small atoms beside it are already bonded and count." The key is below this rule ([Panel.05](#valence-key)).
  5. "Under the board are the bonds you use, of the bonds the solution has. You may use more, but then it isn't solved."
  6. "All atoms join into one molecule. There is exactly one solution."

Example (Panel.04, Panel.05):

```
Given Puzzle 5 is open
When the Player clicks "How to play"
Then the heading is "How to play", and the 6 rules show
And the key after the fourth rule has "Carbon: 4 bonds", "Nitrogen: 3 bonds", "Oxygen: 2 bonds" and "Sulfur: 2 bonds"
```

![How to play, with its 6 rules and the key after the fourth](screenshots/how-to-play.png)
