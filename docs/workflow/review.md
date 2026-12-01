# Review

Review a plan, a step's commits or the decisions. Do this as someone who didn't write them. Report findings and don't fix anything. Review commits, never uncommitted changes.

## Checks

- **Plan:**
  - It covers a backlog item.
  - Its rule ids exist in the spec and don't conflict.
  - The design fits the code and the decisions.
  - Every rule id has a step.
  - Each step is small enough to review. It is split into tests and implementation, unless it has no rule ids.
- **Step:**
  - The [checks](implement-a-step.md#checks) pass.
  - The new tests fail at the tests commit. Check that commit out in a separate `git worktree`.
  - The code does what the spec says and no more.
  - The code follows the plan's Design and changes only the interfaces that the step names.
  - A choice that isn't obvious has a decision.
- **Decisions:**
  - Each decision keeps the why, the cost and the alternatives.
  - Each decision says why, not what. The what is in the spec.
  - Each decision still matches the code and the spec.
  - A choice that isn't obvious isn't missing a decision.

## Report

The report is a file in the plan's folder: `review-plan.md`, `review-step-<N>.md` or `review-decisions.md`. Later rounds get `-2`, `-3` and so on. A review with no plan goes in its own `docs/plans/NN-review-<slug>/README.md`. The report has:

- A title and the commits reviewed.
- **Findings**, with the most severe first. Each is tagged **must fix**, **should fix** or **note**. Each has a `file:line` and says what is wrong. "No findings" is fine.

A reviewer that can't write files returns the report. Whoever ran the review then writes it and commits it before any fix. Findings aren't edited after that.

Whoever fixes the findings adds an **Outcome** with one line per finding. The line says that the finding is fixed (with the commit) or kept (and why). A must-fix is never just kept. If code changed, review again.
