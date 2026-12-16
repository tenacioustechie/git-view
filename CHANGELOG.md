# Changelog

## Unreleased

- Remember an integration branch per checkout and review its update after
  switching to it.

- **Stash and switch** saves reviewed working changes before switching to an
  existing local branch. Restore the entry separately from Stashes.

- The branch picker shows upstream and linked-worktree details for local
  branches and can open an existing checkout.

- Compare two branches, tags, or commits in History. Inspect unique commits and
  changed files tip to tip or from their common ancestor.

## 0.4.0 — 2026-12-07

- Repository refresh shows progress and keeps previous data available while
  status and changes, refs, remotes, and history load independently. Failed
  reads can be retried individually.
- Repository Activity shows redacted Git command details, elapsed time, and
  outcomes for local branch switches, fetches, and fast-forward-only pulls.
- **Branch actions → Find branches…** filters local and fetched remote branch
  candidates by name, full ref, or remote before the existing action review.
