---
name: constructor-component-visual-testing
description: Resolve a UI component built directly or indirectly on @dxtmisha/constructor (packages/constructor), locate its demonstration, and execute `@dxtmisha/functional:test-browser-visual-and-functional-testing.md` according to the project's rules. Use `@dxtmisha/functional:test-browser-visual-and-functional-testing.md` for general UI or page testing and `@dxtmisha/functional:test-vitest-unit-component-and-ssr-testing.md` for unit tests. Use when the developer asks to visually test, check in the browser, or verify a component built on @dxtmisha/constructor (constructor, d1, or another library built on it).
---

# Visual testing of constructor-based components

Use this workflow for rendered components built on the constructor library in `packages/constructor` (`@dxtmisha/constructor`), regardless of their UI library, design system, or containing project.

## 1. Identify the component and constructor

- Start with the supplied component name, source path, URL, or route.
- Resolve the concrete rendered component through the project's actual imports, exports, component registrations, and routing configuration.
- Trace its implementation and inheritance or delegation chain to the corresponding `@dxtmisha/constructor` classes. Resolve the relevant constructor and concrete UI source paths using local sources or the installed package.
- Determine the component's canonical name and owning UI project. Request clarification only if the target cannot be identified reliably.

## 2. Locate the component demonstration

- Find the actual demo page, story, or test fixture that renders the identified component. Follow its component imports and route or story registration to verify the correct demonstration URL.
- Use the owning project's demonstration rules (including `@dxtmisha/functional:demo-create-component-test-page.md` when applicable) and the demonstration preparation requirements of `@dxtmisha/functional:test-browser-visual-and-functional-testing.md` to create or update the stand if required for complete coverage.
- When the target is a finished application page, preserve its implementation and use a dedicated demonstration for additional isolated component scenarios when necessary.

## 3. Execute visual testing

Read the applicable project rules and `@dxtmisha/functional:test-browser-visual-and-functional-testing.md` in full.

Pass the resolved component name, UI and constructor source paths, verified target URL or demonstration, and owning UI project to that workflow. Use the requested or established test results directory.

Execute all applicable testing, evidence collection, and reporting according to that guide and the project's rules.
