---
name: code-review-test-and-document-code-entity
description: Full cycle for a TypeScript class, function, composable, or folder of them - code review, unit tests, documentation, and final verification. Use when asked for a full check, update, or review of an entity. For a review only use `@dxtmisha/functional-basic:code-review-js-ts-architecture-security-and-quality.md`.
---

# Task: Review, Test, and Document a Code Entity

Run a full cycle for the target entity (class, function, composable) or for every entity in the target folder. Execute the steps in order. Read every guide mentioned in a step completely before doing that step, and follow it instead of repeating its rules here.

> Guides named `@dxtmisha/functional:*` or `@dxtmisha/constructor:*` apply only when that package is installed. Without it, do the step by the project's own rules and conventions.

Respond to the developer, and write reports, in the developer's language.

## Steps

1. **Define the targets**
   - A single file: the target is that entity.
   - A folder: list its source files (skip tests, stories, MDX, type-only files, and barrel `index` files), sort them alphabetically, and process them one by one.
   - Add the entity's local runtime dependencies (imports that are not type-only) to the list, and process them before the entity that uses them.
   - If the review registry of the package (for example, `ai-review.md`) shows that the entity and its dependencies are unchanged since the last review, and its tests and documentation already exist and match the code, report it and skip to the next target.

2. **Code review**
   - Follow the guide `@dxtmisha/functional-basic:code-review-js-ts-architecture-security-and-quality.md`.
   - Review each dependency first, then the entity itself.
   - Apply safe, non-breaking fixes right away, including JSDoc (guide `@dxtmisha/functional-basic:docs-generate-jsdoc-in-project-language.md`).
   - Save a review report for each reviewed entity.
   - If any critical blocker remains (or a breaking change, a dependency cycle, or an unrecoverable error is found), stop. Show the findings with a link to the report and wait for the developer's decision. Otherwise continue without asking.

3. **Unit tests**
   - Follow the guide `@dxtmisha/functional:test-vitest-unit-component-and-ssr-testing.md`.
   - Create or update the test file next to the entity, covering the happy path, edge cases (`0`, `''`, `false`, `null`, `undefined`, omitted options), types, cleanup, and server-side rendering safety.
   - Run the tests of the entity and of the changed dependencies. Zero failures, zero skipped tests, and zero warnings are expected.

4. **Documentation**
   - Pick the guide by the entity type: `@dxtmisha/functional:docs-generate-multilingual-mdx-docs-for-classes.md`, `@dxtmisha/functional:docs-generate-multilingual-mdx-docs-for-functions.md`, or `@dxtmisha/functional:docs-generate-multilingual-mdx-docs-for-composables.md`. For any other code, use `@dxtmisha/functional:docs-synchronize-on-code-changes.md`.
   - Create or update the documentation in all languages the project uses, so that it matches the final code.
   - If the project does not keep documentation for this kind of entity, note it in the report and do not create extra files.

5. **Final verification**
   - After the last edit, run the linter with auto-fix, the type check without emitting files, and all affected tests.
   - Expect zero lint errors, zero type errors, and all tests passing.
   - Update the review registry of the package, if the project has one: dependencies first, then the entity.
   - Do not run a project build unless the developer explicitly asks for it.

6. **Final report**
   Give a short summary with clickable links to:
   - the review reports, with scores before and after the fixes and a list of the applied fixes;
   - the review registry;
   - the test files, with the number of passed tests;
   - the documentation files (or a note that there is none);
   - the lint and type check results.
