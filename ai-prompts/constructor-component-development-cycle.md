---
name: constructor-component-development-cycle
description: Complete development cycle for one constructor in packages/constructor (src/constructors/<Component>) - implementation, architecture audit, code review, tests, rebuild of constructor, demo, visual testing, wiki, and final report. Use when the developer points at a specific constructor (a file, folder, path, link, or demo of it) and gives a short general command with no specific aspect, such as "implement", "build", "create", "update", "redo", "full check", "check everything", "finish", "finalize", "do everything", or "full cycle". Do not ask which steps to run. Do not use it when the developer names a single aspect ("only review", "only tests", "only wiki", "only visual test"), or when the target is not a constructor.
---

# Constructor Development Cycle

Ordered list of actions for one constructor (`packages/constructor/src/constructors/<Component>/`) and its helper classes. Each step names the skill with its rules: read that skill completely before the step. Stop and report on any unresolved blocking problem; fix everything that can be fixed automatically and continue.

1. **Implementation** *(skip if the constructor already exists, unless the developer asks to redo it)* — `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md`, `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`, `@dxtmisha/functional:vue-component-implementation-standards.md`.
2. **Architecture** — migrate or audit: `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md`.
3. **Code review** — `@dxtmisha/functional-basic:code-review-js-ts-architecture-security-and-quality.md`.
4. **Tests** — whole constructor, each class individually, and SSR of the whole constructor (`<Component>.test.ts`, `<ClassName>.test.ts`, `<Component>.ssr.test.ts`): `@dxtmisha/functional:test-vitest-unit-component-and-ssr-testing.md`.
5. **Rebuild** — `npm run prepublishOnly` in `packages/constructor`; fix noncritical build errors automatically and repeat the review and tests after a fix.
6. **Demo** — `@dxtmisha/functional:demo-create-component-test-page.md`.
7. **Visual testing** — start the demo with `npm run dev` in `packages/demo`, then `@dxtmisha/constructor:constructor-component-visual-testing.md`.
8. **Wiki** — `@dxtmisha/functional:docs-synchronize-on-code-changes.md` and [generate-component-wiki-descriptions-and-test-stories.md](./generate-component-wiki-descriptions-and-test-stories.md).
9. **Final report** — repeat the checks affected by later changes, then report what was done, the results of each step, and open issues.
