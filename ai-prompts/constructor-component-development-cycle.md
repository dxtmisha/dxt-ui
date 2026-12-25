---
name: constructor-component-development-cycle
description: Full development cycle for one constructor in packages/constructor (src/constructors/<Component>), covering implementation, audit, review, tests, demo, visual testing, wiki. Use when the developer names a constructor and says "implement", "full cycle", "update", "do everything" or "finalize" without a single aspect.
---

# Constructor Development Cycle

Ordered list of actions for one constructor (`packages/constructor/src/constructors/<Component>/`) and its helper classes. Each step names the skill with its rules: read that skill completely before the step. Stop and report on any unresolved blocking problem; fix everything that can be fixed automatically and continue.

1. **Implementation** *(skip if the constructor already exists, unless the developer asks to redo it)* — first, before writing any file, scaffold the constructor with `npm run constructor -- --name <Component>` as described in **Creating a New Constructor** of `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md`; then follow `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md`, `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`, `@dxtmisha/functional:vue-component-implementation-standards.md`.
2. **Architecture** — migrate or audit: `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md`.
3. **Code review** — `@dxtmisha/functional-basic:code-review-js-ts-architecture-security-and-quality.md`.
4. **Tests** — whole constructor, each class individually, and SSR of the whole constructor (`<Component>.test.ts`, `<ClassName>.test.ts`, `<Component>.ssr.test.ts`): `@dxtmisha/functional:test-vitest-unit-component-and-ssr-testing.md`.
5. **Rebuild** — `npm run prepublishOnly` in `packages/constructor`; fix noncritical build errors automatically and repeat the review and tests after a fix.
6. **Demo** — `@dxtmisha/functional:demo-create-component-test-page.md`.
7. **Visual testing** — start the demo with `npm run dev` in `packages/demo`, then `@dxtmisha/constructor:constructor-component-visual-testing.md`.
8. **Wiki** — `@dxtmisha/functional:docs-synchronize-on-code-changes.md` and [generate-component-wiki-descriptions-and-test-stories.md](./generate-component-wiki-descriptions-and-test-stories.md).
9. **Final report** — repeat the checks affected by later changes, then report what was done, the results of each step, and open issues.
