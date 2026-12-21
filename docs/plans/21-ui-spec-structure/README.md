# Plan 21: Organize the UI spec by pages and components

Status: Draft. Would live in `docs/plans/21-ui-spec-structure/README.md`.

## Scope

- Reorganize `docs/spec/ui.md` by pages and UI components, and tidy its text.
- No change in behaviour, code, theme or screenshots. The spec describes the same UI as now.
- Rule IDs stay as they are. No rule is added or removed.
- Out of scope: any change to the UI, such as the new design.
- Structure and wording are changed in separate stages and never in the same commit.

## Stage 1: Structure (text moves, wording stays)

1. List the pages and components in an outline, and review it before moving text. A first guess: pages are Play and Solution. Components are Header, Board, Status box, Panel and Puzzles list on Play, and Drawing and Card on Solution.
2. Give each component a section with the same parts: what it shows, states, interaction, names and examples. Put the section under its page.
3. Move each rule under its component. Input.03 (the actions) goes with the Panel. Messages go with the Status box. Move the panel order out of Page.01 into the Panel.
4. Put the Layout rules and the 820 px breakpoint in one place. Both pages point to it.
5. Move "Solved k of N" (List.02) into the Header.
6. Remove the repeated headings, such as `## Board` with `### Board` under it.
7. Put the rules in ID order inside each component, or note that IDs are stable and not ordered.
8. Add an intro that maps the pages and components.
9. After each step check that every rule ID and every example appears exactly once, and that links from other docs and tests still work.

## Stage 2: Wording (structure stays)

10. Split the dense rules into short ones: Board.01, Board.04 and Panel.01. Obey the style guide. The meaning stays the same.
11. Add one table of Elements with colour and valence. Link it from Board.01 and Panel.05.
12. Collect the screen-reader names in one "Names" part per page. The rules stay where they are and point to it.
13. Add a keyboard table: key, play page, solution page. It shows that Ctrl+Z does nothing on the solution page.

## Checks

- Each step is its own commit. `npm run check` passes with no screenshot change.
- Review the plan with the review skill. Fix in new commits.
- Review after Stage 1 and after Stage 2. Stage 2 starts after the Stage 1 review.
