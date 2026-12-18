---
name: constructor-update
description: Run a full dependency-first update cycle for constructors when requested ("full constructor check" or "full check" for a constructor or constructors folder path in EN/RU), scanning folder targets alphabetically up to 6 target constructors per run, skipping unchanged completed registry entries, continuing automatically when a component finishes without issues, and optionally running non-overlapping components in parallel.
---

# Complete Constructor Update Cycle

## Activation

- Recognize activation requests in both English and Russian by meaning, including equivalent wording and spelling variations. Keep this instruction file entirely in English.
- Activate for a request to perform a "full constructor check" or "full check of a constructor", or the equivalent request in Russian.
- Also activate for a general "full check" request in either language when the supplied link, file mention, or path identifies either:
  - a single constructor under `packages/constructor/src/constructors/<Component>/` (infer the component from that path; the user does not need to repeat the word "constructor"), or
  - a folder containing constructor directories (such as `packages/constructor/src/constructors/`), which activates **Directory Target Mode** (see General Execution Rules).
- Treat all forms as requests for this entire workflow, not just code review or test execution. Start with the registry check in Step 0 and follow the continuation, directory-mode, and parallel execution rules in General Execution Rules.
- Do not apply this workflow to a general full-check request for an unrelated target. If neither the request nor its linked path identifies a constructor or a constructors folder, clarify the target before starting the cycle.

## 0. Check the Registry First

**Before analyzing a component, discovering dependencies, or making any changes, first read the [component update log registry](../packages/constructor/ai-constructor-update.md).** This applies to both the original target and every discovered dependency.

- The component identifier is its exact directory name in `packages/constructor/src/constructors/<Component>/`.
- An entry counts as **completed** only when `Date (ISO 8601, UTC)` and **every** stage column (`Dependencies`, `Architecture`, `Code review`, `Tests`, `Build`, `Demo`, `Visual testing`, `Wiki`) contain valid completion values (not empty or `-`).
- If `Date (ISO 8601, UTC)` or any stage column is missing, empty, `-`, or invalid (including an interrupted/incomplete cycle), treat the entry as incomplete/stale and run the full cycle.
- If the identifier is already in the registry table as a **completed** entry, **always verify that the entry is still current before skipping the component**. Compare `Date (ISO 8601, UTC)` against subsequent changes to the component and its dependencies.
- Check the entire constructor directory, including classes, tests, types, and styles, as well as related UI files, demo, and wiki. Follow the current dependency chain to check changes to dependency components; changes to the dependency set also invalidate the entry. This traversal verifies freshness and identifies the dependency-ordered targets to process.
- Account for commits after `Date (ISO 8601, UTC)` (`git log --since="<Date (ISO 8601, UTC)>" -- <paths>`), staged/unstaged changes, and new untracked files (`git status --porcelain --untracked-files=all -- <paths>`), including deletions and renames. Do not rely solely on file modification times or the latest commit date: neither proves that nothing has changed since verification.
- **If any changes have occurred since `Date (ISO 8601, UTC)`, repeat the full dependency traversal from Step 1 and the entire cycle for the affected component(s).**
- If the Git history is missing or unchanged status cannot be confirmed, treat the entry as stale and repeat the full cycle. Uncommitted changes always require re-verification, even if they may have been included in the previous cycle.
- Skip Steps 2–7 **only** for a **completed** entry when the component and its dependencies are confirmed unchanged since `Date (ISO 8601, UTC)`. For a single original target, report the previous `Date (ISO 8601, UTC)` and that no changes have occurred since completion, then stop; for a queue, proceed to the next candidate.
- If the registry is missing, create it with an empty table using the format in Step 7. Failure to read an existing registry requires stopping; do not treat it as empty.
- An entry in `ai-review.md` only records a separate code review and does not replace a full-cycle entry in this registry.

## General Execution Rules

- **Directory Target Mode (Folder Path Provided, Max 6 Target Constructors)**: When the supplied link, mention, or path points to a container folder of constructors (e.g., `packages/constructor/src/constructors/`) rather than a single constructor directory (`packages/constructor/src/constructors/<Component>/`):
  1. **Strict Alphabetical Order**: List all constructor directories in the supplied folder and evaluate them strictly in alphabetical order (A–Z, case-insensitive).
  2. **Follow All Workflow Rules**: For each candidate constructor in alphabetical order, run Step 0 (registry and freshness check) first, then apply all standard workflow rules (Steps 1–7, dependency-first traversal, automatic continuation when clean, optional non-overlapping parallel execution, and immediate stop on any unresolved blocking issue).
  3. **Maximum 6 Target Constructors Per Run**: Process **at most 6 target constructors** from the folder in a single run:
     - Constructors already marked **completed** and confirmed unchanged in Step 0 are skipped and do **not** count toward the 6-target limit; continue scanning alphabetically until up to 6 target constructors requiring an update cycle have been processed or all constructors in the folder have been checked.
     - Prerequisite dependencies discovered in Step 1 for a selected target constructor must still be completed in full (leaves before parent) before that target completes Steps 2–7, and do **not** count separately against the 6-target limit (if such a dependency is encountered later in the alphabetical scan, Step 0 skips it as already completed and unchanged).
     - Never start a 7th target constructor in the same run (including when using Parallel Multi-Agent Execution). Once 6 target constructors have completed Step 7 cleanly (or fewer if no more incomplete/stale constructors remain in the folder), stop cleanly and provide the final report, noting whether additional unprocessed constructors remain in the folder.
- **Continue Automatically When Clean**: Process constructors together with their local helper classes in strict dependency order (leaves before parents). Step 3 also permits the executable intra-package dependency reviews and finalization required by `js-ts-architecture-security-and-quality-code-review.md`, without running the full constructor cycle for those dependencies.
- **Skip Dependencies When Explicitly Requested**: If the developer explicitly asks to skip dependencies (in English or Russian, e.g., "skip dependencies", "without dependencies", "пропусти зависимости", "без зависимостей"), skip dependency freshness checks in Step 0 and recursive dependency traversal in Step 1. Do not run the constructor update cycle on dependency components; instead, initialize or reset the target component's row in [ai-constructor-update.md](../packages/constructor/ai-constructor-update.md), record the `Dependencies` completion timestamp (UTC, ISO 8601), proceed directly to Steps 2–7 for the requested target component(s) only, and note in the final report that dependencies were skipped per developer request.
- **No Mandatory Stop Between Clean Components**: After completing a component and finalizing `Date (ISO 8601, UTC)` in Step 7 **with zero unresolved issues** (no unresolved `P0`/`P1` code review blockers, no visual testing defects, no failed tests/builds/demo/wiki checks, and no other blocking problems), **do not stop** — immediately proceed to the next ready component (sibling dependency, parent constructor, or next component in the requested queue), checking the registry and freshness in Step 0 first. Stop only when a blocking issue occurs, when the 6-target limit for a Directory Target Mode run is reached, or when the entire requested target (with all dependencies) or queue has been verified.
- **Parallel Multi-Agent Execution (Non-Overlapping Components Only)**: If the agent runtime supports launching multiple concurrent agents (e.g., separate subagents, parallel chats, or worker agents), multiple ready components **may** be checked in parallel, strictly subject to **zero overlap**:
  1. **No dependency intersection**: Parallel components must be completely independent — none may depend on, inherit from, include, or be an ancestor/descendant (direct or transitive) of another component running in parallel. Any shared or prerequisite dependency must finish Step 7 completely before its dependents start.
  2. **No overlapping files**: Parallel agents must not modify overlapping constructor directories, shared helper classes, `d1` component files, demo pages, or wiki files concurrently.
  3. **Coordinate shared resources**: Updates to shared registries ([ai-constructor-update.md](../packages/constructor/ai-constructor-update.md), `ai-review.md`), package-wide `npm run prepublishOnly` builds (Step 3.2), and shared visual testing infrastructure (single Chrome CDP port / Xcode Simulator in Step 5) must be serialized or coordinated by a parent coordinator so concurrent agents never overwrite each other's registry edits or collide on builds/browser state.
  4. **Stop on any failure**: If any parallel agent hits a blocking issue, do not start new dependent or queued components; preserve clean registry updates for unaffected completed components and report the blocking issue.
- For each active target constructor, update its single row (keeping all rows sorted alphabetically by `Component` with sequential `#` numbering) in [ai-constructor-update.md](../packages/constructor/ai-constructor-update.md) **progressively after each completed stage** (`Dependencies`, `Architecture`, `Code review`, `Tests`, `Build`, `Demo`, `Visual testing`, `Wiki`), recording that stage's UTC ISO 8601 completion timestamp (`YYYY-MM-DDTHH:mm:ssZ`). Keep `Date (ISO 8601, UTC)` and unfinished stages as `-` until Step 7.
- When starting or repeating a full cycle for a component that already has a row, reset `Date (ISO 8601, UTC)` and all not-yet-reverified stage columns to `-` in that row, then update each stage column as it finishes without creating duplicate rows.
- Follow the [project rules](../ai-prompt.md) and their mandatory references for affected packages.
- This file defines execution order only. Before each step, read its linked instruction completely and follow the current version. Do not copy or duplicate its rules here.
- **Immediately stop the entire cycle on any unresolved blocking problem at any step**, including the current component, its parents, and the remaining queue. Exceptions are the explicitly ignorable warnings below, **mandatory automatic fixes allowed by linked instructions** (such as `P2` in-place auto-fixes, unit test/MDX updates, and `Fast Track` Step 3 finalization for the current component in [js-ts-architecture-security-and-quality-code-review.md](../packages/functional/ai-resources/js-ts-architecture-security-and-quality-code-review.md), as well as architectural compliance fixes in Step 2), and automatic correction of noncritical build errors in Step 3.2 under the conditions below. **Do not stop, ask confirmation, or raise blocking warnings for any issue that can be fixed automatically** — fix it in place, verify it, record it in the report, and continue the cycle. The stop rule covers **only** unresolved `P0`/`P1` code review blockers (and structural or breaking changes prohibited from automatic fixing), visual testing defects, failing verification checks or errors that cannot be resolved by allowed auto-fixes, dependency cycles, missing mandatory instructions, and inability to perform a required check.
- **Explicitly Ignorable Warnings**: `PLUGIN_TIMINGS` build performance diagnostics and Storybook `No story files found for the specified pattern` warnings for unrelated or empty package patterns may be ignored. They do **not** require stopping, additional user confirmation, or another verification run solely because they appeared. Continue the cycle and note them in the final report. The command must still succeed, and the selected component's required tests must actually be discovered and pass; missing tests for the selected component or a zero-test run do not qualify for this exception. This exception takes precedence over warning-free requirements in linked instructions and does not require suppressing the diagnostics or disabling checks.
- When a stopping condition occurs, report the component, step, specific problem, supporting evidence, and unfinished work. Except for the explicitly ignorable warnings and allowed automatic fixes described above, do not bypass a blocking problem or proceed further. Continue only upon a separate user instruction; after resolving the cause, repeat the interrupted step and checks that depend on it.
- Planned migration, architectural compliance work, and updates to tests, demo, and wiki belong to their respective steps. An unresolved blocking defect, conflicting requirement, or unrecoverable failed verification discovered during that work requires stopping.
- This workflow's stage ordering takes precedence over advancing to other entities in linked instructions: `Fast Track` and finalization in [js-ts-architecture-security-and-quality-code-review.md](../packages/functional/ai-resources/js-ts-architecture-security-and-quality-code-review.md) apply automatically within Step 3 for the current component and its intra-package dependencies, without skipping later steps (`3.1`–`7`). Advance to a parent, sibling, or next queued constructor only after the current component completes Step 7 cleanly (or execute strictly non-overlapping independent components in parallel under the parallel execution rules above). Never record `Date (ISO 8601, UTC)` (full completion) prematurely.
- When stopping, preserve completed work, registry entries for previously completed components, and the timestamps of stages already completed for the current component, leaving `Date (ISO 8601, UTC)` and unfinished stages as `-`. A component is considered fully completed only when `Date (ISO 8601, UTC)` and all stage columns are filled.

## 1. Traverse Dependencies from Leaves to Parent

If the developer explicitly requested to skip dependencies (see General Execution Rules), skip this traversal, record the `Dependencies` completion timestamp for the target component, and proceed directly to Step 2.

After checking the registry, identify the components on which the current constructor depends: child components it uses, includes from other components, and base components inherited from. Follow [vue-component-scaffolding-and-child-wiring.md](../packages/constructor/ai-resources/vue-component-scaffolding-and-child-wiring.md) for integration rules and [js-ts-architecture-security-and-quality-code-review.md](../packages/functional/ai-resources/js-ts-architecture-security-and-quality-code-review.md) for reviewing executable dependencies within the package.

- For each dependency, repeat Step 0 first, then recursively apply Step 1 until reaching a component with no incomplete dependencies.
- For each ready component with no incomplete dependencies, initialize or reset its row in [ai-constructor-update.md](../packages/constructor/ai-constructor-update.md), record the `Dependencies` completion timestamp (UTC, ISO 8601), then perform **the cycle in Steps 2–7**, updating each stage column as it completes. If multiple ready components have no overlapping dependencies or modified files, they may be processed in parallel by separate agents under the Parallel Multi-Agent Execution rules. Once a component completes Step 7 cleanly without unresolved issues, continue automatically to the next ready sibling, parent, or queued component.
- Process multiple dependencies in alphabetical order. Process shared dependencies once, checking the registry on subsequent encounters.
- Maintain the current traversal stack. If a component appears again in that stack, stop and report the cycle path.
- Local helper classes belong to their component's work; do not create separate demos or wiki entries for them. Do not automatically extend migration to other packages.

## 2. Migrate or Audit the Architecture

Fully apply [constructor-architecture-and-scaffolding.md](../packages/constructor/ai-resources/constructor-architecture-and-scaffolding.md) to the current component and its helper classes.

- If the component has not migrated to the new architecture, perform the complete migration according to that instruction.
- If it has already migrated, audit compliance with **all** requirements and bring the implementation into compliance. Using the new base architecture alone does not justify skipping the audit.
- After completing Step 2 without blocking issues, record the `Architecture` completion timestamp (UTC, ISO 8601) in the component's registry row.

## 3. Perform Code Review

Apply [js-ts-architecture-security-and-quality-code-review.md](../packages/functional/ai-resources/js-ts-architecture-security-and-quality-code-review.md) to the resulting component implementation and affected helper classes.

If a file (the component, a helper class, or an executable intra-package dependency) already has an entry in `ai-review.md` and no changes have occurred since that review (including no edits during Step 2, confirmed via the freshness checks in `js-ts-architecture-security-and-quality-code-review.md`), do **not** repeat the code review, modify the file, or create a new review artifact for it — treat it as already verified and simply report that its code review was already completed with no changes. If every target file and its executable intra-package dependencies are already reviewed and unchanged, perform no code review actions, note this in the report, record the `Code review` completion timestamp (UTC, ISO 8601) in the component's registry row, and proceed immediately to Step 3.1 (do not stop the constructor update cycle).

Before reviewing a file, recursively review and finalize its unreviewed or changed executable intra-package dependencies, including their required checks and `ai-review.md` entries, as specified by `js-ts-architecture-security-and-quality-code-review.md`. These prerequisite reviews are part of Step 3 and do not complete a constructor cycle or permit advancing to another constructor. Ignore the per-run file-count limits and automatic pauses tied to those limits in `js-ts-architecture-security-and-quality-code-review.md` for this workflow; retain its dependency ordering, freshness checks, and other applicable requirements.

Automatically apply all safe, non-breaking `P2` in-place fixes, unit test/MDX updates, and post-modification checks allowed by `js-ts-architecture-security-and-quality-code-review.md` without stopping or warning for permission. Stop the cycle under the general rules above **only** if unresolved `P0`/`P1` blockers, prohibited structural/breaking changes, or unrecoverable check failures remain. An earlier review does not replace verification of a changed implementation. After Step 3 completes without unresolved `P0`/`P1` blockers (including `Fast Track` finalization for the current component in `js-ts-architecture-security-and-quality-code-review.md`), record the `Code review` completion timestamp (UTC, ISO 8601) in the component's registry row and proceed immediately to Step 3.1.

## 3.1. Update and Verify Tests

After successful review, create or update **all three testing levels** according to [vitest-unit-component-and-ssr-testing.md](../packages/constructor/ai-resources/vitest-unit-component-and-ssr-testing.md):

- **The whole component** — integration tests in `<Component>.test.ts` covering the design layer, orchestrator, and helper classes working together.
- **Each class individually** — separate unit tests in `<ClassName>.test.ts` for every class of the current constructor, including the orchestrator, design layer, local helpers, and Include classes. Integration tests do not replace individual class tests; if the orchestrator shares the component's name, use `<Component>.unit.test.ts` for its unit tests.
- **The whole component in SSR mode** — a separate `<Component>.ssr.test.ts` file covering server rendering of the entire component with its orchestrator, design layer, and helper classes. Individual class SSR tests do not replace this test.

Run verification for all three levels according to [vitest-unit-component-and-ssr-testing.md](../packages/constructor/ai-resources/vitest-unit-component-and-ssr-testing.md). Stop on any problem; after all checks pass, record the `Tests` completion timestamp (UTC, ISO 8601) in the component's registry row and proceed to rebuilding.

## 3.2. Rebuild constructor and d1

After successful code review and all test checks in Step 3.1, execute **sequentially**:

1. `npm run prepublishOnly` in [packages/constructor](../packages/constructor/) — the script is `npm run library && npm run constructor && npm run build && dxt-types-save`.
2. After the `constructor` command succeeds, `npm run prepublishOnly` in [packages/d1](../packages/d1/) — the script is `npm run ui && npm run build && npm run wiki-storm && dxt-types-save`.

Use the complete `prepublishOnly` scripts from the corresponding `package.json` files, including generation, building, and saving types. This step explicitly authorizes both command chains; restrictions on unsolicited generation and builds in general rules and linked instructions do not cancel this step. Successful completion requires every command in both chains to succeed.

- For a noncritical build error, **automatically fix its cause and repeat the builds in the same order** without additional confirmation. Noncritical fixes are local corrections to imports, exports, types, or syntax in the current component's files and its integration in `d1` that preserve public API and behavior.
- If a fix requires behavior or public API changes, an architectural decision, broad changes, changes to another constructor, or its severity is unclear, stop with a report. Do not hide errors by disabling checks, weakening types, or introducing temporary workarounds.
- After an automatic fix, repeat code review of changed files under Step 3 and affected test checks under Step 3.1 (updating the `Code review` and `Tests` timestamps), then run both builds again. Auto-fixable `P2` issues are resolved automatically before rebuilding; unresolved `P0`/`P1` findings during repeated review stop the cycle under the general rules.
- If the same error recurs after a fix without confirmed progress, stop and report the cause; do not repeat builds indefinitely.
- Proceed to demo development only after both packages build successfully, and record the `Build` completion timestamp (UTC, ISO 8601) in the component's registry row. Include build results and automatic fixes in the final report.

## 4. Create or Update the Demo

Create the demo or bring the existing demo into alignment with the current component contract according to [create-component-demo-test-page.md](../packages/constructor/ai-resources/create-component-demo-test-page.md). Complete its required checks before proceeding, then record the `Demo` completion timestamp (UTC, ISO 8601) in the component's registry row.

## 5. Run Visual Testing

**Before starting this step's checks, start the demo server with `npm run dev` in [packages/demo](../packages/demo/)** — the `"dev": "vite dev"` script in [packages/demo/package.json](../packages/demo/package.json). If the server is already running, use the existing process. Wait for server readiness and confirm that the current component's demo page is accessible; use the actual URL for visual testing. If startup fails or the page is unavailable, stop and report the problem.

Fully execute [constructor-component-visual-testing.md](../packages/constructor/ai-resources/constructor-component-visual-testing.md), including the visual testing instruction it invokes, for the current component's demo, and record its completion timestamp (UTC, ISO 8601) in the `Visual testing` column.

- Inability to access required tools requires stopping, not skipping.

## 6. Update the Wiki

Update the current component's documentation according to [wiki-descriptions.md](./wiki-descriptions.md). Complete its required checks, and record the `Wiki` completion timestamp (UTC, ISO 8601) in the component's registry row. If previously verified component code changes during later steps, repeat review and affected checks (updating the corresponding stage timestamps) before recording final completion.

## 7. Record Successful Completion

Only after all dependencies are complete, code review passes without unresolved `P0`/`P1` blockers, and every stage column (`Dependencies`, `Architecture`, `Code review`, `Tests`, `Build`, `Demo`, `Visual testing`, `Wiki`) for the current component is filled, record the final completion timestamp in the `Date (ISO 8601, UTC)` column of the component's row in [ai-constructor-update.md](../packages/constructor/ai-constructor-update.md). The explicitly ignorable warnings in General Execution Rules do not count as failed checks and do not prevent recording final completion.

Registry table format:

| # | Component | Date (ISO 8601, UTC) | Dependencies | Architecture | Code review | Tests | Build | Demo | Visual testing | Wiki |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Keep all registry rows sorted strictly in alphabetical order by `Component` (A–Z, case-insensitive) and maintain sequential 1-based row numbering (`1`, `2`, `3`, ...) in the `#` column. Whenever adding a new component row, insert it in its alphabetical position and renumber `#` accordingly. Use actual UTC timestamps with second precision (`YYYY-MM-DDTHH:mm:ssZ`) for `Date (ISO 8601, UTC)` and for each completed stage column, using `-` for any stage not yet completed. Maintain exactly one row per component without duplicates. If a cycle stops mid-way, preserve the row with completed stage timestamps and leave `Date (ISO 8601, UTC)` and unfinished stage columns as `-` so the component remains marked incomplete.

After recording completion for a component cleanly (with no unresolved issues in code review, tests, build, demo, visual testing, wiki, or any other step), **continue automatically to the next ready component** (sibling dependency, parent constructor, or next item in the requested queue) until the entire requested target/queue is verified, the 6-target limit for a Directory Target Mode run is reached, or a blocking problem occurs. When the run completes (or stops due to a blocking problem), provide a report covering every processed constructor: completed steps, stage timestamps, check results, and **mandatory clickable links** to:
- the **visual testing** report (`packages/d1/ai-tests/D1<Component>/test-report.md`, plus `test-cases.md` where applicable) for each component that reached Step 5,
- the **code review** report artifact(s) (`code_review_<target>.md`) — or a clickable link to `packages/constructor/ai-review.md` noting that code review was already completed with no changes,
- and the constructor update registry (`packages/constructor/ai-constructor-update.md`).

For Directory Target Mode, also note the count of completed target constructors out of the 6-target limit and whether unprocessed constructors remain in the folder. When stopping because of a problem, explicitly state the component, step, specific problem, unfinished steps, and remaining dependency chain.
