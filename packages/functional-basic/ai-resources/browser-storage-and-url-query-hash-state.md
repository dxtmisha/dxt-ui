---
name: browser-storage-and-url-query-hash-state
description: Persist prefixed/TTL browser data in localStorage or sessionStorage (DataStorage) and read, update, or watch live URL ?query (Query) and #hash (Hash) parameters in @dxtmisha/functional-basic (instead of raw localStorage, sessionStorage, URLSearchParams, location.search, or location.hash). Use for browser storage caching or syncing UI filters, tabs, and pagination with the URL.
---

# Browser Storage, URL Query & Hash State (`DataStorage`, `Query`, `Hash`)

Practical guide for persisting data in `localStorage` / `sessionStorage` and managing URL `?query` and `#hash` state in `@dxtmisha/functional-basic`.

> All three utilities are SSR-safe (`isDomRuntime()` guarded) and isolate per-request state via `ServerStorage`.

---

## 1. Browser Storage (`DataStorage`)

Use `DataStorage<T>` instead of raw `localStorage` / `sessionStorage` for prefixing, TTL expiration, and `ErrorCenter` error routing:

```typescript
import { DataStorage } from '@dxtmisha/functional-basic'

// Optional: set once during app bootstrap (process-wide in SSR; default prefix: 'ui-storage')
DataStorage.setPrefix('app')

// localStorage (isSession = false, default)
const userPrefs = new DataStorage<{ theme: string }>('prefs')
userPrefs.set({ theme: 'dark' })
const prefs = userPrefs.get({ theme: 'light' }) // Initializes & persists default if missing

// sessionStorage (isSession = true) with 1-hour TTL (3600 seconds)
const tempToken = new DataStorage<string>('otp-state', true)
const cached = tempToken.get(undefined, 3600) // Returns undefined if missing or expired

userPrefs.remove()
```

- **Cached per Request**: Calling `new DataStorage('prefs')` with the same `(isSession, name)` returns the same cached instance in the current `ServerStorage` context.
- **Nullish `set()` Removes**: Passing `undefined` or `null` to `set()` calls `remove()`.
- **Function Values**: `get()` / `set()` invoke functions via `executeFunction()`. Wrap a function in `() => fn` to store the function itself.
- **External Sync & Keys**: Call `update()` to re-read from browser storage; keys are stored as `${prefix}__${name}` (`getIndex()`), and quota/JSON errors route to `ErrorCenter` (`group: 'storage'`, `code: 'error'`).

---

## 2. URL Hash State (`Hash`)

`Hash` delegates to a `ServerStorage`-isolated `HashInstance` to read, update, and watch `#key=value;...` pairs without overwriting `history.state`:

```typescript
import { Hash } from '@dxtmisha/functional-basic'

const tab = Hash.get<string>('tab', 'overview')
const page = Hash.get<number>('page', 1) // Auto-cast via transformation()

Hash.set('tab', 'settings') // Updates URL via history.replaceState

const onTabChange = (value: string) => console.info('Tab:', value)
Hash.addWatch<string>('tab', onTabChange)
Hash.removeWatch('tab', onTabChange)

Hash.reload() // Re-sync from location.hash
Hash.reset() // Removes hashchange listener and clears ServerStorage entry
```

- **Format & Security**: Parses `#key=value;key2=value2` (accepts `=` or `:` on read; writes `=` separated by `;`), ignores prototype-pollution keys (`__proto__`, `constructor`, `prototype`), and routes URI/history errors to `ErrorCenter` (`'transformation'` / `'storage'`).

---

## 3. URL Query State (`Query`)

`Query` delegates to a `ServerStorage`-isolated `QueryInstance` (backed by `UrlItem`) to read, update, and watch URL `?key=value` search parameters while preserving `location.pathname`, `location.hash`, and `history.state`:

```typescript
import { Query } from '@dxtmisha/functional-basic'

const filter = Query.get<string>('status', 'all')
const page = Query.get<number>('page', 1)

Query.set('page', 2) // Updates ?page=2 via history.replaceState

const onPageChange = (value: number) => console.info('Page:', value)
Query.addWatch<number>('page', onPageChange)
Query.removeWatch('page', onPageChange)

Query.reload() // Re-reads URL params and notifies watchers for changed keys
Query.reset() // Removes popstate listener and clears ServerStorage entry
```

- **Events & Error Routing**: Listens to browser `popstate` events (with a 120ms write-block debounce after `set()`), notifies `addWatch` subscribers on `popstate` / `reload()`, and routes `history.replaceState` errors to `ErrorCenter` (`group: 'storage'`, `code: 'error'`).
- **SSR / Custom `UrlItem`**: In SSR (`!isDomRuntime()`), reads from `UrlItem.getInstance()` (if initialized with request URL) and skips `history.replaceState`.
