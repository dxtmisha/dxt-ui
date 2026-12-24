---
name: vue-composable-naming-and-structure
description: Naming, decomposition, and return-contract standards for Vue 3 composables (use<Entity>, entity-prefixed return keys, short internal names, zero-arg executeUseProvide). Use when creating, splitting, or reviewing any composable. For scoping and SSR lifetimes use @dxtmisha/functional:vue-composable-singletons-and-ssr-scope-management.md.
---

# Vue Composable Naming and Structure (`use<Entity>`)

Mandatory standards for naming, decomposing, and structuring any Vue 3 composable (`use<Entity>`) across projects and packages. For choosing between `executeUseProvide`, `executeUseLocal`, and `executeUseGlobal` and preventing SSR/memory leaks, use `@dxtmisha/functional:vue-composable-singletons-and-ssr-scope-management.md`.

---

## 1. Public Return API Naming (Mandatory Entity Prefix)

Every property and method **returned** by a composable `use<Entity>` **MUST** include the entity name as a prefix or qualifier to prevent naming collisions when destructuring multiple composables in the same scope:

| Kind | Pattern | Examples |
|---|---|---|
| State / values | `<entity><Field>` | `user`, `userSession`, `userRoles`, `userLoading`, `userErrorItem` |
| Boolean flags | `is<Entity><State>` | `isUserAuthenticated`, `isPasswordResetFormEmailChannel` |
| Predicates | `has<Entity><Target>` | `hasUserRole`, `hasUserPermission` |
| Actions / setters | `<verb><Entity>[<Target>]` | `initUser`, `resetUser`, `updateUserEmail`, `submitAuthForm` |

- **No Unprefixed Generic Return Keys**: Never return bare keys such as `loading`, `error`, `errorItem`, `step`, `channel`, `init`, `reset`, or `submit`.
- **Single Canonical Name**: Never export aliases or duplicate keys for the same state or handler.
- **Explicit Return Interface**: Define and export `Use<Entity>Return` with JSDoc on every field and method.

---

## 2. Internal Naming (Short Local Names)

Inside a composable factory function, keep local variables, `ref`, `computed`, `useTemplateRef`, and helper functions **short and readable** without repeating the entity prefix. Apply the full entity prefix strictly in the returned object mapping:

```ts
import { computed, ref, type ComputedRef, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'

export interface UseUserFilterReturn {
  userFilterQuery: Ref<string>
  isUserFilterEmpty: ComputedRef<boolean>
  resetUserFilter(): void
}

const useUserFilterItem = /* #__PURE__ */ executeUseProvide((): UseUserFilterReturn => {
  // Correct: short local names inside the factory
  const query = ref('')
  const isEmpty = computed(() => query.value.trim().length === 0)

  const reset = (): void => {
    query.value = ''
  }

  // Prefixes applied strictly on the returned API
  return {
    userFilterQuery: query,
    isUserFilterEmpty: isEmpty,
    resetUserFilter: reset
  }
})

export const useUserFilter = (): ReturnType<typeof useUserFilterItem> => useUserFilterItem()
```

```ts
// Incorrect — repeating the full entity prefix inside the composable body
const userFilterQuery = ref('')
const isUserFilterEmpty = computed(() => userFilterQuery.value.trim().length === 0)
const resetUserFilter = (): void => {
  userFilterQuery.value = ''
}
```

---

## 3. Decomposition & Dependency Direction

- **One Responsibility per Composable**: Split large multi-step or multi-domain composables into focused files (for example: base form state, channel selection, request step, verify step, confirm step).
- **Zero-Arg `executeUseProvide` Providers**: Prefer zero-argument `/* #__PURE__ */ executeUseProvide(() => ...)` composables that read parent providers directly via their hook instead of passing large `options` objects down.
- **Acyclic Dependency Graph**: Keep provider calls strictly one-way (base state -> feature/step composables -> orchestrator component). Never call a child provider inside a parent provider's factory (causes infinite recursion before `provide()` completes).
- **Thin Exported Wrapper**: Store `/* #__PURE__ */ executeUseProvide(...)` in a local `const use<Entity>Item = ...` and export a thin function wrapper (`export const use<Entity> = (): ReturnType<typeof use<Entity>Item> => use<Entity>Item()`) so IDEs treat it as a function.
- **Pure Annotations**: Always annotate top-level `executeUse*` and `Object.values(...)` / `new ...` assignments with `/* #__PURE__ */`.

---

## 4. Verification Checklist

- [ ] Every returned key uses the entity prefix (`<entity><Field>`, `is<Entity><State>`, `<verb><Entity>[<Target>]`).
- [ ] Local variables and helpers inside the factory use short names without repeating the entity prefix.
- [ ] Explicit `Use<Entity>Return` interface is exported with no `any`.
- [ ] Multi-step composables are split with a strictly acyclic provider graph and zero-arg `executeUseProvide`.
- [ ] Top-level `executeUse*` calls are annotated with `/* #__PURE__ */` and wrapped in an exported function.
