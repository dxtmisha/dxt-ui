---
name: code-review-js-ts-architecture-security-and-quality
description: Evidence-based JS/TS code review of architecture, runtime bugs, OWASP security, SSR, memory leaks, and performance, with P2 and non-behavioral P1 bug auto-fixes and a report. Use when asked to review, audit, or check files, classes, composables, directories, or diffs/PRs. For a full cycle use `@dxtmisha/functional-basic:code-review-test-and-document-code-entity.md`.
---

# Architectural & Quality Code Review

Deep, evidence-based review protocol for JS/TS files, UI components, classes, functions, and hooks/composables.

> **Core Invariants**: Exhaustively trace real execution scenarios (`init -> update -> toggle -> reset -> destroy`) to catch wrong results, broken behavior, and crashes. Ground every finding in practical usage (zero speculative "what-if" nitpicks). Apply `P2` fixes (including meaningful light optimizations) immediately, and fix `P1` bugs in-place when the fix does not change any intended logic, behavior, or public contract; freeze only on `P0` blockers or `P1` findings that change intended logic, architecture, or public API, with a deterministic call trace.

---

## 1. Execution Protocol, Registry & Batch Queue

Execute these steps in strict order:

### 1.1 Batch Freshness & Registry Check (`ai-review.md`)
- **Freshness Guard**: During directory, multi-file, or dependency-chain reviews, **re-read this code-review instruction completely from disk** as the first tool call after any chat context compaction OR once every **8 reviewed files**.
- **Registry Path**: Resolve `<ai-review-path>` to `packages/<pkg>/ai-review.md` for a monorepo package, or `./ai-review.md` in the repository root for a root/standalone project.
- **Git Change Verification**: If a target entity (or dependency/batch candidate) is already listed in `<ai-review-path>`, check whether `<entity-file>` changed since review:
  1. *Uncommitted*: `git status --porcelain -- <entity-file>` (or `git diff HEAD -- <entity-file>`). Skip if only added earlier in the current session.
  2. *Committed*: find its recording commit (`git log -G "^<entity>$" -n 1 --format="%H" -- <ai-review-path>`) and run `git log <review-commit>..HEAD --oneline -- <entity-file>`.
- **Action**: If unchanged (and not explicitly forced), **stop immediately** for an individual target (no review, searches, or artifacts) or skip it in dependency/batch queues.

### 1.2 Recursive Dependencies, Batch Limits & Parallel Execution
- **Depth-First Intra-Project Dependencies**: Before reviewing a file, inspect its runtime imports within the same package/project (excluding pure `import type`, static data without logic, `*.json`, and `*.css`/`*.scss`). If any dependency is unreviewed or modified, defer the parent and review bottom-up from leaf dependencies first (alphabetically, tracking visited nodes to detect and flag circular runtime imports).
- **Batch Queue**: Gather source files (excluding tests, stories/MDX, pure type files, and barrel re-exports like `index.ts`), skip unchanged registry entries, sort alphabetically, and resolve dependencies before each item.
- **Per-Run Group Caps** (3 independent counters including resolved dependencies; pause once **any** counter reaches its cap, summarize reviewed files + artifact links, and wait — **the developer may explicitly disable or request custom limits**):

| Group | Scope | Max / Run |
|---|---|---|
| 1. Components | UI components (`.vue` / `.tsx` / `.jsx`) | `8` |
| 2. Classes & Hooks | `class`, constructors, `use*` hooks/composables | `12` |
| 3. Utilities | Pure functions & helpers | `24` |

- **Parallel Execution (Zero-Contention)**:
  - Batch independent I/O (reading source, tests, Storybook docs; writing artifacts/docs) and verification commands in parallel.
  - Independent entities or leaf/sibling waves may be delegated to parallel workers (separate subagents, sessions, or chats, if your AI tool supports them), **provided that every parallel worker/chat is explicitly given all review rules, project conventions, and context**, strictly following four rules:
    1. *Dependency Order*: Never finalize a parent before all of its intra-package dependencies pass (or run independent entities in parallel).
    2. *File isolation*: Workers edit only their entity's isolated files (`<Entity>.*`, test, Storybook doc, `code_review_<Entity>.md`) — never shared files (`ai-review.md`, barrels, shared type files, `package.json`).
    3. *Centralized verification*: Workers never run project-wide `tsc`/`vue-tsc`/`build`. After the wave completes, the Orchestrator runs one consolidated verification pass (linter, typecheck, tests), updates `<ai-review-path>`, and increments counters.
    4. *Strict caps & blocker stop*: Pre-allocate within remaining caps (`8` / `12` / `24`) and halt immediately on any `P0`/`P1` blocker.

---

## 2. In-Place Auto-Fixes (`P2` & Non-Behavioral `P1` Bugs) vs Prohibited Changes (`P0` / Behavioral `P1`)

### Safe In-Place Auto-Fixes (`P2` & Non-Behavioral `P1` Bugs — Apply Immediately & Log in Artifact Section 2)
- **`P2` (Always Fix In-Place)**:
  1. **Typos**: Spelling/grammar fixes in comments, messages, string constants, or local variable names.
  2. **JSDoc/TSDoc**: Add missing documentation matching the project's format conventions.
  3. **Non-Breaking Typing Ergonomics**:
     - Widen overly narrow input parameters when runtime checks already safely coerce broader inputs (eliminating caller casts).
     - Widen read-only array params from `T[]` to `readonly T[]`; ensure exported signatures expose referenced types in barrels to prevent `TS4023`.
     - Fix lost generic return-type inference from `defaultValue` using conditional unwrapping (`[D] extends [undefined] ? (T | undefined) : unknown extends T ? (D extends () => infer R ? R : D) : T`).
     - Prefer clean unified generic signatures over redundant overloads where polymorphism infers cleanly.
  4. **Dead Code & Boundary Hygiene**: Remove duplicate boolean sub-conditions, unreachable branches, unused local imports/helpers, and redundant optional chaining; fix falsy `0`/`''`/`false` truthiness traps (`!== undefined`); unwrap `key in object` / `Object.hasOwn` guards that block default fallbacks; prevent `{ ...base, key: optional }` from overwriting with `undefined`; complete missing union/interface branches in `switch` and lookup maps.
  5. **Light Optimizations, Deduplication & Ordering**: Apply safe, meaningful light optimizations in-place when they clearly improve readability, maintainability, or performance without altering behavior, public API, or architecture — e.g., extracting genuinely duplicated logic into a shared helper function or private method, caching `.length` in indexed loops, adding empty-collection early exits, hoisting loop invariants, extracting magic numbers into documented constants, unifying check styles inside loops, adding bundler annotations (e.g. `/* #__PURE__ */`), and **automatically reordering/sorting class members and methods whenever the project defines an ordering convention (do not defer member/method sorting to `P3` suggestions)**. **No pointless refactoring**: never create single-use wrappers, trivial one-line helpers, or speculative abstractions that obscure code or add indirection without real benefit.
- **`P1` Bugs Without Logic Change (Fix In-Place)**:
  - If a `P1` finding is an objective bug and fixing it does **not** change any intended logic, behavior, architecture, or public API contract, fix it immediately in-place and log it in Artifact Section 2 (verify with relevant checks/tests).

### Prohibited Without Explicit Developer Approval (`P0` / Behavioral `P1`)
- `P0` blockers, large architectural refactors, component/class rewrites, deletions, **behavior/logic changes**, or **breaking public API changes** (narrowing params, removing/reordering args, renaming exports/props). Document these under **Section 3** of the artifact.

---

## 3. Practicality Gate & Audit Criteria

### 3.1 Practical Usage & Impact Filter (Zero Hypothetical Findings)
Every finding MUST pass a two-step gate:
1. **Practical Likelihood**: Will a real user or caller actually encounter this in normal operation?
2. **Actual Consequence**: Report **only** issues that cause a runtime crash/unhandled exception, infinite loop/ReDoS, data loss/corruption, significant performance degradation, excessive memory consumption, memory leak, SSR cross-request state leak, or exploitable security vulnerability (XSS, injection, prototype pollution). **Ignore** harmless self-inflicted visual quirks (e.g., never flag *"if a user manually types internal marker `___HIGHLIGHT_START___`, it renders an extra harmless `<span>`"*).

### 3.2 Dependencies, Usages & Tests
- **Outbound**: Verify architectural layer boundaries (`core -> domain/reactive -> UI`, no reverse imports), `package.json` sync, tree-shakeability, and zero circular/redundant dependencies.
- **Inbound**: Inspect real call sites across the codebase to assess boilerplate pain, anti-pattern usages, and exact blast radius.
- **Unit Tests**: Locate and audit the entity's tests strictly against the project's unit testing rules (when a test runner is configured).

### 3.3 Architecture, Modernity & Project Conventions
- **Architecture**: Clean SoC, SRP, DI, intentional extension points, and root-cause fixes (zero temporary shims, `isLegacy` branches, or monkey-patching).
- **Project Rules & Strict TS**: Audit strictly against all project rules/configs (`AGENTS.md`, `ai-prompt.md`, linter, `tsconfig.json`, `ai-resources/`). Avoid `any` (use `unknown` or generics; `any` is acceptable only when strictly justified with an explanatory comment); enforce explicit public return types, interfaces for I/O/Props/Emits, and `@ts-expect-error` with comments (never `@ts-ignore`).
- **Modern Idioms**: Flag legacy framework hacks, direct DOM mutations (`querySelector`/inline styles instead of reactive bindings), and outdated TS patterns. Favor TS 5.x (`satisfies`, `<const T>`, `as const`), modern Web APIs (Popover, container queries, `IntersectionObserver`, `ResizeObserver`), and **if Vue**: Vue 3.5+ (`useTemplateRef`, `onWatcherCleanup`, `defineModel`, reactive props destructuring, `useId`).

### 3.4 Entity-Specific Design
- **UI Components (`.vue` / `.tsx` / `.jsx`, when applicable)**:
  - Atomic presentation with logic extracted to composables/hooks/controllers; reuse existing design-system components and skeleton utilities.
  - Typed props/events (**if Vue**: `defineProps<{...}>()`, `defineEmits<{...}>()`, `kebab-case` emits, unique non-index `:key`, never `v-if` + `v-for`), strict one-way data flow, clean semantic templates.
  - Design-token styling, logical RTL/LTR CSS (`inset-inline`, `margin-inline`, `padding-inline`, `text-align: start/end`), no unintended stacking contexts clipping overlays (`transform`/`filter`/`isolation` inside `overflow: hidden`), never mutate base library styles.
  - Safe `Teleport`/client-only wrappers, valid HTML nesting, WCAG 2.2 AA & complete WAI-ARIA (`:focus-visible`, target size, `inert` + focus restore, `prefers-reduced-motion`, full keyboard navigation, ARIA encapsulation & `aria-hidden="true"` on unlabeled decorative assets), plus three state-machine guards:
    1. *IME composition*: ignore `Enter`/`Escape`/`Backspace` while `event.isComposing` is `true` (Vietnamese Telex/VNI & CJK).
    2. *Gesture cancel*: clean up active drag state on `pointercancel`, `lostpointercapture`, and `window` `blur`.
    3. *Nested overlays*: `Escape` stops propagation and closes only the innermost overlay.
- **Classes**: Reuse project primitives and centralized error handling (if present) over raw `console.error`/`console.warn`; read canonical config (`this.props`) rather than UI-mutated derived helpers for static metadata/rules; verify non-destructive defaults and exhaustive union handling.
- **Functions & Hooks/Composables**: Pure functions never mutate caller-passed arrays/objects by reference (`[...arr].sort()`, `{ ...obj }`); flat guard clauses; options objects for 3+ params; safe `JSON.parse`/numeric parsing; preserve reactivity in hooks (`toValue`/`toRefs`, scoped DI/service factories outside UI components, cleanup via `onScopeDispose`/`onWatcherCleanup`).

### 3.5 Runtime, Performance, Memory & SSR
- **Reactivity**: Avoid stale closures, infinite loops, and `computed` returning fresh object/array literals on unchanged semantics; use `shallowRef`/`markRaw` for large immutable objects, class instances, or DOM refs.
- **Performance & INP**: Replace nested `O(n^2)` lookups (`.includes`/`.find`/`.indexOf`) with `Set`/`Map`; avoid interleaved DOM geometry reads/writes (layout thrashing); add `{ passive: true }` to non-canceling `scroll`/`touchmove`/`wheel` listeners; use `requestAnimationFrame` strictly for continuous frame tracking (drag/sliders/croppers), live floating positioning, or FLIP transitions (never for standard reactive state or one-off clicks).
- **Async & Concurrency**: Guard against out-of-order race conditions, unhandled rejections, and uncancelled requests (`AbortController`).
- **Memory & Cleanup**: Dispose `window`/`document` listeners, timers (`setTimeout`/`setInterval`/`rAF`), `URL.createObjectURL` blobs (`URL.revokeObjectURL`), detached watchers, observers (`ResizeObserver`/`IntersectionObserver`/`MutationObserver`), `matchMedia`, `BroadcastChannel`/`WebSocket`/subscriptions, detached DOM refs, and unbounded caches; provide `destroy()`/`dispose()` on stateful classes.
- **Edge Cases & Timezones**: Handle `null`/`undefined`/`NaN`/`Infinity`/`0`/negatives/div-by-0/Unicode graphemes; flag `new Date('YYYY-MM-DD')` UTC off-by-one bugs; use locale-aware `Intl` formatting over hardcoded `.`/`,` separators.
- **SSR Isomorphism (when SSR applies)**: Guard browser globals (`typeof window !== 'undefined'` / project guard / `onMounted`); zero user/request state in module globals or static fields (use `AsyncLocalStorage`, request context, or `provide`/`inject`); no timers or DOM measurements on server render; deterministic IDs (`useId`) and markup to prevent hydration mismatches.

### 3.6 Security (OWASP ASVS)
- **XSS & Markup Injection**: Sanitize `v-html`/`innerHTML`/`outerHTML`/`insertAdjacentHTML` and dynamic SVGs (`<script>`, `onload`/`onerror`, `<foreignObject>`); ban `eval`/`new Function`/`setTimeout(string)`; block `javascript:`/`vbscript:`/unsafe `data:` URLs; add `rel="noopener noreferrer"` on `target="_blank"`.
- **Prototype Pollution**: Filter `__proto__`, `constructor`, `prototype` in recursive merges/clones/path setters; use `Map` or `Object.create(null)` for external keys.
- **ReDoS**: Flag catastrophic nested quantifiers (`(a+)+`, `(a|aa)+`) and unescaped user strings in `new RegExp(...)` (escape via `RegExp.escape` or escaping helper).
- **Data Exposure & Cross-Origin/SSR**: Never hardcode secrets or log tokens/cookies/PII or leak private server configs in SSR hydration; verify `event.origin` & tokens on `postMessage`, validate `BroadcastChannel`, external API/URL/storage inputs via schemas/type guards, prevent open redirects & SSRF, and enforce `Secure`/`SameSite`/`HttpOnly` on cookies.

---

## 4. Artifact Structure (`code_review_<target>.md`)

- **Language & Location**: Write the entire report strictly in the developer's prompt/chat language (keep code, types, identifiers, and paths untranslated). Save `code_review_<target>.md` using this order: (1) the location the developer requested; (2) the location stated explicitly in the project's rules; (3) the project's `ai-tests/` directory when it exists; otherwise (4) the temporary or scratch storage designated by the running AI agent, outside the repository (the operating system's temp directory if the agent designates none) — **never** pollute the repository workspace with `./code-review.md`.
- **One Full Review and One Report per File with Logic**: Whatever the target is (a single file, a directory, or an entity made of several files such as `src/constructors/Avatar/`), run a complete, independent review of **every file that contains logic** (classes, functions, composables, hooks, components, such as `Avatar.ts`, `AvatarDesign.tsx`, and each helper class) and save exactly one full report per reviewed file in a single file, `code_review_<FileName>.md`. Use all steps of this skill, never a shortened pass. Never merge several files into one report.
- **Auxiliary Files Are Not Reviewed Individually**: Do not run a separate review, and do not create a report, for auxiliary files: barrels (`index.ts`), styles (`*.scss`, `*.css`), type-only files (`types.ts`, `basicTypes.ts`), props and defaults declarations (`props.ts`), `properties.json` and other static data, tests, and stories/MDX. When the developer gives one of them directly as the target, review it as part of its entity (the entity review below). When a single auxiliary file is given with no entity around it, review just that file and save one report for it.
- **Entity Review Only When the Files Form One Entity**: When the reviewed files are parts of one entity (a class with its helpers, a component with its sub-classes, a composable with its utilities, a constructor folder), then only after all per-file reviews are finished run one more full review of the entity as a whole and save it as one full report in a single file, `code_review_<EntityName>.md`. It covers cross-file architecture, dependencies and usages, shared contracts, data flow between the files, consistency, and the auxiliary files (barrel exports, styles, types, props, tokens) against the logic. It may reference the per-file reports but must be complete on its own and must not copy their findings wholesale.
- **No Entity Report in These Cases**: (1) The target is a single file with logic: save only its own report. (2) The target is a directory of unrelated files (independent classes, functions, utilities with no shared contract): save only the per-file reports, and do not invent an entity. (3) A directory mixes both: save per-file reports for all files, and one entity report for each group of files that really forms one entity. When it is unclear whether files form one entity, decide by their imports and shared types, and state the decision in the chat summary.
- **Scoring Rubric (Base = `100`, Grades: `A` 90–100, `B` 80–89, `C` 70–79, `D` 60–69, `F` <60)**:

| Severity | Deduction | Grade Cap & Gate |
|---|---|---|
| `P0` (Critical / Blocker) | `-25` to `-40` | Caps at `D`/`F`; freezes finalization |
| `P1` (Major / Breaking) | `-10` to `-15` initial (`+0` if fixed in-place) | Auto-fixed in-place if a bug with no intended logic/API/architecture change; otherwise caps at `C` and freezes finalization |
| `P2` (Minor / Auto-Fixed) | `-2` to `-5` initial (`+0` post-fix) | Auto-fixed in-place; Fast Track allowed |
| `P3` (Nit) | `0` to `-2` | Optional suggestion; Fast Track allowed |

- **Required Sections (Include ONLY These 3 by Default)**:
  1. **Executive Summary & Quality Score**: Grade and score (show `initial -> post-fix` if `P2` fixes were applied) + Category Ratings table (`Architecture & Modularity`, `Dependencies & Usages`, `Modernity vs Legacy`, `Component / Class / Hook Design`, `Security`, `Accessibility & ARIA`, `SSR & Isomorphism`, `Memory Safety`, `Bugs & Edge Cases`, `Unit Tests`, `Project Rules`; use `N/A` where irrelevant).
  2. **Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)**: For each fix list `file:lines`, severity, category, rationale, `diff`, and test result — or state *"No automated fixes required (code is originally clean)"*.
  3. **Detailed Findings & Bugs (`P0`–`P3`)**: File, lines, explanation, and why it matters. **Mandatory for `P0`/`P1`**: deterministic reproduction trace (`Concrete Input / State -> Exact File:Line Path -> Broken Output/Exception vs Expected Contract`), plus concise Before/After diffs when frozen (leave workspace test files untouched until confirmed).
- **Optional Sections (Omit Unless Explicitly Requested)**:
  - *Deep Dive Architecture*
  - *Comparison with Industry Top Solutions*: Compare against 2–4 relevant industry leaders (e.g., Radix UI, Headless UI, Ark UI, VueUse, Nuxt, TanStack, Zod) using a structured comparison table (Criteria vs Our Implementation vs Leaders: API ergonomics, edge cases, SSR/A11y, performance/bundle size, extensibility), highlight strengths and adoptable patterns, and end with a concise `Conclusion & Takeaways` (`Вывод`).
  - *Actionable Refactoring & Test Proposals*

---

## 5. Post-Review Finalization Protocol

### Freeze Gate
- **Fast Track (`0` unresolved `P0` and `0` unresolved `P1`)**: Do **not** pause for confirmation — immediately run Steps 1–5 in the same turn and advance to the next batch item (respecting freshness & per-run caps).
- **Frozen (unresolved `P0`, or `P1` changing intended logic/API/architecture)**: Freeze Steps 1–4 and halt batch progression until the developer confirms (`«готово»` / `«готова»`, `«код-ревью готово»` / `«код ревью готово»`, `«закончили код-ревью»` / `«закончили»`, `«review complete»` / `«ready»`).

### Finalization Steps
1. **Update Registry (`<ai-review-path>`)**: Create if missing; remove any duplicate entry for the entity and append it at the end of `packages/<pkg>/ai-review.md` or `./ai-review.md`.
2. **Unit Tests (When Configured)**: Write or update tests (e.g. `__tests__/<Entity>.test.ts`) per project rules and run the configured test runner (or note `Tests: N/A`).
3. **Storybook Docs (When Present)**: Sync existing `*.mdx` / `*.stories.*` with updated signatures/behavior (or note `Storybook: N/A`; never create unrequested docs).
4. **Quality Gate**: Run configured linter (`eslint --fix` / `biome`), non-emitting typecheck (`tsc --noEmit`, or `vue-tsc --noEmit` for Vue) when `tsconfig.json` exists, and unit tests — require `0` errors/warnings and `100%` passing tests.
5. **Developer Summary**: Reply in chat with score/grade, clickable artifact link (`[code_review_<target>.md](file:///...)`), and status of Steps 1–4 (or blocker summary if frozen).

---

## 6. End-to-End Execution Summary (Step-by-Step)

1. **Check Registry & Git**: Verify `packages/<pkg>/ai-review.md` or `./ai-review.md` — stop/skip if unchanged since last review.
2. **Resolve Dependencies**: Traverse intra-project runtime imports bottom-up from leaf dependencies (respecting `8`/`12`/`24` caps unless overridden by the developer).
3. **Audit & Apply Safe Fixes**: Trace real scenarios, filter out hypothetical nitpicks, check architecture/security/SSR/memory/performance/project rules, and apply `P2` fixes (including meaningful light optimizations, avoiding pointless abstractions) and non-behavioral `P1` bug fixes in-place.
4. **Write Artifact**: Save `code_review_<target>.md` in the location chosen by the order in section 4 (never as a stray file in the repository workspace).
5. **Finalize or Freeze**: If `0` unresolved `P0`/`P1`, update `ai-review.md`, run tests/Storybook/linter/typecheck, and report in chat; if `P0` or behavior-/API-/architecture-changing `P1` findings remain, freeze finalization and report blockers with reproduction traces.
