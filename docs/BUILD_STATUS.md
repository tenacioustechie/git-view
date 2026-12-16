# Build status

## 2026-12-13: integration branch update

Windows working tree based on `e02360b`. TypeScript, ESLint, formatting,
the production frontend build, and all 250 renderer tests passed.
The integration-branch renderer regression checks saved selection, blocks
updates to a branch that is not checked out, and verifies that the fetched
review does not immediately run the update. The pull-mode suite covers
equal, ahead-only, behind-only, divergent and stale-upstream outcomes.
All nine pull-mode tests and strict Clippy passed. All 72 native Windows
desktop checks passed, including a real fetch reporting equal tips without
changing HEAD. Report
`.tools/GitViewNativeSmoke-c3e907d26f5142a48acd123d3a3ee3be.json`.
macOS and Linux were not exercised for this slice.

## 2026-12-11: Git View 0.5.0 release draft

Tag `v0.5.0` points to `69a31ec`, the release preparation commit based on
merged PR #11 at `56bd1ed`. [Tag CI](https://github.com/tenacioustechie/git-view/actions/runs/48747608179)
passed all four package jobs and assembled the draft. Downloaded packages and
manifests matched all nine SHA-256 entries. Downloaded installer acceptance
remains open. The draft contains revision comparison.

## Stash and switch

Windows working tree based on `56bd1ed`. TypeScript, ESLint, strict Clippy,
formatting, and 249 renderer tests passed. The focused disposable Git tests
passed for explicit untracked inclusion, stale target rejection, exact saved
index and working contents, and retaining the stash when an ignored path
blocks checkout. All 71 native Windows checks passed, including reviewed
switching and verifying that the named stash remains saved. Report
`.tools/GitViewNativeSmoke-0caaeb1a365848d9b8e2463bf49ca3a2.json`.
macOS and Linux were not exercised for this working tree.

## Branch picker upstream and linked worktrees

Windows working tree based on revision comparison commit `c56e00c`.
`cargo test --locked --manifest-path src-tauri/Cargo.toml --test git_engine`
passed 30 tests, with one opt-in performance test ignored.
`node node_modules/vitest/vitest.mjs run --reporter=dot` passed 248 tests.
The new fixtures verify upstream and occupancy against an actual worktree
and exercise the renderer's Open worktree action and switch guard.
All 70 native Windows smoke checks passed, including opening a real linked
checkout from the branch picker. Local report
`.tools/GitViewNativeSmoke-d4647d5d243e4a0d956f4f546bccc183.json`.
macOS and Linux were not exercised for these branch-picker changes.

## 2026-12-11: revision comparison

Windows working tree based on `fcfcff9`. The renderer suite passed 247 tests
with `node node_modules/vitest/vitest.mjs run --reporter=dot`. The comparison
regression verifies late response suppression, exact mode selection, and
file filtering. The disposable Git fixture verifies pinned divergent tips,
annotated tags, unique commits, patch direction, and merge-base semantics.
The full locked Rust suite passed, and the final focused comparison test
also passed with explicit comparison context and unrelated-root coverage.
TypeScript, ESLint, strict Clippy with `native-smoke`, formatting, the
production frontend build, and local documentation links passed.
The first Windows desktop run hit the harness deadline after passing the
comparison check. The standalone `scripts/windows-desktop-smoke.ps1` rerun
passed all 69 checks, including the comparison of real diverged commits.
Report: `.tools/GitViewNativeSmoke-1e099e2d22334877bfdf476fb4a9b1cd.json`.
macOS and Linux were not exercised for this working tree.

## 2026-12-07: 0.4.0 release preparation

Branch `release/0.4.0`, based on `2b1a7f1` (main after PR #9). The version is
`0.4.0` in the package, Cargo manifest/lockfile and Tauri configuration;
`node scripts/ci-release.mjs check` validated all four sources and all **18**
release-helper tests passed. No code changed since `2b1a7f1`, whose hosted
matrix (run 47757653741) passed on all four platforms. 0.4.0 contains the
repository refresh progress and per-section retry, Activity command details,
and **Branch actions → Find branches…** (PR #9). The hosted matrix and
tag-triggered draft release for `v0.4.0` are the release build evidence; their
results are not recorded here.

The PR integration uses `2410c44` as its main baseline. The historical runs
below record the source they tested. On the integrated branch, Activity logs
the reviewed fast-forward command separately from the fetch performed by
pull preview. Rebase and merge-commit execution remain outside command logging.

## 2026-12-05: searchable branch selectors

Windows 11 x64 working tree based on `6175614`, including the refresh and
Activity slice below. **Branch actions → Find branches…** focuses one filter
for the existing local switch and remote tracking checkout selectors. The
renderer regression exercises focus, case-insensitive local filtering, exact
remote selection when short names match, and preview without execution.
Windows checks passed: `node node_modules/vitest/vitest.mjs run --reporter=dot`
(231 tests), `node node_modules/typescript/bin/tsc --noEmit`,
`node node_modules/eslint/bin/eslint.js src`,
`node node_modules/vite/bin/vite.js build`, and `git diff --check`.
This slice changes renderer behavior only, so the Rust suite below was not
repeated.
The instrumented Windows build and `scripts/windows-desktop-smoke.ps1` passed
all 68 checks. The remote checkout scenarios used the toolbar picker to focus
the filter and select the exact fetched ref before exercising checkout, dirty
worktree blocking, and local-name collision handling. Local report
`.tools/GitViewNativeSmoke-512ff9a517344a60a69b82dc17821ae9.json`.
macOS and Linux were not exercised in this slice.

## 2026-12-05: everyday repository refresh and Activity

Windows 11 x64 working tree based on `61756141562f1b2c33b33cb68e0d2c7fcd4520bc`.
The repository view uses one working-tree IPC read for status and file list
tokens. Status and changes, refs, remotes, and history can complete separately.
The renderer records the latest read durations and publication delays in its
Performance timeline. Activity records sanitized process attempts for local
switch, fetch, and fast-forward pull on terminal operation results.

The Windows runner tests passed 8 checks for Git invocation and output handling,
including command argument redaction and process outcome classification.
The separate Git engine suite passed 23 tests with one opt-in performance test
ignored. The batch switch acceptance test passed and verified one command record
for the executed repository and no record for skipped or duplicate alias rows.
The Git tests use disposable repositories and local remotes.

Windows automated and build checks passed:

- `cargo test --locked --manifest-path src-tauri/Cargo.toml` — 190 tests
  passed and two opt-in performance tests were ignored.
- `node node_modules/vitest/vitest.mjs run --reporter=dot` — 230 tests
  in 24 files, including slow history, stale action gating, and isolated retry.
- `node node_modules/typescript/bin/tsc --noEmit` and
  `node node_modules/eslint/bin/eslint.js src`.
- `node node_modules/vite/bin/vite.js build` — regular frontend bundle.
- `cargo clippy --locked --manifest-path src-tauri/Cargo.toml --all-targets
  --features native-smoke -- -D warnings`, Cargo format check, and
  `git diff --check`.
- `VITE_NATIVE_SMOKE=1` frontend build, then
  `cargo build --locked --manifest-path src-tauri/Cargo.toml --features native-smoke,tauri/custom-protocol`
  and `scripts/windows-desktop-smoke.ps1` — 68 desktop checks passed. The first
  run caught a transient empty-search state during query changes. The rerun
  verified the completed no-match state, shared working-tree snapshot IDs, and
  redacted pull arguments in the Activity drawer. Local report
  `.tools/GitViewNativeSmoke-93f1da3c32f443b7a51c9952397af4bb.json`.

The branch update preparation checked fast-forward, merge, squash, and rebase
integration shapes in disposable repositories. This isolated topology check
updated the remote-tracking ref directly to simulate fetch. It establishes the
expected ancestry and fast-forward behavior for later workflow tests.

Warm and cold repository refresh measurements and native assistive-technology
acceptance are open. macOS and Linux were not exercised at this working-tree
revision.

## 2026-11-18: combine message editor kept mounted during refresh (flaky test fix)

Branch `fix/combine-editor-refresh`, based on `eae0e2e`. The test "retains
combined message after execution failure and reopening the panel" failed once on
macOS x64 in PR #6 (run 43203066046). Cause: **Combine commits** loads history
twice on opening (once on mount, again after a status refresh), and each load
replaced the whole panel, including **Combined commit message**, with the
loading line. If the second load was slow, the test's edit went to the removed
editor and the default message came back. In the app, a refresh could likewise
remove the editor while someone was typing. Making that second `getHistory` call
300 ms slower reproduced the CI failure exactly. Now only the first load shows
the loading line; later refreshes keep the editor mounted.

Local checks on macOS (Apple silicon):

- With the same 300 ms delay injected, the original test passes.
- New `CombineCommits.test.tsx` case: the editor is the same element during a
  pending refresh, accepts typing, and keeps the text after the refresh and after
  remounting. It fails without the fix.
- `pnpm typecheck`, `pnpm lint`: passed. `pnpm test -- --maxWorkers=2`:
  **241 passed** across 26 files. `git diff --check`: clean.

No user guide change: the guide does not describe the loading line or refresh
behavior.

## 2026-11-12: 0.3.0 release preparation and publication

Branch `release/0.3.0`, based on `9f79deb` (main after PR #5). The version is
`0.3.0` in the package, Cargo manifest/lockfile and Tauri configuration;
`node scripts/ci-release.mjs check` validated all four sources and all **18**
release-helper tests passed. No code changed since `9f79deb`, whose hosted
matrix (run 43142905112) passed on all four platforms. 0.3.0 contains the
**Updates** menu (PR #3), repository Pull modes (PR #4) and group Pull modes
(PR #5). The `v0.2.1` draft was never published, so 0.3.0 also carries its
untracked-only pull fix.

PR #6 hosted run 43203066046: Linux, Windows and macOS arm64 passed; macOS x64
failed once in the frontend test "retains combined message after execution
failure and reopening the panel" (`RepositoryView.test.tsx` got the default
merge message instead of the retained one), then passed on rerun of the failed
job. The change only touched version fields and docs, so this is treated as an
intermittent test; it is not yet fixed. PR #6 merged as `8c2290d`.

Tag `v0.3.0` (annotated, on `8c2290d`), hosted run 43208639698: all four
**Test and package** jobs and **Create reviewed-release draft** succeeded. The
draft carried the macOS arm64/x64 DMGs, Windows x64 setup EXE, Linux x64
AppImage and DEB, four per-platform manifests and `SHA256SUMS.txt`. Release notes
(new features, the 0.2.1 fix, install/signing notes and testing limits) were
written and the release was published as **Latest** on 17 November 2026. The
downloaded packages were not GUI- or installer-tested on each OS; the new pull
modes were exercised natively on macOS only. The unpublished `v0.2.1` draft
release was deleted on 18 November 2026; its tag is kept, and its fix ships in
0.3.0.

## 2026-11-12: group pull modes with automatic conflict abort

Branch `feature/group-pull-modes`, based on `8db9823` (uncommitted working tree
at the time of these checks). The group dashboard gets a **Pull mode** selector,
shared with the repository Pull default. `BatchRequest.pullMode` plans each
member as a strategy pull: preview fetches, and each row shows a per-member
summary. A member whose rebase or merge stops is aborted to its verified original
commit and reported as `pull_conflicts_aborted` ("needs attention").

Local checks on macOS (Apple silicon), Git 2.51.2:

- `cargo test --locked`: all suites passed. The new `tests/group_pull_modes.rs`
  has **4 tests**, each with hostile user `pull.rebase`, `pull.ff=only` and
  autostash settings:
  - rebase mode: behind fast-forwards, diverged rebases, the conflicting member
    is aborted with HEAD, files, index and backup ref verified, dirty is skipped
    unchanged, and up-to-date is skipped as "Nothing to pull";
  - merge mode: diverged gets a two-parent merge, and the conflicting member is
    aborted with no `MERGE_HEAD`;
  - fast-forward-only mode: diverged members are skipped at preview with the
    rebase/merge suggestion;
  - `pullMode` is rejected for non-pull batches.

  Existing batch tests pass with `pull_mode: None`.
- `cargo clippy --all-targets --features native-smoke -- -D warnings` and
  `cargo fmt --check`: passed.
- `pnpm test`: **240 passed**. This includes a new GroupView test (shared saved
  mode, request `pullMode`, preview heading and summaries, and the
  **needs attention** state in Batch activity) and the updated pull request
  expectation. `pnpm typecheck` and `pnpm lint`: passed.
- Native smoke (`VITE_NATIVE_SMOKE=1 pnpm build`, then
  `cargo build --locked --features native-smoke,tauri/custom-protocol`, then
  `python3 scripts/native-smoke.py`): **passed, 67 checks**. The group check
  now asserts that Pull all with the default rebase fast-forwards Clean, rebases
  Diverged (1 ahead, 0 behind its upstream), and skips Dirty unchanged. It
  previously expected Diverged to fail.

Not verified: Windows and Linux native smoke, real remote services, conflict
abort timing with many slow members, and hosted CI for this branch. Preview
fetches members one at a time.

## 2026-11-12: single-repository pull modes (rebase default, merge, fast-forward only)

Branch `feature/pull-modes`, based on `02b6ef1` (uncommitted working tree at
the time of these checks). Repository **Pull** now fetches during preview, shows
a review with the fetched counts and a **Pull mode** selector, then integrates
the pinned upstream commit by fast-forward, guided rebase (default) or merge.
Group pull is unchanged (fast-forward only). Design and safety rules are in
[Git behavior](GIT_ENGINE.md#single-repository-pull-modes).

Local checks on macOS (Apple silicon), Git 2.51.2:

- `cargo test --locked`: all suites passed. The new `tests/git_pull_modes.rs`
  has **9 tests**:
  - behind-only fast-forward in all three modes, fetched during preview, keeping
    untracked and ignored files;
  - nothing to pull, and divergence refused in fast-forward-only mode;
  - diverged rebase: linear result, backup ref, journal cleared, while user
    `pull.rebase`, `pull.ff=only`, autostash and `mergeOptions=--squash`
    settings are present;
  - diverged merge commit and its message;
  - rebase conflict stop then Continue with ignored files present;
  - rebase conflict Abort restoring the original HEAD;
  - merge conflict reported as `merge_stopped`, then Abort merge;
  - untracked and ignored files at an incoming path refused before any change;
  - tracked edits blocking, and an upstream moved after preview refused at
    execution.

  The existing batch pull, rebase and merge suites pass unchanged.
- `cargo clippy --all-targets --features native-smoke -- -D warnings` and
  `cargo fmt --check`: passed.
- `pnpm test`: **239 passed**, including the 4 new `PullModes` tests (default
  rebase, saved default from the options menu, re-plan from the review selector,
  and the blocked-divergence message) and a `pullMode` preference decode test.
  `pnpm typecheck` and `pnpm lint`: passed.
- Visual check: the Vite UI at 800×580 in Chromium with a stubbed backend. The
  Pull split button, options menu and review dialog fit.

Hosted CI for PR #4 (Actions run 43136538798 at `eaab92a`) passed on macOS
arm64, macOS x64, Windows x64 and Linux x64. The earlier run 43133914697 failed
only on Windows, in the unrelated `Stashes.test.tsx` failed-Apply test. That test
asserted a reload count before an effect-driven reload. `eaab92a` makes it wait.
The PR merged as `8db9823`.

Not verified: native smoke coverage, Windows and Linux native runs, real remote
services, and case-insensitive path-collision behaviour for the new modes.

## 2026-11-12: update availability check (stage A)

Branch `feature/update-check`, based on `1008d83` (uncommitted working tree at
the time of these checks). Adds an app-bar **Updates** menu: automatic checks
(default on, at startup + 5 s and daily), manual check, per-version skip, and
**Update Git View…**, which opens the validated GitHub release page through
`tauri-plugin-opener`. The backend (`src-tauri/src/updates.rs`) requests
`releases/latest` with a 20 s timeout and 1 MB response cap, ignores drafts and
pre-releases, compares semantic versions, and only opens the release URL from the
last successful check. Native smoke builds never check.

New dependencies, chosen so no existing locked crate version changed (tauri
stays 2.11.5, wry 0.55.1): `reqwest` 0.13 (rustls without the default
`aws-lc-rs` provider, http2, system proxy), `rustls` 0.23 with `ring`, `semver` 1,
and `tauri-plugin-opener` pinned `~2.5.3` (2.7.x requires a newer tauri).

Local checks on macOS (Apple silicon) against this working tree:

- `pnpm typecheck`, `pnpm lint`, `pnpm build`: passed.
- `pnpm test`: **234 tests passed** in 25 files, including 5 new `UpdatesMenu`
  tests (startup delay, daily interval, highlight, skip/unskip persistence,
  automatic off, manual up-to-date/error reporting, browser-open failure).
- `cargo fmt --check` and `cargo clippy --all-targets --features native-smoke
  -- -D warnings`: passed.
- `cargo test --locked`: all suites passed; 6 new `updates` unit tests (version
  ordering, draft/prerelease handling, tag and URL validation, payload parsing,
  note truncation, open-URL gating). One new ignored test,
  `updates::tests::live_latest_release_check`, passed when run explicitly with
  `-- --ignored`; it reached GitHub and found the published 0.2.0 release.

- `scripts/macos-build.sh --skip-deps`: built an unsigned `Git View.app` from
  this working tree; it launched. Interacting with the native window was not
  automated (no Accessibility permission), so the in-app live check and browser
  hand-off were not observed in the packaged app.
- Visual check: Vite UI at 800×580 in Chromium with a stubbed Tauri backend
  returning an available update; the **Update available** button, menu, release
  notes and checkbox fit without overlap.

Hosted CI for PR #3 at `02b6ef1` (Actions run 43125099580) passed on macOS
arm64, macOS x64, Windows x64 and Linux x64, including the new rustls/ring TLS
build on Windows. The PR merged as `114a23f`.

Not verified: live checks on Windows and Linux, proxy environments, and the
browser hand-off on Windows/Linux.

## 2026-11-07: pull allowed with untracked-only changes; 0.2.1 release preparation

The version is `0.2.1` in the package, Cargo manifest/lockfile and Tauri
configuration; `node scripts/ci-release.mjs check` validated all four sources and
all **18** release-helper tests passed. The hosted matrix and tag-triggered
draft release for `v0.2.1` are the release build evidence; their results are not
recorded here.

Branch `fix/pull-with-untracked-files`, based on `40fb5d3` (uncommitted working
tree at the time of these checks). Pull previously refused any repository whose
status was dirty, including one whose only changes were untracked files. The
single-repository and group Pull eligibility check now blocks only staged,
unstaged or conflicted entries and dirty submodules. `RepositoryStatus.dirty`,
the status summary, the Dirty filter and every other clean-state action are
unchanged. Git's fast-forward already refuses to overwrite an untracked path; that
failure is now reported as `untracked_would_be_overwritten` with up to five
paths parsed from Git's unredacted stderr (English Git messages only; other
locales fall back to `git_failed`). The group hint and all affected guides and
specifications were updated.

Manual Git 2.51.2 probes in disposable repositories using the app's pull flags
confirmed: an unrelated untracked file is kept through a fast-forward; a
colliding untracked file, including a case-only variant on macOS, aborts the
pull with HEAD and contents unchanged. They also confirmed an existing,
unchanged limitation: pull overwrites an ignored file at an incoming path, and
`git pull` rejects `--no-overwrite-ignore`.

Local checks on macOS against this working tree:

- `cargo test --manifest-path src-tauri/Cargo.toml --locked`: **205 active tests
  passed**, two explicit measurements ignored. New cases: untracked-only pull
  fast-forwards and keeps files (including nested), colliding untracked file is
  refused with the new code and unchanged HEAD/bytes, staged/modified/staged-deletion
  still block, a group pull runs an untracked-only member, fails a colliding one
  and skips a modified one, plus three parser unit tests. `pull_policy_dirty_and_stale`
  now expects an untracked-only repository to be eligible and a modified one to be
  blocked.
- `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets --locked -- -D warnings`
  and `cargo fmt -- --check`: passed. The `native-smoke` feature Clippy variant
  was not rerun.
- `pnpm test`: **229 passed** across 24 files; `pnpm lint` and `pnpm build`: passed.
- Not run: native smoke, packaged builds, and Windows/Linux. Windows
  case-insensitive collision behaviour is documented from Git's behaviour, not
  verified on Windows here.

## 2026-10-22: selected-commit annotated tag implementation and 0.2.0 release preparation

The 0.2.0 release candidate based on source `33a937f` adds reviewed creation of one annotated
local tag at the exact commit selected in History. The renderer sends a
commit-detail snapshot and full object ID, shows the short name, full local ref,
subject, configured signing state and local-only scope, and retains input after a
rejected plan or operation. Success refreshes refs/history, keeps the commit
selected and clears the completed draft.

The backend validates the snapshot/OID pair, short ref name, bounded nonblank
annotation, tagger identity, configured signing, idle Git state and absent tag at
planning. It rechecks relevant state under the shared repository lock, invokes
`git --no-replace-objects tag --annotate --file=- -- <name> <oid>` without force,
and verifies the annotated object, peeled target, HEAD, index and working-file
observation afterward. Existing Push paths still suppress automatic tag
following.

The release version is `0.2.0` in the package, Cargo manifest/lockfile and Tauri
configuration. Local release-smoke and artifact-collection helpers now read that
version from `package.json` instead of retaining a version-specific filename or
CLI assertion.

Final local checks against this working tree:

- `pnpm test`: **229 passed** across 24 files.
- `pnpm build` and `pnpm lint`: passed.
- `node scripts/ci-release.mjs check` validated all four `0.2.0` version
  sources; all **18** release-helper tests passed.
- `cargo test --manifest-path src-tauri/Cargo.toml --locked`: **198 active tests
  passed**, two explicit measurements ignored.
- Strict all-target Clippy passed both normally and with
  `--features native-smoke,tauri/custom-protocol`; `cargo fmt --manifest-path
  src-tauri/Cargo.toml -- --check` also passed.
- Focused backend cases prove an annotated nested-name tag at a non-HEAD commit,
  annotation/tagger metadata, exact peeling, configured-signing preview, unchanged
  HEAD and staged/unstaged/untracked bytes, duplicate/invalid-name refusal, blank
  annotation refusal, snapshot/OID mismatch refusal and active-operation blocking.
  Focused renderer cases cover exact action fields, full-target and local/signing
  preview language, cancel/retry retention, expired-token refresh without draft
  loss, success refresh, draft clearing and retained selected-row highlight.

No native desktop smoke, Windows run, signed-tag execution, package build or
installer check has been run for this 0.2.0 source. The previously
collected packages do not contain it. Broader edge/platform acceptance remains
listed in [Create tag design](TAG_DESIGN.md).

## 2026-10-15: complete hosted matrix; Windows loader and Git 2.56 fixed

Hosted run [38637478186](https://github.com/tenacioustechie/git-view/actions/runs/38637478186)
passes every check, test, package smoke and artifact-upload step at source
`61756141562f1b2c33b33cb68e0d2c7fcd4520bc` on Windows x64, macOS arm64,
macOS x64 and Linux x64. Because this was a `main` push rather than a version
tag, the guarded draft-release job was correctly skipped.

The Windows library harness now contains the Common Controls v6 manifest and
runs its tests instead of exiting with `STATUS_ENTRYPOINT_NOT_FOUND`. The first
hosted run after that correction revealed a second compatibility issue in Git
for Windows 2.56: `GIT_CONFIG_GLOBAL=NUL` and `GIT_CONFIG_SYSTEM=NUL` were
rejected as invalid paths. Product subprocess isolation and every direct Git
test/native helper now use Git for Windows' portable `/dev/null` path. The final
hosted job passes the full Rust suite, strict Clippy with `native-smoke`, the
Windows NSIS build, release CLI smoke checks and normalized artifact upload.

Windows 11 checkpoint `0bf6545` separately passed all **226 frontend tests**,
**187 active Rust tests** (two explicit measurements ignored), formatting and
Clippy, and **67 native desktop checks**, then built and smoke-checked the
3,104,891-byte unsigned NSIS installer. The hosted Git 2.56 compatibility
change is source-only and the final hosted matrix provides its package evidence.

## 2026-10-11: hosted package matrix and Windows loader diagnosis

Follow-up run [38092478028](https://github.com/tenacioustechie/git-view/actions/runs/38092478028)
passed the complete check, test, package, smoke and artifact-upload paths on
macOS arm64, macOS x64 and Linux x64. The Windows Server 2022 job cleared all
226 frontend tests and strict Clippy, then reproduced
`STATUS_ENTRYPOINT_NOT_FOUND` while Windows loaded the generated
`git_view-*.exe` Rust library-test process. This establishes that the failure is
not confined to the original Windows 11 workstation or Smart App Control.

The workflow now captures PE headers, imports, direct DLL resolution and
versions, the embedded manifest, and a direct loader probe when this test step
fails. It uploads those diagnostics before preserving the failed job result so
the missing entry point can be mapped to its importing dependency rather than
guessed.

The first diagnostic run reached a separate Windows renderer timing limit before
the Rust gate: the progressive three-repository status test completed only its
first update within Testing Library's default one-second wait. Its completion
wait now allows five seconds while retaining every intermediate-state,
selection, filter, navigation and final-state assertion.

The next run uploaded the intended diagnostics, but its first probe selected a
newer zero-test `git_view-*.exe` sibling rather than Cargo's failing library-test
hash; that sibling loaded successfully and therefore did not identify the
missing entry point. The workflow now retains Cargo's exact test log and uses
the failed executable name from that log for PE, import, manifest and direct
loader inspection.

The corrected probe reproduced the same failure on Windows 11 and selected the
exact library harness. That executable imports `comctl32.dll` but has no resource
section, while the successfully loaded zero-test sibling contains the required
Common Controls v6 manifest. Cargo's test-only linker directive reached binary
and integration harnesses but omitted the library unit-test harness. The build
script now disables Tauri's equivalent bin-only manifest resource and supplies
the same manifest through the general final-target linker directive. This gives
the library harness and app binaries one resource each without duplicate
resource ID 1.

Windows checkpoint `0bf65455813d99ba650f75a8474eac4eab8ec8c0` verifies the
fix: all **226 frontend tests**, **187 active Rust tests** (two explicit
measurements ignored), formatting/Clippy, and **67 native desktop checks** pass
on Windows 11 x64. The native suite includes the current group-push workflows
and complete repository mutation/recovery coverage. A release build produced
and smoke-checked `git-view.exe` and the 3,104,891-byte unsigned NSIS installer
`Git View_0.1.0_x64-setup.exe`. Hosted Windows Server confirmation remains
pending until this checkpoint is pushed and its matrix run completes.

## 2026-10-09: automatic four-platform packages and guarded draft releases

The GitHub workflow now runs for pull requests, `main` pushes, version tags and
manual dispatches. Its matrix builds macOS arm64 and Intel x64 DMGs, a Windows
x64 NSIS installer, and Linux x64 DEB/AppImage packages. Each job runs the locked
frontend and Rust gates, checks the release executable, emits normalized package
names and a manifest binding sizes/checksums to the exact source revision, and
uploads only those files. Actions are commit-pinned and checkout credentials are
not retained.

Tag builds require `v<version>` to match all four version sources. A separate
least-privilege job accepts exactly four platform artifacts, rejects missing,
extra, empty, symlinked, renamed, revision/version/checksum-mismatched inputs,
generates `SHA256SUMS.txt`, verifies that the remote tag still resolves to the
tested commit, and creates a new draft GitHub Release. It does not overwrite or
publish a release. Non-tag jobs retain read-only repository permission.

Local preparation passes `node scripts/ci-release.mjs check`, all **18** Node
packaging/release tests, `pnpm typecheck`, `pnpm lint`, all **226** frontend tests
in 24 files, the production frontend build, Rust formatting, `git diff --check`,
the release CLI smoke check, and the workflow's locked ad-hoc-signed macOS DMG
command. The resulting local package is
`src-tauri/target/release/bundle/dmg/Git View_0.1.0_aarch64.dmg`.
The first DMG attempt could not run its temporary disk-image operation inside
the restricted command sandbox; the same command passed with macOS disk-image
access, so this was an execution-environment restriction rather than a package
failure. The hosted matrix remains unverified until the pushed workflow runs.
The local run also caught and corrected a smoke-path error: DMG packaging removes
the intermediate app bundle, so every platform now checks the retained release
executable in `src-tauri/target/release`.

The configured Windows test host was unreachable during preparation because
`thinkpadbm` did not resolve, so the outstanding `STATUS_ENTRYPOINT_NOT_FOUND`
diagnostic was not rerun. The new hosted Windows Rust gate will provide an
independent environment comparison; it is not treated as passing evidence before
that run completes.

The first hosted run, [37913674192](https://github.com/tenacioustechie/git-view/actions/runs/37913674192),
proved the full macOS arm64 path, including 226 frontend tests, 196 Rust tests,
DMG collection and artifact upload. Linux, Windows x64 and Intel macOS each
stopped at the same existing 10,000-line split-diff renderer test after 5.5–5.8
seconds exceeded Vitest's default 5-second per-test limit; their Rust/package
steps therefore did not run. The test still renders and asserts every bounded
row. Its explicit timeout is now 15 seconds so slower hosted runners can complete
the established acceptance rather than weakening its coverage. A follow-up
hosted run is required for those three platform results and the Windows loader
comparison. The 11 October entry records that follow-up.

## 2026-10-05: B2 committed; B3 configured-upstream group push

Committed B2 implementation/tests/docs as `2edd67c` (`Add progressive group status
with cancelable bounded scans`). The commit-preparation typecheck and
`git diff --check` pass. No push was requested or performed.

The subsequent working tree implements the recommended configured-upstream-only
B3 slice: **Push group upstreams**, matching/selected scopes, full source commit
and named-remote/full-branch review, fixed candidates, independent outcomes and
explicit fresh retry previews. Uncommitted content stays local; ambiguous or
missing upstreams, differing push-remote overrides, detached/unborn/in-progress
or busy repositories and unsupported push configurations are skipped.
Each execution revalidates configuration/status and sends the reviewed commit ID
instead of resolving a possibly moved branch. No force, follow-tags, submodule
push, automatic fetch or upstream setup is introduced. Remote branch creation is
possible if the configured branch was deleted remotely. Queued cancellation does
not terminate already-running Git pushes; successful remote changes remain.

Context7's official Git documentation on explicit refspecs, push URLs and
`push.default` informed destination resolution and rejection of ambiguous
configuration. Existing shared push safeguards reject mirror/multi-URL/unsupported
configured refspecs. Push command errors (including single-repository pushes)
are now conservatively uncertain and instruct inspection of remote state before
retrying; no error is treated as proof of rollback.

Five new disposable integration tests cover exact differently named upstreams,
dirty-byte preservation, alias/idempotent results, omitted tags, missing upstream
and detached/unborn skips, ambiguous configuration, changed config/HEAD/project,
non-fast-forward partial failure, explicit retry, cancellation before starting,
three already-running pushes finishing while queued work is canceled, and a
pre-push hook moving local HEAD without publishing its unreviewed commit.
Three new renderer tests cover frozen push previews, hidden selected members,
draft guards, retained result metadata and selected retry review without execution.

Mac full `cargo test --manifest-path src-tauri/Cargo.toml --locked` passes
**196 tests**, with two explicit measurements ignored. Log:
`/tmp/git-view-b3-mac-rust.log`. `pnpm test -- --maxWorkers=2` passes **226 tests
in 24 files**; lint, typecheck, formatting, strict all-target native-smoke Clippy
and smoke builds pass. An initial smoke-only fixture used unsupported JSON macro
syntax around an array `.map`; this compile failure was corrected before the
passing Clippy/build. Product tests were not weakened.

Windows uses a checked temporary source patch over clean
`4a81e31c5a2ac9d3b7176a1adf26fd4a196dc7f8`, including the new push module.
The full gate again stops before library tests run with
`0xc0000139 / STATUS_ENTRYPOINT_NOT_FOUND`; this is not a complete Windows
backend pass and is distinct from the earlier Smart App Control event.
The focused `cargo test --manifest-path src-tauri/Cargo.toml --locked --test
acceptance group_push` passes **all five new tests**. Frontend **226 tests**,
lint/typecheck pass. Remote orchestration log: `/tmp/git-view-b3-windows.log`.
Windows strict all-target native-smoke Clippy and smoke builds also pass. Native
report `C:\codeme\git-view\.tools\GitViewNativeSmoke-990c673945f649a887409113c6748346.json`
passes **67 checks**. After verifying the temporary source files still matched
their tested hashes, the patch was reversed and the Windows checkout was verified
clean at its original baseline. These focused/native passes do not resolve the
full backend test-loader failure above; security policies were not changed.

Mac native report `/tmp/git-view-group-push-mac-20261005.json` passes **67 checks**.
The two new DOM/IPC checks verify exact-source/upstream preview without mutation,
one successful local-remote push, one remote-hook rejection, one missing-upstream
skip, preserved dirty bytes, retained source/destination activity and an explicit
selected retry preview canceled without another push. All network mutations in
these tests target disposable local remotes, not GitHub.

Normal `pnpm tauri build --bundles app` passes; the rebuilt unsigned Mac app is
`src-tauri/target/release/bundle/macos/Git View.app`, with normal assets
`index-BkwDAlaI.css` and `index-Cuz8PwMO.js`. Installed apps and collected release
packages were not replaced. Guides/contracts were checked against the controls;
85 local documentation file links and `git diff --check` pass. README entry points
and project-file schema remain unchanged. This section records the B3
implementation checkpoint; no push or release publication was performed.

## 2026-10-05: B2 progressive group status

Working tree based on `600f601` implements progressive saved-project opening,
reload and refresh. Ordered placeholders become ready/unavailable independently;
refresh preserves old values with pending labels. Four shared catalog read
permits and a four-task scan window bound work. Stop status scan preserves partial
results; manual Refresh retries. Scan IDs guard cancellation/publication, including
same-revision replacements. Renderer generation/effect cleanup rejects late
responses. Batch previews wait for complete status; filters, selection and
repository navigation remain available. Create/save still await status. B3 batch
push and larger-scale tuning remain separate work.

Context7's React async-effect cleanup guidance informed the renderer's explicit
disposed/generation guards and sequential polling cleanup. Four new Rust tests
cover a gated slow first member in a 15-member real-Git fixture, missing members,
partial results, cancellation/permit release, old cancellation tokens, external
edits, same-revision replacement, save/reload and empty projects. Four new renderer
tests cover partial delivery, filters/hidden selection/navigation, cancellation,
late replies after reload/unmount, honest loading labels and unavailable results.
The native harness adds two real DOM/IPC checks using a test-build-only read gate;
normal application builds contain no gate.

Mac checks pass: **223 frontend tests in 24 files**, lint, typecheck, formatting,
strict all-target native-smoke Clippy, and full **191 Rust tests**, with two
explicit measurements ignored in the ordinary run. Commands:

```sh
pnpm test -- --maxWorkers=2
pnpm lint
pnpm typecheck
cargo fmt --manifest-path src-tauri/Cargo.toml -- --check
cargo test --manifest-path src-tauri/Cargo.toml --locked
cargo clippy --manifest-path src-tauri/Cargo.toml --locked --all-targets --features native-smoke -- -D warnings
cargo test --manifest-path src-tauri/Cargo.toml --locked --lib catalog::scan::tests::progressive_group_measurement -- --ignored --nocapture
VITE_NATIVE_SMOKE=1 pnpm build
cargo build --manifest-path src-tauri/Cargo.toml --locked --features native-smoke,tauri/custom-protocol
python3 scripts/native-smoke.py /tmp/git-view-progressive-mac-20261005-rerun.json
```

Explicit debug macOS arm64 measurement (separate fresh, small, local empty
repositories; fixture creation excluded) passes:

| Members | Initial snapshot | First checked row | Complete sweep |
| --- | --- | --- | --- |
| 15 representative | 2.14 ms | 27.65 ms | 78.15 ms |
| 25 regression | 0.51 ms | 24.49 ms | 202.47 ms |
| 100 separate stress | 1.62 ms | 19.60 ms | 411.00 ms |

These are backend measurements, not WebView render timings or a performance
guarantee for large/remote/dirty repositories or the 1,000-member file limit.

Mac first report `/tmp/git-view-progressive-mac-20261005.json` passed 63 checks,
including both new B2 checks, then failed the existing final compact-history
divider focus assertion. No assertion or product code was changed in response.
The unchanged rerun `/tmp/git-view-progressive-mac-20261005-rerun.json` passes
**all 65 checks**. The isolated focus failure remains recorded as a flaky native
acceptance observation, not silently counted as a first-run pass.

Windows source was temporarily staged over clean checkout
`4a81e31c5a2ac9d3b7176a1adf26fd4a196dc7f8` using the actual current source diff,
including new scan files. Frontend **223 tests**, lint/typecheck, strict
native-smoke all-target Clippy and native builds pass. The focused native report
`C:\codeme\git-view\.tools\GitViewNativeSmoke-ebfd17fa9a1e418c93d1e96dd81da35d.json`
passes **all 65 checks**, including progressive partial delivery, navigation,
stop/retry and retained selection.

The full Windows backend gate is **not passed**: an explicit rerun stops at
`git_view-dcc876395506a5a1.exe` before library tests execute, with exit
`0xc0000139 / STATUS_ENTRYPOINT_NOT_FOUND`. This is a loader failure, not a test
assertion and not established as the earlier Smart App Control block below.
The latest queried Code Integrity event was still the earlier cherry-pick event;
do not conflate the two. Log: `/tmp/git-view-b2-windows-finish.log`. Library test
loader/import/manifest diagnosis and a complete Windows backend rerun remain open.
No security settings were changed.

The first remote restoration check exceeded Windows' command-line length before
altering files. Retrying SHA-256 verification in short batches confirmed every
staged source file, then reverse-applied only the exact temporary patch and
verified the original Windows checkout clean. Test-only new source files were
removed there by that reversal; their originals remain in this Mac worktree.
No commits, push, release publication or installed-app replacement was performed.

Normal `pnpm tauri build --bundles app` also passes. The refreshed unsigned local
Mac app is `src-tauri/target/release/bundle/macos/Git View.app`, built from this
working tree; normal assets are `index-BkwDAlaI.css` and `index-CGmboOYv.js`.
The smoke-only harness/gate is excluded. Guide controls and current roadmap
wording were reviewed; 82 local documentation file links, formatting and
`git diff --check` pass. README entry points and project-file schema are unchanged.

## 2026-10-05: committed B1 checkpoint and confirmed Windows policy diagnosis

Committed test-wait fixes as `214ce1e` (`Stabilize asynchronous renderer and native
smoke assertions`) and B1 with its tests/docs as `8c8c3e4` (`Add reviewed group
branch switching with guarded per-repository execution`). The implementation and
native evidence below describe the same source now captured by these commits.
The commit-preparation rerun of `pnpm test -- --maxWorkers=2`, `pnpm lint`,
`pnpm typecheck` and `git diff --check` passes (219 frontend tests in 24 files).
No native suites were repeated for this documentation-only diagnosis.

A read-only query of the Windows Code Integrity Operational log found event
**3077**, record **7429**, at **2026-10-05 01:29:13 UTC**, naming Cargo as the
launcher and `src-tauri/target/debug/deps/git_cherry_pick-4dd04b57cbe5490d.exe`
as the blocked image. The enforced policy is **VerifiedAndReputableDesktop**,
with status `0xc0e90002` (the run reported Win32 error 4551). An Authenticode
query confirms the executable is not digitally signed. The policy name identifies
[Smart App Control enforcement](https://learn.microsoft.com/en-us/windows/apps/develop/smart-app-control/test-your-app-with-smart-app-control),
not a Git View application error or a failing test assertion: this executable
was refused before its tests could run.

[Microsoft's Smart App Control FAQ](https://support.microsoft.com/en-us/windows/security/threat-malware-protection/smart-app-control-frequently-asked-questions)
explains that unknown unsigned code can be blocked and that there is no per-app
allow exception. The observation establishes a trust-policy block, not a malware
finding. The full Windows Rust gate remains incomplete even though the separate
63-check native suite passed. No policy, registry, Defender exclusions, signing,
or machine configuration was changed. Follow-up is to choose a supported signed
test-build workflow or an appropriate dedicated Windows development/test
environment, then rerun the full gate; this diagnostic does not authorize a
security-policy change.

## 2026-10-05: C3 committed; B1 reviewed group branch switching

Committed completed blame as `9a5ee62` (`Add revision-scoped blame and attribution
commit inspection`). The subsequent working tree implements the first group
operations slice: **Switch group branch**, one shared existing local branch name,
matching/selected scopes, per-member source/target review, explicit skips,
independent results, cancellation and newly planned retries retaining the original
target. Per-repository targets, remote branch creation, implicit stash/fetch/pull,
and cross-repository rollback are excluded. B2 progressive status and B3 explicit
batch push remain future work.

The shared existing-branch switch also rejects symbolic targets and targets in
another worktree, explicitly disables ignored-file overwrite and submodule
recursion, and verifies resulting HEAD. Hook errors can occur after mutation and
are reported as uncertain, without rollback. Git's official
[switch](https://git-scm.com/docs/git-switch) and
[checkout](https://www.kernel.org/pub/software/scm/git/docs/git-checkout.html)
documentation informed these options. Context7's React state-snapshot guidance
informed capturing reviewed input and member selections rather than consulting
later form edits during confirmation/retry.

Five new disposable-repository integration tests cover mixed eligibility and
aliases, moved/symbolic refs, dirty changes after preview, exact branch filters,
external project changes, ignored-file collisions, post-checkout hook failures,
literal target validation, cancellation, and no submodule recursion even with
recursive user configuration. Five new renderer tests cover fixed previews,
hidden selected members, saved retry targets, unsaved project edits and missing
retry metadata. The native harness adds actual DOM preview/confirmation of five
members and independent Git verification of the one eligible switch, four skips,
retained target and preserved dirty bytes.

Mac full `cargo test --manifest-path src-tauri/Cargo.toml --locked` passes
**187 tests**, with the existing performance measurement explicitly ignored.
Strict all-target native-smoke Clippy and formatting pass.
`pnpm test -- --maxWorkers=2` passes **219 tests in 24 files**, with lint,
typecheck and smoke frontend/native builds passing.

Early verification issues are retained here rather than counted as passes:
the smoke-only fixture initially had a JSON macro syntax error (corrected);
the first Mac native report `/tmp/git-view-group-switch-mac-20261004.json`
timed out after 26 checks in the existing Combine commits selection test.
The harness now waits for the specific one-commit rejection and reacquires live
controls/selection after renders. Two later native attempts timed out without
reports after normal Rust tests replaced the smoke-enabled debug executable;
the final workflow rebuilds smoke last. The initial Windows connection timed out
before any source copy. Once reachable, a full Windows run failed in the existing
WorkingDiff stale-plan test, which checked refreshed diff calls before asynchronous
refresh completed; it now awaits those calls. That temporary source copy was
hash-checked and reversed, restoring the clean checkout before the rerun.

The final fresh smoke build and
`python3 scripts/native-smoke.py /tmp/git-view-group-switch-mac-20261005-final.json`
pass **all 63 Mac native checks**, including both new group-switch checks and
all existing Combine commits, reload, keyboard and compact-window checks.
Windows full `scripts/windows-verify.ps1` rerun passes **219 frontend tests**,
lint/typecheck, **25 library tests, 11 acceptance tests (including all five new
group tests), and 5 blame tests**. It then stops before running the cherry-pick
integration binary: Windows Application Control reports OS error 4551. No
security policy was changed and no full Windows Rust-suite pass is claimed.
Temporary source copies were based on clean Windows checkout
`4a81e31c5a2ac9d3b7176a1adf26fd4a196dc7f8`, hash-checked before reversal and
restored clean. The separate `scripts/windows-native-verify.ps1` run passes all
**219 frontend tests and 63 native checks**, typecheck/lint, strict all-target
native-smoke Clippy and smoke builds. Its report is
`C:\codeme\git-view\.tools\GitViewNativeSmoke-88fcbd2cf537443e9c2efa9110c97f5f.json`.
This final source copy was also hash-checked and reversed, restoring the clean
Windows checkout. This native pass does not replace the blocked full Rust gate.

`pnpm tauri build --bundles app` passes and rebuilds the unsigned normal Mac app
at `src-tauri/target/release/bundle/macos/Git View.app` with assets
`index-T1Vl0_7d.css` and `index-4IpLWutM.js`. Installed apps and collected release
packages remain unchanged; no Windows installer was rebuilt. Guide, inventory,
README, roadmap, product scope, contracts and acceptance criteria now describe
the actual B1 controls and exclusions. Final local-link/anchor check covers
108 links with no failures; `git diff --check` passes.
No user application was closed; mutation tests use disposable repositories.
No push or release publication was performed. B1 working changes are uncommitted.

## 2026-10-03: C2 committed; C3 committed-revision blame

Committed the completed file-history slice as `9266e9b` (`Add read-only file
history with revision-scoped paging`). The subsequent working tree adds Blame
from working/historical file previews, exact selected-commit or recorded-HEAD
attribution, selected comparison-parent/original-path reads, shallow boundaries,
and read-only attributed-commit details and patches. Whole-file rename origins
use Git blame; this does not change C2's literal-path semantics. Uncommitted-byte
attribution, extra moved/copied-line detection and ignored-revision support are
excluded. Binary/non-UTF-8/nonregular files and limits (2 MiB, 10,000 lines,
30 seconds, bounded output) have explicit outcomes without partial attribution.

[Git's blame documentation](https://git-scm.com/docs/git-blame) informed the
line-porcelain parser, whole-file rename behavior and cleared ignore-revs files.
Context7's official React guidance informed effect cleanup that rejects stale
blame, commit and diff results. Six new renderer tests cover token-based reads,
parent navigation, read-only patches, literal markup, stale responses, empty/error/
unavailable/shallow states, 200-line paging and focus. Five new disposable-repo
integration tests plus one parser test cover exact revision/content, CRLF and
missing final newline, pattern-looking Unicode paths, rename origins, raw author
identities despite mailmap, ignored revisions/replacement refs, unchanged index/
HEAD/working bytes, root/unborn/deleted states, frozen working HEAD, text/byte/line
limits, shallow drift/grafts and actual merge-parent selection.

Mac verification: `cargo test --manifest-path src-tauri/Cargo.toml --locked`
passes **182 tests**, with the existing performance measurement explicitly
ignored; strict all-target native-smoke Clippy and formatting pass. Final
`pnpm test -- --maxWorkers=2` passes **214 tests in 24 files**, with lint,
typecheck and normal/smoke builds passing. An initial unrestricted frontend run
had one timeout in the existing 10,000-line split-rendering test during concurrent
checks; reduced-worker reruns pass without changing that test or its timeout.
Early typechecks caught and corrected a TypeScript identity alias and a widened
test-fixture literal before final verification.

The first Mac native report `/tmp/git-view-blame-mac-20260930.json` passed the new
Blame check but failed later at the existing responsive branch-divider focus
assertion. A same-build retry passed all 61 checks. After compact-layout/focus
polish, the final fresh smoke build and
`python3 scripts/native-smoke.py /tmp/git-view-blame-mac-20261002-final.json`
pass **all 61 checks**. The filename reflects its queued invocation; the final
run completed on 3 October. The new check reads actual selected-commit content,
opens its real attribution patch, confirms no staging controls, switches to the
comparison parent's content and closes with focus return. No user app was closed.

Windows full `scripts/windows-verify.ps1` passes **214 frontend tests, 173 Rust
tests** (one separate ignored performance measurement), lint/typecheck, strict
all-target Clippy, smoke builds and **61 native checks**. Report:
`C:\codeme\git-view\.tools\GitViewNativeSmoke-8860fb543214477a8b10598057370d77.json`.
The existing verifier ran through encoded PowerShell over temporary source
copies on clean baseline `4a81e31c5a2ac9d3b7176a1adf26fd4a196dc7f8`.
Copied-file hashes were checked before reversing the patch; the checkout was
restored clean. The final-source `scripts/windows-native-verify.ps1` rerun also
passes all 214 frontend tests, typecheck/lint, strict native-smoke Clippy, build
and 61 native checks, including the final compact-layout focus adjustment.
Report: `C:\codeme\git-view\.tools\GitViewNativeSmoke-8c9e13b7583b4d3c9a465925d94b1878.json`.
Its copied files were hash-checked and reversed too, leaving the checkout clean.

An isolated mutation-disabled browser preview checked the desktop layout and
800×580 minimum window. Review replaced the crowded compact split with full-width
commit inspection and removed duplicate patch headings; the final compact patch
has about 124px of visible content below its 50px toolbar, with no body overflow.
Real keyboard opening, line inspection, Back to lines, paging, version selection,
Escape and opener focus were checked. The preview files/tab/server were removed
and the viewport reset. Complete VoiceOver/NVDA acceptance remains unverified.

`pnpm tauri build --bundles app` rebuilt the unsigned Mac bundle at
`src-tauri/target/release/bundle/macos/Git View.app`, with normal assets
`index-DXNVB5HT.css` and `index-DW649f0W.js`. Installed apps and previously collected
release packages are unchanged; no Windows installer was rebuilt. Guide,
inventory, contracts, README and roadmap describe actual controls and exclusions.
Final documentation review on 4 October checked 103 local links/anchors and
`git diff --check`; both pass. C3 changes remain uncommitted; nothing was pushed
or published.

## 2026-09-29: C2 initial literal-path file history

The preceding diff slice is committed as `5df7c24` (`Add saved side-by-side diffs
and hunk navigation`). The new working tree adds File history above working and
historical diffs. Its read-only dialog preserves the underlying workspace/draft,
uses backend-issued source/file IDs, freezes the selected commit or observed
working HEAD, and pages 200 commits at a time with a 30-second page deadline.
Current/previous paths at recorded renames are explicit choices; automatic rename
following and arbitrary-path entry are not implemented. The inspector uses real
commit parents and raw path matching, with inherited binary/large-diff limits.
Shallow ancestry, reused filenames and former-directory descendants have explicit
scope guidance. C3 blame remains the next inspection candidate.

Git 2.51.2 was used locally. Git's official log documentation informed the explicit
rename-following limitation; Context7's official React effect-cleanup guidance
informed rejection of stale history, commit and diff responses. Five new real-Git
integration tests cover literal Unicode/pattern-looking paths, deletion/root
history, excluded side branches, recorded renames and previous-path previews,
205-commit stable pagination after branch movement, invalid cursors/membership,
unborn/shallow/graft handling, real merge parents and unchanged index/HEAD bytes.
Six new renderer tests cover opaque request IDs, parents/read-only previews,
out-of-order results, paging failure/retry, empty/shallow states and keyboard focus.

Local `pnpm test` passes **208 tests in 23 files**; lint, typecheck/normal and smoke
builds, `cargo test --manifest-path src-tauri/Cargo.toml --locked`, and strict
all-target native-smoke Clippy pass. The full Rust run keeps the existing explicit
performance-measurement test ignored; it was not silently treated as passed.
Initial renderer checks exposed an unsupported test event helper and a real
focus-return bug: the opening control is now captured before React autofocus.

An isolated mutation-disabled browser fixture verified the desktop and 800×580
layouts, real keyboard opening/Tab/Escape/focus return, previous-path selection,
split layout and hunk focus. Review removed a redundant file-list column that
crowded the compact patch; the final compact diff has a 219px scrollable viewport
without body overflow. The preview files, server and tab were removed and the
viewport override reset. Full screen-reader acceptance remains unverified.

`python3 scripts/native-smoke.py /tmp/git-view-file-history-mac-20260929.json`
passes **all 60 Mac native workflow checks**. The new check opens historical file
history, verifies four actual ancestor commits while excluding a side branch,
loads an older real patch without staging controls or false graph edges, then
closes with focus return.

Windows also passes **208 frontend tests, all 167 Rust tests** (one separate
performance measurement ignored), typecheck, lint, strict all-target Clippy,
the smoke build and **all 60 native workflow checks**. The local full Rust run
passes 176 tests, with the same explicit ignored measurement. Windows report:
`C:\codeme\git-view\.tools\GitViewNativeSmoke-a967016deaed4dba9540af0090a5cec6.json`.
The existing `scripts/windows-verify.ps1` was invoked through direct encoded
PowerShell, with temporary renderer/backend/test source copies over clean Windows
baseline `4a81e31c5a2ac9d3b7176a1adf26fd4a196dc7f8`. Exact copied-file hashes were
verified before reversing the patch, leaving the Windows checkout clean. No
Windows installer was rebuilt or installed. The final native checks use the same
product source on both platforms.

`pnpm tauri build --bundles app` rebuilt the unsigned Mac bundle at
`src-tauri/target/release/bundle/macos/Git View.app`, with normal assets
`index-BVDSHNE_.css` and `index-CVZIDfCk.js`. The installed app was not replaced.
The guide, inventory, contracts, README and roadmap describe the initial scope;
126 local documentation links/anchors and `git diff --check` pass. The new slice
remains uncommitted; nothing was pushed or published.

## 2026-09-29: C1 side-by-side diffs and hunk navigation

Committed the preceding activity drawer as `7703dc3` (`Add read-only repository
activity drawer`), retaining its Windows acceptance gap. The new working-tree
C1 slice adds saved Unified/Side-by-side layouts for working, historical and stash
text previews, plus working/history Previous/Next hunk navigation. Split rows
pair adjacent removal/addition blocks by position, leaving explicit gaps. Notes,
line numbers and text stay on their original side; combined diff headers fall
back to unified text. Mutation patches are never reconstructed from display rows.

Both layouts cap rendering at 10,000 patch lines with an explicit warning.
Display-limited working previews disable hunk mutation; existing backend limits,
binary/truncated states and exact hunk tokens remain authoritative. Layout is an
additive version-1 View preference: older settings default to Unified and Reset
restores it. Syntax highlighting, intraline matching and editable conflict views
remain deferred. Context7's official React guidance informed parent-controlled
layout state and memoized pure display calculations.

`pnpm test` passes **202 tests across 22 files on macOS and Windows**. The 13 new
tests cover unequal blocks, insertions/deletions, multiple hunks, no-newline notes,
literal markup/CRLF, combined fallback, both rendering bounds, older preferences,
saved layout without refetch/mutation, keyboard hunk focus and exact staging tokens.
Typechecking, lint, smoke builds and Windows strict native-smoke Clippy pass.
No backend execution changed; the complete Rust suite was not repeated.

Browser review of an isolated mutation-disabled repository preview found and
fixed a CSS class collision that expanded blank split cells. Final inspection
verified compact aligned rows, retained markers, layout switching and keyboard
hunk focus. At 800×580 the diff scrolls horizontally without body overflow and
the layout/navigation controls remain usable. Temporary fixture files/server/tab
were removed and the viewport override reset. Screen-reader acceptance remains
unverified.

`pnpm tauri build --bundles app` rebuilt the unsigned Mac app at
`src-tauri/target/release/bundle/macos/Git View.app`, using normal assets
`index-CIOd1mBS.css` and `index-DRtlNcPy.js`. The user closed the installed Mac app
before native testing. The first Mac run reached 21 checks, including historical
split alignment/navigation, before the 240-second runner timeout; its checkpoint
is `/tmp/git-view-split-mac-20260929.progress.json`. This is not a full-suite pass.
The unchanged retry passes **all 59 native workflow checks** with
`python3 scripts/native-smoke.py /tmp/git-view-split-mac-20260929-final.json`.
It verifies the same split-view, exact mutation and reload scenarios as Windows
below. The initial timeout's cause was not established. The normal frontend
build was restored after compiling the smoke-only binary; final local lint,
202 tests and the normal production build pass.

The first Windows run reached 48 checks before an older hunk-test selector looked
only for `pre` markup. Its incomplete report is
`C:\codeme\git-view\.tools\GitViewNativeSmoke-f1104619632342538e9ed9908d1a1397.json`.
The selector now accepts either actual diff layout without weakening backend
index/content assertions. The corrected Windows suite passes **all 59 native
workflow checks**, including historical alignment, hunk focus, saved layout across
WebView reload, exact hunk stage/unstage/partial-commit contents and the activity
drawer. Report:
`C:\codeme\git-view\.tools\GitViewNativeSmoke-805b102e35fe452dabee977cf22047b2.json`.
This closes the preceding activity slice's Windows native acceptance gap for the
current working tree. Verification used temporary renderer source copies over
clean Windows baseline `4a81e31c5a2ac9d3b7176a1adf26fd4a196dc7f8` and the existing
`scripts/windows-native-verify.ps1` through a direct encoded PowerShell invocation.
Both attempts verified exact copied-file hashes before reversing the patches;
the Windows checkout is clean. No Windows installer was rebuilt.

The guide, feature inventory, README, product scope and C1 plan describe the
implemented controls and limits. All 125 local documentation links/anchors and
`git diff --check` pass. New C1 changes remain uncommitted; nothing was pushed or
published and no installed app was replaced.

## 2026-09-29: Repository activity drawer

Committed keyboard/accessibility polish as `dd38547` (`Polish keyboard navigation
and shortcut discoverability`). The following uncommitted frontend slice adds a
read-only repository activity drawer: collapsed latest/active/attention summary,
All/Needs attention filtering, the latest 30 matches plus older active work,
state/time context, explicit uncertainty/truncation warnings and expandable
backend diagnostics. Project batch controls and Git execution are unchanged.
Context7's official React guidance informed ref-based focus and lifecycle handling.

Local `pnpm test` passes **189 tests across 22 files**, including six new drawer
tests for keyboard focus/Tab/Escape, filtering, plain-text diagnostics, bounded
lists retaining active work, live updates/expanded details and dialog priority.
An existing squash-status assertion was scoped to the named Git-operation status
now that the footer also exposes a status. Typechecking, lint and smoke builds
pass; no backend behavior changed, so the full Rust suite was not repeated.

An isolated mutation-disabled repository preview verified the actual drawer at
the default desktop size and 800×580: keyboard opening, attention filtering,
expanded details, keyboard scrolling and Escape dismissal. Results remain
bounded and independently scrollable while repository controls remain available.
Temporary preview files/server/tab were removed and viewport sizing restored.

The first Mac native run passes the new real failed-commit drawer check, then
stops after 41 checks because older stash/hunk assertions expected the previous
combined action/status markup. Those assertions now read the separate humanized
action and status fields. The incomplete report is
`/tmp/git-view-activity-mac-20260929.json`; it is not a full-suite pass.

The corrected Mac suite passes **all 57 native workflow checks** with
`python3 scripts/native-smoke.py /tmp/git-view-activity-mac-20260929-final.json`.
The new check opens a real failed commit in the drawer, filters and expands its
backend diagnostics, closes with Escape/focus return, and verifies the draft
and actual HEAD are unchanged. Existing reload, stash, hunk and rebase workflows
also pass. `pnpm tauri build --bundles app` rebuilt the unsigned Mac app at
`src-tauri/target/release/bundle/macos/Git View.app`; normal assets are
`index-DqSr8mzx.css` and `index-DUb9RZa6.js`. No installed app was replaced.

Windows verification was attempted from a clean `4a81e31` checkout using a
temporary source delta and `scripts/windows-native-verify.ps1`. Its SSH runner
stalled before returning test output; a diagnostic probe found no active
Git View/Cargo/Node process and no new native report. The identified test SSH
connection was stopped so the orchestrator could hash-check and reverse its
source copy. Exact hash verification and reversal completed successfully, leaving
the Windows checkout clean. No installed Windows app was changed, and no Windows
test pass is claimed for this activity slice.

Guide/inventory review date is 29 September. All 125 local documentation
links/anchors and `git diff --check` pass. Full screen-reader acceptance, persisted
operation history and a unified project/global activity drawer remain outside
this slice. New activity changes are uncommitted; nothing was pushed or published.

## 2026-09-29: Keyboard and accessibility polish

Working tree based on `fa49114` adds an app-bar Shortcuts reference, native-platform
key labels, hinted repository Find/Refresh commands and project filter/refresh
shortcuts. Menus support first/last opening, eligible-command navigation, normal
Tab traversal and focused empty/reference panels. History keyboard navigation
retains a stable focus target and exposes selected-commit live text. Shortcuts
respect dialogs, composition and handled events. Context7's official React
guidance informed listener cleanup and ref-based focus management.

`pnpm test` passes **183 tests across 21 files** on macOS and Windows;
`pnpm lint`, `pnpm typecheck` and production/smoke frontend builds pass. Windows
also passes strict native-smoke Clippy. Added tests cover real simulated
Tab/Shift+Tab, menu ordering, hidden/disabled controls, text editing, empty help,
dialog priority, platform labels, project scope, history focus and responsive
divider removal. No backend behavior changed; the complete Rust suite was not
repeated.

An isolated, mutation-disabled browser fixture verified actual keyboard opening,
Tab exit, Escape focus return, project primary-F and search clearing, More command
navigation, stable virtual-history focus and accessible selected text. Resizing
from a focused branch divider to 800×580 restored scope-button focus; the reference
stayed bounded and keyboard-scrollable. Temporary fixture files, server and tab
were removed, and browser sizing restored.

Initial native runs on both platforms stopped after 27 checks because the new
live-status span displaced the virtual spacer expected by the performance test.
The harness now explicitly selects that spacer. The Windows rerun passes **all
56 native workflow checks**, including the new keyboard scenarios and divider
focus restoration, with report
`C:\codeme\git-view\.tools\GitViewNativeSmoke-8c4bb7ef5ef94075b1dd33e02bd1f6ee.json`.
Command: `python3 scripts/windows-remote.py scripts/windows-native-verify.ps1`.
The checkout started clean at `4a81e31`; temporary source copies were hash-checked
and reversed after testing, leaving it clean. Installed Windows apps and packages
were not changed.

The second Mac run (`/tmp/git-view-keyboard-mac-20260927-final.json`) reached 54
checks before failing the divider-to-compact-scope focus assertion. The diagnostic
rerun (`/tmp/git-view-keyboard-mac-20260929-focus.json`) stopped after 13 checks:
test-only opening-History preferences left by the prior failure changed the next
run's starting view. New suites now clear only their isolated preference key;
reload checkpoints preserve it. The resize test also waits for the View popover
to close and verifies divider focus before resizing. These incomplete runs are
not full-suite passes.

The isolated Mac rerun passes **all 56 native checks**, including verified divider
focus before resizing and visible compact-scope focus afterward:
`python3 scripts/native-smoke.py /tmp/git-view-keyboard-mac-20260929-isolated.json`.
Waiting for the View popover to finish closing resolves the earlier resize-test
failure; no additional product focus change was needed. Both passing platform
runs use the same product source; the Windows run predates only the harness's
fresh-suite preference reset and added resize precondition/diagnostics.

The unsigned Mac app was rebuilt with `pnpm tauri build --bundles app` at
`src-tauri/target/release/bundle/macos/Git View.app`; normal assets are
`index-CTgda3B6.css` and `index-CAvzbe4O.js`. No installed app was replaced.
Guide/inventory review date is 29 September; README and product scope are aligned.
All 124 local documentation links/anchors and `git diff --check` pass.
Full OS-process preference-restart checks, exhaustive workflow Tab traversal and
VoiceOver/NVDA acceptance remain unverified. Changes remain uncommitted; nothing
was pushed or published.

## 2026-09-27: Compact History navigation

Working tree based on `294fd01`, including the uncommitted view/panel preferences
from 26 September, adds a compact History branch/scope panel at widths up to
1,000 pixels. A scope button above search opens the scrollable panel; choosing
a scope closes it without checkout. Close/Escape returns focus, outside
interaction dismisses it, and Branch actions reveals/focuses its requested form.
The same sidebar stays mounted across closing/resizing, preserving branch-form
inputs and saved widths. Confirmation dialogs retain their own keyboard handling.

Context7's official React guidance informed the `useSyncExternalStore` media-query
subscription and cleanup. Browser review found a narrow-to-wide focus loss;
capturing focus before the media-query update and restoring it in a layout effect
fixes it. An isolated mutation-disabled browser fixture verified the 800×580
collapsed/open layout, scope selection, direct Create branch navigation, Escape,
retained input on widening to 1280×800, and corrected visible focus restoration.
Its temporary files/server/tab were removed and browser sizing restored.

Final local `pnpm test` passes **169 tests across 19 files**; `pnpm typecheck`,
`pnpm lint`, smoke frontend/native compilation and normal production build pass.
Four added component tests cover collapsed visibility, no mutation, saved widths,
scope text/dismissal, branch-form retention, responsive focus and dialog priority.
`pnpm tauri build --bundles app` built the unsigned Mac bundle at
`src-tauri/target/release/bundle/macos/Git View.app`. No installed app was replaced.
Normal assets: `index-TPbzkMf7.css` and `index-BmH6dD1y.js`.
No backend behavior changed, so the complete Rust suite was not repeated.

An initial Mac native run reached 26 checks, then timed out waiting for discovery
candidates; a rerun reached 25 checks before the runner timeout during the
performance workflow. Reports/progress use `/tmp/git-view-compact-mac-20260927`
and `/tmp/git-view-compact-mac-20260927-rerun`. These are incomplete runs, not
full-suite passes. The first Windows run passed 169 tests and all 54 native checks
before the final responsive-focus fix, with report
`C:\codeme\git-view\.tools\GitViewNativeSmoke-c1273bf605bb4fcabf1f249342c71b90.json`.
Final-source runs pass **all 54 native checks on both platforms**, including the
new 800×580 compact panel scenario: collapse, scope selection/dismissal, direct
branch-form navigation, Escape focus return, retained branch input and unchanged
Git state/preferences. Mac command/report:
`python3 scripts/native-smoke.py /tmp/git-view-compact-mac-20260927-final.json`.
Windows command: `python3 scripts/windows-remote.py scripts/windows-native-verify.ps1`;
report: `C:\codeme\git-view\.tools\GitViewNativeSmoke-a7cc43ec8c2b4ab0b18e23f65be9514c.json`.
The final Windows source also passes **169 frontend tests**, lint, typechecking,
smoke build and native-smoke Clippy. Its checkout began clean at `4a81e31`; the
temporary source delta is hash-checked and reversed after testing. Installed
Windows apps and installers are unchanged.

Guide/inventory review date is 27 September; README and product scope describe
the compact controls. The full-process preference restart check and complete
screen-reader/Tab acceptance remain open; browser/component checks do not close
those gaps. All 124 local documentation links/anchors and `git diff --check` pass.
Changes remain uncommitted, with nothing pushed or published.

## 2026-09-26: Saved view and panel preferences

Committed the preceding multi-file selection/redesign work as `294fd01`
(`Add multi-file staging selection and validate redesigned native workflows`).
The new working tree on that baseline adds the repository **View** popover:
opening Changes/History preference, commit-detail visibility, three bounded
panel widths, pointer/keyboard dividers, and display-only Reset. Versioned local
storage validates values and reports read/write failures; native smoke uses an
isolated key. React guidance consulted through Context7 informed pure state
updates and effect-based persistence. No backend Git behavior changed.

`pnpm test` passes **165 tests across 19 files on both macOS and Windows**.
The 15 added tests cover malformed/unavailable storage, bounds, remount/reset,
keyboard/pointer resizing, opening-view semantics, draft preservation and Recent
isolation. Typechecking, lint and frontend builds pass. Mac
`pnpm tauri build --bundles app` produced the unsigned bundle at
`src-tauri/target/release/bundle/macos/Git View.app`; installed apps are unchanged.
The complete backend suite was not repeated for this frontend-only change.

Native-smoke builds and **all 53 native workflow checks pass on both platforms**.
The added checks save view/details/width preferences, use keyboard resizing,
restore preferences after full WebView reload during a genuine running commit,
fit panels at 800×580 without rewriting saved widths, and reset display settings.
Mac command/report:
`python3 scripts/native-smoke.py /tmp/git-view-preferences-mac-20260926-final.json`.
Windows command: `python3 scripts/windows-remote.py scripts/windows-native-verify.ps1`;
report: `C:\codeme\git-view\.tools\GitViewNativeSmoke-f7ca359e0ea6451eb5670b6db1bec473.json`.
The Windows script also passes lint, all frontend tests, build and native-smoke
Clippy. Windows started at clean `4a81e31`; the exact source delta was copied for
testing, then hash-checked and reversed, restoring the original clean checkout.
No Windows installer was rebuilt.

An initial Mac run timed out in appearance setup. Subsequent Mac/Windows runs
reached 50 checks but exposed a new harness selector matching the View trigger
instead of its region; the corrected selector passes the final suites above.
An isolated browser preview visually verified wide and 800×580 Changes/History
layouts, pointer resize, reload persistence, controls and Reset. Its fixture
disabled Git mutations; temporary preview files/server/tab were removed.
Native manual inspection could not attach to the built Mac window, so preference
persistence across a full OS-process quit/relaunch remains unverified on both
platforms. WebView reload coverage is not a substitute for that acceptance check.
Complete narrow-window navigation and screen-reader/Tab acceptance remain open.

Guide, inventory, README and product scope now describe the actual controls.
Final normal frontend build restores non-smoke assets; local documentation links
and `git diff --check` pass. New preferences remain uncommitted for review.
Nothing was pushed, installed or published.

## 2026-09-26: Full macOS native rerun passes

After the user approved closing the open Git View window, the final
multi-file-selection working tree based on `4a81e31` was rebuilt with
`VITE_NATIVE_SMOKE=1 pnpm build` and
`cargo build --manifest-path src-tauri/Cargo.toml --locked --features native-smoke,tauri/custom-protocol`.
The unsandboxed command
`python3 scripts/native-smoke.py /tmp/git-view-multiselect-mac-20260926-final.json`
exited 0 with **all 51 native workflow checks passing**. This supersedes the
partial macOS run below and matches the final Windows 51-check pass.

The run verifies the actual native renderer/IPC and disposable Git fixtures:
multi-file stage/selective unstage/staged-only commit, dark/light contrast and
layout, keyboard history navigation, CLI forwarding, merge/combine/recovery,
discovery, history search, remote checkout, cherry-pick, stash, hunk staging,
rebase, and running-operation WebView reload reconciliation. The 10,000-commit
fixture took 571.0 ms for creation plus navigation to the first 200-row layout;
scroll plus two animation frames took 27.0 ms, with 20/19 rendered rows.

`cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets --features native-smoke -- -D warnings`
also passes. `pnpm build` restores the normal non-smoke frontend afterward;
documentation links and `git diff --check` pass. This turn changes verification
notes only, so no user-guide behavior or executable steps changed. The earlier
150-test frontend results, full Mac Recent quit/relaunch check, and package
limitations remain as recorded below. Windows full-process Recent persistence
and complete narrow-window/Tab/screen-reader acceptance remain unverified.
Installed apps and user repository contents were not changed; nothing was
committed, pushed or published.

## 2026-09-25: Multi-file staging selection and redesign verification

Working tree based on `4a81e31` adds explicit Changed files checkboxes, separate
staged/unstaged version selection, Stage selected across unstaged/untracked
files, Unstage selected, and Clear selection. Preview selection remains separate.
Filtering and fresh snapshots clear the checked subset; conflicts remain
individual Stage resolution actions. Backend snapshot/file-token validation is
unchanged. Context7's React guidance informed controlled checkboxes and immutable
selection updates. The native harness now uses the redesigned Back to project
button and exercises bulk staging followed by selective unstaging and a
staged-only commit. Native-smoke Recent history uses a separate storage key.

The user reports that the preceding redesign looks good on Windows and Mac.
Both checkouts were confirmed at `4a81e31` before these edits. The five UI/test
files were copied to the clean Windows checkout for validation without switching
branches or committing. After validation, only those exact hash-checked copies
were reversed, leaving Windows clean; the implementation remains uncommitted
in the Mac workspace.

`pnpm test` passes **150 tests across 17 files** on both macOS and Windows;
`pnpm lint`, typechecking/production frontend build, and native-smoke compilation
pass on both. Windows `cargo clippy --all-targets --features native-smoke -- -D
warnings` passes. No backend behavior changed; the complete Rust test suite was
not rerun for this frontend change. Eight added tests cover exact tokens,
mixed unstaged/untracked selection, independent versions/preview, filter and
snapshot invalidation, Space/clear behavior, disabled actions and conflict
exclusion.

`pnpm tauri build --bundles app` built the unsigned macOS bundle at
`src-tauri/target/release/bundle/macos/Git View.app`. Native visual inspection
verified the checkboxes, selection count and action bar without mutating the
working repository. A full Quit and relaunch retained Recent entries; keyboard
activation reopened the saved repository successfully. Installed apps and the
collected `d9af4e6` artifacts were not replaced.

Initial acceptance runs exposed a stale Back selector on Windows and a macOS
appearance timeout under the sandbox. With the selector fixed, the unsandboxed
macOS run verified 25 checkpoints, including native dark/light contrast/layout,
keyboard navigation, bulk stage/unstage, staged-only commit, push, hooks, launch
forwarding, merge and combine/recovery, before the 240-second runner timeout.
Progress report: `/tmp/git-view-multiselect-mac-20260925.progress.json`.
This is partial evidence, **not a complete Mac native-suite pass**. A later
harness change explicitly restores focus before the performance scenario; a
full Mac rerun was pending permission to close the open app at this checkpoint.
The approved 26 September rerun above subsequently passed all 51 checks.

Windows initially also exposed an outdated branch assertion: the current branch
is now in the Branch actions button, while the subtitle retains upstream/status.
After updating that assertion, `python3 scripts/windows-remote.py
scripts/windows-native-verify.ps1` passes **all 51 native workflow checks** on
the final UI/harness source (50 prior workflows plus bulk selection), including
dark/light appearance, keyboard/history layout, the 10,000-commit fixture,
discovery, checkout, cherry-pick, stash, hunks, rebase and running-operation
WebView reload reconciliation. Report:
`C:\codeme\git-view\.tools\GitViewNativeSmoke-10db9999a8084ca6bd6e0ad5984e5579.json`.
Windows full-process Recent restart and complete narrow-window/Tab/screen-reader
acceptance remain unverified. The Windows installer was not rebuilt.

User guide/inventory and shortcut instructions match the controls. All 91 local
documentation links/anchors checked and `git diff --check` pass. Nothing was committed,
pushed, installed or published.

## 2026-09-24: Persistent Recent dropdown

Working-tree frontend changes based on `59f0c2f` add Recent beside Workspace.
It records up to 20 successful repository/project opens, newest first, using
backend-returned paths and project names. GUI/CLI intake, project creation,
dashboard member opens and Save as share this history. Same-kind/path entries
deduplicate; background project refreshes update names without promoting entries
or restoring cleared history. Recent reopening uses the existing backend open
commands with modal/native-dialog and stale-navigation guards. Failures retain
the active workspace and prior list; Clear recent only forgets the list.

Persistence uses the versioned local webview storage key
`git-view.recent-workspaces.v1`, storing only kind/name/path. Invalid records are
filtered and input size/list length are bounded; inaccessible storage is reported
without preventing session use. React reference guidance from Context7 informed
pure state updates with persistence in a separate effect. Browser and packaged
origins have separate histories; this is not a synced preference store.

macOS checks pass: `pnpm typecheck`, `pnpm lint`, `pnpm test` (**142 tests across
16 files**, ten added for Recent), `pnpm tauri build --bundles app`, and release
CLI `--help`/`--version`. Tests cover remount persistence, canonical returned
paths, mixed project/repository reopening, order/deduplication/cap, Windows/UNC
path formats, Save as and refresh behavior, clear-without-closing, failed/stale
opens, modal guards, StrictMode, malformed/oversized storage, and storage errors.

Chrome checks with actual components and isolated fixture storage verified menu
placement at wide and 800×580 viewports, type/path labels, keyboard reopening,
ordering after page reload, and Clear recent/empty state. The temporary preview
and its history were removed, and browser sizing restored. Guide/inventory,
README, and product plan match final controls; 91 local documentation links and
anchors and `git diff --check` pass.

The unsigned macOS bundle is updated at
`src-tauri/target/release/bundle/macos/Git View.app`. The installed application
and collected `d9af4e6` artifacts remain unchanged. Packaged-app restart
persistence, native workflow acceptance, Windows native/build acceptance and
dark-theme appearance were not rerun for this feature. Nothing was committed,
pushed, installed or published.

## 2026-09-24: History file browser and diff — third design pass

Working-tree frontend changes based on `59f0c2f` add a compact historical file
browser with status/path rows, current/previous-path filtering, selected-row
highlighting, and arrow/Home/End navigation. The file list and diff scroll
independently and switch from stacked to side-by-side based on inspector width.
Show/Hide details frees preview space without hiding the parent comparison;
Commit information reveals full identities and ID. New comparisons reset filters
and preview selection, and new file selections reset the diff scroll position.

The Changes/History patch renderer now has old/new line-number gutters and
full-row addition/removal colours. Numbering is derived only for ordinary unified
hunks, not metadata/combined headers; zero-length ranges and no-newline markers
are covered. Patch source stays literal and unchanged, and opaque backend hunk
tokens still exclusively determine mutation scope. Stash's existing raw-patch
presentation is unchanged. Context7's React guidance informed key-based resets
of the comparison-specific file browser.

macOS gates: `pnpm typecheck`, `pnpm lint`, and `pnpm test` pass (**132 tests in
15 files**). Eight added tests cover file filtering/navigation/empty states,
line numbering/literal rendering, exact historical snapshot/file requests,
parent-change resets, and hiding/restoring details without losing the preview.
`pnpm tauri build --bundles app` builds the frontend and unsigned macOS bundle
at `src-tauri/target/release/bundle/macos/Git View.app`; release CLI `--help` and
`--version` pass. The installed app and collected `d9af4e6` packages are unchanged.

Chrome layout checks using actual components and mutation-blocking fixture IPC
cover light mode at 1298×1038, 1684×1038 and 800×580, including rename filtering,
parent-change reset, independent scroll areas, details hiding, wide/stacked file
navigation, and the shared Changes diff. The temporary preview was removed.
Guides and inventory match final controls; local links/anchors and
`git diff --check` pass. Native workflow acceptance, Windows build/acceptance,
dark-theme appearance and complete screen-reader acceptance were not repeated;
prior native results do not validate this frontend pass. No Git mutation backend
or installed package was changed, and nothing was committed, pushed or published.

## 2026-09-24: Toolbar and menus — second design pass

Working-tree changes based on `59f0c2f`, following the Changes workspace pass,
replace the opening-button row with a Workspace disclosure and group repository
identity, current-branch actions, refresh, and remote operations in one compact
toolbar. Branch commands open the existing History forms without mutating Git.
Stashes moves beside Changes/History; More contains history search and Combine
commits. Push retains its destination/upstream controls and reviewed plan flow.
Shared disclosures support keyboard opening, command-arrow/Home/End navigation,
outside-focus/click dismissal, Escape focus restoration, and retained form drafts.
These are in-app controls; native operating-system menus remain future work.

macOS checks passed: `pnpm typecheck`, `pnpm lint`, `pnpm test` (**124 passed**
across 13 files), and `pnpm tauri build --bundles app` (including `pnpm build`).
Six added tests cover disclosure focus/dismissal/draft retention, Workspace native
picker routing, branch-menu form navigation, and Push draft/review/cancel behavior.
The final release executable's `--help` and `--version` also pass.
The unsigned app bundle is at `src-tauri/target/release/bundle/macos/Git View.app`;
it contains both design passes. It has not replaced `/Applications/Git View.app`,
and no new release/collected artifacts have been published.

A Chrome preview of the actual components with fixture IPC was inspected in
light mode at the default wide viewport and 800×580. The toolbar stays on one
row, dropdowns remain within the viewport, branch commands reveal/focus their
forms, and Push retains its draft after dismissal. Workspace and More layouts,
command-arrow navigation, Escape focus restoration, and one-open-menu behavior
were checked. The temporary mutation-blocking preview was removed after use.
Guide/inventory/product/README descriptions were aligned with final controls;
local documentation links/anchors and `git diff --check` passed. Native-smoke
selectors were updated and typechecked, but native workflow acceptance, Windows
build/acceptance, and dark-theme visual acceptance were not repeated for this
pass. Earlier native results below do not validate this new UI.

## 2026-09-24: Changes workspace — first design pass

Working-tree frontend changes based on `59f0c2f` introduce separate Changes and
History workspaces. Changes has compact status/path rows, explicit file selection,
collapsible groups, a path filter, keyboard file navigation, section stage/unstage
actions that name their filtered scope, an independent diff pane with a sticky
file heading, and a commit composer outside file-list scrolling. Conflicts retain
individual Stage resolution actions. Commit drafts remain owned by the repository
across workspace navigation. The existing working-tree history highlight and
unrelated documentation/build-helper edits are preserved.

macOS frontend checks: `pnpm typecheck`, `pnpm lint`, `pnpm test` (**118 passed**),
and `pnpm build`. Four additional integration tests cover workspace/draft
navigation, selected staged versus unstaged context, filtered bulk file IDs,
keyboard selection/collapsed groups, and unknown-operation mutation guards.
Existing history/remote-checkout/cherry-pick tests now navigate through History.
The affected guide steps were compared with final labels/actions, 85 local
documentation links/anchors passed checks, and `git diff --check` passed.
Native-smoke selectors/navigation have been updated and typechecked, but native
smoke execution has not been repeated for this pass.

A Chrome preview using the actual app/components and fixture IPC was inspected
in light mode at 1684×1038 and the app's minimum 800×580 viewport. File selection,
filter scope, History navigation, and commit-draft retention were exercised; the
small-window composer was adjusted so the Commit button remains visible in the
ordinary Changes view. The preview blocks Git mutations. This is browser layout
evidence, not macOS webview/Windows native acceptance or dark-theme acceptance.

The installed app and collected `d9af4e6` artifacts have not been replaced.
Toolbar restructuring, historical file-browser layout, line-number gutters,
multi-file selection, and remaining visual-system work are subsequent passes.

## 2026-09-23: Windows source build and install helper

`scripts/windows-build.ps1` now resolves an ordinary checkout from its own
location, installs locked dependencies by default, builds the x64 NSIS package,
and reports the built executable, installer, and SHA-256. `-Check` adds the full
frontend and Rust gates plus release CLI and visible native-window checks;
`-Install` performs a silent current-user installation under
`%LOCALAPPDATA%\Git View`; `-Launch` opens the built or installed executable;
and `-SkipDeps` speeds up repeat builds. The script refuses to build while a
`git-view` process is running so Windows file locking and single-instance
forwarding cannot invalidate the result.

PowerShell parsing and `-Help` pass on macOS PowerShell and the designated
Windows 11 x64 host. The script was copied into that host's ignored `.tools`
directory and executed normally with `-File` against its existing `d9af4e6`
checkout. Both `-SkipDeps` and the no-option locked-dependency path built the
release executable and NSIS installer successfully and reported SHA-256 values.
The Windows source checkout was not synchronized to the newer working-tree CSS
change for this script-only validation. `-Check`, `-Install`, and `-Launch` were
not exercised, so this gate did not replace or open the user's installed app;
the earlier `d9af4e6` Windows full checks, native acceptance, and isolated
installer smoke remain the current evidence for those underlying operations.

## 2026-09-23: macOS source build helper

`scripts/macos-build.sh` now provides one macOS entry point for locked dependency
installation, an unsigned `.app` build, optional full frontend/Rust and packaged
smoke checks, optional replacement of `/Applications/Git View.app`, and optional
launch. The install step stages the new bundle in `/Applications`, moves an
existing copy aside, and restores it if final placement fails. It refuses to
replace the application while a `git-view` process is running and does not use
`sudo`.

Shell syntax, help output, and unknown-option rejection pass. A real
`scripts/macos-build.sh --skip-deps` run built the application successfully.
`scripts/macos-build.sh --check --skip-deps` passed typecheck, lint, 114 frontend
tests, 171 Rust tests with one opt-in performance case ignored, formatting,
strict all-target Clippy, and the release bundle build. Its sandboxed packaged
startup step exited during macOS application registration; the exact
`scripts/release-smoke.py` command rerun with GUI launch access passed CLI,
invalid-argument, repository startup, and unsaved-discovery startup checks. The
optional `--install` and `--open` mutations were not exercised, so the existing
application in `/Applications` was not changed by this verification.

## 2026-09-23: historical commit selection highlight

A working-tree UI change based on repository HEAD `59f0c2f` fixes the history
row selection background being overridden by the row's transparent background.
The selected commit now retains the same accent-tinted background used by other
selected repository controls and adds an inset accent edge in both the DAG and
filtered history results. The existing `aria-pressed` state drives the visual
selection and remains available to assistive technology.

`pnpm typecheck`, `pnpm lint`, `pnpm test`, and `pnpm build` pass. The frontend
suite remains 114 passing tests. This CSS change has not yet been included in a
new native package or repeated macOS/Windows native acceptance run; the current
artifacts below remain the `d9af4e6` packages.

## 2026-09-23: guided linear rebase complete on tested platforms

Source checkpoint `d9af4e65d99647280409f0f78c76aeeaac31df18`, based on A4
checkpoint `9fe0fb8`, adds guided linear
rebase onto an exact existing local or fetched remote branch, ordered preview,
backup and per-worktree record, stopped-state context, external-editor conflict
resolution, Continue, reviewed Skip, and Abort. The macOS arm64 and Windows 11
x64 verification, native desktop, release build, and package launch/install
gates pass on this exact checkpoint.

| Gate | macOS arm64 | Windows 11 x64 |
| --- | --- | --- |
| Frontend | 114 passed; typecheck/lint passed | 114 passed; typecheck/lint passed |
| Rust | 171 passed; one opt-in performance case ignored | 162 passed; one opt-in performance case ignored |
| Formatting and strict Clippy | Passed | Passed |
| Native desktop | 50/50 checks passed | 50/50 checks passed |
| Release package | `.app` built; packaged CLI/startup passed | NSIS built; installed CLI/native window passed |

Eight macOS / seven Windows focused real-Git rebase tests cover clean replay,
stopped conflict and reload, Continue, Skip, Abort, empty commit, metadata drift,
stale target/dirty state, and merge-commit rejection; macOS additionally checks
pre-rebase hook rejection. Both native reports exercise clean replay and conflict
Continue/Skip/Abort through the visible UI and real IPC, then assert final refs,
backup, and file bytes. Reports are `artifacts/native-macos.json` and
`artifacts/native-windows.json` (Windows original
`C:\codeme\git-view\.tools\GitViewNativeSmoke-befb5b289e3f4a09895f00eacb75c4e4.json`).
The Windows installed test package is retained at
`C:\codeme\git-view\.tools\installed-smoke-fc494b3671974c9a9906de8fc0acd36e`.

Commands included `pnpm typecheck`, `pnpm lint`, `pnpm test`, locked full Cargo
tests, `cargo fmt --check`, strict all-target Clippy, the native-smoke frontend
and custom-protocol builds, and `python3 scripts/native-smoke.py` on macOS.
Windows used `windows-sync.py`, `windows-verify.ps1`, `windows-release.ps1`, and
`windows-installer-smoke.ps1`. The unsigned packages were collected locally and
were not published:

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| `artifacts/Git-View_0.1.0_macos-arm64.zip` | 3,792,351 | `3b0278f3fb6cd784db8fcbe73b91e565d2364e0704557d37f7cd7bcfa5c50467` |
| `artifacts/Git-View_0.1.0_windows-x64-setup.exe` | 2,993,364 | `51d708b3f38c76436f8fe40566482ed5710e18263390c92ea44e5489ad96fc5e` |

`artifacts/manifest.json` records matching source revisions, checksums, and 50
passing checks per platform. Linux, Intel Mac, signing/notarization, hosted CI,
and the standing accessibility gaps remain unverified as listed in Feature status.

## 2026-09-22: rebase design preparation

A [detailed design](REBASE_DESIGN.md) now describes the proposed first rebase
workflow, safety checks, stopped-state recovery, and acceptance gate. The user
confirmed local or fetched remote branches as selectable targets, a linear
source range, and a separately reviewed Skip that warns the commit's change
will be omitted. Disposable local repositories using macOS
Git 2.51.2 confirmed conflict-stop metadata and staged-resolution Continue,
showed that Continue can drop a commit after an `--empty=stop` pause, and
accepted the proposed non-interactive command flags for a clean two-commit
replay. The clean probe reattached the feature branch with the target tip as
the first replayed commit's parent. This preparation does not validate the app
implementation or Windows behavior; the latest app acceptance remains A4 at
`9fe0fb8` below.

## 2026-09-22: A4 complete text-hunk staging delivered on tested platforms

Source checkpoint `9fe0fb8194723e9253c9e8782c443d6c3e4f2e0f` was synchronized
to the designated Windows checkout without publishing. The A4 macOS and Windows
gate passes. In **Working changes**, users can select a supported tracked text
file and Stage hunk or Unstage hunk from the respective diff. Backend identities
bind the reviewed complete block to the exact file/index/working/configuration
snapshot. Git updates the index only; stale selections are rejected, and
unexpected post-hook changes are reported for inspection. Whole-file controls
remain available for supported files outside the hunk scope.

| Gate | macOS arm64 | Windows 11 x64 |
| --- | --- | --- |
| Frontend | 111 passed; typecheck/lint passed | 111 passed; typecheck/lint passed |
| Rust | 163 passed; one opt-in performance case ignored | 155 passed; one opt-in performance case ignored |
| Formatting and strict Clippy | Passed | Passed |
| Native desktop | 46/46 checks passed | 46/46 checks passed |
| Release package | `.app` built; packaged CLI/startup passed | NSIS built; installed CLI/native window passed |

Commands: `pnpm test`, `pnpm typecheck`, `pnpm lint`, locked Cargo tests,
`cargo fmt --check`, strict all-target Clippy with `native-smoke`, the
`VITE_NATIVE_SMOKE=1 pnpm build` frontend build, a custom-protocol native
build, and `python3 scripts/native-smoke.py` with report path
`/tmp/git-view-native-a4-mac-final.json` on macOS. Windows used
`scripts/windows-sync.py`, `scripts/windows-remote.py scripts/windows-verify.ps1`,
`scripts/windows-release.ps1`, and `scripts/windows-installer-smoke.ps1`.
The focused macOS `git_hunks` suite and native checks were rerun after the
Windows fixture correction. The final macOS release build and packaged
help/version/invalid-path/repository/discovery startup checks passed.

Passing reports: `artifacts/native-macos.json` and `artifacts/native-windows.json`
(Windows original `C:\codeme\git-view\.tools\GitViewNativeSmoke-a1fe5870d527446f8631fdc330c42c4d.json`).
The Windows installed test package is at
`C:\codeme\git-view\.tools\installed-smoke-f0e062da82fc45e9970d441ed0c88885`.
Both final packages are unsigned and were collected locally, not published:

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| `artifacts/Git-View_0.1.0_macos-arm64.zip` | 3,724,715 | `5a3f3d7185837447968f04c6c915c516d57d43391adf438f02fb400077ac3fa1` |
| `artifacts/Git-View_0.1.0_windows-x64-setup.exe` | 2,952,956 | `8dc51e216e92393cc4b3b55efa04dd755020b517a0e4e21f02c5b43f831479fe` |

`artifacts/manifest.json` records matching source revisions, checksums, and
46 passing checks per platform. Prior A3 artifacts remain in
`artifacts/checkpoints/7c0eef5`. Linux, Intel Mac, signing/notarization,
remote-service authentication, and the outstanding accessibility checks remain
unverified as listed in Feature status. The next planned feature stage is rebase;
it requires a separate detailed design before implementation.

### A4 implementation checkpoints

At the initial A4 checkpoint, macOS source checks passed in the worktree over
`7c0eef5`:
`pnpm typecheck`, `pnpm lint`, `pnpm test` (111 passed), locked full Cargo tests
(163 passed; one opt-in performance case ignored), `cargo fmt --check`, and
strict all-target Clippy with `native-smoke`. `VITE_NATIVE_SMOKE=1 pnpm build`
and the custom-protocol native build pass. The native smoke report at
`/tmp/git-view-native-a4-mac.json` passes **46/46 checks**, including complete
first/second hunk stage and unstage, exact intermediate index/working bytes,
staged diff review, retained draft, and a partial commit leaving the other
edit visible. Windows and local release/package gates were still open at that
checkpoint; the current completed gate is recorded above.

The first Windows full run at `9ba61b0` passed 111 UI tests, typecheck/lint,
then stopped at the A4 Unicode/line-ending fixture because Windows rejects
a tab in a filename (OS error 123) before Git executes. The fixture now uses
a Unicode path with spaces on Windows and retains the tab-path case on macOS.
The focused macOS hunk suite and formatting pass after this test-only change;
Windows full rerun remains required. The first Windows run is not a passing gate.

A3's full gates passed before A4 started. Shared typed hunk capabilities,
backend/index safety, renderer actions, and native fixtures are implemented.
The A4 platform/package gate was still in progress then. A3 packages/reports are preserved at
`artifacts/checkpoints/7c0eef5` and remain the current collected artifact set.

## 2026-09-22: A3 stash complete on tested platforms

Acceptance and local packages are at `7c0eef5dee315cb582ad7f1a634933ad7ab19658`
on macOS and the designated Windows checkout. Named Create, saved-section
inspection, retained Apply with explicit index restoration, exact-occurrence
Delete with backup, and reviewed interrupted-deletion recovery are delivered.

| Check | macOS arm64 | Windows 11 x64 |
| --- | --- | --- |
| Frontend tests | 98 passed | 98 passed |
| Rust tests | 155 passed | 147 passed |
| Native DOM/IPC checks | 43 passed | 43 passed |
| Typecheck, lint, formatting, strict native-feature all-target Clippy | Passed | Passed |
| Package | `.app` built; packaged CLI/startup passed | NSIS built; installed CLI/native window passed |

Full Rust runs used `9fb0912`. Exact-entry identity changed afterward at
`6403443`, with its linked-worktree/duplicate/stale regression rerun on macOS and
the complete stash integration suite rerun on Windows. Final `7c0eef5` changes
only the native fixture's hook path and error diagnostics plus documentation;
both full native suites and release/package gates passed there. The existing
opt-in backend timing test remains ignored. The 18 new macOS backend tests
(16 applicable on Windows) include durable interruption phases, SHA-256 recovery,
prepared hooks, packed refs, native whole-reflog deletion, duplicate entries,
linked worktrees, ignored content, staged-state restoration, and submodule guards.

Commands include `pnpm test`, `pnpm typecheck`, `pnpm lint`, locked Cargo tests,
formatting, strict all-target Clippy with `native-smoke`, native frontend and
custom-protocol builds, `scripts/native-smoke.py`, `pnpm tauri build --bundles app`,
and `scripts/release-smoke.py`. Windows used `scripts/windows-sync.py`,
`windows-verify.ps1`, the focused `git_stash` integration suite,
`windows-native-verify.ps1`, `windows-release.ps1`, and
`windows-installer-smoke.ps1`. The five new native stash workflows pass alongside
all prior group, merge, both squash, discovery, search, and performance checks.
Documentation review checked 100 local links/anchors and `git diff --check`.

Collected unsigned packages and matching reports in `artifacts/manifest.json`:

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| `artifacts/Git-View_0.1.0_macos-arm64.zip` | 3,671,080 | `4f17194f4da3cd3974f6c9b023f617a55ad4aa439b294d4d15233617f164d6c2` |
| `artifacts/Git-View_0.1.0_windows-x64-setup.exe` | 2,896,867 | `c5ffb482483d90bae9724b47527b4635e2830e169cc7874c22ea66fe6808328a` |

Native reports: `/tmp/git-view-native-a3-mac.json` and
`C:\codeme\git-view\.tools\GitViewNativeSmoke-eb1dc12ebde94fa1a5f7b7a2dc01429a.json`.
Installed Windows test package:
`C:\codeme\git-view\.tools\installed-smoke-142b28b2dfaa41d38463509d88ec2289`.
A2 artifacts remain archived at `artifacts/checkpoints/fd637b8`.
Stash requires files ref storage; safe Delete is macOS/Windows-only. The guide
records limits, submodule exclusions, partial Apply failure, and retained backups.
Remaining platform/accessibility/authentication/signing gaps remain in Feature
status. Nothing was pushed or published. A4 hunk staging is next.

## 2026-09-22: A3 stash implementation in progress

Windows final native follow-up at `6403443` passes 41 checks, including the four
normal stash workflows. Its delayed-Create reload fixture used a verbatim
Windows path as `core.hooksPath`; a disposable probe reproduced Git exit 128 for
that path and success for a repository-relative path. The native-only fixture
now uses `.git/reload-stash-hooks` and includes full backend error diagnostics.
This requires the remaining native rerun; it does not change production actions.

macOS acceptance at `6403443`: **98 frontend tests and 43 native DOM/IPC checks
pass**, including all five new stash workflows. The release `.app` builds and
packaged help/version/invalid-argument plus repository/discovery startup checks
pass. `cargo fmt`, strict native-feature Clippy, 100 local documentation
links/anchors, and `git diff --check` pass. Windows passed the full **147-test**
Rust suite at `9fb0912`; the stable-entry identity follow-up at `6403443` still
needs its Windows focused/backend and native/package gates. Current collected
artifacts remain A2 until both A3 packages and reports are ready.

Integration follow-up at `9fb0912`: the full macOS Rust suite passes **155 tests**.
The first Windows run exposed a read-only replacement-file flush (`os error 5`);
the corrected writable-handle implementation passes all 24 Windows library tests,
including interrupted Delete and concurrent whole-reflog removal. The full
Windows run is still underway. Native macOS reached 38 checks but caught a stash
selection disappearing during a delayed operation refresh; stable exact-entry
identity and renderer/harness regression fixes are in progress. An earlier native
attempt launched a normal binary after a concurrent Cargo test build replaced
the smoke executable; it timed out and is not passing evidence. Native builds
and launches are now sequenced after ordinary test builds.

A2 is complete at `fd637b8`. A3 shared contracts, command registration, renderer
API, stash UI, and native fixture/verifier scaffolding are in place. The frontend
suite passes **96 tests**, including 13 stash cases; typecheck/lint pass, and
`cargo check --manifest-path src-tauri/Cargo.toml --locked --features native-smoke`
passes. Backend interruption/concurrency tests remain underway; A3 has no passing
platform gate yet. The macOS release app builds; package launch validation is
pending. The full macOS Rust run passed 152 tests before three final adversarial
stash tests were added; the focused stash suites now pass 18 tests, and strict
native-feature Clippy passes. Fixtures cover
unchecked untracked inclusion, opt-in creation and staged-state restoration,
stash conflicts without ordinary merge controls, exact middle-entry Delete,
and an actual delayed Create operation surviving a WebView reload.

Disposable preparation probes confirmed that Apply can overwrite ignored paths
or leave partial changes on failure, default Apply may leave new files staged,
and nested submodule edits are not saved. Delete requires exact reflog occurrence
identity rather than a list number or object ID alone. The design uses Git's ref
lock, conditional atomic reflog replacement, and explicit journal/backup recovery;
whole-reflog deletion can bypass that ref lock, so a missing destination must not
be silently recreated. These are implementation requirements pending regression
and platform validation, not evidence of delivered A3 functionality.

A2 packages, manifest, and native reports were preserved under
`artifacts/checkpoints/fd637b8` before preparing the next artifact collection.

## 2026-09-22: A2 cherry-pick complete on tested platforms

Delivered at `fd637b801dfae53b6f3efb74d37bf8ffd56fab89` on both build hosts.
Reviewed single non-merge cherry-pick, Continue/Abort/empty Skip, persistent
source/target conflict guidance, safe interrupted-marker cleanup, ignored-path
protection, and nonrecursive recovery are implemented. Unknown or conflicting
operation records remain inspectable and block unsafe mutations.

| Check | macOS arm64 | Windows 11 x64 |
| --- | --- | --- |
| Frontend tests | 83 passed | 83 passed |
| Rust tests | 137 passed | 131 passed |
| Native DOM/IPC checks | 38 passed | 38 passed |
| Typecheck, lint, formatting, strict all-target native-test Clippy | Passed | Passed |
| Release package | `.app` built; packaged CLI/startup passed | NSIS built; installed CLI/native window passed |

Commands: `pnpm test`, `pnpm typecheck`, `pnpm lint`, locked Cargo tests,
`cargo fmt --manifest-path src-tauri/Cargo.toml --all -- --check`, strict
all-target Clippy with `native-smoke`, native frontend/custom-protocol builds,
`python3 scripts/native-smoke.py /tmp/git-view-native-a2-mac.json`,
`pnpm tauri build --bundles app`, and `scripts/release-smoke.py` against the bundle.
Windows used `scripts/windows-sync.py` and `scripts/windows-remote.py` with
`windows-verify.ps1`, `windows-release.ps1`, and `windows-installer-smoke.ps1`,
plus separate native-feature strict Clippy/formatting. Installed test location:
`C:\codeme\git-view\.tools\installed-smoke-04e5eab129d34be0adca2ddb2951c4c5`.

The 15 new backend tests cover source metadata/parent, conflicts, hooks/signing,
initially/becomes-empty states, external changes, ignored file/directory hazards,
submodule bytes, and interrupted/unknown context. Four new native workflows cover
success, modify/delete Abort, empty Skip, and add/add resolution after a real
WebView reload. Existing group, merge, both squash, discovery, search, and native
performance checks passed. The existing opt-in backend timing test remains ignored.
Documentation review checked 98 local file links/anchors and `git diff --check`.

Collected unsigned packages, matching reports, and `artifacts/manifest.json`:

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| `artifacts/Git-View_0.1.0_macos-arm64.zip` | 3,533,278 | `9849a8e3f519fafe2c738f3ee067708fae78f7ff8813888ab38a1ce6a3dd2d29` |
| `artifacts/Git-View_0.1.0_windows-x64-setup.exe` | 2,809,032 | `e77275313d76dbfb2eb6cd6f41acd1d25f461d0ccbf2a9f3ab71b1d841c37c44` |

Windows native report:
`C:\codeme\git-view\.tools\GitViewNativeSmoke-0ab37703d8a64e559dc878d8e26705c0.json`.
A1 artifacts/reports were preserved at `artifacts/checkpoints/fe33bf3` before
collection. Linux/Intel Mac, hosted CI, signing/notarization, real remote-service
authentication, full accessibility/long-group navigation, and the native OS save
picker remain unverified as listed in Feature status. No push or publication.
A3 stash is next; A4 hunk staging remains planned.

## 2026-09-22: A2 cherry-pick and conflict guidance in progress

A1 is complete at `fe33bf3`; A2 changes are under implementation and have not
passed their platform gates yet. Shared operation context and reviewed single
commit cherry-pick/continue/abort/skip contracts are being integrated. Native
fixtures cover success, add/add conflict continuation across WebView reload,
modify/delete conflict abort, and an already-applied commit with explicit Skip.
Disposable Git probes found ignored-file overwrite hazards (including directory
rename destinations) and different native hook behavior between initial
cherry-pick and Continue; backend safeguards and regression tests are required.
No A2 release artifact or acceptance completion is claimed by the A1 evidence below.

Interim frontend gate: `pnpm test` passes **79 tests** after adding 12 cherry-pick
component regressions; typecheck and lint pass. Review corrected unknown external
target wording, marker-only interrupted-pick recovery, and the active-operation
guard. Native fixtures/verifiers were cross-reviewed, but execution is pending
backend tests. A further disposable probe reproduced recursive submodule edits
being discarded by Git Abort; explicit protection is being implemented before
the A2 native gate.

Final local source checks now pass: **83 frontend tests** (`pnpm test`), **137
Rust tests** (`cargo test --manifest-path src-tauri/Cargo.toml --locked`),
including 15 cherry-pick fixtures, plus typecheck, lint, formatting, and strict
all-target Clippy with `native-smoke`. The existing opt-in backend performance
measurement remains ignored; native performance regression coverage still runs.
Final fixes protect submodule bytes, retain unknown source context, and block
cross-operation mutations when a stale cherry-pick journal needs manual review.
The macOS native build succeeded and **38 native DOM/IPC checks passed** via
`python3 scripts/native-smoke.py /tmp/git-view-native-a2-mac.json`. This includes
source metadata/parent validation, modify/delete Abort, explicit empty Skip,
and add/add resolution after an actual WebView reload. Windows and release/package
checks are pending at this checkpoint.

## 2026-09-22: A1 remote tracking checkout complete on tested platforms

Delivered at `fe33bf3f9183a65f3bc0c0fb18fd6c2e9d98e0e8` on both build hosts.
Explicit remote/source selection, editable local name, exact upstream preview,
collision guidance, mapping validation, source locking, and post-hook state
inspection are implemented. Scope selection remains read-only. Unsupported or
ambiguous fetch mappings are explained; no force/reset/automatic rollback occurs.

| Check | macOS arm64 | Windows 11 x64 |
| --- | --- | --- |
| Frontend tests | 67 passed | 67 passed |
| Rust tests | 122 passed | 116 passed |
| Native DOM/IPC checks | 34 passed | 34 passed |
| Typecheck, lint, strict all-target native-test Clippy | Passed | Passed |
| Release package | `.app` built; packaged CLI/startup passed | NSIS built; installed CLI/native window passed |

Mac commands: `pnpm test`, `pnpm typecheck`, `pnpm lint`,
`cargo test --manifest-path src-tauri/Cargo.toml --locked`,
`cargo fmt --manifest-path src-tauri/Cargo.toml --all -- --check`,
`cargo clippy --manifest-path src-tauri/Cargo.toml --locked --all-targets --features native-smoke -- -D warnings`,
`VITE_NATIVE_SMOKE=1 pnpm build`, native-smoke/custom-protocol Cargo build,
`python3 scripts/native-smoke.py /tmp/git-view-native-a1-mac.json`,
`pnpm tauri build --bundles app`, and `scripts/release-smoke.py` against the bundle
executable. GUI checks required desktop access outside the sandbox. The new
harness's asynchronous second-preview wait was corrected before the passing run.

Windows commands: `scripts/windows-sync.py`, then `scripts/windows-remote.py`
with `windows-verify.ps1`, `windows-release.ps1`, and
`windows-installer-smoke.ps1`; strict Clippy with `native-smoke` was also run
separately. Installer test location:
`C:\codeme\git-view\.tools\installed-smoke-3b51b640bff04a159045c571638fda6f`.
Native report:
`C:\codeme\git-view\.tools\GitViewNativeSmoke-a06c80ca051645f9b8aaaa8a4a9f8ffa.json`.

Collected unsigned artifacts (supersede prior files at these paths):

- [macOS arm64 archive](../artifacts/Git-View_0.1.0_macos-arm64.zip): 3,473,379 bytes;
  SHA-256 `f13ea6a79ca6ce7c575479bacdc5c2ad3aee3392ca51f49135f4532a710655ab`.
- [Windows x64 installer](../artifacts/Git-View_0.1.0_windows-x64-setup.exe): 2,746,669 bytes;
  SHA-256 `f0fb1cd5ee78b14d35a8230f01a3dd1e7d459c0ca50112d06e2e8c5f04a92468`.
- [Manifest](../artifacts/manifest.json), [Mac native report](../artifacts/native-macos.json),
  and [Windows native report](../artifacts/native-windows.json).

Documentation links/anchors and whitespace checks pass. Guide, inventory,
contracts, and acceptance instructions describe the delivered workflow. Existing
unrelated README/runbook/setup edits remain preserved; no push or publication.
Linux/Intel Mac, signing/notarization, and earlier accessibility/authentication
gaps remain unverified. A1's required local delivery gate is complete; next is A2
cherry-pick and conflict guidance, before stash and hunk staging.

## 2026-09-22: A1 remote tracking checkout resumed and integrated

Recovered unfinished worker edits after the computer crash and preserved existing
documentation/setup changes. Integrated backend candidate mapping and guarded
checkout with typed IPC, repository UI, 15 real-Git fixtures, 10 renderer tests,
and native success/dirty/collision fixtures. User guide, feature inventory,
contracts, Git semantics, and acceptance documentation updated.

Current Mac checks: `cargo test --manifest-path src-tauri/Cargo.toml --locked`
passes **122 tests**, with one existing performance test ignored; `pnpm test`
passes **67 tests**. `pnpm typecheck`, `pnpm lint`, Rust formatting, and strict
all-target Clippy with `native-smoke` pass. Native-test app compilation passes.
The first sandboxed GUI run timed out without desktop access. Rerunning with
desktop access passed the first 30 checks, then exposed a timing error in the new
test harness: it queried the second confirmation dialog before the asynchronous
preview finished. The corrected harness and complete native rerun pass all **34 checks**.
Retained Mac report: `artifacts/native-macos.json`.

Windows host is reachable with Rust 1.98.1. Source checkpoint
`fe33bf3f9183a65f3bc0c0fb18fd6c2e9d98e0e8` is synchronized to the clean build
checkout. Windows passes **116 Rust tests**, **67 frontend tests**, typecheck/lint and
strict Clippy. Windows native acceptance and release packaging remain in progress.
Mac `pnpm tauri build --bundles app` passes, and `scripts/release-smoke.py` passes
CLI help/version/invalid arguments plus repository/discovery startup against the
packaged executable.
No A1 release/complete-platform claim yet. A2–A4 have not started.

## 2026-09-22: next-stage product scope finalized

Confirmed rebase for the following stage, after remote tracking checkout,
cherry-pick, stash, and hunk staging. Confirmed the first conflict improvement:
clear branch/commit context, conflict list, and next-step guidance with external
file resolution. The integrated three-way editor is deferred.

Finalized [Next feature stage](NEXT_STAGE.md) with A1–A4 delivery gates, shared
conflict-guidance work in A2 extended for stash in A3, representative 15-repository
usage, and documented engineering assumptions. Updated decision/roadmap links;
no further product answers are needed to begin A1. Implementation has not started.
Planning-only validation: local Markdown links and whitespace, including
`git diff --check`; no application tests/builds rerun. Current user-guide behavior
and completed-feature claims are unchanged. Existing edits preserved; nothing
pushed or published.

## 2026-09-21: visual workflow purpose clarified

User clarified they use both terminal and visual tools for simple Git operations;
complex merges, rebase, and unclear state are the reason to seek a visual client.
Recorded this in the product/decision/next-stage documents and added acceptance
goals for source/target clarity, operation-specific stopped states, conflict
progress, recovery effects, and refresh/reload reconciliation. No existing
push/pull/merge defect was reported by this clarification. Asked about rebase
timing and external versus integrated conflict resolution; answers pending.
Planning only: documentation link/whitespace checks, no application tests/builds.

## 2026-09-21: cherry-pick added to the confirmed stage

User confirmed the revised order: remote tracking checkout → cherry-pick → stash
→ hunk staging, retaining the small-slice delivery gate. Renumbered the planning
slices A1–A4 and expanded cherry-pick's proposed single-commit flow, distinct
conflict/continue/abort states, empty-pick handling requirement, and acceptance
coverage. Existing push/pull/merge friction is the remaining open workflow
question. Application behavior is unchanged; checks for this update are planning
document links and `git diff --check`, not application test/build reruns.

## 2026-09-21: workflow context and stash preferences recorded

User identified push/pull/merge/cherry-pick as tasks that send them outside the
app; typical groups contain up to 15 repositories with common branch names and
`main` as the default. Confirmed stash Apply retains the entry, Delete is separate
and reviewed, and Include untracked files starts unchecked. Expanded A2 planning
and its acceptance criteria accordingly. Asked whether cherry-pick should move
after checkout and what causes friction in the existing push/pull/merge workflows;
those answers remain pending. Updated planning/decision records only; no feature
implementation, application tests, or builds performed in this planning update.

## 2026-09-21: everyday Git stage selected

User confirmed remote tracking checkout → stash → hunk staging, delivered in
small slices that are tested and usable before moving on. Updated
[Next feature stage](NEXT_STAGE.md) and [Decisions](DECISIONS.md) to record both
answers. Expanded A1 with the proposed interaction, action/metadata boundaries,
ownership, failure behavior, and backend/renderer/native acceptance cases.
Stash restore actions, untracked-file defaults, and workflow examples remain
pending. Planning only; application behavior, user-guide instructions, and
implementation status are unchanged. No application tests or builds rerun.

## 2026-09-21: next-stage planning started

Added [Next feature stage](NEXT_STAGE.md), a draft covering everyday Git,
group operations, and change-inspection tracks, with proposed boundaries,
acceptance cases, implementation dependencies, and the existing Mac/Windows
delivery gate. Asked the user for the leading track, delivery cadence, and
current workflow pain points/group scale. Answers remain pending; no proposed
feature is marked implemented and no application implementation began.

Reviewed current roadmap, guide, acceptance requirements, action contracts,
and backend preview/state checks. Documentation links and whitespace were
checked; application tests/builds were not rerun for this planning-only change.
The user guide's current behavior remains unchanged. Existing edits are
preserved; nothing pushed or published.

## 2026-09-20: user guide and roadmap inventory

Reviewed the current application at `e044bcbc` against `docs/PRODUCT.md` and the
overnight runbook. Added [User guide](USER_GUIDE.md) with discovery/group setup,
history/search, staging/commits, remote actions, branches, both squash workflows,
recovery, shortcuts, and troubleshooting. Added [Feature status](FEATURE_STATUS.md)
to distinguish the completed runbook workflows from the broader unfinished
product roadmap and outstanding platform/acceptance checks.

Added repository-wide maintenance instructions in [AGENTS.md](../AGENTS.md) and
a [pull request checklist](../.github/pull_request_template.md): future user-facing
changes must update the guide and feature inventory in the same change. Linked
both from README and clarified planned versus implemented persistence in the
project-file specification. These instructions/checklists are a contributor
requirement, not automatic prose generation or an enforced CI freshness check.

Validation: compared guide controls, CLI forms, operation preconditions, and
recovery limits with the implementation; local Markdown links/anchors and new
document whitespace/code fences passed checks; `git diff --check` passed.
Documentation only: no application code or workflow behavior changed and no
application tests or native builds were rerun. The tested revisions, results,
and packages below remain the latest application evidence. Existing README,
runbook, build-status, and setup-document changes were preserved. Nothing pushed
or published.

## 2026-09-20: scoped history search complete on tested platforms

Final checkpoint: `e044bcbcaa1ba0a4f939ce98b47bb80ac4d420b8` on both
build hosts. Application source is unchanged from `f5526ef`; the final checkpoint
only documents a Windows fixture permission attribute and strengthens the focused
verification script's Clippy gate.

Implemented next roadmap slice: search commit messages, author names/emails, or
commit-ID prefixes within the chosen history scope. Results retain immutable
snapshot paging and real parent metadata, and display without graph edges across
omitted commits. Search remains read-only. UI supports explicit submit/clear,
Cmd/Ctrl+F, scoped Escape, retained drafts, and stale-response rejection.

Mac verification passes 57 frontend tests, 107 Rust tests, strict native-smoke
Clippy, and all 31 native workflow checks. The 11 new Git fixtures cover literal
case/Unicode/body/email searches, scoped ambiguous OID prefixes, immutable paging
beyond 200 results, concurrent cursor preservation, actual parent relationships,
shallow drift, missing objects, replacements, and unchanged index/journal bytes.
The eight renderer regressions cover query/scope/paging/keyboard/error races.
Native checks search real commits, inspect a matching file diff, and restore the
normal graph after clearing. Mac normal release build succeeds.
Windows passes all 101 Rust tests and 57 frontend tests. Its first strict Clippy
run flagged Windows-only read-only-attribute clearing in a disposable missing-object
fixture. A statement-scoped allowance documents that no Unix permission bits are
changed; application code is unchanged. Final focused Windows strict Clippy and
all **31 native checks pass** at the final checkpoint. The existing group,
discovery, merge, both squash, recovery, and reload workflows remain covered.
Packaged Mac CLI help/version/invalid-argument checks and separate repository/
discovery startup checks pass with desktop access. Native report:
`/tmp/git-view-native-search-mac.json`, retained as `artifacts/native-macos.json`.

Executed Mac commands: `pnpm typecheck`, `pnpm lint`, `pnpm test`,
`cargo test --manifest-path src-tauri/Cargo.toml --locked`,
`cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets --features native-smoke -- -D warnings`,
`cargo fmt --manifest-path src-tauri/Cargo.toml --all -- --check`,
`VITE_NATIVE_SMOKE=1 pnpm build`,
`cargo build --manifest-path src-tauri/Cargo.toml --features native-smoke,tauri/custom-protocol`,
`python3 scripts/native-smoke.py /tmp/git-view-native-search-mac.json`,
`pnpm tauri build --bundles app`, and `python3 scripts/release-smoke.py`
against the packaged app executable.

Review fixes: cursors retain concurrent issued continuations; search and normal
history resolve HEAD without status cleanup; historical metadata/file lists/diffs
all ignore replacement refs consistently; shallow/graft changes expire a page.
Queries are limited to 512 UTF-8 bytes and 30 seconds; overly broad OID prefixes
request refinement. Unsubmitted Clear and dismissed-error states no longer leave
loading stuck or falsely claim zero matches. Two new fixture setup mistakes were
corrected before the full successful backend rerun.

| Final verification | macOS arm64 | Windows 11 x64 |
| --- | --- | --- |
| Frontend unit/component/graph tests | 57 passed | 57 passed |
| Rust unit/integration/acceptance tests | 107 passed | 101 passed |
| Native DOM/IPC workflow checks | 31 passed | 31 passed |
| Typecheck, lint, strict native-test Clippy | Passed | Passed |
| Normal release build | `.app` passed | NSIS installer passed |
| Packaged check | CLI/invalid arguments/startup passed | Silent installation, CLI and titled native window passed |

Windows verification used `python3 scripts/windows-remote.py` with
`scripts/windows-verify.ps1`, `scripts/windows-native-verify.ps1` after the
test-only lint correction, `scripts/windows-release.ps1`, and
`scripts/windows-installer-smoke.ps1`. Installed test application retained at
`C:\codeme\git-view\.tools\installed-smoke-5a63e172a8da42e6afc8d1cfef86cdfe`.
Native report:
`C:\codeme\git-view\.tools\GitViewNativeSmoke-3cde1520a1d34d38b6bd7cd82eee7ef4.json`.

Current unsigned artifacts (replace earlier artifacts at these paths):

- [macOS arm64 archive](../artifacts/Git-View_0.1.0_macos-arm64.zip), 3,402,017 bytes;
  SHA-256 `25867c840aab4cfe90018b7d1bf3007b8fdd66aaa58a9e4c30cc16f90ff95791`.
- [Windows x64 installer](../artifacts/Git-View_0.1.0_windows-x64-setup.exe), 2,693,915 bytes;
  SHA-256 `b5bad7609057c5086e8e49c9334c4d67244c928e6848fe8d6750d831cf9fbefe`.
- [Source/hash manifest](../artifacts/manifest.json),
  [Mac native report](../artifacts/native-macos.json),
  [Windows native report](../artifacts/native-windows.json).

Debug native 10,000-commit fixture creation plus first-page navigation measured
352.0 ms on Mac and 2,116.4 ms on Windows; scrolling plus two frames measured
20.0 ms and 3.0 ms. The Windows sample overlapped the release compiler and includes
fixture creation, so it is not an isolated history-page latency measurement.
Warm CLI welcome/render measured 181.0 ms and 599.9 ms respectively.
The normally ignored backend performance check was then run explicitly without
a concurrent release compiler: first 200 commits from 10,000 took **44.37 ms Mac /
190.15 ms Windows**; 25 sequential status reads took **187.90 ms / 1,425.20 ms**.
Both measurements passed (one additional measurement test per platform, separate
from the regular test counts above). Command: `cargo test --manifest-path
src-tauri/Cargo.toml --test git_engine acceptance_performance_measurements --
--ignored --nocapture`; Windows wrapper: `scripts/windows-performance.ps1`.

Implementation and test fixes are checkpointed locally. Existing README/runbook/
setup-document changes remain preserved; final progress documentation remains
uncommitted. Nothing pushed or published. Builds remain unsigned/not notarized;
Linux and Intel Mac execution remain unverified. History search intentionally
ignores replacement refs and rejects legacy grafts, has bounded queries, and
does not offer arbitrary revision expressions. No known blocker remains for this
implemented slice. Earlier sections retain prior checkpoint evidence.

## 2026-09-20: folder discovery and easier group creation complete

Implemented after completion of M1–M3 below. Adds bounded read-only
repository discovery, `group --scan` with depth control, explicit selection/save,
and reviewed additions to existing project drafts. The original three workers
retain Git-engine, groups, and repository/native-harness ownership; coordinator
owns contracts, CLI routing, navigation, and platform validation.

Final source checkpoint: `1593da8967cc239a9872f2003387019563cfad00` (Mac and Windows).
User confirmed folder discovery/easier group creation as the next priority.

- CLI: `git-view group --scan <folder> [--depth <0..10>]`; default 3, root 0.
- GUI: choose a root, scan, review unchecked candidates, select a subset, then
  save a named project. Existing-group discovery adds selected candidates to a
  draft; rescanning/canceling never silently changes saved membership.
- Scanner recognizes linked worktrees, skips dependency/build directories and
  symlinks/reparse points, reports bounded partial results, and never refreshes
  the index or cleans up squash journals. Unsupported non-UTF-8 paths are omitted
  with an explicit issue instead of becoming lossy JSON action paths.
- Navigation waits for native dialogs and pending project creation, rechecks
  asynchronous launch results, and preserves whitespace in selected folder paths.

Mac: 49 frontend tests, 96 Rust tests, typecheck/lint/formatting, and strict
native-smoke Clippy pass. Native DOM/IPC acceptance passes all **29 checks**,
including the previous merge/squash/combine/reload checks and three discovery
workflows. Report: `/tmp/git-view-native-discovery-mac.json`, retained in
`artifacts/native-macos.json`. Updated normal `.app` build succeeds.
Windows backend gate passed 90 tests and strict Clippy at `8e373b5`; subsequent
changes affect only native-harness assertions and a focused verification script.
Windows junction escape/cycle coverage passes. Final frontend gate passes 49
tests, typecheck and lint; native acceptance passes all **29 checks**. Report:
`C:\codeme\git-view\.tools\GitViewNativeSmoke-e79cad9c3671451db66a036900393311.json`,
retained as `artifacts/native-windows.json`. Normal Windows NSIS build and silent
installation pass; installed CLI help/version and the actual titled Git View
window pass at `.tools\installed-smoke-ecfe8b2c9286427ca98a9a4fbc446ce8`.

Mac release checks pass help/version, invalid root/depth rejection, and separate
repository/discovery process startup; discovery writes no project automatically.
One sandboxed launch aborted in macOS `_RegisterApplication`; rerunning the same
packaged binary with approved desktop access passed both startup checks.

| Final verification | macOS arm64 | Windows 11 x64 |
| --- | --- | --- |
| Frontend tests | 49 passed | 49 passed |
| Rust unit/integration/acceptance tests | 96 passed | 90 passed |
| Native DOM/IPC checks | 29 passed | 29 passed |
| Release build and packaged startup | Passed | Passed, including installation |

Unsigned local artifacts at the final source checkpoint:

- [macOS archive](../artifacts/Git-View_0.1.0_macos-arm64.zip), 3,360,067 bytes;
  SHA-256 `9c6db18ebe5881519e4cc629de247ef25dc5e9a03925e3307ab00c0244159b0b`.
- [Windows installer](../artifacts/Git-View_0.1.0_windows-x64-setup.exe), 2,655,357 bytes;
  SHA-256 `e07a55f7404479b61d3aff34ae5c96e15822b08a40e08883f00a16c655ccbef3`.
- [Source/hash manifest](../artifacts/manifest.json),
  [Mac native report](../artifacts/native-macos.json),
  [Windows native report](../artifacts/native-windows.json).

Existing README/runbook/setup-document edits remain preserved. Final status and
acceptance documentation edits remain uncommitted; implementation is checkpointed
locally. Nothing pushed or published. Linux/Intel Mac execution and signing remain
outside the verified platform matrix. This discovery slice has no known blocker.

Commands: `pnpm typecheck`, `pnpm lint`, `pnpm test`,
`cargo test --manifest-path src-tauri/Cargo.toml --locked`,
`cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets --features native-smoke -- -D warnings`,
`VITE_NATIVE_SMOKE=1 pnpm build`,
`cargo build --manifest-path src-tauri/Cargo.toml --features native-smoke,tauri/custom-protocol`,
`python3 scripts/native-smoke.py /tmp/git-view-native-discovery-mac.json`,
and `pnpm tauri build --bundles app`.
Windows commands use `python3 scripts/windows-remote.py` with
`scripts/windows-verify.ps1`, then `scripts/windows-native-verify.ps1` after
harness corrections, `scripts/windows-release.ps1`, and
`scripts/windows-installer-smoke.ps1`. `scripts/collect-artifacts.py` checks
matching source revisions and collects both passed reports and release packages.

Final debug native timings (disposable 10,000-commit fixture): Mac first-page
fixture/navigation 444.0 ms, scroll plus two frames 21.0 ms; Windows 1,137.4 ms
and 2.7 ms. Warm welcome forwarding/render was 588.0 ms on Mac and 372.5 ms
on Windows. These are individual acceptance samples, not production benchmarks.

Review fixes and failed checks resolved: discovery originally reused status
loading, which could remove a completed squash journal; it now shares only
read-only identity registration, with byte-preservation regression coverage.
Native CLI assertions now accept the equivalent trailing `/.` path spelling.
A permission dialog stole native window focus during one run; the test harness
now restores actual native focus before retaining the same visible-outline
assertion. Folder whitespace and navigation during project saves have regressions.
Windows' saved display paths may mix slash styles; native save/reopen assertions
now compare canonical repository IDs and exact member counts instead of display
spelling. `scripts/windows-native-verify.ps1` reruns frontend checks and native
acceptance after harness-only changes without repeating the unchanged Rust suite.

Native automation selects real DOM candidates and uses real project-save IPC
with a fixture destination, then reopens via CLI and tests actual DOM draft/save
controls. The operating-system save picker itself is not automated; its call
and selection behavior are covered by explicitly mocked component tests.
The Mac filesystem rejects creation of raw-invalid-UTF-8 names, so that fixture
reports the platform limitation rather than claiming an on-disk raw-name check.

## Prior checkpoint — M1, M2 and M3 complete on tested platforms

Application/release source: `6a28ef976bd92f8baf844bdc04f91a19764dd3b9`.
Completed the runbook tasks F1–F2, B1–B4, P1–P3, G1–G3, R1–R3 and Q1,
then M2 ordinary merge/squash-merge and M3 Combine commits with durable recovery.
One coordinator and the three original workers kept the documented ownership.
Prerequisites are resolved: rustup is available, Windows pnpm/PATH and native
C++ linker setup work, and both native webviews have executed real workflows.

| Verification | macOS arm64 | Windows 11 x64 |
| --- | --- | --- |
| Frontend unit/component/graph tests | 34 passed | 34 passed |
| Rust unit/integration/acceptance tests | 83 passed | 79 passed |
| Native DOM/IPC workflow checks | 26 passed | 26 passed |
| Typecheck, lint, strict Clippy | Passed | Passed |
| Release build | `.app` passed | NSIS installer passed |
| Packaged application check | CLI and process startup passed | Installed CLI and titled native window passed |

The platform count difference is from Unix-specific checks. One performance
test is ignored by default and was run explicitly on both platforms; timings
and test details are recorded below. Rust formatting and final diff checks pass.
Tests use disposable repositories/local remotes; normal release builds exclude
the native-smoke instrumentation.

Prior artifact measurements (the same paths now contain the newer builds above):

- [macOS arm64 archive](../artifacts/Git-View_0.1.0_macos-arm64.zip), 3,319,623 bytes.
  Runnable app: `src-tauri/target/release/bundle/macos/Git View.app`.
- [Windows x64 installer](../artifacts/Git-View_0.1.0_windows-x64-setup.exe), 2,609,886 bytes.
  Original: `C:\codeme\git-view\src-tauri\target\release\bundle\nsis\Git View_0.1.0_x64-setup.exe`.
- [SHA-256/source manifest](../artifacts/manifest.json),
  [Mac native report](../artifacts/native-macos.json), and
  [Windows native report](../artifacts/native-windows.json).

Existing README/runbook/setup-document changes remain preserved. Application
source is checkpointed locally; final documentation and verification-tooling
refinements remain uncommitted. No branch was pushed and no release published.

Limits: release artifacts are unsigned/not notarized. Linux CI and Intel Mac
execution have not run. Remote-service authentication, complete screen-reader/
Tab traversal, and long-group scroll restoration were not verified. APFS rejects
the raw-invalid-UTF-8 filename fixture; tab/newline paths and byte parsing remain
tested. Crash tests inject interruptions and restart engines rather than cutting
power. Combine retains its candidate worktrees and backup/replacement refs;
sparse and unsupported signing/config contexts are rejected explicitly.
No known blocker remains for the implemented Mac/Windows milestone workflows.

The sections below retain the checkpoint history, including failures fixed
before the final successful gates.

## 2026-09-19: prerequisite gate

Source baseline: `e69eedae94ff6d4f961dbdf048b4133f60f53e82` on Mac and Windows.
Existing user changes to `README.md`, `docs/OVERNIGHT.md`, and untracked
`Dev-Machine-Setup.md` are preserved. Nothing pushed or published.

Coordinator owns scaffolding, contracts, orchestration, Windows synchronization,
builds, and this record. Workers start after the native scaffold/contracts gate,
with exclusive ownership as specified in `OVERNIGHT.md`.

Prerequisite evidence:

- User clarified that `runsup` meant `rustup`.
- Mac: rustup 1.29.1, Rust/Cargo 1.98.1, rustfmt and Clippy installed and on PATH.
- Mac: Node 22.22.0, pnpm 9.12.0, Git 2.51.2; Apple Command Line Tools available.
- Mac: standalone `rustc` compilation and executable probe passed.
- Windows: SSH BatchMode login succeeded; `C:\codeme\git-view` is a clean checkout.
- Windows: Rust/Cargo 1.98.1, rustfmt and Clippy installed; MSVC target selected.
- Windows: WebView2 runtime directory version 153.0.4234.32 exists; GUI smoke pending.
- Windows: Node 22.22.2 found in fnm storage but absent from SSH PATH; pnpm absent.
- Windows: standalone Rust compilation failed: `link.exe` not found.
  Visual Studio Professional 2022 is installed without detected C++ compiler tools.

Reproducible remote checks: `python3 scripts/windows-remote.py scripts/windows-preflight.ps1`.
Setup script prepared to expose existing Node for the build session, install pnpm
in the checkout-local `.tools` directory, and add the Visual Studio C++ workload.

## Scaffold and M1 integration

Windows prerequisites resolved: pnpm 9.12.0 installed under checkout `.tools`,
existing Node 22.22.2 exposed in the build process, Visual Studio C++ workload
installed. Native Rust probe now passes. No global agent or sandbox settings changed.

Local checkpoint `aea3041e0f7612ebcd9830167aaabfcc7e4dd178` contains the scaffold,
frozen contracts/fixtures, and initial worker slices. Transferred with
`python3 scripts/windows-sync.py`; Windows dedicated branch `git-view-build`.
Windows `python3 scripts/windows-remote.py scripts/windows-build.ps1` passed:
locked dependency installation, frontend production build, native debug build.
Mac `pnpm build` and `cargo build --manifest-path src-tauri/Cargo.toml` passed;
minimal native process launched. A process launch alone is not the workflow smoke.

Workers, ownership, and latest evidence:

- Git worker: `src-tauri/src/git/**`, `tests/git_engine.rs`; B1–B4 implemented.
  23 real-repository integration tests pass, six runner tests pass. One ignored
  performance measurement was run explicitly: 10,000-commit first page 44.00 ms;
  25 sequential status reads 173.46 ms, macOS arm64 debug (before final integration).
- Repository worker: `src/features/repository/**`, `src/graph/**`; R1–R3 implemented.
- Group worker: `src/features/groups/**`; G1–G3 implemented.
- `pnpm typecheck`, `pnpm lint`, `pnpm test`: pass (24 UI/graph tests at checkpoint).
- Coordinator: project catalog, bounded operations, launch queue, native registration,
  shell, native smoke harness and release/platform verification.

Integrated backend acceptance command:
`cargo test --manifest-path src-tauri/Cargo.toml --test acceptance -- --nocapture`
passed 5 tests: mixed group success/dirty skip/divergence/missing/alias/filter/retry;
stale status and project refusal; strict schema and revision-preserving saves;
idempotent action plans; 100-member cancellation/scheduling.

Cross-review fixes include unborn staged-then-edited unstage, branch mergeOptions
overriding pull policy, GUI unchanged-status parsing, stale preview/Save-as races,
project save serialization, Unix backslash preservation, cancellation while waiting
for shared locks, and mutation timeout uncertainty.

Contract additions: `AppError.exitCode?` and `outputTruncated?` retain failed Git
diagnostics; typed project/batch/query shapes in `src/api/types.ts`. Native smoke
instrumentation is gated behind Cargo `native-smoke` and `VITE_NATIVE_SMOKE=1`,
and excluded from normal release builds.

## M1 local acceptance gate passed

Mac native smoke passed at `06a67843d797dba0bf5533c828dd3ba224a65635`:
`VITE_NATIVE_SMOKE=1 pnpm build`,
`cargo build --manifest-path src-tauri/Cargo.toml --features native-smoke,tauri/custom-protocol`,
`python3 scripts/native-smoke.py /tmp/git-view-native-m1-mac-warm.json`.
All 11 real DOM/IPC checks passed: mixed group pull, historical/working/merge-parent
diffs, one-file stage/commit, explicit local push, failed hook/draft retention,
invalid launch rejection, warm welcome, invoking-cwd repository and project routing.
Dirty fixture file content remained unchanged. Tests use disposable local remotes.

`pnpm tauri build --bundles app` produced the normal unsigned Mac arm64 release at
`src-tauri/target/release/bundle/macos/Git View.app` (8.3 MiB at this gate).
Smoke instrumentation was excluded. `python3 scripts/release-smoke.py
'src-tauri/target/release/bundle/macos/Git View.app/Contents/MacOS/git-view'`
passed help/version/nonzero-invalid-path and 3-second packaged-process startup.
This startup check is separate from the full WebView workflow checks above.

M1 local core accepted before beginning M2. Windows platform acceptance continues:
at `af24285fe7e2d2141338eec78ca990487513f267`, frontend 24/24, Rust unit 10/10,
integrated acceptance 5/6 passed, including mixed pull and 100-member cancellation.
One Windows-specific relative path assertion failed; correction uses canonical
paths without Windows extended-prefix mismatch. The earlier test executable
startup failure was fixed by embedding Common Controls v6 in test executables.
See [Microsoft manifest guidance](https://learn.microsoft.com/en-us/windows/win32/controls/cookbook-overview).

M2 ordinary merge and squash-merge implementation now assigned to original Git
and repository owners. M3 remains behind M2 acceptance and recovery-design gates.

Windows M1 gate at `d5895bd88cb446a7332d560489ace4808f4e5c0f`: typecheck/lint,
24 frontend tests, 10 Rust unit tests, 6 integrated acceptance tests, 22 Git tests
(Unix-only byte-path test not applicable), and strict Clippy passed. One explicit
performance benchmark remains ignored in default suites. Native WebView smoke
timed out under SSH session 0; rerunning through a temporary Interactive scheduled
task in Brian's active desktop session passed all 11 real workflow/CLI checks.
Report: `C:\codeme\git-view\.tools\GitViewNativeSmoke-59807fe367a1446bb3c5488636452012.json`.
`scripts/windows-desktop-smoke.ps1` removes its temporary task after execution.

M2 initial Mac native smoke passed 16 combined M1/M2 checks. Cross-review then
hardened merge metadata preconditions, squash-journal cleanup races, and external
commit/branch reconciliation. Backend evidence: 16 M2, 23 M1, 12 unit tests passed;
strict Clippy passed. Native rerun pending to close the M2 gate.
M2 native rerun after review fixes passed all 16 checks; report
`/tmp/git-view-native-m2-mac.json`. M2 local gate is accepted before starting M3.
M3 design recorded in `docs/REWRITE_RECOVERY.md`; implementation is now authorized
under the existing Git/repository worker ownership.

Windows M2 gate passed at `f2e5021f0cc9bbb937ad8c291fb3fd6286b26283`:
28 UI/graph tests, 11 platform-applicable unit tests, 6 integrated acceptance tests,
22 M1 Git tests, 16 merge tests, strict Clippy, and all 16 native desktop checks.
Report: `C:\codeme\git-view\.tools\GitViewNativeSmoke-b177cb750269477ab3e3e0b785073b15.json`.
Git for Windows is 2.53.0.windows.1. Explicit Windows debug benchmark
`cargo test --manifest-path src-tauri/Cargo.toml --test git_engine acceptance_performance_measurements -- --ignored --nocapture`
passed: 10,000-commit first 200 rows 190.90 ms; 25 sequential status reads 1405.05 ms.
This excludes GUI rendering; native virtualization/timing is part of final smoke.

M3 engine, UI and native scenarios are implemented against the shared action/recovery
contracts. Independent review corrected missing-ref reconciliation, symbolic-ref
transaction races, hook-added replacement refs, journal overwrite after tampering,
and post-hook recovery revalidation. Twenty M3 integration cases pass. The unit
suite also exercises twelve install and three recovery interruption points,
backup collision refusal, and bounded guard subprocess cleanup. Recovery preserves
later staged, unstaged and untracked bytes; later commits require manual review.
Candidate worktrees and backup/replacement refs are retained for durable recovery.
Unsupported signing/config context differences are explicitly rejected.

Final native acceptance is in progress. The first extended Mac run timed out
without a final report; it is not counted as a pass. The current harness adds
per-check progress files and an actual WebView reload during a running operation
to diagnose and verify the complete sequence. No M3 native acceptance claim yet.

M3 checkpoint `595cbcc0a722c62604046fe19db7b54876617930`: Mac full Rust suite
82 passed (one performance test explicitly ignored), frontend 34 passed,
typecheck/lint/format and strict native-smoke Clippy passed. Native testing found
the failed-combine journal panel did not refresh when Git status was unchanged;
the UI now refreshes records on each explicit/completed-operation refresh, with
a regression test. A subsequent intermittent focus assertion now waits for the
connected focused editor across rendered frames and reports focus diagnostics.

Windows at that checkpoint passed 34 frontend tests, then exposed a rewrite
test stack overflow. Reproduced locally with a 1 MiB stack: moved subprocess IO
buffers and the shared subprocess future onto the heap. The same constrained
stack regression now passes; no stack limit was increased. Full platform reruns
and final packaging remain required before the final acceptance claim.
Linux CI workflow added but not executed; no Linux verification claim.
User's original README/runbook/setup-doc edits remain preserved and uncommitted.

## M3 local acceptance passed; final platform packaging

Source revision: `f40c7248bd3b5f8b4d2de1e11b794bb81f2d5430`.
Mac full locked Rust suite: 83 passed (17 unit, 7 coordinator acceptance,
23 M1 Git, 16 M2 merge, 20 M3 rewrite), one performance test explicitly ignored.
Frontend: 34 passed; typecheck/lint/format and strict Clippy pass.
The 1 MiB constrained-stack regression reproduces the former Windows crash
without the fix and passes with heap-backed subprocess state/buffers.

`VITE_NATIVE_SMOKE=1 pnpm build`;
`cargo build --manifest-path src-tauri/Cargo.toml --features native-smoke,tauri/custom-protocol`;
`python3 scripts/native-smoke.py /tmp/git-view-native-m3-mac.json`: **26/26 passed**.
This includes all M1/M2 workflows; M3 exact two-tip replacement, message/parent/tree
and backup verification, recovery preserving later staged/unstaged/untracked
content, rejecting hooks, and refusal after later commits. Additional native
checks cover keyboard history navigation/graph alignment, actual light/dark
window themes and body contrast, two window sizes, visible editor focus,
group selection/filter retention, and a full WebView reload during a running
commit followed by operation/navigation/status recovery.

Mac arm64 debug native measurements: warm CLI subprocess through welcome render
172.0 ms; creation of the 10,000-commit fixture plus navigation/first 200-row layout
543.0 ms; scroll including two animation frames 20.0 ms. Virtualized DOM rows:
24 before/22 after scrolling, with changed visible OID. Fixture creation is
included in the 543.0 ms figure; backend-only measurements are recorded above.

Windows full rerun and final normal release/installer checks are in progress.

Windows `f40c724` passed all 15 applicable unit tests (including the constrained
stack case), 6 coordinator acceptance tests, 22 M1 Git tests, and 16 M2 tests.
One of 20 M3 tests exposed extended Windows paths being passed to an external
SSH signing program. Revision `6a28ef976bd92f8baf844bdc04f91a19764dd3b9`
normalizes only helper configuration paths; canonical repository/journal identity
is preserved. Its focused Mac signing regression and strict Clippy passed.
Both platforms are now checking this final source revision.

Final Mac native rerun at `6a28ef9`: all 26 checks passed; retained report
`artifacts/native-macos.json` (original `/tmp/git-view-native-final-mac.json`).
Warm welcome 199.0 ms; fixture creation plus 200-row render 347.0 ms; scroll
35.0 ms; virtual DOM 24/22 rows. These are individual debug measurements,
not a statistical benchmark. Normal `pnpm tauri build --bundles app` passed
with smoke instrumentation excluded, producing the 8.7 MiB arm64 `.app`.

Final Windows gate at `6a28ef9` passed: 79 backend tests (15 unit,
6 coordinator acceptance, 22 M1 Git, 16 M2 merge, 20 M3 rewrite), 34 UI tests,
typecheck/lint, strict Clippy, and all **26 native desktop checks**.
Command: `python3 scripts/windows-remote.py scripts/windows-verify.ps1`.
Report: `C:\codeme\git-view\.tools\GitViewNativeSmoke-16fc72e913a647b385a771d081ecfe38.json`.
Windows debug native timings: warm welcome 166.8 ms; creation of the 10,000-commit
fixture plus first 200-row layout 4099.2 ms; scroll/two animation frames 3.8 ms;
virtual DOM 25/24 rows. Release compilation ran concurrently, so these are
observations under build load, not baseline performance guarantees.

Final Mac full locked backend rerun at `6a28ef9` also passed all 83 tests and
format checks. The final packaged Mac release again passed help/version,
nonzero invalid-path handling, and native process startup via
`python3 scripts/release-smoke.py 'src-tauri/target/release/bundle/macos/Git View.app/Contents/MacOS/git-view'`.

## Final Windows package and artifact collection

`python3 scripts/windows-remote.py scripts/windows-release.ps1` passed at
`6a28ef9`: optimized x64 executable, normal frontend without smoke assets,
NSIS installer, and release CLI help/version. NSIS tools were downloaded and
hash-validated by Tauri. Installer size: 2,609,886 bytes.

`python3 scripts/windows-remote.py scripts/windows-installer-smoke.ps1` passed:
silent install to a fresh checkout-local test directory, installed CLI help/
version, and an actual visible native window titled `Git View` in the interactive
desktop session. Test install retained at
`C:\codeme\git-view\.tools\installed-smoke-af56620c63614eccb1147813ebe6cbd8`.
The temporary scheduled task and application process were stopped/removed.
The first attempt hit Windows' encoded command-line length limit before running
the installer. The remote helper now transfers scripts through UTF-8 stdin with
a short fixed bootstrap; the rerun passed. Installer checking also verifies the
window title, so a console window cannot satisfy that assertion.

`python3 scripts/collect-artifacts.py C:/codeme/git-view/.tools/GitViewNativeSmoke-16fc72e913a647b385a771d081ecfe38.json`
collected both releases, checked matching source revisions, copied the passing
native reports, and wrote `artifacts/manifest.json` with sizes and SHA-256 hashes:

| Artifact | SHA-256 |
| --- | --- |
| macOS arm64 ZIP | `24cd1d83760ef4d5b08282bdde02b79800b9d518ced087942fcea99e48407092` |
| Windows x64 NSIS | `b4e091050f4dd0be5b5b853fac5ab80c87733e455e1e06abaa2dae8b04d33415` |

For development: `pnpm install --frozen-lockfile`, then `pnpm tauri dev`.
For a project group, copy `docs/examples/work.git-view.json` and replace its
repository paths; relative paths resolve beside that JSON file. Open it from
the application or with `scripts/git-view group /path/to/work.git-view.json`
(`scripts\git-view.cmd` on Windows). Both launcher scripts preserve invoking cwd.
