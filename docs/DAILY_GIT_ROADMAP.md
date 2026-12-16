# Everyday Git roadmap

Source review completed 5 December 2026 at `61756141562f1b2c33b33cb68e0d2c7fcd4520bc`.
The table records the baseline before the first delivery slice. See the [feature inventory](FEATURE_STATUS.md)
for current scope, the [user guide](USER_GUIDE.md) for existing controls, and
[Build status](BUILD_STATUS.md) for dated platform and package evidence.

## Recommended delivery order

1. Compare any two revisions with unique commits and file diffs. Git Extensions
   demonstrates this workflow in its [revision browser](https://gitextensions.readthedocs.io/en/latest/browse_repository/).
2. Finish branch upstream and worktree visibility, then add stash-and-switch
   and reviewed integration-branch updates. See [GitKraken worktrees](https://help.gitkraken.com/gitkraken-desktop/worktrees/).
3. Add a three-way text conflict editor with operation-specific side labels.
4. Add revert and reflog recovery, then guarded amend, undo, and interactive
   rebase. See [GitHub Desktop commit actions](https://docs.github.com/en/desktop/managing-commits)
   and [Fork reflog and bisect](https://git-fork.com/).
5. Help users triage repository groups by conflicts, divergence, failed actions,
   missing upstreams, and stale status. Follow with line staging, explicit tag
   publication, reviewed branch cleanup, and guided bisect.

## What the review found

| Workflow | Current source | Main gap |
| --- | --- | --- |
| Refresh | The repository view starts status, changes, refs, remotes and history/search concurrently, awaits them together, and clears the diff while waiting. A generation check guards publication. The toolbar's icon is disabled and its accessible label changes during refresh. | Visible progress with existing content retained where safe. A single slow or failed request currently delays or prevents publishing the other results. These are source findings and potential contributors to perceived latency. No timings were taken. |
| Switch branches | Reviewed local switching and remote tracking checkout require clean state. Stash already supports optional untracked inclusion and apply-and-keep. | A discoverable branch picker and a guided choice for dirty worktrees, including an explicit discard flow. |
| Return to main | Fetch, clean fast-forward-only pull, merge and guided linear rebase are separate operations. | A workflow that switches to the chosen integration branch and explains how its local and upstream tips relate before updating. |
| Remote branches and tags | History shows local/remote branches and tags, with ref scopes. Remote tracking checkout starts from a fetched remote ref. | A dedicated ref browser with per-remote freshness, tag lifecycle actions and reviewed pruning. |
| Cherry-pick | History commit details offer a reviewed single non-merge pick with conflict continuation, abort and an empty-result skip. Details can be hidden. | Make the existing action easier to find. Extend to reviewed sequences once sequencer recovery is ready. |
| Learn Git from Activity | The repository drawer shows operation state, timestamps and available diagnostic output. The Rust runner builds Git invocations, and a ref transaction also uses its command builder directly. | Show the Git steps actually attempted and explain what each does, including multi-command workflows. |

Source entry points include [RepositoryView](../src/features/repository/RepositoryView.tsx),
[ActivityDrawer](../src/features/repository/ActivityDrawer.tsx),
[Git actions](../src-tauri/src/git/actions.rs), and the
[runner](../src-tauri/src/git/runner.rs).

## 1. Make refresh and Git activity visible

The first slice adds local refresh progress, retained data where available,
independent read publication and retry, a shared status and changes snapshot,
and redacted Activity command steps for local switch, fetch and fast-forward
pull. Further command coverage, shell-specific teaching commands, and the
desktop performance measurements below are open.

- Show a visible **Refreshing repository…** status for manual, focus and post-operation refresh. Distinguish local refresh, network fetch and the subsequent reload. Use indeterminate progress for work without a known total. Announce meaningful state changes without moving focus. Keep the last usable data visible with a stale indicator and disable actions that depend on stale inputs.
- Measure status, changes, refs, remotes, history/search, diff and renderer publication separately. Publish independently useful results as they arrive while keeping related status and changes coherent for mutation. Coalesce redundant triggers, retain generation guards across repository/scope changes, and scope retry to the failed read where possible. Check for duplicate Git work before adding caches. Reuse the progressive group refresh patterns where they fit.
- Extend Activity with ordered command steps grouped under the initiating action and repository. Capture structured, sanitized arguments at process execution boundaries, including ref transactions. Record spawn failures, elapsed time, exit status and stopped/uncertain outcomes. Show app-only steps and explain commands that depend on stdin or internal state. Put read/preflight steps behind expansion so routine refresh stays readable.
- Offer an explanation and a copyable command where it can safely stand alone. Label teaching equivalents separately from recorded invocations, preserve shell-specific quoting, and identify destructive commands before copying. Redact before data enters renderer payloads or retained logs. Cover credential-bearing URLs, sensitive config values, commit/tag messages and stdin. Keep history bounded and session-only initially.

Acceptance: inject a slow history read and observe status and changes becoming usable, with visible feedback and an accessible retry on failure. Exercise repository navigation, focus bursts, and a mutation followed by refresh. Record warm/cold timings on documented small and large fixtures on Windows and macOS against the existing [performance targets](PRODUCT.md#interaction-and-performance). Verify step order, redaction and copy behavior with spaces, Unicode, and shell metacharacters in PowerShell and a POSIX shell.

## 2. Switch branches and update the integration branch after a PR

The **Find branches…** toolbar action opens and filters the local and fetched
remote selectors. Switch and tracking checkout reuse their existing reviews.
Selecting a local branch shows its upstream and linked-worktree occupancy.
An occupied branch offers **Open worktree** when Git View can open the path.
**Stash and switch** is implemented for another existing local branch, with
explicit inclusion of untracked files when present and separate stash restore.
The first integration-update slice remembers an existing local branch and
guides users through separate switch and fetch/update reviews. Automatic
default-branch suggestions and guided creation of a missing local branch
remain open.

- Bring local and fetched remote refs into a searchable picker accessible from Changes and History. Show the current branch, each candidate's upstream and linked-worktree occupancy. Surface the existing tracking checkout and preserve its explicit destination preview.
- For a dirty tree, offer **Stash and switch** first. Identify the stash and target, explain which changes will be saved, and make restoration a separate action. If the switch fails, show where the user is and keep the stash accessible. Add reviewed **Discard tracked changes and switch** as a separate slice for hard switching. Show affected staged and unstaged paths, recheck the target and changed files immediately before execution, and block untracked collisions. Leave ignored and untracked files outside the discard scope. Explain that discarded edits may be unrecoverable and report the actual state after a partial failure.
- Add **Switch to and update integration branch** with a per-repository choice such as `main`, `master` or `develop`. Suggest the configured default branch when known and show the selected local branch and upstream explicitly. If the local branch is missing, offer reviewed tracking checkout. Fetch the chosen upstream, then show the fresh relationship: equal, behind, ahead, diverged, or unknown. A behind-only branch can fast-forward regardless of how the host integrated the PR. An ahead-only branch retains its commits. A missing upstream, insufficient shallow history or failed fetch gets an explanation and recovery path.
- On divergence, offer an explicit preview of merge or eligible guided rebase onto the fetched upstream. Show local-only commits, merge base, and the effect of rewritten commit IDs. Block unsupported rebase shapes and use the existing conflict recovery controls. Never infer that a squash or rebase merge on the host makes the old topic branch safe to delete. Show the actual final branch/tip on every exit and keep push and cleanup as separate actions.

Acceptance: cover clean/dirty switching, untracked collisions, target movement and occupied worktrees. Use disposable remotes to model fast-forward, merge, squash and rebase PR integration plus locally diverged main. Confirm plans invalidate on ref movement and conflict, abort, or fetch failure leave the current branch and available recovery steps clear.

## 3. Manage remote branches and tags

- Extend the ref picker into a browser grouped by local branches, remote and tags. Show exact tip, tracking relationship and last fetch result. Explain that remote-tracking refs reflect local fetch history. Preview fetch-and-prune per remote, list affected tracking refs, and keep tag pruning out of the first slice.
- Add lightweight and annotated tag creation from a selected commit or HEAD, with exact target and name validation. Display annotation, tag object and resolved target where applicable. Add explicit push of one reviewed tag to one remote and reviewed local deletion. Treat remote tag and branch deletion as follow-up actions with destination-specific review. Prevent accidental replacement of an existing tag.
- Follow with upstream set/change and branch rename/delete, showing unmerged commits and linked-worktree occupancy. Keep force deletion and bulk ref changes deferred until their own recovery design is reviewed.

Acceptance: use two remotes with same-named branches, stale tracking refs, annotated/lightweight tags, existing local and remote tag names, and refs changed externally after preview. Check actual local and remote refs after each operation.

## 4. Extend cherry-pick and conflict resolution

- Add **Cherry-pick commit** to the History row action menu with the checked-out destination named in the review. Retain commit-detail access and explain unavailable cases inline.
- Add explicit ordered picks of ordinary commits and review the exact sequence. Show the current commit and remaining queue, with Continue, reviewed Skip and Abort available when Git supports them. Recover the sequencer state after reopening Git View or if the operation was started externally.
- Add reviewed single-commit **Revert** for an ordinary commit, including conflict recovery. Then add a three-way conflict view shared by merge, rebase, cherry-pick and revert. Label base and both sides using operation-specific context, preview the proposed resolution, and separate writing a file from confirming the operation. Defer merge-commit cherry-pick/revert until users can review the selected mainline parent.

Acceptance: verify applied order and resulting trees, conflicts halfway through a sequence, duplicate/empty picks, abort after resolution edits, externally started operations and reopen/resume. Exercise the complete workflow with keyboard navigation and verify the side labels for both merge and rebase.

## Delivery gates

Start with repository refresh visibility, timing and failure isolation. Deliver command steps first for switch, fetch and fast-forward update so each later workflow can ship with examples in Activity. Keep group strategy changes, forced push, hard reset of branch history and hosting-provider integration outside this roadmap. For each implemented slice, run targeted renderer and disposable-repository tests, verify desktop behavior at the tested revision, and update the guide, feature inventory and Build status with actual results.
