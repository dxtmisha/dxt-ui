---
name: docs-synchronize-on-code-changes
description: Mandatory workflow to keep JSDoc and any existing documentation (MDX, Storybook, wiki, README) synchronized whenever a class, function, composable, type, or component is added, modified, renamed, or deleted. Use when changing code entities. Applies after any change to a code entity, together with the task that made the change.
---

# Task: Synchronizing Documentation on Code Changes

Whenever you **add**, **modify**, **rename**, or **delete** an entity (class, method, function, composable, type/interface, or component), update its documentation in the same task so it always matches the code. Skip this only if the developer explicitly asks not to update documentation.

> **Scope Discipline**: Update documentation only for the entities created or changed in the current task. Do not edit unrelated documentation files.

## Execution Protocol

### 1. Inline JSDoc / TSDoc (always)
Use the guide `@dxtmisha/functional-basic:docs-generate-jsdoc-in-project-language.md` (if available in the project) for the format and the documentation language.
- **Added**: Document every exported class, function, composable, method, interface, type, enum, and property.
- **Modified**: Update descriptions, `@param`, and `@returns` when parameters, optionality (`?`), default values, return types, or behavior change.
- **Removed**: Make sure no stale JSDoc references remain.

### 2. Separate Documentation Files (only if the project has them)
Check whether the project keeps documentation for this kind of entity outside the source code (MDX or Storybook pages, wiki, README, guides). If it does:
- **Added**: Create the documentation in the same place, format, and style as the neighboring pages.
- **Modified**: Update every affected page, in every language the project documents.
- **Renamed / deleted**: Rename or remove the page and fix all links to it.

If a dedicated guide exists in the project for this documentation (for example, guides named `@dxtmisha/functional:docs-generate-multilingual-mdx-docs-for-classes.md`, `...-for-functions`, `...-for-composables`), follow it. Otherwise follow the standard and conventions already used in the project. Do not create documentation files the project does not use.

### 3. Final Verification
- The documentation matches the actual implementation: names, parameters, types, defaults, and return values.
- All language versions say the same thing.
- No stale or broken references to renamed or deleted entities remain.
