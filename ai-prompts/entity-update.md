---
name: entity-update
description: Run a complete dependency-first quality, test, and documentation cycle for a TypeScript class, function, composable, or source folder ("entity update", "full check", "class/function/composable check" in EN/RU): code review first with artifact links and ai-review.md sync, unit tests, multilingual Storybook MDX documentation, and lint/type/test verification.
---

# Complete Entity Review, Test & Documentation Cycle

## Activation

- Recognize activation requests in both English and Russian by meaning, including equivalent wording and spelling variations:
  - *"full entity check"*, *"entity check"*, *"entity update"*, *"full class check"*, *"class check"*, *"class update"*, *"full function check"*, *"function check"*, *"function update"*, *"full composable check"*, *"composable check"*, *"composable update"*, *"review, test, and document ..."*
  - *«полная проверка класса / функции / композабла / сущности»*, *«проверка класса / функции / композабла»*, *«обновление класса / функции / композабла / сущности»*, *«код-ревью, тесты и документация ...»*
- Also activate when the developer mentions a source file (e.g., `packages/<pkg>/src/classes/<ClassName>.ts`, `packages/<pkg>/src/functions/<name>.ts`, `packages/<pkg>/src/composables/**/<useName>.ts`) or a source directory (`classes/`, `functions/`, `composables/`) alongside `entity-update.md`, `js-ts-architecture-security-and-quality-code-review.md`, `vitest-unit-component-and-ssr-testing.md`, `doc-class.md`, `doc-function.md`, `doc-composable.md`, and/or `doc-sync.md`.
- Note: When a target is a full UI component constructor directory (`packages/constructor/src/constructors/<Component>/`) requested for a full constructor cycle, use [`constructor-update.md`](./constructor-update.md) instead.
- Keep this instruction file in English; respond to the developer and write code review reports in the developer's language per [`js-ts-architecture-security-and-quality-code-review.md`](../packages/functional/ai-resources/js-ts-architecture-security-and-quality-code-review.md).

---

## Entity Routing Reference

Determine the entity type from the target file path and export kind, then apply the corresponding test path, Storybook MDX path, documentation skill, and per-run batch counter from [`js-ts-architecture-security-and-quality-code-review.md`](../packages/functional/ai-resources/js-ts-architecture-security-and-quality-code-review.md):

| Entity Type | Source Pattern | Test Location | Storybook MDX Path | Doc Prompt | Batch Group (`js-ts-architecture-security-and-quality-code-review.md`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Class** | `src/classes/**/<Name>.ts` | `src/classes/**/__tests__/<Name>.test.ts` | `src/storybook/classes/<Name>/<Name>.{en,ru,vi}.mdx` | [`doc-class.md`](./doc-class.md) | Group 2 (max `12`) |
| **Composable** | `src/composables/**/<useName>.ts` (`use*` / `executeUse*`) | `src/composables/**/__tests__/<useName>.test.ts` | `src/storybook/composables/<useName>/<useName>.{en,ru,vi}.mdx` | [`doc-composable.md`](./doc-composable.md) | Group 2 (max `12`) |
| **Function / Utility** | `src/functions/**/<name>.ts` | `src/functions/**/__tests__/<name>.test.ts` | `src/storybook/functions/<name>/<name>.{en,ru,vi}.mdx` | [`doc-function.md`](./doc-function.md) | Group 3 (max `24`) |
| **Other Modules** | `src/**/*.ts` / `src/**/*.vue` (outside full constructor cycle) | Adjacent `__tests__/<Name>.test.ts` | Package-specific `src/storybook/...` (if applicable) | [`doc-sync.md`](./doc-sync.md) | Group 1 (`8` `.vue`), Group 2 (`12`), Group 3 (`24`) |

---

## General Execution Rules

- **Strict Execution Order**: Always execute stages in order: **Registry & Dependency Check (Step 0) -> Code Review First (Step 1) -> Unit Tests (Step 2) -> Multilingual Storybook MDX Docs (Step 3) -> Verification & Registry Update (Step 4) -> Final Report with Links (Step 5)**.
- **No Rule Duplication**: Read each linked instruction completely before executing its step and follow its current rules without copying them here.
- **Directory Target Mode (Folder of Entities)**: When a folder (such as `classes/`, `functions/`, `composables/`, or a subfolder) is provided:
  1. List target source files excluding `__tests__/`, `*.test.ts`, `*.spec.ts`, `*.stories.ts`, `*.mdx`, `*Types.ts`, `index.ts`, and `library.ts`.
  2. Sort candidates alphabetically and resolve intra-package runtime dependencies depth-first before each parent entity.
  3. Respect the three independent per-run group limits (`8` Vue components, `12` classes/constructors/composables, `24` pure functions/utilities) from [`js-ts-architecture-security-and-quality-code-review.md`](../packages/functional/ai-resources/js-ts-architecture-security-and-quality-code-review.md), pausing cleanly when any cap is reached and listing remaining unprocessed files.
- **Stop-on-Blocker Gate**: If any unresolved `P0` or `P1` blocker (or prohibited structural/breaking change, dependency cycle, or unrecoverable test/lint/type failure) is found during Step 1, **halt immediately** without finalizing tests, MDX docs, or `ai-review.md`. Present the findings and clickable link to the review artifact (`code_review_<Entity>.md`) and wait for developer confirmation.
- **Auto-Fix & Fast Track**: Safe, non-breaking `P2` in-place fixes (including bilingual JSDoc per [`generate-jsdoc-in-project-language.md`](../packages/functional-basic/ai-resources/generate-jsdoc-in-project-language.md), parameter widening/ergonomics, redundant optional chaining, pure annotations, loop/guard optimizations, and class member ordering) must be applied automatically in Step 1. When zero `P0`/`P1` blockers remain, proceed autonomously through Steps 2–5 without stopping for confirmation.
- **Build Execution Guard**: Follow [project rules](../ai-prompt.md) (Rule 8) — do **NOT** run `npm run build` or `storybook build` unless explicitly requested by the developer.

---

## Step 0: Check Registry & Dependencies (`ai-review.md`)

1. Read [`js-ts-architecture-security-and-quality-code-review.md`](../packages/functional/ai-resources/js-ts-architecture-security-and-quality-code-review.md) completely before inspecting or editing code.
2. Check `packages/<pkg>/ai-review.md` and Git status/commit history (`git status --porcelain`, `git log`) for the target entity and its intra-package runtime dependencies (excluding `import type`, `*Types.ts`, static constants without logic, `*.json`, and stylesheets).
3. Determine required work:
   - If the target entity and all intra-package dependencies are already recorded in `ai-review.md` with **zero changes since review**, AND both `__tests__/<Name>.test.ts` and its corresponding `src/storybook/{classes,composables,functions}/<Name>/<Name>.{en,ru,vi}.mdx` (for packages using per-entity Storybook MDX docs) already exist and match the current source, report that the entity is already verified and unchanged, and stop (or advance to the next candidate in Directory Mode).
   - If the entity (or any intra-package dependency) is unreviewed or modified since review, OR if its tests or Storybook MDX documentation are missing/outdated, proceed with the required steps below.

---

## Step 1: Code Review First (Depth-First Dependency Order)

1. Traverse unreviewed or modified intra-package runtime dependencies depth-first (leaf dependencies first, then parent entity) strictly per [`js-ts-architecture-security-and-quality-code-review.md`](../packages/functional/ai-resources/js-ts-architecture-security-and-quality-code-review.md).
2. For **each** reviewed dependency and for the target entity:
   - Conduct the full architectural, security, SSR, memory, performance, boundary, and inbound-usage audit.
   - Apply all allowed `P2` in-place fixes (including bilingual JSDoc/TSDoc per [`generate-jsdoc-in-project-language.md`](../packages/functional-basic/ai-resources/generate-jsdoc-in-project-language.md)).
   - Write the full review report artifact to `<appDataDir>/brain/<conversation-id>/code_review_<Entity>.md`.
3. Verify that zero unresolved `P0`/`P1` blockers remain before moving to Step 2. (If any `P0`/`P1` blocker exists, stop here and link `code_review_<Entity>.md` in the chat response.)

---

## Step 2: Create or Refine Unit Tests

1. Read [`vitest-unit-component-and-ssr-testing.md`](../packages/constructor/ai-resources/vitest-unit-component-and-ssr-testing.md) completely before authoring or modifying tests.
2. Create or update `packages/<pkg>/src/**/__tests__/<Name>.test.ts` (and verify tests for any modified intra-package dependencies), covering all scenarios appropriate to the entity type:
   - **Common**: Happy-path usage, type inference (`expectTypeOf`), boundary traps (`0`, `'0'`, `false`, `''`, whitespace-only strings, `null`, `undefined`, omitted optional keys), immutability, security/escaping/prototype-pollution boundaries, multilingual/Unicode inputs, and SSR isomorphism (`renderToString` / `isDomRuntime()` safety).
   - **Classes**: Constructor defaults, static predicates, getters/setters, methods, `reset()`/`destroy()` cleanup, instance isolation, and `ErrorCenter` error routing.
   - **Functions**: Pure determinism, zero caller input mutation, regex/URL/XSS edge cases, and single-signature generic/conditional return types.
   - **Composables**: `MaybeRefOrGetter` inputs (primitives, `Ref`, getter functions), `effectScope()` teardown (`onScopeDispose` / `onWatcherCleanup`), concurrent async race conditions, and `ServerStorage` SSR request isolation.
3. Run targeted Vitest execution:
   ```bash
   npx vitest run packages/<pkg>/src/**/__tests__/<Name>.test.ts
   ```
   Ensure `0` failures, `0` skipped/todo tests, and `0` runtime warnings.

---

## Step 3: Generate or Synchronize Storybook MDX Documentation

1. Read the matching documentation prompt completely before creating or updating MDX files:
   - **Class** -> [`doc-class.md`](./doc-class.md) (`src/storybook/classes/<Name>/<Name>.{en,ru,vi}.mdx`)
   - **Composable** -> [`doc-composable.md`](./doc-composable.md) (`src/storybook/composables/<Name>/<Name>.{en,ru,vi}.mdx`)
   - **Function** -> [`doc-function.md`](./doc-function.md) (`src/storybook/functions/<Name>/<Name>.{en,ru,vi}.mdx`)
   - **Other / Mixed updates** -> [`doc-sync.md`](./doc-sync.md)
2. Check whether `packages/<pkg>/src/storybook/` maintains per-entity MDX documentation for that entity category:
   - Inspect neighboring folders in `src/storybook/{classes,composables,functions}/` to match the exact `<Meta title='...'/>` hierarchy (including localized subcategories where used, e.g., `functional-basic/Functions/DOM & Elements/...`), heading structure, and style rules.
   - Create or update all three language variants (`<Name>.en.mdx`, `<Name>.ru.mdx`, `<Name>.vi.mdx`).
   - Ensure every parameter, generic constraint, return value, method/property, and TypeScript usage snippet matches the finalized implementation and remains semantically identical across EN, RU, and VI (keeping TypeScript signatures and identifiers in English).
   - If the target belongs to an internal helper or package that does not use per-entity MDX docs for that category, note `MDX: N/A` and do not create unrequested MDX files.

---

## Step 4: Post-Modification Verification & Registry Update

1. Run ESLint auto-fix and non-emitting TypeScript verification (plus all affected Vitest suites) **after the final edit**:
   ```bash
   npx eslint --fix <modified-source-and-test-files>
   npx tsc -p packages/<pkg>/tsconfig.json --noEmit
   npx vitest run <affected-test-files>
   ```
   (Use `tsconfig.app.json` when verifying source/test files in packages using project references, and `vue-tsc` when checking `.vue` files.)
2. Confirm `0` ESLint errors/warnings, `0` TypeScript errors in affected files, and `100%` passing tests.
3. Update `packages/<pkg>/ai-review.md` in dependency order (leaf dependencies first, then the target entity), removing any older duplicate entry for re-reviewed files before appending at the end.

---

## Step 5: Final Report (Mandatory Clickable Links)

Deliver a concise summary in the developer's language containing:
1. **Code Review Scores & Artifact Links**: Clickable `file://` links to `code_review_<Entity>.md` for the target entity and every reviewed intra-package dependency, including initial and post-fix scores (`X -> Y (Grade)`), plus a summary of applied `P2` fixes.
2. **Registry Link**: Clickable link to `packages/<pkg>/ai-review.md`.
3. **Unit Tests Link & Results**: Clickable link(s) to `<Name>.test.ts` (and dependency test files) with exact `vitest run` counts.
4. **Storybook MDX Documentation Links**: Clickable links to `<Name>.en.mdx`, `<Name>.ru.mdx`, and `<Name>.vi.mdx` (or `MDX: N/A`).
5. **Verification Status**: Exact ESLint and `tsc --noEmit` results.
