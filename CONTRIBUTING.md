# Contributing

How we work, for people and coding agents. The details of each task are in [`docs/workflow/`](docs/workflow/):

- [Start a project](docs/workflow/start-a-project.md), fill in any placeholders
- [Write a plan](docs/workflow/write-a-plan.md) for a feature or slice of work
- [Implement a step](docs/workflow/implement-a-step.md) of the plan, one at a time
- [Finish a plan](docs/workflow/finish-a-plan.md) when all the steps are done
- [Review](docs/workflow/review.md) any task above or other work

## Working agreement

- **Spec first.** Write the spec first, review the spec, and then implement it
- **Approval tests.** Use approval tests (also known as snapshot tests) to easily translate the spec into executable tests
- **Testing the spec.** The whole spec should be translated into automated tests
- **Small steps.** Work in small increments that are easy to review
- **If the design doesn't hold up, stop.** Fix the spec or the decisions and adjust the plan before continuing
- **Fix forward.** Once a review of one or multiple commits has started, do not rewrite the commits: a fix is a new commit

## Docs

- The specification says what the software does now, does not include history but may include reasons for design decisions
- Decisions record choices that were made, their alternatives, and the cost
- Be brief: leave out what is not needed. Do not pack more into a sentence to make the text shorter

### Style

Write plain English that a high school student can read.

- One idea per sentence. Join two short sentences if they belong together, so the text does not become choppy
- Put important information in its own sentence, never between commas or brackets
- At most one comma per sentence, except in a list of short items. Three or more longer items become bullets
- Use a full stop instead of a semicolon
- Say who does what: "Reset removes the Bonds", not "which removes what was kept"
- Use common words. Use domain terms exactly as the spec defines them
- Be specific: say what happens, so the reader does not have to guess
- Put a condition first, then the result: "If the value is missing, Puzzle 1 opens"

Not: "A solved Puzzle keeps its Bonds, with nothing to undo, so it opens again solved, until it is reset, which removes what was kept."

But: "A solved Puzzle keeps its Bonds and opens again as solved. Solving removes the undo history, so Undo is disabled. Reset removes the saved Bonds."
