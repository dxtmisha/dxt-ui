---
name: constructor-component-visual-testing
description: Visual testing of components built on @dxtmisha/constructor — resolving the component, finding its demonstration, and running `@dxtmisha/functional:test-browser-visual-and-functional-testing.md`. Use when the developer asks to visually test, check in the browser, or verify a constructor, d1, or derived library component.
---

# Visual testing of constructor-based components

Use this workflow for rendered components built on the constructor library in `packages/constructor` (`@dxtmisha/constructor`), regardless of their UI library, design system, or containing project.

For a quick check that a component still works, without a test specification or report, use `@dxtmisha/constructor:constructor-component-visual-smoke-testing.md` instead.

> **Mandatory Project Rules Compliance:**
> Strictly follow **all** rules of the active project and target UI library throughout every step — root `AGENTS.md` and `ai-prompt.md`, package `ai-developer.md` and `ai-memory.md`, design-system token/styling/accessibility/build rules, and all relevant `ai-resources` guides. Project-specific conventions (artifact locations such as `ai-tests/`, report language, build/script execution guards, demonstration rules, and coding constraints) **always** apply and take precedence on conflict.

## 1. Identify the component and constructor

- Start with the supplied component name, source path, URL, or route.
- Read the active project's and UI library's rules (`ai-prompt.md`, `ai-developer.md`, `ai-memory.md`, `ai-types.md`, and relevant `ai-resources` skills) before inspecting or modifying any files.
- Resolve the concrete rendered component through the project's actual imports, exports, component registrations, and routing configuration.
- Trace its implementation and inheritance or delegation chain to the corresponding `@dxtmisha/constructor` classes. Resolve the relevant constructor and concrete UI source paths using local sources or the installed package.
- Determine the component's canonical name and owning UI project. Request clarification only if the target cannot be identified reliably.

## 2. Locate the component demonstration

- Find the actual demo page, story, or test fixture that renders the identified component. Follow its component imports and route or story registration to verify the correct demonstration URL.
- Use the owning project's demonstration and implementation rules (including `@dxtmisha/functional:demo-create-component-test-page.md` when applicable) and the demonstration preparation requirements of `@dxtmisha/functional:test-browser-visual-and-functional-testing.md` to create or update the stand if required for complete coverage.
- When the target is a finished application page, preserve its implementation and use a dedicated demonstration for additional isolated component scenarios when necessary.

## 3. Execute visual testing

Read all applicable project rules and `@dxtmisha/functional:test-browser-visual-and-functional-testing.md` in full.

Pass the resolved component name, UI and constructor source paths, verified target URL or demonstration, and owning UI project to that workflow. Use the requested or project-established test results directory (`ai-tests/<Component>/` when present).

Execute all applicable testing — deriving real browser interactions, chained state transitions, recovery paths, boundary cases, validation checks, and live controlled-state/event verification from the component's own public contract and `@dxtmisha/functional:test-browser-visual-and-functional-testing.md` — together with evidence collection and reporting in strict compliance with all project rules.
