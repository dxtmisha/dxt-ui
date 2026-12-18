### Architecture & Coding Standards (`@dxtmisha/functional`)

> **Priority**: Always prefer `@dxtmisha/functional` reactive composables over low-level primitives in Vue 3 applications.

---

#### 1. Core Architectural Rules & Strategies

- **API & State Singletons**: **NEVER** call `useApi*` / `executeUse*` hooks directly in Vue components (`<script setup>`). Wrap them in `executeUseGlobal`, `executeUseLocal`, or `executeUseProvide` inside external service files and import only the resulting hook.
- **Purity & Atomicity**: Keep Vue components minimal. Extract all reactive state management, network orchestration, and side effects into external composables.
- **Reusable Logic**: Extract reusable business or state logic into external `executeUse*` composables.
- **No `Design*` Classes**: **NEVER** import or use `Design*` classes (`DesignComp`, `DesignComponents`, `DesignConstructorAbstract`, `DesignLifecycleAbstract`, `DesignLifecycleDelayAbstract`, `DesignLogicAbstract`, `DesignName`) in application code — they are internal primitives for component library constructors only.

---

#### 2. Skill File References (`@dxtmisha/[package]:[file].md`)

Skill and resource files (`ai-resources/*.md`) refer to each other using the unified notation `` `@dxtmisha/[package]:[file].md` ``:

- `@dxtmisha/[package]` — the **full name** of the package that owns the file, always with the `@dxtmisha/` scope (for example, `@dxtmisha/functional-basic`, `@dxtmisha/functional`, `@dxtmisha/constructor`, `@dxtmisha/d1`, `@dxtmisha/styles`, `@dxtmisha/cms-api`, `@dxtmisha/ai`, `@dxtmisha/scripts`). The short folder name without the scope is not allowed.
- `[file].md` — the file name (with the `.md` extension) inside the `ai-resources/` folder of that package.

The reference resolves to `packages/[package]/ai-resources/[file].md` (installed: `node_modules/@dxtmisha/[package]/ai-resources/[file].md`). The full package name is always written, even when the target file is in the same package.

Example: `@dxtmisha/functional:vue-component-implementation-standards.md` → `packages/functional/ai-resources/vue-component-implementation-standards.md`.

Package responsibilities:
- `functional-basic` — framework-agnostic base: it must not depend on or describe other packages.
- `functional` — everything related to Vue and components.
- `constructor` — component constructors and the design system.
