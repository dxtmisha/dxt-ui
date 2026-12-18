---
name: vue-reactive-browser-storage-and-url-state
description: Persist and sync reactive browser and URL state in Vue 3 using useStorageRef (localStorage with TTL & cross-tab sync), useSessionRef (sessionStorage), useQueryRef (URL ?query ShallowRef), and useHashRef (URL #hash ShallowRef) in @dxtmisha/functional (instead of raw localStorage, sessionStorage, URLSearchParams, location.search, or location.hash). Use when binding persistent preferences, session state, or UI filters, tabs, and pagination to Vue refs.
---

# Reactive Storage & URL State (`useStorageRef`, `useSessionRef`, `useHashRef`, `useQueryRef`)

Practical guide for SSR-safe reactive browser storage and URL `#hash` / `?query` state in `@dxtmisha/functional`.

> All four composables cache one `Ref` per key in `ServerStorage` (`name in items` returns the existing `Ref`), so multiple components calling `useStorageRef('theme')` share the exact same reactive state per SSR request or browser session.

---

## 1. Choosing the Right Composable

| Composable | Backing Store | Ref Type & Deep Watch | Cross-Tab Sync | SSR Behavior |
|---|---|---|---|---|
| `useStorageRef` | `localStorage` (`DataStorage`) | `Ref` (`deep: true`) | Yes (`window` `'storage'` event) | Reads default; persists in DOM only |
| `useSessionRef` | `sessionStorage` (`DataStorage`) | `Ref` (`deep: true`) | No | Reads default; persists in DOM only |
| `useHashRef` | `Hash` (`#key=value`) | `ShallowRef` (replace whole value) | No (syncs on `hashchange`) | Reads `Hash.get`; skips watcher in SSR |
| `useQueryRef` | `Query` (`?key=value`) | `ShallowRef` (replace whole value) | No (syncs on `popstate`) | Reads `Query.get` / `UrlItem`; skips watcher in SSR |

---

## 2. Browser Storage (`useStorageRef`, `useSessionRef`)

```typescript
import { useSessionRef, useStorageRef } from '@dxtmisha/functional'

// 1. localStorage with optional TTL cache (seconds) and cross-tab sync
const theme = useStorageRef<'light' | 'dark'>('theme', 'light')
const cachedPrefs = useStorageRef('prefs', { compact: false }, 3600)

// 2. sessionStorage (tab-scoped)
const wizardStep = useSessionRef<number>('wizard-step', 1)
```

- **Deep Mutations**: `useStorageRef` and `useSessionRef` use `{ deep: true }`, so nested object/array mutations are persisted automatically on the next Vue update cycle in the browser.

---

## 3. URL Query & Hash State (`useQueryRef`, `useHashRef`)

Both return a **`ShallowRef`** backed by `Query` (`QueryInstance`) and `Hash` (`HashInstance`), preserving `location.pathname` and `history.state`:

```typescript
import { useHashRef, useQueryRef } from '@dxtmisha/functional'

// URL ?page=1&sort=asc
const page = useQueryRef<number>('page', 1)
page.value = 2 // Updates ?page=2 via history.replaceState

// URL #tab=overview
const activeTab = useHashRef<string>('tab', 'overview')
activeTab.value = 'settings' // Updates #tab=settings
```

- **`ShallowRef` Rule**: Because both return `ShallowRef`, always replace the whole value (`filters.value = { ...filters.value, page: 2 }`) rather than mutating nested properties in place.
- **External URL Changes**: In the browser (`isDomRuntime()`), `Query.addWatch` / `Hash.addWatch` automatically update the ref on `popstate` / `hashchange` or `Query.reload()` / `Hash.reload()`.
