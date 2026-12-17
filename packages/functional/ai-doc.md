### Architecture & Coding Standards (`@dxtmisha/functional`)

> **Priority**: Always prefer `@dxtmisha/functional` reactive composables over low-level primitives in Vue 3 applications.

---

#### 1. Core Architectural Rules & Strategies

- **API & State Singletons**: **NEVER** call `useApi*` / `executeUse*` hooks directly in Vue components (`<script setup>`). Wrap them in `executeUseGlobal`, `executeUseLocal`, or `executeUseProvide` inside external service files and import only the resulting hook.
- **Purity & Atomicity**: Keep Vue components minimal. Extract all reactive state management, network orchestration, and side effects into external composables.
- **Reusable Logic**: Extract reusable business or state logic into external `executeUse*` composables.
- **No `Design*` Classes**: **NEVER** import or use `Design*` classes (`DesignComp`, `DesignComponents`, `DesignConstructorAbstract`, `DesignLifecycleAbstract`, `DesignLifecycleDelayAbstract`, `DesignLogicAbstract`, `DesignName`) in application code — they are internal primitives for component library constructors only.
