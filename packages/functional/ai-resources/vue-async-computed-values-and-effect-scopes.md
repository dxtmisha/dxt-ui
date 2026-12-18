---
name: vue-async-computed-values-and-effect-scopes
description: Create lazy async computed refs (computedAsync), persistent DOM-cached async refs (computedEternity), locale-reactive computed refs (computedByLanguage), detached SSR-isolated effect scopes (EffectScopeGlobal), and safe scope-bound sync/async runners (useScope) in @dxtmisha/functional (instead of manual async watchEffect/ref boilerplate or raw effectScope(true)). Use when resolving promises reactively in Vue 3, deriving locale-dependent values, running effects across component unmounts without SSR leaks, or guarding async runs against stale/stopped EffectScopes.
---

# Async Computed Helpers & Effect Scope (`computedAsync`, `computedEternity`, `computedByLanguage`, `EffectScopeGlobal`, `useScope`)

Practical guide for lazy asynchronous computed refs, persistent cached async refs, language-reactive computed values, and detached SSR-isolated effect scopes in `@dxtmisha/functional`.

> **Read Reactive Dependencies Before the First `await`**: In both `computedAsync` and `computedEternity`, any reactive `.value` read **after** the first `await` is not tracked by Vue (`watchEffectAsync`). Always capture reactive inputs synchronously at the top of the getter.

---

## 1. Choosing the Right Helper

| Helper | Async | Lifetime & Scope | SSR Behavior | On Error / Fallback |
|---|---|---|---|---|
| `computedAsync` | Yes | Stops when the owning `EffectScope` / component unmounts | Runs on first read if accessed in scope | Clears value to `undefined` & logs to `ErrorCenter` (`'computed-async'`) |
| `computedEternity` | Yes | Runs in `EffectScopeGlobal` — survives component unmounts | Skipped outside DOM (`!isDomRuntime()`); returns `initialState` | Resets to `initialState` & logs to `ErrorCenter` (`'computed-eternity'`) |
| `computedByLanguage` | No | Standard `computed()` tied to `GeoRef.get().value` | Evaluates synchronously | Returns `getterNone` when `conditions()` is false or `getter()` returns `undefined` |
| `EffectScopeGlobal` | — | Detached `effectScope(true)` cached in `ServerStorage` | Isolated per SSR request (`ServerStorage.init()`) | Returns `undefined` if stored scope is inactive |
| `useScope` | Sync / Async | Captures `getCurrentScope()` (or custom `EffectScope`) | Runs in caller scope or unscoped | `run`/`runAsync` return `undefined` if stopped; `runAsync` discards stale runs via `isCurrent()` |

---

## 2. Scope-Bound Async (`computedAsync`)

`computedAsync(getter, initialState?, ignore?, debugOptions?)` evaluates lazily on first read, cancels superseded updates (`isCurrent()`), and stops with the owning component/scope:

```typescript
import { ref } from 'vue'
import { computedAsync } from '@dxtmisha/functional'

const userId = ref(1)

const userProfile = computedAsync(
  async () => {
    const id = userId.value // Read BEFORE first await so Vue tracks `userId`
    const res = await fetch(`/api/users/${id}`)
    return res.json()
  },
  null // initialState (optional; also accepts a factory `() => ...`)
)
```

- **`ignore` parameter**: Defaults to `undefined` — if `getter` resolves to `ignore` (`undefined`), the previous `item.value` is preserved instead of overwriting it. Pass a different sentinel if you want `undefined` results to clear the ref.

---

## 3. Persistent Cached Async (`computedEternity`)

`computedEternity(getter, initialState?)` returns a read-only `customRef` that starts lazily on first `.value` read **in DOM runtimes only** and persists in `EffectScopeGlobal` across component unmounts:

```typescript
import { computedEternity } from '@dxtmisha/functional'

export const appConfig = computedEternity(
  async () => (await fetch('/api/public-config')).json(),
  () => ({ theme: 'light' }) // Executed immediately as initial fallback
)
```

- **Read-Only**: Assigning `appConfig.value = ...` is ignored and reports an error to `ErrorCenter`.
- **Use Sparingly**: Because its watcher lives in `EffectScopeGlobal` (for the browser tab lifetime or `ServerStorage` scope), use `computedEternity` only for shared/app-level cached computations, not per-component ephemeral state.

---

## 4. Locale-Reactive Sync (`computedByLanguage`)

`computedByLanguage(getter, getterNone?, conditions?, debugOptions?)` creates a synchronous `ComputedRef` that automatically re-evaluates whenever `GeoRef.get().value` or reactive sources inside `conditions` / `getter` change:

```typescript
import { computedByLanguage } from '@dxtmisha/functional'

const greeting = computedByLanguage(
  () => getLocalizedGreeting(),
  'Hello', // Fallback value or factory when conditions fail or getter returns undefined
  () => isReady.value
)
```

---

## 5. Detached SSR-Isolated Effect Scope (`EffectScopeGlobal`)

`EffectScopeGlobal.run(fn)` runs `fn` synchronously inside a lazily created detached `effectScope(true)` cached in `ServerStorage` (`'__ui:effect-scope-global__'`):

```typescript
import { effectScope, watch } from 'vue'
import { EffectScopeGlobal } from '@dxtmisha/functional'

// Survives component unmount; isolated per SSR request via ServerStorage
EffectScopeGlobal.run(() => {
  watch(source, () => { /* long-lived side effect */ })
})

// For manual cleanup of ephemeral effects, create a child scope inside EffectScopeGlobal:
const childScope = EffectScopeGlobal.run(() => effectScope())
childScope?.run(() => { /* ... */ })
// Later on teardown:
childScope?.stop()
```

---

## 6. Safe Scope-Bound Runners (`useScope`)

`useScope(targetScope = getCurrentScope())` captures an `EffectScope` and returns `{ scope, is, run, runAsync }` to safely execute sync or async callbacks only while the scope is active:

```typescript
import { useScope } from '@dxtmisha/functional'

const { is, run, runAsync } = useScope()

// 1. Synchronous execution (returns undefined if scope was stopped)
run(() => { /* register watchers/computed inside captured scope */ })

// 2. Async execution with automatic race-condition guard (`isCurrent`)
const data = await runAsync(async (isCurrent) => {
  const result = await fetchItem()
  return isCurrent() ? result : undefined
})
```

- **`is()` semantics**: Returns `true` when `targetScope` is active **or absent** (unscoped), and `false` only when `targetScope.active === false` (stopped).
- **Stale error suppression**: In `runAsync`, errors thrown by superseded or stopped runs return `undefined` silently, whereas errors from the current active run are rethrown.
