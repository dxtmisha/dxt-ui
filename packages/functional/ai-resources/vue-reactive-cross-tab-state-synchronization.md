---
name: vue-reactive-cross-tab-state-synchronization
description: Synchronize a reactive Vue Ref across browser tabs and windows on the same origin using useBroadcastValueRef in @dxtmisha/functional (instead of raw BroadcastChannel or BroadcastMessage in Vue). Use when sharing reactive state (auth status, logout events, theme) across tabs with automatic echo-loop prevention and SSR safety.
---

# Reactive Cross-Tab State (`useBroadcastValueRef`)

Practical guide for synchronizing a reactive Vue `Ref` across browser tabs and windows on the same origin using `useBroadcastValueRef` in `@dxtmisha/functional`.

> `useBroadcastValueRef` caches one `Ref` per channel name in `ServerStorage`, is SSR-safe (`!isDomRuntime()` skips `BroadcastMessage`), and prevents echo loops automatically.

---

## 1. Usage (`useBroadcastValueRef`)

```typescript
import { useBroadcastValueRef } from '@dxtmisha/functional'

// Shared across all tabs on the same origin (channel: `broadcast--auth-state`)
const authState = useBroadcastValueRef<'logged-in' | 'logged-out'>('auth-state', 'logged-in')

// Updating .value in one tab automatically updates authState.value in other tabs
authState.value = 'logged-out'
```

### Key Behaviors & Gotchas
- **Shallow Watch Only**: `watch(item, ...)` runs **without `{ deep: true }`** — replace the whole value (`state.value = { ...state.value, ... }`) rather than mutating nested properties in place.
- **Structured-Cloneable Payloads**: Posts `toRaw(value)` via `BroadcastMessage`; values must be structured-cloneable (primitives, plain objects, arrays — no functions, DOM nodes, or class instances with methods).
- **No Echo Loops & Per-Request Caching**: Tracks `synchronizedValue` so incoming messages do not re-broadcast back, and prefixes keys as `broadcast--${name}` inside `ServerStorage`.
