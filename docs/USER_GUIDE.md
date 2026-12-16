# Git View user guide

Revision comparison coverage reviewed 11 December 2026 on the working tree
based on `fcfcff9`.

Refresh, Activity, and branch picker coverage reviewed 5 December 2026 against
the working tree based on `6175614`. Ref navigation and cherry-pick coverage
was reviewed against `6175614`.

Reviewed 12 November 2026 for group **Pull mode** (branch
`feature/group-pull-modes`, based on `8db9823`), repository **Pull** modes
(rebase, merge, fast-forward only) on branch `feature/pull-modes` (based on
`02b6ef1`), and for
the app-bar **Updates** menu (update availability check) on branch
`feature/update-check` (based on `1008d83`); previously reviewed 7 November 2026 for pull with untracked-only changes on branch
`fix/pull-with-untracked-files` (based on `40fb5d3`); previously reviewed 22 October 2026 for version 0.2.0 and the selected-commit local tag
workflow on source baseline `33a937f`, including the automatic packaging and
draft-release workflow, configured-upstream group push based on progressive-status
commit `2edd67c`, and group branch switching at `8c8c3e4`.
The latest collected native packages
remain rebase checkpoint `d9af4e6` on macOS arm64 and Windows 11 x64; they do not
include this workspace redesign. See [Build status](BUILD_STATUS.md) for exact
evidence and checksums.
This guide describes implemented behavior. See [Feature status](FEATURE_STATUS.md)
for the remaining roadmap and [Build status](BUILD_STATUS.md) for tested versions,
packages, and platform limitations.

## Contents

- [Start the app](#start-the-app)
- [Check for Git View updates](#check-for-git-view-updates)
- [Open a repository](#open-a-repository)
- [Create a group with folder discovery](#create-a-group-with-folder-discovery)
- [Create and edit project files](#create-and-edit-project-files)
- [Check and update a group](#check-and-update-a-group)
- [Browse and search history](#browse-and-search-history)
- [Compare revisions](#compare-revisions)
- [Inspect file history](#inspect-file-history)
- [Inspect line attribution with Blame](#inspect-line-attribution-with-blame)
- [View and panel preferences](#view-and-panel-preferences)
- [Inspect repository activity](#inspect-repository-activity)
- [Stage files and commit](#stage-files-and-commit)
- [Fetch, pull, and push](#fetch-pull-and-push)
- [Create a tag on a selected commit](#create-a-tag-on-a-selected-commit)
- [Create and switch branches](#create-and-switch-branches)
- [Cherry-pick a commit](#cherry-pick-a-commit)
- [Rebase a branch](#rebase-a-branch)
- [Save and restore work with stashes](#save-and-restore-work-with-stashes)
- [Merge a branch](#merge-a-branch)
- [Squash merge a branch](#squash-merge-a-branch)
- [Combine existing commits and recover](#combine-existing-commits-and-recover)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Troubleshooting and current limits](#troubleshooting-and-current-limits)

## Start the app

Git View works with existing local Git repositories. Install Git and configure
your usual Git identity, credentials, hooks, and signing outside the app. Git View
uses those settings; it has no separate hosting-account login or clone screen.

The current local packages are a macOS arm64 app archive and a Windows x64
installer. Find their paths and checksums in [Build status](BUILD_STATUS.md).
Extract the macOS archive and open **Git View.app**, or run the Windows installer
and launch the installed app. These packages are unsigned; macOS notarization is
also outstanding. Linux and Intel Mac execution have not been verified.

To build or install from this repository, follow the
[Build and installation guide](BUILD_GUIDE.md). For a development session, run
from the checkout:

```sh
pnpm install --frozen-lockfile
pnpm tauri dev
```

The build guide contains the full source checks, platform package commands,
output paths, installation steps, and current GitHub Actions behavior. The local
launcher uses a release executable when available, otherwise a debug executable:

```sh
scripts/macos-build.sh --skip-deps --open
scripts/macos-build.sh --check --install --open
```

The first command rebuilds and opens the macOS app from the checkout. The second
runs the full checks, replaces `/Applications/Git View.app`, and opens the
installed copy. Quit Git View before replacing the installed application.

After building, the local launcher accepts repository and group arguments:

```sh
scripts/git-view .
scripts/git-view repo ~/code/api
scripts/git-view group ./work.git-view.json
scripts/git-view group --scan ~/code --depth 3
```

On Windows, use `scripts\git-view.cmd` in place of `scripts/git-view`, for example:

```powershell
.\scripts\windows-build.ps1 -SkipDeps -Launch
.\scripts\windows-build.ps1 -Check -Install -Launch
```

The first command rebuilds and opens the Windows executable from the checkout.
The second runs the full checks, installs to `%LOCALAPPDATA%\Git View`, and opens
the installed copy. Quit Git View before building or replacing it.

After building, use the launcher with repository and group arguments:

```powershell
.\scripts\git-view.cmd repo C:\codeme\api
.\scripts\git-view.cmd group C:\codeme\work.git-view.json
.\scripts\git-view.cmd group --scan C:\codeme --depth 3
```

The wrappers are local to this checkout and are not installed on PATH. To launch
from another directory, use the wrapper's full path; relative arguments resolve
against your terminal's current directory. Rebuild after source changes to avoid
launching an older release executable.

## Check for Git View updates

**Updates** in the top app bar, beside **Shortcuts**, tells you when a newer
Git View release is published. It does not download or install anything:
**Update Git View…** opens the release page in your browser, where you
download and install the package for your system as you did originally.

- **Automatic checks** are on by default. About five seconds after the app starts,
  and once a day while it stays open, Git View asks GitHub for the latest
  published release of `tenacioustechie/git-view`. The request carries only a
  `Git-View/<version>` user agent; no repository, project, or path information is
  sent. Draft and pre-release versions are ignored.
- When a newer version exists, the menu button changes to **Update available**
  with a dot. Open it to see the new and current versions, the release name and
  date, and the **Release notes**.
- **Update Git View…** opens the release page. Quit Git View before running the
  new installer or replacing **Git View.app**.
- **Skip this version** removes the highlight for that version only. The update
  stays visible in the menu, and **Stop skipping** restores the highlight. A
  later version is highlighted again.
- **Check for updates** checks immediately, even when automatic checks are off.
  The menu then says whether you are up to date and when it checked, or why the
  check failed.
- Clear **Check automatically** to stop all scheduled checks. Git View then
  contacts GitHub only when you choose **Check for updates**.

The automatic-check setting and skipped version are saved in the app webview's
local storage. Failed automatic checks are shown only inside the menu and retried
at the next scheduled check. The in-app updater that installs and restarts for
you is planned separately; see [Feature status](FEATURE_STATUS.md).

## Open a repository

Choose **Workspace → Open repository** and select a repository folder or a folder inside it.
The app finds the containing worktree. Existing linked worktrees can also be
opened. Opening reads local state; it does not fetch or pull.

The compact **Workspace** menu also contains **Open project** for a saved JSON
project and **Discover repositories**. When visiting a project member, **Back to
the project name** at the top right returns to its dashboard. The **Git View**
link retains its welcome/dashboard behavior.

The **Recent** dropdown beside Workspace lists the 20 most recently opened
repositories and projects, newest first. Each entry shows its name, kind, and
path (hover for the full path). Choose an entry to reopen it without a picker.
Successful GUI and CLI opens, newly created projects, project **Save as**, and
repositories opened from a project dashboard are remembered. Opening the same
kind/path again moves it to the top; background refreshes do not reorder the list.
Discovery folders are not listed until a project is saved and opened.

Recent items are saved locally in the app webview's storage and survive ordinary
app restarts. Development-browser and packaged-app lists are separate. No file
contents, Git credentials, or snapshots are stored in this list, and it is not
synced. **Clear recent** forgets only the list; it does not delete files or close
the current workspace. A failed reopen leaves the current view and list intact;
use **Workspace** to find an item that has moved. Unavailable storage is reported
in Recent, and the app remains usable with a session-only list. If saving or
clearing fails, older saved entries may return after restarting.

The repository toolbar shows its short name (hover for the full path), working
state and last-known upstream counts, and a button showing the current branch.
Hover a truncated branch name for the full name. That **Branch actions** menu
opens the existing switch/create/remote checkout/merge/rebase forms in History;
opening a form does not change Git state. History branch rows still only filter
history. The circular-arrow **Refresh** button refreshes local state; it does
not fetch. **Fetch**, **Pull**, and **Push** remain separate reviewed operations.

**Refreshing repository…** appears during local refresh, including after an
operation and when returning focus to Git View. The view keeps previous data
visible where available and disables actions that depend on reads still in
progress. Status and changed files update together, independently of history,
refs, and remotes. If a read fails, use its **Retry** button to reload just
that section, or choose **Refresh** to reload all repository data. **Fetching
remote…** shows while a fetch operation runs.

**Stashes** is next to Changes and History. **More (…) → Combine commits…** opens
the history rewrite workflow; **More → Find in history…** opens and focuses
history search. The toolbar stays on one row at the minimum supported width.

Menus close on outside click, focus moving outside, or **Escape**. Escape returns
focus to the menu button. Use **Enter**, **Space**, or **↓** on a menu button to
open at its first available control, or **↑** to open at its last. Use
**Tab/Shift+Tab** to move among controls, and **↑/↓** or **Home/End** to
move among command buttons. Push text fields retain normal text-editing keys
and keep their values when the menu closes. These are in-app menus, not native
operating-system menu-bar commands.

**Shortcuts** in the top app bar opens a keyboard reference with macOS or
Windows/Linux key labels. Its scrollable panel receives keyboard focus; use
Page Up/Down to scroll, Escape to close and return focus, or Tab to continue to
the next control. Repository **More → Find in history…** and **More → Refresh
repository** show their shortcut hints. Refresh repository is the same local
read as the circular-arrow Refresh button, not a fetch or pull.

The CLI accepts the following arguments after the launcher or executable:

| Arguments | Result |
| --- | --- |
| No arguments | Open the repository containing the current directory, or show welcome if there is none |
| `<path>` or `repo <path>` | Open the repository containing that path |
| `repo` | Open the repository containing the current directory |
| `group <project-file>` | Open a saved JSON project |
| `group --scan <folder> [--depth <n>]` | Open the discovery screen; choose **Scan repositories** to scan |
| `--help` / `--version` | Print information without opening the GUI |

Quote paths containing spaces. Use `repo ./group` for a repository whose name
could be mistaken for a subcommand. A second launch focuses the existing primary
window; navigation waits while an action confirmation or native dialog is open.

## Create a group with folder discovery

A **project** is a saved JSON file describing a **group** of repositories.

1. Choose **Workspace → Discover repositories** and select the folder
   containing your checkouts.
2. Set **Search depth**. The default is 3; 0 checks only the root folder, and the
   maximum is 10. Choose **Scan repositories**.
3. Review the paths and any scan warnings. Check the repositories to include, or
   use the header checkbox to select all available results. New results start
   unchecked.
4. Enter a **Project name**, choose **Save selected as project (N)**, and choose
   a JSON filename such as `work.git-view.json`.
5. The saved project opens as a dashboard. Click a repository's name to open it;
   use **Back to …** to return to the group.

Discovery recognizes `.git` directories and linked-worktree `.git` files. It
stops descending once it finds a repository, skips symlinks and common build or
dependency folders, and reports inaccessible folders. A scan can return partial
results when a time or size limit is reached; scan a smaller root if needed.
Nested repositories beneath a discovered repository need to be added explicitly.

**Rescan** retains selections still present and leaves newly found repositories
unchecked. **Cancel discovery** leaves saved membership unchanged. Scanning and
checking boxes do not save a project by themselves.

To add discovered repositories to an existing project, use **Discover repositories**
in that project's dashboard header, then **Add selected to draft (N)** and
**Save project**. The Workspace menu's discovery action creates a new project.
Repositories already in the project or discovery draft are marked and excluded
from additions.

## Create and edit project files

For an empty project, enter **New project name** on the welcome screen and choose
**Create project**, then a save location. If a repository is open without a
project, clicking **Git View** returns to welcome. If a project is already open,
that link returns to its dashboard; use discovery to create another populated
project, or launch without arguments from outside a repository to show welcome.

On a project dashboard:

- **Add repositories** opens a folder picker and adds entries to an editing draft.
- **Edit project** lets you change the project name and repository labels.
- **Locate** replaces a missing or moved entry's path.
- **Remove** removes membership only; repository files remain on disk.
- **Save project** writes the draft. **Save as** writes a separate project and
  adjusts relative paths for the new location. **Cancel editing** discards the draft.

Entries keep their order. You can also edit the JSON directly:

```json
{
  "version": 1,
  "name": "Work",
  "repositories": [
    { "path": "./api", "label": "API" },
    { "path": "./web", "label": "Web" },
    { "path": "../shared-library" }
  ]
}
```

Paths are relative to the project file's directory. Environment variables and
`~` are not expanded inside JSON. Use forward slashes for portable relative paths;
absolute paths are machine-specific. Missing repositories stay visible with an
explanation. See [Project files](PROJECT_FILES.md) for the schema and limits.

If the file changes externally while you are editing, Git View refuses to
overwrite it. **Reload project** loads the disk version and discards the current
draft; use **Save edits as** first if you want to keep those edits separately.
A malformed external edit leaves the last valid dashboard visible and blocks
new batches until the project is repaired/reloaded or the edits are saved separately.

## Check and update a group

Rows show the branch, working state, last known upstream counts, freshness, and
last operation result. **Clean** describes local files and index state; a clean
repository may still be ahead of or behind its upstream. Unknown or unavailable
repositories are not reported as clean. Ahead/behind counts can be stale until
you fetch.

Opening a saved project through Workspace, Recent or the CLI shows its ordered
rows after reading the project file. Status arrives progressively;
**Checking status · N of M repositories** and its progress bar include unavailable
results as checked rows. Unchecked repositories say **Waiting for status**, not
Clean or Unavailable. Refresh keeps existing row values while each pending row
is marked **Checking · last known status**. At most four repository status reads
run concurrently across project scans; no fetch is performed.

You can search, select rows and open available repositories while scanning.
Rows keep their project-file order and selection; filters use the currently
displayed values, so matching rows can change as fresh status arrives. Selected
members hidden by a filter stay selected. Fetch, Pull, Push and Switch batch previews
(including retries and confirmation) wait until the scan finishes, so incomplete
filter results cannot silently become a batch scope.

**Stop status scan** stops this status scan, retaining completed results and
last-known values. Unchecked rows remain explicitly marked; **Refresh** or
**⌘R/Ctrl+R** starts a new check. A stopped/interrupted scan does not restart on
the automatic timer or window focus. Stopping status does not cancel a batch,
undo Git operations or edit the project file. Use **Cancel batch** for batch work.
Older scan results cannot replace a newer scan or reloaded project.

An active scan can finish while you inspect a repository or another workspace;
automatic new sweeps pause when the dashboard/document is hidden. The visible
dashboard otherwise refreshes every ten seconds and on window focus. Creating
or saving project membership still waits for its status scan before returning;
the new progressive controls cover saved-project opening, reload and refresh.

Use **Search** for a name/path, **Branch** for an exact current branch, and
**Working state** for dirty, behind, or attention-needed repositories. A branch
filter does not switch branches. **Clear filters** shows all members.
Press **⌘F** on macOS or **Ctrl+F** elsewhere to focus and select the name/path
Search text. **Escape** in that field clears only its text, keeping the Branch
and Working state filters. **⌘R/Ctrl+R** refreshes local project status; it never
starts Fetch/Pull. These shortcuts do not target a project hidden behind an open
repository or discovery screen.

| Action | Scope |
| --- | --- |
| **Pull mode** | **Rebase** (default), **Merge** or **Fast-forward only** for group pulls; shared with the repository **Pull** button |
| **Pull all (N)** / **Fetch all (N)** | All rows matching the current filters |
| **Pull selected (N)** / **Fetch selected (N)** | All checked rows, including checked rows hidden by filters |
| Header checkbox | Select or deselect all currently matching rows |

1. For a pull, check **Pull mode**. Then choose the appropriate fetch or pull
   action.
2. Review the fixed candidate list, destinations, and skip reasons. A pull
   preview fetches every eligible repository first, so it can take a few
   seconds per repository. Each eligible row then shows its plan, for example
   *Fast-forward to origin/main…* or *Rebase 2 local commit(s) onto origin/main…*.
3. Choose **Run N eligible**. Each repository is checked again before execution
   and integrates exactly the upstream commit shown in the preview.
4. Read **Batch activity** for each result. One failure does not stop other members.

Group pull follows the same rules as [repository pull](#pull-a-repository):

- A repository that is only behind fast-forwards in every mode.
- When a repository has both local and upstream commits, **Rebase** replays the
  local commits onto the upstream and **Merge** creates a merge commit.
  **Fast-forward only** skips that repository in the preview with the reason.
- A repository that already includes its upstream is skipped as *Nothing to pull*.
- Repositories with staged, modified or conflicted files, a dirty submodule, a
  missing upstream or an operation in progress are skipped. Untracked and ignored
  files are kept; a repository is skipped if one sits at a path the pull would write.

**Conflicts in a group pull.** A group pull never leaves a repository in the
middle of a rebase or merge. If one stops on conflicts (or on a rebased commit
that became empty), Git View aborts it immediately. It checks that the branch is
back at its original commit, and shows the repository as **needs attention**. The
details name the upstream and the number of conflicted files. Nothing in that
repository changes, and the backup from the attempted rebase is kept. The other
repositories still complete. Open that repository and use its **Pull** button to
resolve the conflicts with full guidance. If the automatic abort cannot be
confirmed, the result is marked *outcome uncertain*. Open the repository, then
continue or abort the operation there.

To retry, select failed, skipped, or canceled entries in **Batch activity** and
choose **Preview retry (N)** after the batch finishes. Fix the reported cause
first. **Cancel batch** stops queued work and requests cancellation of running
work; completed changes remain. An uncertain outcome requires a refresh and
inspection before retrying.

Visible group status refreshes on focus and approximately every ten seconds;
**Refresh** is also available. Filters and selection survive opening a member
and returning. These group filters and selections are not persisted across app restarts.

### Switch a group's branch

1. Save or cancel any project edits, then expand **Switch group branch**.
2. Enter **Target local branch**, for example `main` or `team/topic`. Use the
   branch name, not `refs/heads/…` or a revision expression. The same existing
   local branch name is used in every repository; target commits may differ.
3. Choose **Preview switch all (N)** for the current matching rows (including
   the exact current-branch filter), or **Preview switch selected (N)** for all
   checked members, including those hidden by filters.
4. Review each source and target commit and the skip reasons. Dirty (including
   untracked), unavailable, missing-target, detached/unborn, busy, already-on-target
   repositories, symbolic branch targets and targets occupied by another worktree
   are skipped. The candidate list and target are fixed: editing filters or the
   input afterward does not alter this preview. Close it and preview again to
   change the operation. Plans expire after five minutes.
5. Choose **Switch N eligible to branch-name**. Read each result in **Batch activity**.
   State, project revision and target refs are rechecked before execution.

This updates eligible repositories independently, with at most three jobs running
at once. It does not fetch, pull, create branches, automatically stash, discard
changes, or recursively update submodules. Ignored files are not overwritten;
an ignored-file collision can fail at execution. Hooks run normally and can fail
after HEAD or working files have already changed. Refresh and inspect any failed
or uncertain member before retrying; successful members are **not rolled back**.
Duplicate project entries for the same repository share one execution and result.
**Cancel batch** cannot undo completed switches. After completion, select entries
and choose **Preview retry (N)** for a fresh review using the original target,
not the current input. Batch activity survives navigation during this app session,
not an app restart. Per-repository targets and remote-branch creation are outside
this group-switch workflow.

### Push a group's configured upstreams

1. Save or cancel project edits, wait for status to finish, then expand
   **Push group upstreams**. This action publishes committed history.
2. Choose **Preview push all (N)** for the currently matching rows, or
   **Preview push selected (N)** for checked members, including hidden selections.
3. Review every source branch/full commit ID, named remote and full destination
   branch ref. Different repositories can use different upstream branch names.
   Missing/unavailable upstreams, detached/unborn branches, in-progress Git
   operations, busy or unavailable repositories, multiple upstream definitions,
   mirror/multi-URL/unsupported push-refspec configurations, and a push-remote
   override different from the upstream remote are skipped with explanations.
4. Choose **Push N eligible upstreams**. The reviewed member list and destinations
   stay fixed even if you change filters. Each execution rechecks local state and
   Git configuration, and sends the exact reviewed commit—not a later branch tip.
5. Inspect **Batch activity**. Every member retains its outcome, and eligible
   members retain the reviewed source and destination. One rejection does not
   roll back another repository's successful push.

This uses each named upstream remote's configured effective push URL, which can
differ from its fetch URL. The preview performs local checks only: it does not
fetch or contact the remote. Git checks remote state at execution, rejects
non-fast-forward updates, and may create the configured destination branch if it
was deleted remotely. Normal hooks, signing and credentials still apply.
Dirty local files are allowed; only committed content is published. No force,
tag/submodule push, automatic fetch, upstream setup/change, or editable per-member
destination is included. Use the single-repository Push form for other workflows.

**Cancel batch** stops queued pushes; already-running Git pushes are allowed to
finish and may succeed after cancellation. It cannot undo a remote update.
A push error is conservatively marked uncertain: inspect the remote before
retrying. After the batch finishes, select failed/skipped/canceled members and
choose **Preview retry (N)**. This resolves their *current* upstreams and commits
into a fresh preview; review changed destinations before confirming. It never
silently replays the old plan or retries successful members.

## Browse and search history

Repositories open in **Changes** by default (or **History** if chosen under **View**), with changed files on the left and a dedicated
diff preview on the right. Choose **History** below the repository toolbar to
show history scope controls, the graph/list, commit details, and branch actions.
The **Changes** count is the number of distinct changed files, including conflicts.
Stashes and **More → Combine commits…** open within the History layout; their Close controls
return to Changes. Operation/conflict guidance remains above either workspace.

Choose **All branches and tags**, a local branch, a remote branch, or a tag to
set the history scope. Selecting a scope does not check out that branch.

At window widths of 1,000 pixels or less, the branch/scope sidebar starts
collapsed to leave room for history and the inspector. Above history search,
the **History scope and branches** button shows the current scope (initially
**All branches and tags**). Open it to show the scrollable navigation panel.
Selecting a scope closes the panel; **Close history scope (×)**, **Escape**, an
outside click, or moving focus outside also closes it. Close/Escape returns
keyboard focus to the scope button. Confirmation dialogs handle their own keys.
The toolbar's **Branch actions** menu opens and focuses the requested form
directly, including when this sidebar is collapsed.

Closing the panel or resizing does not discard branch-form inputs, change the
current branch, or rewrite preferred widths. Widening the window restores the
inline sidebar and its resize divider. If resizing hides the focused navigation
control, focus moves to its visible counterpart. The compact panel's open/closed
state is session-only; it is not another saved View preference.

Select a commit to see its message and changed files. Expand **Commit information**
for its full ID and author/committer identities and dates. **Hide details** gives
the file/diff area more space; **Show details** restores the message, information,
and cherry-pick controls. This toggle is saved for all repositories on this device,
and is also available as **View → Show commit details**.
The parent comparison remains visible even with details hidden.
The selected history row stays highlighted with an accent edge while its
details are open. Select **Changes**, or **Working changes** above the history
list, to return to the Changes workspace. Select a historical file to show its
diff in the preferred layout. For a merge commit, use
**Compare with parent** to select the comparison; a root commit is compared with
an empty tree. Binary or truncated previews are explicitly labeled. Use **Load
older commits** for another page.

Arrow/Home/End navigation from a commit row moves keyboard focus to the stable
history viewport, so virtualized rows scrolling away do not strand focus.
The selected commit ID/subject is exposed as a polite accessibility status.
These navigation keys do not activate or change selection from **Load older
commits** / **Load more results**; Tab still reaches those buttons normally.

The commit file browser shows status markers, filenames, directories, and previous
paths for renames. **Filter commit files** matches current or previous paths,
ignoring case. Selecting a row highlights it and opens its read-only diff;
**↑/↓** and **Home/End** on a filename select the previous/next or first/last
matching file. Filtering does not clear an already-open diff. Changing commits
or comparison parents clears the file filter and preview. The file list and diff
scroll independently, side by side in a wide inspector and stacked in a narrow
one. At small window sizes, use **Hide details** to give the diff more room.

Text diffs in Changes and History show old/new line-number gutters and full-row
addition/removal colours, retaining the `+`/`-` markers. Hunk headers and patch
metadata remain visible; metadata and “no newline” markers have no line number.
Long lines scroll horizontally without wrapping. The gutters do not alter the
patch text or staging scope. Binary/unavailable/truncated states keep their
explicit explanations, and historical diffs never offer staging controls.

Use **Diff layout → Side-by-side** above a text preview to compare **Old** on the
left with **New** on the right. **Unified** restores the original single patch
column. This choice is saved for all repositories, is also available under
**View → Diff layout**, and applies to working, historical and saved-stash text
previews. Binary/unavailable previews retain their explanations instead of a
layout control. Changing layout does not refetch content, stage files, switch
branches, or change the selected comparison parent.

Side-by-side pairs adjacent removed/added blocks by position; it does not infer
word-level matches. Unequal blocks leave a blank counterpart. Line numbers,
`+`/`-` markers and “no newline” notes stay with their old/new side. Context appears
on both sides. Use Unified when selecting/copying the original patch text; copying
across split columns can include both versions. Combined Git diff headers fall
back to unified text with an explanation. Syntax highlighting and editing are
not included.

In working and historical previews, **Next hunk** / **Previous hunk** moves focus
to a change-block header, wrapping at the ends. Initially Next selects the first
header and Previous selects the last. Use Tab to reach controls normally. Each
diff scrolls horizontally as needed; narrow windows keep the chosen layout rather
than silently changing the saved preference. Unified is often easier to read
in a narrow inspector. Saved-stash previews share the layout selector but not
the hunk-navigation buttons.

Both layouts render at most **10,000 patch lines per preview**, including headers
and metadata, and explicitly warn when the display is limited. Backend byte
limits and truncation warnings still apply. Display-limited working previews do
not offer hunk staging: review the complete change in Git/an external editor,
then use whole-file staging or Git. Ordinary supported **Stage hunk / Unstage
hunk** uses the same exact backend hunk in either layout; paired display rows are
never converted into a mutation patch.

To search the selected scope, choose **Search by**, enter a query, and choose
**Search history**:

| Search by | Matches |
| --- | --- |
| **Message** | Literal, case-insensitive text in the full commit message, including its body |
| **Author** | Literal, case-insensitive text in author names or email addresses |
| **Commit OID** | A full commit ID or a hexadecimal prefix of at least four characters |

Search is limited to commits reachable in the chosen scope. If a prefix is
ambiguous or too broad, enter more characters. Queries must be nonblank, a single
line, and at most 512 UTF-8 bytes; searches have a 30-second limit. There is no
regular-expression or arbitrary revision-query syntax.

Results support the same commit and file inspection and **Load more results**.
Graph connectors are omitted between filtered results to avoid implying false
parent relationships. **Clear search** restores the graph. Refresh if Git View
reports an expired history snapshot. Historical views ignore replacement refs
and reject legacy grafts.

## Compare revisions

Choose **More → Compare revisions…** or **Compare with…** on a selected commit.
Select full branch or tag refs from the suggestions, or enter full commit IDs.
Choose **Tip to tip** for endpoint differences or **Changes since common
ancestor** for the target's changes from their unique merge base. Choose
**Compare** to capture the endpoints. Expand either side's unique commits
and select a changed file to inspect its diff. Each commit list shows up to
100 entries. Choose **Compare** again to reload moving refs or retry a failed
read. **Close comparison** returns to the repository.

## Inspect file history

1. In **Changes**, select a working file; or in **History**, select a commit and
   one of its changed files. Deleted and binary files can also be selected.
2. Choose **File history** above the selected diff. A read-only window opens;
   the repository workspace and commit draft remain underneath it.
3. Read **Starting revision · Scope and limits**. Working-file history starts at
   the HEAD recorded in that changes snapshot; historical-file history starts at
   the selected commit. Only ancestors of that revision are included, regardless
   of the repository's branch filter. Uncommitted edits are not history entries.
4. Select a commit to inspect the path's patch. Use **↑/↓**, **Home/End** on the
   results list to navigate loaded commits, and **Load more results** for the next
   page. Filtered results deliberately have no graph connectors.
5. For a merge, choose **Compare with parent**. A merge can have no exact-path
   change against one parent; the window explains this rather than inventing a
   diff. If multiple changes involve the same path, **Change** chooses which one
   to preview. **Commit information** expands the full commit ID and message.
6. **Close file history**, or **Escape**, returns to the repository. Focus returns
   to the opening control if it is still present. Layout changes use the shared
   saved Unified/Side-by-side preference; these previews have no staging controls.

This initial implementation traces a **literal path**, not an inferred file
identity. At a recorded rename, **Path history** offers **Current path** and
**Previous path**, each starting from the same revision. Renames are not followed
automatically through earlier commits or merges. To inspect an earlier name,
select the rename commit/file in the main History view and open its previous-path
history. A filename reused by a different file can include both files' changes.
If a path was formerly a directory, commits affecting its descendants can appear,
but the inspector shows only exact-path changes. Submodule paths describe gitlink
changes, not the submodule repository's own history. Stash previews do not expose
this action, and there is no arbitrary-path browser yet.

Pages contain at most 200 commits and each page query has a 30-second limit.
Paging remains anchored to the original revision even if a branch advances.
Shallow repositories are labeled; earlier commits may be missing. Binary and
large-patch limits are the same as other historical previews. Errors are not
shown as successful empty results. **Retry file history** restarts from the
original selection; if that snapshot expired, close the window, refresh the
repository and select the file again. Close/reopen from a refreshed Changes view
to include newly committed work. File-history selection is session-only.

## Inspect line attribution with Blame

1. Select a file in **Changes**, or a commit and changed file in **History**.
   Choose **Blame** above its diff. This opens a read-only window and preserves
   the underlying workspace and commit draft.
2. Check **Revision · Attribution scope** for the full committed revision.
   History starts at the selected commit. Changes reads the HEAD recorded in
   that working snapshot—not staged or unstaged content, even when opened from
   a staged diff. Branch filters do not limit attribution.
3. In History, **Version → Comparison parent · original path** reads the parent
   chosen in the original commit comparison, using the old path for a rename.
   Use it for a deleted file. To choose a different parent of that starting
   merge, close Blame, change the main comparison and reopen it. For a working
   rename, **HEAD · previous path** inspects the old name at the same HEAD.
   Missing paths, unborn HEAD and a root commit's empty parent are explained.
4. Each row shows the commit, original author, current line number and committed
   text. Hover its attribution for the subject, date and original path/line.
   Choose the attribution button to inspect that commit's message and patch;
   **Commit information** expands the full ID/message. **Changed file** selects
   a file in that commit, and **Compare with parent** handles attributed merges.
5. **Previous lines / Next lines** shows another 200-line display page without
   rerunning attribution. On a line button, **↑/↓**, **Home/End** moves focus on
   that page; **Enter/Space** opens its commit. **Back to lines** restores the
   attribution view and focus. At widths up to 850 pixels, commit inspection
   uses the whole dialog rather than crowding the source alongside the patch.
6. **Close blame** or **Escape** closes the window and returns focus to its
   opening button when still present. Nothing is staged, edited or committed.

Blame reports Git's attribution, not code ownership or proof of who originally
wrote an idea. Unlike the literal-path File history window, Git blame follows
whole-file renames. Additional moved/copied-line detection, whitespace ignoring
and ignored-revision files are not enabled. Identities are read from original
commits without mailmap rewriting. Replacement refs are ignored; legacy grafts
are rejected. Shallow repositories warn that earlier origins are missing, and
affected rows are marked **boundary** rather than presented as certain origins.

This slice accepts regular UTF-8, non-NUL text files up to **2 MiB and 10,000
lines**, with a **30-second** query deadline and bounded Git output. Larger,
binary/non-UTF-8, symlink and submodule content has an explicit unavailable
reason; an empty committed file is distinguished from a failed read. No partial
attribution is presented as complete. Use Git for unsupported files. There is
no blame of uncommitted bytes, arbitrary-path browser or stash launch point.

**Retry blame** retries a failed read; **Retry commit** retries inspection of
the selected attribution. If a snapshot expired or shallow ancestry changed,
close the window, refresh and reselect the file. Branch movement does not change
the captured revision: reopen from refreshed Changes to inspect a newer HEAD.

## View and panel preferences

Open **View** at the right of the Changes/History/Stashes navigation row:

- **Opening view** chooses Changes or History for the next repository you open.
  It does not switch your current workspace or change branch/history scope.
- **Show commit details** shows or hides the commit overview immediately, matching
  the inspector's **Show details** / **Hide details** button. The parent comparison
  and file diff remain available when the overview is hidden.
- **Diff layout** saves Unified (the default) or Side-by-side, and immediately
  updates open text previews without changing repository content.
- **Changed files width**, **Branches width**, and **History width** set preferred
  widths in pixels. Ranges are 280–480, 155–320, and 240–600 respectively.
  The rest of the space belongs to the diff or commit inspector.

Drag the vertical divider beside a panel to resize it. With a divider focused,
**←/→** changes its preferred width by 10 pixels, and **Home/End** sets its
minimum/maximum. **Escape** during a drag restores its starting preference.
The sliders in View offer the same settings using ordinary keyboard controls.
Smaller windows fit panels into the available space without replacing saved
widths; enlarge the window to make more of the preferred width available.

**Reset view preferences** restores Changes as the opening view, Unified diffs,
visible commit details, and widths of 350/200/360 pixels. It keeps the currently active workspace,
commit draft, file selection, and Recent list; it performs no Git action.

These preferences save automatically in local webview storage and apply to all
repositories in that app profile, including after restart. Development-browser
and packaged-app settings are separate; settings are not synced between devices.
Only these display choices are stored—not drafts, checked files, search queries,
branch selections, Git-operation inputs, or window position/size. If reading or
writing storage fails, View shows a warning. Controls remain usable in the current
view, but older settings may return after reopening a repository or restarting.
Invalid settings fall back to defaults; numeric widths are bounded to safe ranges.

## Inspect repository activity

Choose **Activity** at the bottom of a repository to expand the read-only drawer.
The collapsed bar shows the latest recorded action/state, queued/running count,
and number needing attention. The drawer does not open automatically or take
focus when a result changes. It is available in Changes, History and Stashes.

- **Show → All** lists the latest 30 recorded operations, newest first, plus any
  older queued/running operations. The shown/total count explains the scope.
- **Show → Needs attention** filters the backend session snapshot to failed,
  stopped, skipped, canceled, errored or uncertain outcomes, then shows the latest
  30 matches. This can reveal an older failure absent from the All list.
- Each entry shows its state, recorded time, reason/error, and any uncertain or
  truncated-output warning. **Operation details** expands the ID, recorded start
  and finish times, exit code, optional batch/error IDs, and available bounded
  diagnostic text. Not every operation records output; missing values are labeled.
- After a local branch switch, fetch, or fast-forward pull attempts to start Git,
  expand **Git commands** on the operation. The entry shows the command and its
  purpose, recorded outcome, elapsed time, and exit code when available. Branch
  names, remote arguments, and reviewed upstream commit IDs appear as
  placeholders. Use the existing operation
  review to identify the selected target.

Times use your device's locale. The drawer reads Git View's existing backend
operation records; it is not a complete log of external terminal commands and is
not saved across app-process restarts. Opening/filtering/closing it does not run,
retry, cancel, or undo Git operations. Use the normal reviewed workflow to retry
after inspecting the current state. Project **Batch activity** keeps its existing
separate controls.

Opening focuses **Close activity**. Tab/Shift+Tab moves normally between controls;
the results area supports keyboard scrolling. **Close activity**, or **Escape**
while focused inside the drawer, closes it and returns focus to Activity. The
drawer does not trap focus or dismiss on an outside click. Confirmation dialogs
retain their own Escape behavior. Expanded details and the filter survive
closing/reopening within the same repository screen, but reset when that screen
is remounted. The drawer fits the window without changing saved panel widths.

## Stage files and commit

1. Select **Changes** below the repository toolbar (the default opening workspace).
2. Inspect the **Staged**, **Unstaged**, **Untracked**, and **Conflicted** sections.
   Conflicted is shown first when needed. Select a filename to highlight that
   version and inspect its diff in the right pane; selection does not stage it.
3. Choose **Stage** for each whole file to include. **Unstage** removes a file's
   staged changes from the next commit while keeping its working-file content.
4. Enter a nonblank **Commit message** in the composer below the file list.
5. Choose **Commit staged changes (N)**.

The file list and diff scroll independently; the composer has its own area.
Rows show a status marker, filename, and directory (or status for root files).
Hover the filename for its complete path. Click a section heading to collapse
or expand it. With a filename focused, **↑/↓** and **Home/End** select another
visible filename in the expanded groups without staging it.

Use **Filter changed files** to match the current or previous path, ignoring
case. **Stage all (N)** or **Unstage all (N)** affects that section only. While
filtering, these become **Stage visible (N)** / **Unstage visible (N)** and affect
only matching files in that section. Conflicts require individual **Stage
resolution** actions; there is no bulk conflict resolution. A filter does not
limit which already-staged files a commit includes.

To stage a chosen subset, check the boxes beside the files, then choose
**Stage selected (N)**. This can include both Unstaged and Untracked files.
Check files in Staged and choose **Unstage selected (N)** to remove just those
versions from the next commit. A file's staged and unstaged checkboxes are
independent. Clicking a filename still only previews its diff; checking a box
does not stage anything or change the preview. **Space** toggles a focused box.
**Clear selection** unchecks everything without changing Git state. Conflicted
files have no bulk-selection checkbox; use individual **Stage resolution**.

Changing the file filter, receiving a refreshed repository snapshot (including
after a staging action), or leaving Changes clears the checked subset. Select
again against the current list before another bulk action. Collapsing a section
does not clear its checked files; the selected-action counts still include them.

Leaving Changes clears its file filter and preview selection; the commit draft
is retained. Refresh keeps the inspected version when it still exists, using
fresh snapshot/file identifiers. If staging removes that version, select it in
its new section to continue reviewing. Code lines scroll horizontally instead
of wrapping, and the file heading stays visible while scrolling a Changes diff.

A file can have both staged and unstaged changes. Only staged content is
committed; later unstaged edits remain. Normal commits require staged changes
and no unresolved conflicts.

Commit hooks and signing remain active. On failure, read the error, resolve the
cause using your normal Git setup, and retry. Draft messages survive failure and
navigation between repositories during the session, but are not saved across
app restarts. An ordinary merge uses **Continue merge**, described below.

### Stage or unstage one hunk

Hunk staging is available in the collected macOS and Windows A4 packages. Its
native acceptance and package checks are recorded in [Build status](BUILD_STATUS.md).

A **hunk** is a complete change block in a text diff. To include one block in
the next commit:

1. In **Changes**, select a tracked file from **Unstaged**.
2. Check the file path and **Diff · unstaged** heading. Inspect the numbered
   blocks and choose **Stage hunk** beside the desired block.
3. Wait for the refreshed changes. Select the file under **Staged** to review
   exactly what will be committed; other edits remain under **Unstaged**.
4. Enter your message and use **Commit staged changes (N)** normally.

To remove one staged block from the next commit, select the file under **Staged**
and choose **Unstage hunk** beside that block in **Diff · staged**. Other staged
blocks remain. Hunk actions change the index; the app does not rewrite your working
file. Existing whole-file **Stage** and **Unstage** controls remain available.
Your commit draft is retained through hunk actions and failures.

These actions apply to complete hunks in existing regular tracked text files
with unchanged file mode. Supported cases include line insertions/deletions,
emptying a file, LF/CRLF, Unicode paths, and a missing final newline. There is no
individual-line selection. New/deleted files, renames, mode/type changes, binary
files, symlinks, submodules, unresolved conflicts, special index flags, unsupported
filters/encodings, and incomplete previews show an unavailable reason. Use the
whole-file controls where appropriate. Each source blob and diff preview is
limited to 2 MiB for this action.

If another edit or Git action makes the displayed hunk stale, refresh and inspect
the fresh diff before retrying. Never assume that a same-looking block still
identifies the earlier change. Normal index hooks remain active; unexpected
hook/external changes are reported for inspection without an automatic rollback.

## Fetch, pull, and push

- **Fetch:** choose a remote in the toolbar selector, choose **Fetch**, review the preview, and run it.
  Fetch updates remote-tracking information without merging into the current branch.
- **Pull:** see [Pull a repository](#pull-a-repository) below.
- **Push:** choose a remote in the toolbar selector, open **Push**, and check **Destination ref**
  (for example, `refs/heads/main`). Optionally select **Set upstream**. Choose
  **Preview push**, inspect the destination, then run the action.

### Pull a repository

**Pull** fetches the current branch's upstream (which may differ from the
toolbar's remote selection), then shows a review before anything changes. Its
badge shows the last-known behind count; the review shows the counts after
fetching.

Pull has three modes. Choose one from the chevron beside **Pull**, or from
**Pull mode** in the review. The mode you choose becomes the default for the
**Pull** button; it starts as **Pull with rebase**. Your Git `pull.rebase`,
`pull.ff` and autostash settings do not change what Git View does.

| Mode | Branch only behind | Branch and upstream have both moved |
| --- | --- | --- |
| **Pull with rebase** (default) | Fast-forward | Your local commits are replayed on top of the upstream with new IDs, using the [guided rebase](#rebase-a-branch) safeguards |
| **Pull with merge** | Fast-forward | A merge commit, `Merge remote-tracking branch 'origin/main'`, joins the two histories |
| **Pull fast-forward only** | Fast-forward | Stops without changes and suggests rebase or merge |

1. Choose **Pull** (or a mode from its chevron). Git View fetches the upstream
   remote; this updates remote-tracking refs only.
2. Read the review: the fetched upstream, how many new and local commits there
   are, and what will happen. For a rebase, the review lists every local commit
   that will be replayed. Change **Pull mode** to see a different plan; this
   fetches and plans again.
3. Choose **Fast-forward**, **Merge upstream**, or **Rebase onto upstream**.
   Git View integrates exactly the upstream commit shown in the review. If the
   upstream moves again before you confirm, the run is refused; pull again.

If there is nothing to pull, the review is replaced by a message saying the
branch already includes the upstream.

**Conflicts.** A rebase that conflicts stops with the usual rebase guidance:
resolve the files, **Stage resolution**, then **Continue rebase**, **Skip
commit** or **Abort rebase** (Abort rebase restores the original branch from its
backup). A merge that
conflicts stops with the ordinary merge guidance: resolve and stage, then
**Continue merge**, or **Abort merge**. Activity shows such a pull as
`stopped`, not `failed`.

**What blocks a pull.** Staged, modified or conflicted files, a dirty submodule,
an operation in progress, a detached HEAD, or a branch without one
remote-tracking upstream. Untracked and ignored files do not block it, unless
one sits at a path the pull would write. Then the review is refused and names
the file; move it and pull again. Pull with rebase also has the guided rebase's
limits: at most 100 local commits, no merge commits among them, and no shallow
clone. When one of those applies, the message suggests **Pull with merge**.

Pull never stashes, never pushes, and never force-updates anything. Group
**Pull all** and **Pull selected** use the same modes; see
[Check and update a group](#check-and-update-a-group).

The repository Push form is a normal single-repository push. Groups also offer
**Push group upstreams**, described above. There is no force-push control.
A non-fast-forward rejection must be resolved before retrying. Push errors are
conservatively marked uncertain; inspect the remote before retrying because a
connection or hook failure does not prove the remote was unchanged. Network
operations use the installed Git's credential helpers and SSH configuration;
remote-service authentication still needs verification in your own environment.

## Create a tag on a selected commit

Git View can create one annotated local tag on any commit you explicitly select,
including a root or merge commit. Ordinary staged, unstaged, untracked, and
submodule changes are allowed because this action does not change the index or
working files. Finish any merge, cherry-pick, rebase, squash review, or other
repository operation first.

1. Choose **History** and select the exact target commit. If commit details are
   hidden, choose **Show details**.
2. Under the commit message, choose **Create tag…**. Check the displayed subject
   and full commit ID.
3. Enter a short **Tag name**, such as `v0.2.0` or `release/0.2`, and a nonblank
   **Annotation**. Enter the short name without `refs/tags/`. Nested names are
   allowed.
4. Choose **Preview tag**. Review the full local ref, full target ID and subject,
   and whether current Git configuration enables tag signing. The preview states
   that the tag is local only.
5. Choose **Create local tag**. After success, Git View refreshes the History
   scopes and commit badges while keeping the commit selected.

Git View creates an annotated tag with the normal Git tagger identity and honors
`tag.gpgSign` and `tag.forceSignAnnotated`. Configure `user.name` and `user.email`
before previewing. A configured signing program or key must also work normally.
The action never forces, moves, deletes, or replaces an existing tag. If the name
already exists, enter another name. Invalid names, blank annotations, expired or
changed commit selections, and active operations are blocked before mutation. If
the commit snapshot expires while the same target remains selected, Git View
refreshes its details, keeps the form values, and asks you to preview again.
Failed previews and executions keep the form values for correction; choosing a
different commit clears them.

Creating the tag does not contact a remote. Existing Git View Push and group Push
continue to suppress automatic tag following, so use an external Git command or
another separately reviewed workflow if you later intend to publish the tag.

## Create and switch branches

Start with a clean index and worktree and finish any in-progress Git operation;
both branch creation and switching require this in Git View.
Open the toolbar's current-branch menu and choose the desired branch action;
this opens and focuses its form in the History sidebar. You can also choose
**History** to access the same controls directly.
In a compact window, open **History scope and branches** above the history search
first; the toolbar's branch menu is a direct alternative.

Choose **Branch actions → Find branches…** from Changes or History to open both
branch selectors and focus the filter. Type part of a branch name, full ref,
or remote name to narrow the lists. Clear the filter to see all candidates.
Selecting a candidate leaves Git state unchanged until you preview and confirm
the switch or checkout.

Expand **Switch branch**, select a local branch, choose **Preview switch**, and
confirm the target. Git View rechecks repository state before execution.
The selected branch shows its upstream. If another worktree has the branch
checked out, **Open worktree** opens that checkout and **Preview switch** is
unavailable. Refresh the repository after moving or removing a worktree.

With local changes and a different local branch selected, enter a **Stash
name**, select **Include untracked files** if untracked files are present, and
choose **Preview stash and switch**. Review the stash scope and target, then
choose **Run stash and switch**. Restore the saved entry separately from
**Stashes**. If switching stops after the stash is saved, inspect the actual
branch and working state and find the named entry in Stashes.

For a branch you return to regularly, open **Branch actions → Switch to and
update integration branch…**. Select the local branch and use **Remember
integration branch** to save the choice for that checkout. If the branch is
elsewhere, review switching or open its existing worktree first. Once the
selected branch is checked out with an upstream, choose **Fetch and review
integration update**. The default mode is **Fast-forward only**. For divergent
histories, choose merge or rebase and review the resulting plan before running
it. If the local branch is missing, use **Check out remote branch** first.
Existing-branch switching rejects symbolic branch targets and targets occupied by
another worktree, does not overwrite ignored files, and does not recursively
update submodules. Hooks still run; if a switch fails or its resulting HEAD cannot
be verified, refresh and inspect the repository before retrying. A failed hook
can leave the branch already switched; no rollback is attempted.

To create a branch, select the desired starting commit, expand **Create branch**,
enter **Name**, and optionally check **Switch after creating**. **Preview create**
shows the action. The starting point is the selected commit, or HEAD when no
commit is selected; inspect the **Starts at** text before confirming.

To start working on a remote branch, expand **Check out remote branch**:

1. Choose **Remote branch** from locally recorded candidates. Use **Fetch** first
   if the branch is missing or outdated; opening the form does not fetch.
2. Review the remote, source ref/commit, and intended upstream. Edit **Local branch
   name** if desired; your typed name is retained during refresh.
3. Choose **Preview checkout**, inspect the exact source and current HEAD, then
   **Create and switch**. The app creates the local tracking branch and refreshes
   its actual branch/upstream state.

If the name already exists, choose another name or **Review existing local branch**
to open the separate switch controls. Existing branch tips and upstreams are not
reset. Branch namespaces or leftover tracking configuration can also block a
name. Dirty worktrees, untracked changes, and active Git operations must be
resolved first. Ignored files that checkout would overwrite are protected.

Candidates require an unambiguous configured fetch mapping to a remote branch.
Symbolic remote HEAD entries are excluded. Unsupported mappings are explained;
remote branches mapping to multiple local refs, or into local heads/tags/app refs,
cannot use this action. Preview state is checked again at execution. Hooks run
normally. A hook failure may occur after checkout has taken effect; inspect the
refreshed branch and activity before retrying. No automatic rollback deletes a
partially created branch or discards working files.

Remote refs can also be inspected or used as merge sources. For multiple
repositories, use **Switch group branch** in the group dashboard as described
under [Check and update a group](#check-and-update-a-group).

## Cherry-pick a commit

Use this to apply one existing commit's changes to the branch currently checked
out. Begin on a local branch with an existing commit, a clean index/worktree,
and no operation in progress.

1. Choose **History** and select the source commit. You can change history scope to find it;
   the scope does not change the checked-out target branch.
2. Inspect the source message, author, parent, and changed files, then choose
   **Cherry-pick commit**. If details are hidden, choose **Show details** first;
   expand **Commit information** to inspect the author and full commit ID.
3. Review the source commit and current target branch/HEAD in the preview, then
   confirm. A successful pick adds one commit using the source message and author.
4. Inspect refreshed history and working changes. No push follows automatically.

Merge commits, multi-commit sequences, and group-wide picks are outside this
action. An initially empty source commit is blocked. If the source changes are
already present and Git stops with no remaining changes, choose **Skip empty
cherry-pick** to finish without a new commit, or review **Abort cherry-pick**.
An unfinished or empty pick is not reported as a successful new commit.

When conflicts occur, **Cherry-pick in progress** shows the current target,
known source, unresolved paths, and next steps. Open those files in your editor,
resolve them, return to Git View, **Refresh**, and choose **Stage resolution**.
Editing conflict markers alone does not resolve Git's index entries. Review the
staged changes, choose **Continue cherry-pick**, and confirm. The ordinary commit
button is unavailable during a cherry-pick.

**Abort cherry-pick** requires a separate review: Git may discard edits made
during resolution. Preserve any edits you want to keep before confirming. The
operation state survives reload; after external Git changes, refresh and inspect
the reported context. An externally started pick may have unknown original target
information: its Abort preview describes the reviewed current HEAD instead.
Unknown or inconsistent state can require manual Git recovery instead of an app
action. If **Clear interrupted cherry-pick** is offered for a clean, unchanged
target, review it to remove only the app's interrupted marker; it does not reset
files or move the branch. Multi-commit sequences started externally must be
managed externally.

If a recorded cherry-pick conflicts with a different active Git operation, the
panel keeps the actual operation label and displays the old record separately.
Mutations remain blocked until that mismatch is reviewed and resolved externally;
inspection, refresh, and fetch remain available.

Git's own hook/signing behavior applies. An initial cherry-pick and **Continue
cherry-pick** can invoke different hooks. If a hook or signing fails, inspect the
current state, fix the reported configuration, then use the available recovery
action rather than starting another pick. Ignored-content collisions are blocked;
some directory-rename situations require preserving or moving ignored content
outside the worktree before retrying.
Cherry-pick and its recovery actions do not recursively update submodule
worktrees; manage submodule contents separately.

## Rebase a branch

Use **Rebase branch** to replay the current local branch's linear commits onto
an existing local or fetched remote branch. Begin on a clean, attached local
branch with an existing commit and no Git operation in progress. Untracked and
submodule changes also block the start. Move ignored files outside the worktree
before rebasing; the initial workflow blocks them because directory renames can
put them at paths Git might overwrite.

1. Choose **History**, expand **Rebase branch** in the branch controls, and choose **Onto branch**.
   Use **Fetch** separately if a remote branch is missing or stale. Selecting
   a history scope does not change the current branch or the rebase target.
2. Choose **Preview rebase**. Check the current branch and original HEAD, exact
   target ref and commit, merge base, and every commit listed in replay order.
3. Confirm **Run rebase branch**. Git View rechecks that the preview is still
   current, saves a backup ref under `refs/git-view/rebase-backups/`, and starts
   the replay. The source commits receive new IDs. No fetch or push follows.
4. If Git stops, read **Rebase in progress** for the original branch/HEAD,
   chosen base, current source commit, progress, unresolved files, and available
   controls. Resolve conflicts in an external editor, return, **Refresh**, and
   **Stage resolution**. During rebase, Git's “ours” is the chosen base plus
   commits already replayed; “theirs” is the commit being replayed.
5. When the conflict is fully staged, review **Continue rebase**. Git uses its
   recorded commit message and normal hooks/signing. It may stop again at a
   later commit. Your ordinary commit draft stays separate and is not used.

**Skip commit** has a separate confirmation naming the commit. It omits that
commit's change from the resulting branch and may discard edits made while
resolving it. Use it only after reviewing those changes. A commit that becomes
empty can stop for review; Continue may still drop it, so the app offers Skip
or Abort rather than promising to preserve it. Use Git externally if you need
to retain an empty commit or edit its message.

**Abort rebase** has a separate confirmation. Git attempts to restore the
original branch/HEAD and may discard resolution edits. Inspect actual refs and
files afterward, especially if Git reports an error. The backup ref remains
after completion or Abort for manual recovery; there is no one-click reset to
it. If the recorded rebase metadata no longer matches Git, the app disables its
recovery controls and asks for manual review. A rebase started outside Git View
is displayed for context but must be continued, skipped, or aborted with Git.

The initial workflow accepts up to 100 linear source commits with exactly one
merge base. It excludes merge commits in the source range, shallow or grafted
ancestry, replacement refs, symbolic remote HEADs, detached/unborn branches,
automatic fetching, interactive rebase, and force push. A normal push can reject
a rebased branch whose old commits were published; Git View has no force-push
control. See [Feature status](FEATURE_STATUS.md) for platform verification.

## Save and restore work with stashes

The **Stashes** button beside Changes and History opens saved work for the current repository. Linked
worktrees share this list. See [Build status](BUILD_STATUS.md) for the verified
source and packages.

To set work aside:

1. Enter a nonblank **Stash message**.
2. Leave **Include untracked files** unchecked to save only tracked staged and
   unstaged changes, or check it to also save newly created files. Ignored files
   are always excluded.
3. Choose **Create stash**, review what will be saved and removed, then confirm.
4. Inspect the refreshed working changes. Untracked files left out of the stash
   remain on disk and can keep the repository dirty.

Creation requires an existing commit, no unfinished Git operation or conflicts,
and eligible changes. Submodule changes must be managed separately. Your stash
message is retained during the session, independently of your commit draft.

Select a saved entry to inspect its message, date, full commit ID, and originating
branch when known. **Inspect saved changes** offers **All tracked changes**,
**Saved staged changes**, and, when present, **Saved untracked files**. Select a
file to read its bounded diff. Refreshing an unchanged list keeps the selected
entry. A refresh that changes entry identity clears the selection; select and
review the entry again before acting.

To restore work, first make the destination clean, including untracked files and
submodules. Select the entry, optionally check **Restore staged state**, choose
**Apply stash**, review the current target and saved entry, then confirm. Apply
always keeps the saved entry. Restoring staged state requests the saved index
as well as working-file contents. With that checkbox unchecked, Git's default
behavior still stages some newly added files; inspect the resulting index.

An Apply error can leave some changes applied. Read the result and refresh before
retrying; there is no automatic undo. If **Unresolved index conflicts** appears,
resolve files in your external editor, return, **Refresh**, and choose **Stage
resolution**. Once all conflicts are resolved, review and use the normal commit
controls. Stash conflicts do not create an ordinary merge operation, so the app
does not offer ordinary merge Continue or Abort for them. Unknown conflict
origins are explicitly shown as unknown.

**Delete stash** is a separate reviewed action. It removes only the selected
saved entry and does not undo applied working changes. Canceling its preview
keeps the entry. A private recovery backup retains the saved object after Delete;
this is not permanent erasure of its contents. There is no Pop or bulk-clear
control. A stale list must be refreshed and reviewed again.

If **Interrupted stash deletion** appears, read its message and backup reference.
**Review deletion recovery**, when available, previews completion of the recorded
Delete. Confirming may finish removing the entry; it does not restore working
files. The backup remains. If recovery is unavailable because external metadata
differs, preserve the journal and backup and review the repository with Git
instead of repeatedly retrying. Merely opening or refreshing the list does not
repair it.

The initial stash implementation supports Git's files ref storage, with at most
1,000 entries and an 8 MiB stash reflog. Reftable storage is unsupported. Reviewed
Delete uses platform-specific atomic replacement on macOS and Windows; it is
unavailable on Linux. Applying stashes that change submodule gitlinks is excluded.
Ignored-file collisions and potentially unsafe directory-renaming cases are
blocked before Apply. Use **Close stashes** to return to the other repository
controls.

## Merge a branch

1. Switch to the target local branch and ensure the index and worktree are clean.
2. Choose **History**. In **Merge branches**, choose **Source branch** and **Merge branch**.
3. Review the source and current target, then confirm the action.

An ordinary merge may fast-forward or create a normal merge commit. If conflicts
remain, open the files in your editor, resolve them, return to Git View, refresh,
and choose **Stage resolution** for each resolved file. Once all conflicts are
staged, choose **Continue merge** and confirm. This uses the merge's recorded
message and normal hooks/signing.

The operation panel shows the current target, available source commit context,
unresolved files, and next steps. A source or original target that cannot be
identified reliably is shown as unknown rather than inferred from history scope.

**Abort merge** is available for an ordinary merge in progress. Review your
resolution edits before confirming: Git attempts to restore the pre-merge state
and may discard those edits. Inspect the result if Git cannot complete the abort.

## Squash merge a branch

Use this to bring another branch's changes into one new commit on the current
branch.

1. Start on a clean target local branch.
2. Choose **History**. In **Merge branches**, choose **Source branch**, then **Squash merge branch**.
3. Review and confirm. The result remains staged for review.
4. Resolve any conflicts in your editor, refresh, and **Stage resolution**.
5. Review **Changes**, enter the final **Commit message**, and choose
   **Commit staged changes (N)** to create the separate normal commit.

The squash operation does not create that commit automatically. Its review state
survives reload. A squash merge has no ordinary merge continuation or abort;
abandoning its changes requires deliberate review and cleanup with Git outside
the app. The app has no discard/reset UI.

## Combine existing commits and recover

Use **More (…) → Combine commits…** to replace commits already on the current branch with
one commit. This changes their commit IDs while retaining the final tree.

1. Start on an existing local branch with a clean index and worktree and no Git
   operation in progress.
2. Choose **More → Combine commits…** and set **Newest commits to combine** to at least 2.
   The selection is a consecutive sequence ending at HEAD. It cannot contain a
   merge commit, root commit, or shallow boundary, and is limited to the loaded
   current-branch history shown in this panel.
3. Review the selected IDs and replacement parent, then edit **Combined commit message**.
4. Choose **Preview combine commits**, review the rewrite warning, and confirm.
5. Inspect the resulting branch history and **Backups and recovery** record.

Git View creates backup refs and a recovery record, runs hooks/signing while
preparing the replacement, and rechecks the branch before installing it. A
successful replacement keeps the original final tree. Unsupported repository
configurations, including sparse checkouts and some signing/configuration
contexts, are rejected with a reason. Backup/replacement refs and the preparation
worktree are retained for recovery; there is no automatic cleanup workflow.

Remote-tracking information cannot prove that the selected commits are
unpublished. Combining previously shared commits can make a normal push fail;
Git View does not force-push them.

To restore the original tip, reopen **More → Combine commits…**, find its record under
**Backups and recovery**, choose **Preview recovery**, and confirm. Eligible
recovery restores the original tip while preserving later working-file edits.
A later branch commit, switched branch, changed backup, or inconsistent record
can block automatic recovery; inspect the displayed refs and seek manual review
instead of resetting files. See [Recovery design](REWRITE_RECOVERY.md) for details.

## Keyboard shortcuts

Open **Shortcuts** in the app bar for an in-app reference. Hints use ⌘ on macOS
and Ctrl elsewhere; they do not add shortcuts for executing Git mutations.

| Context | Shortcut | Action |
| --- | --- | --- |
| Repository view | `⌘R` on macOS / `Ctrl+R` elsewhere | Refresh |
| Repository view | `⌘F` / `Ctrl+F` | Open History, then focus and select the history query |
| Visible project dashboard | `⌘F` / `Ctrl+F` | Focus and select the name/path Search filter |
| Visible project dashboard | `⌘R` / `Ctrl+R` | Refresh local status without Fetch/Pull |
| Project Search field | `Escape` | Clear only name/path text, preserving other filters |
| Focused menu button | `↓` / `↑` | Open at the first/last available control |
| Open toolbar/workspace menu | `Escape` | Close and return focus to its menu button |
| Open compact History scope panel | `Escape` | Close navigation and focus its scope button; branch-form inputs are retained |
| Inside the repository activity drawer | `Escape` | Close the drawer and return focus to Activity |
| Inside File history | `Escape` | Close the inspector and return focus to its opening control when still present |
| Inside Blame | `Escape` | Close Blame and return focus to its opening control when still present |
| Focused Blame line button | `↑/↓`, `Home/End` | Move focus among the current display page's lines; Enter/Space inspects the commit |
| Focused menu command | `↑` / `↓`, `Home` / `End` | Focus another enabled command; Enter activates it |
| Focused changed filename | `↑` / `↓`, `Home` / `End` | Inspect the previous/next or first/last visible file in expanded groups |
| Focused changed-file checkbox | `Space` | Check/uncheck that version for Stage selected or Unstage selected; no immediate Git action |
| Focused panel divider | `←` / `→`, `Home` / `End` | Adjust preferred width by 10 pixels, or use its minimum/maximum |
| Panel divider during a drag | `Escape` | Restore its pre-drag preferred width |
| Focused historical filename | `↑` / `↓`, `Home` / `End` | Inspect the previous/next or first/last file matching the commit-file filter |
| History search input or history/results list | `Escape` | Clear the query/search |
| Focused history/results list | `↑` / `↓` | Select the previous/next loaded commit |
| Focused history/results list | `Home` / `End` | Select the first/last loaded commit |

Repository/project shortcuts defer to open confirmation and native file dialogs,
ignore IME composition and already-handled events, and do not intercept extra
Shift/Alt modifier combinations. Menu arrows leave text fields and sliders to
their normal editing behavior. Menu/compact-sidebar closing and responsive
divider removal keep focus on a visible control. Targeted Tab/Shift+Tab paths
are tested; complete cross-platform screen-reader and every-workflow Tab traversal
acceptance remain outstanding.

## Troubleshooting and current limits

| Situation | What to do |
| --- | --- |
| Repository missing from discovery | Check scan depth and warnings; try a smaller root or **Add repositories**. Nested checkouts and skipped folders may need explicit selection. |
| Project member unavailable | Use **Locate**, save the corrected path, or check filesystem access. Removing it only changes project membership. |
| Pull skipped as dirty | Review staged, unstaged, and conflicted files and dirty submodules. Commit or otherwise resolve them before previewing another pull. Untracked files alone do not cause this skip. |
| Pull stopped: incoming commits would overwrite untracked files | The incoming commits add a file at the path of an untracked file (on macOS and Windows, also when only letter case differs). Nothing was changed. The message names up to five of the files (repository **Activity** shows Git's full output). Move, rename, or delete them, then preview Pull again. |
| Missing upstream | Configure the intended upstream with Git, for example by pushing with **Set upstream**, then pull again. |
| Pull fast-forward only says the branch has diverged | Choose **Pull with rebase** or **Pull with merge** from the chevron beside **Pull**, or change the group **Pull mode**. |
| A group pull shows **needs attention** | That repository's rebase or merge hit conflicts and was aborted; nothing changed. Open the repository and pull it on its own to resolve the conflicts. |
| Pull refused: a local path would be overwritten | An untracked or ignored file is at a path the incoming commits write. Move or delete it, then pull again. |
| Pull with rebase is unavailable | The local commits include a merge, exceed 100 commits, or the clone is shallow. Use **Pull with merge** instead. |
| Preview or history snapshot expired | Refresh, inspect current state, and create a new preview/search. |
| Hook, signing, identity, or credential failure | Correct the installed Git configuration, then retry. Read the operation error; do not assume the action completed. |
| Operation canceled or outcome uncertain | Refresh and inspect local/remote state before retrying; cancellation does not undo completed work. |
| Update check failed | Open **Updates** to read the reason. Check your network or proxy, or wait if GitHub is limiting requests, then choose **Check for updates**. You can always download releases from the project's GitHub Releases page. |
| **Update Git View…** did not open a browser | The menu shows the error. Make sure a default browser is set, or open the project's GitHub Releases page yourself. |
| External project edit conflicts with a draft | Save the draft separately with **Save edits as**, or **Reload project** to use the disk version. |

Not yet available: individual-line staging, syntax highlighting, uncommitted-content blame, automatic
rename-following file history,
interactive rebase, editable per-member batch-push destinations, integrated conflict editing,
multiple windows, group templates, and persisted group filters or commit drafts.
The broader backlog and verification gaps are tracked in [Feature status](FEATURE_STATUS.md).

The repository's GitHub workflow runs for pull requests, `main` pushes, version
tags and manual dispatches. It tests and packages macOS arm64/x64, Windows x64
and Linux x64 builds. A matching version tag creates a draft GitHub Release only
after all packages and their source/checksum manifests pass validation; a person
must review and publish the draft. Hosted packages remain unsigned and do not
replace native GUI or installer acceptance on the target platforms.
