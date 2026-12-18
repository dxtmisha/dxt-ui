---
name: vue-component-development-cycle
description: Complete development cycle for a Vue 3 component — gathering materials (optional), implementation from them, code review, tests, visual testing, documentation, and finalization. Two modes - full cycle (7 steps) for every component of a UI library, and a simplified cycle (steps 1-3, plus one visual test of the whole project) for components inside an application project. Use when the developer points at a component file or folder and gives a short general command such as "implement", "full check", "finish", "do everything", or "full cycle" (no specific aspect named), or when creating, changing, or finishing any Vue component.
---

# Vue Component Development Cycle

## Activation

Start this workflow when the developer points at a component (an attached or mentioned file, folder, or component name — a `.vue` file, a component folder, its `materials/` folder, a route, or a demo page) and adds a **short, general command with no specific aspect**. The developer is not expected to describe the process: a bare file plus one short word is enough. Any wording with the same meaning counts; typical examples:

- Implementation: "implement", "implement it", "build", "create", "make it", "do it", "develop", "code it".
- Check or finish: "full check", "check it", "check everything", "verify", "finish", "finalize", "complete", "bring it to the end", "do everything", "full cycle", "all steps".
- Update: "update", "redo", "refresh", "bring it up to date".
- Only a component reference and no instruction at all, when the context shows the component needs work.
- The workflow name: `vue-component-development-cycle`.

If the command is general like these, do **not** ask what the developer means or which steps to run. Take the whole workflow below and start immediately.

Treat such a request as a request for this **entire** workflow, not for one step. A short command such as "implement" or "full check" is **not** a single-aspect request. Only when the developer names a single aspect explicitly ("only the code review", "only tests", "only documentation", "only the visual test") do **not** start the whole cycle: use the matching skill from the table in the corresponding step instead.

On activation: (1) determine the target component(s) from the mentioned file or folder; (2) choose the mode (Library or Project) — infer it from where the component lives (a UI library package or an application project); ask only if it cannot be determined; (3) check whether the component is already implemented (see below): an existing component starts at step 3 (so "implement" on an existing component means review, tests, visual testing, documentation, and finalization), a missing or empty one starts at step 1 or 2; (4) follow the steps in order.

Ordered workflow for taking a Vue 3 component from materials to a verified, documented result. Each step names the skill that holds its detailed rules — read that skill completely before performing the step.

> References use the notation `@dxtmisha/[package]:[file].md` (see `functional/ai-doc.md`).

## Skip steps 1 and 2 if the component already exists

If the component is **already implemented** (its source files exist and it is not a new task), **skip step 1 (materials) and step 2 (implementation)** and start with step 3. Redo steps 1 and 2 only when the developer **explicitly asks** to rebuild, redo, or re-implement the component (for example, from new materials). When in doubt whether the component is already implemented, check its source files first; do not ask the developer if the files clearly exist.

## Choose the mode first

| Mode | When | Steps |
|---|---|---|
| **Library** (full) | The component belongs to a UI library (a reusable package of components) | 1 → 7 for **every** component |
| **Project** (simplified) | The component belongs to an application project | 1 → 3 for each component; then **one** visual test (step 5) for the **entire project** |

If the mode is unclear, ask the developer before starting.

**Common rules (both modes)**
- Do exactly what was requested; no unsolicited refactoring or edits to unrelated files.
- Never stop silently: on any unresolved blocking problem (failed check, ambiguity in materials, contract conflict) stop and report it.
- Do not run project builds on your own initiative; build only when the developer asks, or when a step below explicitly requires it for a library and the developer's rules allow it.
- Reuse existing design-system components, tokens, and composables before writing anything new.

---

## Step 1. Gather materials *(optional — at the developer's discretion)*

Applies to both modes. **Skip if the component is already implemented**, unless the developer explicitly asked to redo it. Perform it only if the developer provides or requests materials; otherwise go to step 2 with the task description as the specification.

- Look in the component's `materials/` folder (or the project's `materials/` directory): mockups, screenshots, specifications (PRD), API documentation, business logic, requirements.
- Figma exports (`__style.json`, `__preview.svg`) → `@dxtmisha/constructor:constructor-figma-export-to-vue-layout.md`.
- Inspect all screenshots and their descriptions; identify existing design-system components that can be reused.
- Record gaps and contradictions in the materials and ask the developer instead of guessing.

**Done when:** the full contract is clear — props, emits, slots, states, variants, responsive and accessibility behavior.

## Step 2. Implement from the materials

Applies to both modes. **Skip if the component is already implemented**, unless the developer explicitly asked to redo it.

- Implement strictly according to the materials (or the task description). Workflow for a component with a `materials/` folder: `@dxtmisha/scripts:componentMaterials.md`.
- Architecture, `<script setup lang="ts">`, typing, BEM, RTL/LTR, SSR safety, i18n: `@dxtmisha/functional:vue-component-implementation-standards.md`.
- Accessibility (WCAG 2.2 AA, ARIA, keyboard, focus, contrast): `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md`.
- Loading states: `@dxtmisha/functional:ui-skeleton-loading-states.md`.
- Shared reactive logic, API, storage, SEO: the `functional:vue-*` guides (for example `@dxtmisha/functional:vue-composable-singletons-and-ssr-scope-management.md`, `@dxtmisha/functional:vue-reactive-api-requests-and-crud-composables.md`).
- Library components built on the constructor: `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md`, `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md`, `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md` and the relevant `constructor:ui-*.md` guides.
- Write JSDoc as you go: `@dxtmisha/functional-basic:docs-generate-jsdoc-in-project-language.md`.
- Do not install new dependencies; do not invent props, slots, events, or APIs.

**Done when:** the component matches the materials and the implementation standards.

## Step 3. Code review

Applies to both modes.

- Run the review: `@dxtmisha/functional-basic:code-review-js-ts-architecture-security-and-quality.md` for the component and its changed helper files/composables.
- Apply safe in-place fixes allowed by that skill; resolve all blocking findings (`P0`/`P1`).

**Done when:** no unresolved blocking findings remain.

> **Project mode ends here for each component.** Continue with step 5 once for the whole project after all components are done.

## Step 4. Tests *(Library mode)*

- Unit, component, and SSR tests: `@dxtmisha/functional:test-vitest-unit-component-and-ssr-testing.md`.
- Cover the full public contract: props, emits, slots, exposed API, states, validation, keyboard/ARIA behavior, SSR.
- Run the affected tests; fix failures at the root cause, not by weakening tests.

**Done when:** all tests for the component pass.

## Step 5. Visual testing

- **Library mode** — per component:
  1. Create or update the demo page with the complete public contract: `@dxtmisha/functional:demo-create-component-test-page.md`.
  2. For constructor-based components resolve the demo and run `@dxtmisha/constructor:constructor-component-visual-testing.md`; for other components run `@dxtmisha/functional:test-browser-visual-and-functional-testing.md` directly.
- **Project mode** — run `@dxtmisha/functional:test-browser-visual-and-functional-testing.md` **once for the entire project** (all affected pages and flows), not per component.
- Check desktop and mobile viewports, light/dark themes, RTL, keyboard, console errors, and loading/empty/error states.

**Done when:** the test report has no unresolved defects.

## Step 6. Documentation *(Library mode)*

- Keep JSDoc and every existing documentation page in sync with the code: `@dxtmisha/functional:docs-synchronize-on-code-changes.md`.
- Component wiki, MDX pages, and Storybook stories: `@dxtmisha/scripts:componentWiki.md` and `@dxtmisha/scripts:componentPrompt.md`.
- Update every language the project documents; fix links to renamed or removed entities.

**Done when:** documentation matches the final implementation in all languages.

## Step 7. Finalize the result *(Library mode)*

- Re-run the checks affected by any change made during steps 4–6 (review, tests, visual test) — an earlier pass does not cover changed code.
- Run the linter and type check for the touched files if available in the project.
- Update the changelog/exports only when the project's rules require it (for example regenerate `src/library.ts` through the library script, never by hand).
- Final self-audit: compare every changed line with the project rules (`ai-prompt.md`), typing, JSDoc, BEM/SCSS rules; fix violations immediately.
- Report to the developer: what was created or changed, what was verified at each step, test and visual-test results, and open issues or assumptions.

---

## Completion checklist

| Step | Library | Project |
|---|---|---|
| 1. Materials | optional; skipped if already implemented | optional; skipped if already implemented |
| 2. Implementation | required for new work; skipped if already implemented | required for new work; skipped if already implemented |
| 3. Code review | required | required |
| 4. Tests | required | — |
| 5. Visual testing | per component | once for the whole project |
| 6. Documentation | required | — |
| 7. Finalization | required | — |
