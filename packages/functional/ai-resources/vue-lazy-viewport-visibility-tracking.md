---
name: vue-lazy-viewport-visibility-tracking
description: Lazy viewport visibility tracking in Vue 3 with `useLazyItemByMarginRef` (pooled by rootMargin) and `useLazyRef` (custom IntersectionObserver controller). Use when implementing lazy rendering, infinite scroll triggers, or deferred image/content loading.
---

# Lazy Viewport Tracking (`useLazyItemByMarginRef`, `useLazyRef`)

Practical guide for SSR-safe `IntersectionObserver` viewport visibility tracking in Vue 3 using `useLazyItemByMarginRef` and `useLazyRef` in `@dxtmisha/functional`.

> **Prefer `useLazyItemByMarginRef(element, rootMargin)`** for individual elements — it pools shared `useLazyRef` observers by `rootMargin` in `ServerStorage` and isolates cleanup to your component's registration. Use `useLazyRef(options)` only when you need a dedicated `IntersectionObserver` with custom `threshold` / `root` options.

---

## 1. Pooled Element Tracking (`useLazyItemByMarginRef`)

```typescript
import { ref } from 'vue'
import { useLazyItemByMarginRef } from '@dxtmisha/functional'

const targetEl = ref<HTMLElement>()

// Shares one IntersectionObserver per `rootMargin` (default: '128px 0px')
const lazy = useLazyItemByMarginRef(targetEl, '200px 0px')
const { lazyItemStatus, removeLazyItem } = lazy

// Read reactive visibility boolean (`true` immediately in SSR / unsupported browsers)
lazyItemStatus.value

// Optional, after mount (in a handler or computed): ratio and entry.
// `lazyItem` is a getter, so never destructure it (it is `undefined` before mount)
const readRatio = (): number | undefined => lazy.lazyItem?.ratio.value

// Optional: stop ONLY this registration early
removeLazyItem()
```

- **Independent Cleanup**: Each call runs `addLazyItem` inside its own child `effectScope()`; calling `removeLazyItem()` (or unmounting the owning component) stops only that registration, leaving other registrations on the same element active.

---

## 2. Custom Observer Controller (`useLazyRef`)

```typescript
import { ref } from 'vue'
import { useLazyRef } from '@dxtmisha/functional'

const cardEl = ref<HTMLElement>()
const lazy = useLazyRef({ rootMargin: '128px 0px', threshold: 0.25 })

// Returns an independent `ShallowRef<boolean>` for this registration
const isVisible = lazy.addLazyItem(cardEl)

// Inspect `{ status, ratio, entry, stopWatch }` for a specific registration.
// Call after mount: before it `cardEl.value` is empty and the result is `undefined`
const getDetails = () => lazy.getItem(cardEl.value, isVisible)

// Cleanup: `removeLazyItem(el)` removes ALL registrations for `el`;
// `disconnectLazy()` disconnects the entire IntersectionObserver
lazy.removeLazyItem(cardEl.value)
```

### Key Behaviors
- **Shared Observation, Independent State**: Registering the same `HTMLElement` multiple times reuses one `IntersectionObserver.observe(el)` call; new registrations inherit the latest `status`/`ratio`/`entry` immediately, and `unobserve` runs only when the last registration is removed.
- **SSR & Unsupported Browsers**: When `!isDomRuntime()` or `'IntersectionObserver' in window` is false, `intersectionObserver` is `undefined` and `status` defaults to `true`.
