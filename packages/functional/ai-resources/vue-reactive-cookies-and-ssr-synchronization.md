---
name: vue-reactive-cookies-and-ssr-synchronization
description: Read, write, and sync reactive Vue Ref cookies across components, browser tabs, and SSR requests using useCookieRef in @dxtmisha/functional (instead of document.cookie or raw Cookie/CookieStorage in Vue). Use when binding cookie state (including nested objects/arrays) to Vue refs with synchronous SSR writes, cross-tab sync, and CookieBlock consent support.
---

# Reactive Cookies (`useCookieRef`)

Practical guide for SSR-safe, cross-tab synchronized reactive cookies in Vue 3 using `useCookieRef` in `@dxtmisha/functional`.

> `useCookieRef` caches one `Ref` per cookie name in `ServerStorage`, syncs changes across tabs via `useBroadcastValueRef`, and writes **synchronously** during SSR (`flush: 'sync'`) via `CookieStorage.init`.

---

## 1. Usage & SSR / Cross-Tab Behavior (`useCookieRef`)

```typescript
import { useCookieRef } from '@dxtmisha/functional'

// Shared per SSR request / browser session; synced across tabs via `__cookie:${name}`
const authToken = useCookieRef<string>('auth', '', {
  age: 604800, // seconds (default: 7 days)
  secure: true,
  sameSite: 'lax'
})

// Nested object/array mutations are persisted automatically (`deep: true`)
const preferences = useCookieRef('prefs', { theme: 'light', compact: false })
preferences.value.theme = 'dark'
```

### Key Behaviors
- **SSR vs Browser Flush**: Uses `watch(..., { deep: true, flush: isDomRuntime() ? 'pre' : 'sync' })` — SSR writes execute synchronously (even inside `setup()`), while browser writes batch on the next Vue update cycle.
- **Cross-Tab Sync**: Internally wraps `useBroadcastValueRef('__cookie:' + name, ...)`, so updating the cookie ref in one tab updates other open tabs on the same origin.
- **Consent Blocking & SSR Adapter**: Delegates persistence to `Cookie` (`@dxtmisha/functional-basic`), respecting `CookieBlock` consent blocking and `CookieStorage.init(...)` SSR response adapters.
