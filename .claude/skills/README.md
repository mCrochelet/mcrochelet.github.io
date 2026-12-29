# Where these skills come from

Three public skill packs, copied on 29 December 2026. They are plain folders so that they load in every session on this repo, cloud sessions included.

| Pack | Version | Commit | Licence |
|---|---|---|---|
| [impeccable](https://github.com/pbakaus/impeccable) | 4.13.22 | `627cccb231eb` | Apache 2.0, in `impeccable/` |
| [superpowers](https://github.com/obra/superpowers) | 7.1.0 | `522986dabe61` | MIT, in `LICENSE-superpowers.txt` |
| [agent-skills](https://github.com/addyosmani/agent-skills) | 0.6.21 | `702dac3bb228` | MIT, in `LICENSE-agent-skills.txt` |

## What belongs to which pack

- **impeccable:** `impeccable`, and the five `impeccable-*` agents.
- **superpowers:** `brainstorming`, `diagnosing-superpowers`, `dispatching-parallel-agents`, `executing-plans`, `finishing-a-development-branch`, `receiving-code-review`, `requesting-code-review`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `writing-plans`, `writing-skills`.
- **agent-skills:** `accessibility-engineering`, `api-and-interface-design`, `browser-testing-with-devtools`, `ci-cd-and-automation`, `code-review-and-quality`, `code-simplification`, `constraint-driven-development`, `context-engineering`, `debugging-and-error-recovery`, `deprecation-and-migration`, `documentation-and-adrs`, `doubt-driven-development`, `frontend-ui-engineering`, `git-workflow-and-versioning`, `idea-refine`, `incremental-implementation`, `interview-me`, `observability-and-instrumentation`, `performance-optimization`, `planning-and-task-breakdown`, `security-and-hardening`, `shipping-and-launch`, `source-driven-development`, `spec-driven-development`, `test-driven-development-addy`, `using-agent-skills`. Also the agents `accessibility-auditor`, `code-reviewer`, `security-auditor`, `test-engineer` and `web-performance-auditor`, and the ten commands that start with `/agent-skills:`.

## What was changed

- **impeccable:** nothing.
- **superpowers and agent-skills:** both have a skill called `test-driven-development`. The one from agent-skills is now `test-driven-development-addy`.
- **References:** skills in these two packs now call each other by plain name (`brainstorming`, not `superpowers:brainstorming`). A few file paths point to where the files are in this repo.

## What was left out

The hooks, which run by themselves: a reminder at the start of each session (superpowers) and a design check after each edit (impeccable). `/impeccable hooks on` turns on the design check.

## To update

Copy the new version over the old one and make the same changes again. This repo ignores `.claude/`, so new files need `git add -f`.
