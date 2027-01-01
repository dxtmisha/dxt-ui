---
name: vue-reactive-api-requests-and-crud-composables
description: Reactive Vue 3 API composables `useApiRef`, `useApiAsyncRef`, `useApiRequest`, `useApiGet/Post/Put/Delete`, and `useApiManagementRef` for fetching, SSR prefetch, mutations, and CRUD lists. Use when fetching or mutating API data in Vue, building API-driven lists, or validating contracts with @effect/schema.
---

# Reactive API Composables (`useApi*`)

Practical guide for reactive Vue 3 API requests, SSR server loading, imperative mutations, and CRUD/list orchestration in `@dxtmisha/functional`.

> **Never call `useApi*` directly inside Vue `<script setup>` components** — wrap them in `executeUseLocal`, `executeUseGlobal`, or `executeUseProvide` inside external service files (see `@dxtmisha/functional:vue-composable-singletons-and-ssr-scope-management.md`) and import the resulting hook. Use `*AsyncRef` (`useApiAsyncRef`, `useApiManagementAsyncRef`) **ONLY** when data must be loaded on the server during SSR (`onServerPrefetch`).

---

## 1. Choosing the Right Composable

| Composable | SSR Prefetch | Primary Use Case |
|---|---|---|
| `useApiRef` | No | Reactive client `GET`/fetch with lazy `data` init, auto-watch, caching, and abort |
| `useApiAsyncRef` | Yes (`initSsr`) | Same as `useApiRef`, plus `onServerPrefetch` for SSR-rendered pages |
| `useApiRequest` / `useApiGet` / `useApiPost` / `useApiPut` / `useApiDelete` | No | Imperative `send()` calls (forms, buttons, mutations) with parallel loading & callbacks |
| `useApiManagementRef` | No | **Preferred for working with lists** and full CRUD: `GET` + `skeleton` + `formattersOptions` + `searchOptions` + `POST`/`PUT`/`DELETE` |
| `useApiManagementAsyncRef` | Yes (`initSsr`) | Same as `useApiManagementRef`, plus `onServerPrefetch` |

---

## 2. Reactive Fetching (`useApiRef` & `useApiAsyncRef`)

`useApiRef` initializes lazily on first read of `data` or `item` (or manually via `init()`). In the browser, it first checks synchronous response recovery (`recovery()`), then fetches if `item.value === undefined` and watches `request`, `path` (if `Ref`), `conditions`, and `globalWatchSource`:

```typescript
import { Schema as S } from '@effect/schema'
import { ApiMethodItem, executeUseLocal, useApiAsyncRef } from '@dxtmisha/functional'

const UserSchema = S.Struct({ id: S.Number, name: S.String })

type User = S.Schema.Type<typeof UserSchema>

export const useCurrentUser = executeUseLocal(() =>
  useApiAsyncRef<User & { displayName: string }, User>(
    '/users/1',
    { method: 'GET' },
    true, // reactivity: re-fetch on path/options/conditions change
    undefined, // conditions: Ref<boolean> (waits until true)
    (raw) => ({ ...raw, displayName: raw.name.trim() }), // transformation
    (raw) => {
      try {
        return { status: 'success', data: S.decodeUnknownSync(UserSchema)(raw) }
      } catch (errors) {
        return { status: 'error', errors }
      }
    },
    [{ url: '/users/1', method: ApiMethodItem.get, status: 404, message: 'User not found' }] // errorContract (registered in ApiError)
  )
)
```

### Key Behaviors & Controls
- **Race & Cancellation**: `reset()` increments an internal `requestVersion` and aborts the previous `AbortController` so superseded responses never overwrite newer state. `stop()` aborts, clears `data`/`responseValidationResult`, and tears down watchers; `abort()` cancels only the in-flight request.
- **Lifecycle (`unmounted`)**: Defaults to `true` (calls `stop()` on `onUnmounted`). Pass `unmounted: false` for app-wide persistent services (watchers run inside `EffectScopeGlobal`).
- **Validation & Error State**: Exposes `isResponseContractValid`, `responseValidationResult`, `errorItem`, `loading`, `reading`, `starting` (`item === undefined`), and `length`.
- **Shared Reload Source**: Call `setApiRefGlobalWatchSource(source)` once before initialization to trigger reloads on a shared `Ref`/`ComputedRef` even when `reactivity: false` (it never blocks requests or cache recovery; `setApiRefGlobalConditions` is a deprecated alias).

---

## 3. Imperative Requests & Mutations (`useApiRequest`, `useApiGet/Post/Put/Delete`)

`useApiRequest` (default `method: ApiMethodItem.post`) and its method wrappers (`useApiGet`, `useApiPost`, `useApiPut`, `useApiDelete`) return `{ loading, send }`:

```typescript
import { ApiMethodItem, useApiPost } from '@dxtmisha/functional'

const createOrder = useApiPost<Order, CreateOrderPayload>({
  path: '/orders',
  validateRequestContract: (payload) =>
    payload.items.length > 0
      ? { status: 'success' }
      : { status: 'error', message: 'Order cannot be empty' },
  errorContract: [{ url: '/orders', method: ApiMethodItem.post, status: 422, code: 'VALIDATION_ERROR' }],
  action: async (data) => { /* Runs after every response (success or error) */ },
  actionSuccess: async (data) => { /* Runs only when isApiSuccess(data) is true */ },
  actionError: async (data, error) => { /* Runs on error response, validation failure, or transport throw */ }
})

const result = await createOrder.send({ items: [{ id: 1, qty: 2 }] })
```

### Execution & Callback Rules
- **Parallel `send()` Calls**: Tracks `activeRequestCount` across validation, network I/O, and awaited callbacks; `loading` stays `true` until all active `send()` calls finish in `finally`.
- **Validation Short-Circuit**: If `validateRequestContract` fails (`!isApiSuccess(result)`), `send()` awaits `actionError(result)` and returns without making a network request.
- **Response Pipeline**: On non-empty response `data`, runs `validateResponseContract` and then `transformation` (both only if `isApiSuccess`), then awaits `action(data)` before `actionSuccess(data)` or `actionError(data)`. Transport exceptions invoke `actionError(undefined, error)`.
- **Empty Responses**: A falsy result (for example `''` from a `204` with no body) skips `action`, `actionSuccess`, and `actionError`, so `useApiManagementRef` does not refresh the list either. Return a body from mutation endpoints, or call `reset()` after `send*`.

---

## 4. Full CRUD & List Orchestration (`useApiManagementRef` & `useApiManagementAsyncRef`)

> **Priority for Lists**: Always prefer `useApiManagementRef` (or `useApiManagementAsyncRef` for SSR) over raw `useApiRef` whenever working with lists, tables, or collections — even without mutations.

Combines reactive `GET` (`useApiRef`), `skeleton` fallback while `isStarting()`, `typeData` guard, reactive formatting (`useFormattersRef`), client-side search (`useSearchRef`), and `POST`/`PUT`/`DELETE` mutations:

```typescript
import { computed, ref } from 'vue'
import { executeUseLocal, FormattersType, useApiManagementRef } from '@dxtmisha/functional'

export const useUsersService = executeUseLocal(() => {
  // Set before sendPut / sendDelete: mutation paths are a string or a Ref, not a function of the item
  const selectedUserId = ref<number>()
  const userPath = computed(() => `/api/users/${selectedUserId.value}`)

  return {
    selectedUserId,
    ...useApiManagementRef(
      {
        path: '/api/users',
        skeleton: () => Array.from({ length: 5 }, (_, i) => ({ id: i, name: '', email: '' }))
      },
      { createdAt: { type: FormattersType.date } }, // formattersOptions
      { columns: ['name', 'email'] }, // searchOptions
      { path: '/api/users' }, // postRequest
      { path: userPath }, // putRequest
      { path: userPath } // deleteRequest
    )
  }
})
```

- **Outputs**: Exposes `list` (formatted & searched array, or `skeleton()` while starting), raw `data`, `isValid`, `search`, `isSearch`, `loading`, `loadingSearch`, `loadingPost`/`loadingPut`/`loadingDelete`, and `sendPost`/`sendPut`/`sendDelete`.
- **Mutation Refresh**: Each mutation awaits its own `action`, then the shared positional `action`, then `actionSuccess` / `actionError`. On `isApiSuccess(data)`, it triggers a background `request.reset()` refresh without blocking `sendPost`/`sendPut`/`sendDelete`.
