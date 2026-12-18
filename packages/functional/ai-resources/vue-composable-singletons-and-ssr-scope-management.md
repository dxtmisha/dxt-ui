---
name: vue-composable-singletons-and-ssr-scope-management
description: Create scope-managed Vue 3 service singletons and choose between executeUseProvide (component subtree), executeUseLocal (SSR per-request via ServerStorage), executeUseGlobal (process-wide), and executeUseGlobalInit in @dxtmisha/functional (instead of module-level singletons or manual provide/inject). Use when extracting reusable composables or API services, choosing scoping modes, enforcing the plain-object container and wrapper export pattern, preventing SPA/SSR memory leaks, or calling destroyExecute().
---

# Managed Singletons & Scope Strategies (`executeUse*`)

Practical guide for choosing between `executeUseProvide`, `executeUseLocal`, and `executeUseGlobal`, adhering to the plain-object container contract, and preventing SSR and `EffectScope` memory leaks in `@dxtmisha/functional`.

> Always define `executeUse*` factories once at **module top level** — never inside request handlers, loops, or Vue `setup()` functions.

---

## 1. Choosing Between Modes (`provide` vs `local` vs `global`)

| Strategy | Helper | Scope & Lifetime | SSR Behavior | Cleanup (`destroyExecute`) |
|---|---|---|---|---|
| `ExecuteUseType.provide` *(default)* | `executeUseProvide` | Owner component & descendants (`provide` / `inject`) | Isolated per Vue app/render tree | Auto-disposed on owner component unmount (no `destroyExecute`) |
| `ExecuteUseType.local` | `executeUseLocal` | Lazy per `ServerStorage` context (`EffectScopeGlobal` child) | Isolated per SSR request (requires `ServerStorage.init()`) | **Manual**: survives component unmount; stops only on `destroyExecute()` |
| `ExecuteUseType.global` | `executeUseGlobal` | Process-wide singleton (`effectScope(true)` detached) | **Shared across ALL SSR requests** | **Manual**: lives for process lifetime unless `destroyExecute()` is called |

### Decision Rules
- **Component-tree / widget state** -> **`executeUseProvide`**: Shared within a component subtree; automatically cleaned up when the provider component unmounts.
- **User / request-scoped services & `useApi*` in SSR** -> **`executeUseLocal`**: Safe for auth, user profiles, carts, cookies, and per-request API state (as long as `ServerStorage.init()` is configured on the server).
- **Public, stateless / app-wide config** -> **`executeUseGlobal`**: Shared across all users/requests in the same Node process. Call `executeUseGlobalInit()` at startup to eagerly initialize all registered global factories (invoked with **zero arguments** — never require mandatory parameters in `executeUseGlobal` factories).

---

## 2. Memory Leaks & Lifecycle Pitfalls

1. **Never define `executeUse*` inside functions or `setup()`**:
   - Every call to `executeUse(...)` allocates a new monotonically increasing `__execute_use::<n>` key.
   - `executeUseGlobal` permanently pushes every created accessor into the module-level `globalMethods` array (never removed), causing an unbounded memory leak if called per request or per component render.
2. **`executeUseLocal` outlives component unmount (`EffectScopeGlobal`)**:
   - `EffectScopeGlobal` is itself stored in `ServerStorage` (`'__ui:effect-scope-global__'`), so in SSR with `ServerStorage.init()` configured it lives **per request** and is garbage-collected when the request context ends.
   - However, because `initLocal()` creates a child `effectScope()` inside `EffectScopeGlobal`, watchers/computed refs inside it **do not stop** when the calling component unmounts.
   - **Leak risk**: In a **browser SPA** (where `ServerStorage` lives for the entire tab session) or in **SSR without `ServerStorage.init()`** (process-wide fallback), ephemeral `executeUseLocal` singletons keep their reactive effects alive until `instance.destroyExecute()` (or `_destroyExecute()`) is called.
3. **`executeUseGlobal` SSR data leak & stale closures**:
   - Never capture request headers, cookies, routers, user state, or a request-scoped `Api` instance inside `executeUseGlobal` — they remain bound to the first initialization and leak across users.
   - `destroyExecute()` on a global singleton stops `globalScope` and clears `globalItem` process-wide; existing references held by callers still point to the old frozen object.
4. **`executeUseProvide` outside `setup()`**:
   - Requires an active Vue `setup()` (`getCurrentInstance() !== null`) to call `provide()`.
   - Inside `app.runWithContext()` (`hasInjectionContext() === true`, `getCurrentInstance() === null`), `inject()` reads app-level values, while `provide()` is skipped.
   - Outside any injection context (`hasInjectionContext() === false`), both `provide()` and `inject()` are skipped and **a fresh non-cached instance is returned on every call** (no caching, no `destroyExecute()`).

---

## 3. Container Contract & Management Shell

`executeUse*` validates the factory return value at runtime and wraps it in a shallowly frozen management shell:

```typescript
import { ref } from 'vue'
import { executeUseLocal } from '@dxtmisha/functional'

class ApiService {
  fetchUsers(): Promise<string[]> {
    return Promise.resolve(['Alice', 'Bob'])
  }
}

// CORRECT: return a plain object container (or void)
const item = executeUseLocal((initialFilter = '') => {
  const filter = ref(initialFilter)
  const service = new ApiService()

  return { filter, service }
})

// Wrap in an exported function so IDEs/editors treat it as a function (for auto-import, JSDoc, and call hints)
export const useUsersStore = (initialFilter?: string) => item(initialFilter)

const store = useUsersStore('admin')
store.filter.value // 'admin' (inner ref remains mutable & reactive)
store.init() // Returns the raw shallowly frozen container without shell methods
store.destroyExecute?.() // Removes from ServerStorage & stops local EffectScope
```

- **IDE / Editor Wrapper**: Store `executeUse*(...)` in a local `const item = ...` and export a thin function wrapper (`export const useMyService = () => item()`) so IDEs and TypeScript tooling treat the export as a function rather than a plain variable.
- **Plain Object or `void` Only**: Returning a class instance (`new ApiService()`), `reactive()`, or `shallowReactive()` directly throws `TypeError` (or strips proxy reactivity on descriptor copy). Always nest class instances and reactive proxies inside `{ service, state }`.
- **Reserved Property Fallback**: Only the outer container and shell are shallowly frozen. If your returned object already defines its own `init` or `destroyExecute` keys, they are preserved as-is and the shell methods remain available via `_init()` and `_destroyExecute()`.
