---
name: vue-reactive-list-search-and-batch-formatting
description: Filter and highlight reactive lists with debounced input using useSearchRef and useSearchValueRef, and batch-format reactive arrays or objects into locale-reactive *Format display fields (currency, dates, numbers, plurals, units, names) using useFormattersRef in @dxtmisha/functional (instead of manual filter/map pipelines). Use for local client-side list search or reactive table/card formatting in Vue 3 (for API-fetched lists, prefer useApiManagementRef).
---

# Reactive Search & Batch Formatting (`useSearchRef`, `useSearchValueRef`, `useFormattersRef`)

Practical guide for reactive debounced list search and locale-aware batch formatting in Vue 3 in `@dxtmisha/functional`.

> When fetching lists from an API, prefer `useApiManagementRef` (or `useApiManagementAsyncRef`), which integrates `useFormattersRef` and `useSearchRef` automatically.

---

## 1. Reactive Debounced Search (`useSearchRef` & `useSearchValueRef`)

`useSearchRef(list, columns?, value?, options?)` wraps `SearchList` and `useSearchValueRef`, accepting plain values, `Ref`/`ComputedRef`, or getter functions for `list`, `columns`, and `options`:

```typescript
import { ref } from 'vue'
import { useSearchRef } from '@dxtmisha/functional'

const items = ref([
  { id: 1, name: 'Alice Johnson', role: 'Admin' },
  { id: 2, name: 'Bob Smith', role: 'Editor' }
])
const query = ref('')

const {
  search, // Ref<string> (bind to input v-model)
  isSearch, // ComputedRef<boolean> (true when min character limit is met)
  loading, // Ref<boolean> (true while debounce timer is pending in DOM)
  listSearch, // ComputedRef<SearchFormatList> (filtered + highlighted matches)
  length // ComputedRef<number>
} = useSearchRef(items, ['name', 'role'], query, { delay: 250, limit: 2 })
```

### Standalone Debounce Helper (`useSearchValueRef`)
Use `useSearchValueRef(searchListInstance, value?, getOptions?)` directly only when driving a custom `SearchList` instance:
- Returns `{ search, searchDelay, loading }`.
- Debounces updates to `searchDelay` using `options.delay` **only in DOM runtimes** (`isDomRuntime()`), clears pending timers in `onCleanup`, and resets `loading = false` on `onScopeDispose`.

---

## 2. Reactive Batch Formatting (`useFormattersRef`)

`useFormattersRef(list, options)` wraps `Formatters` (`@dxtmisha/functional-basic`) and tracks both `list.value` and `GeoRef.getLocation().value`, returning `{ listFormat, length }`:

```typescript
import { ref } from 'vue'
import { FormattersType } from '@dxtmisha/functional-basic'
import { useFormattersRef, useSearchRef } from '@dxtmisha/functional'

const rows = ref([{ name: 'Laptop', price: 1299, currency: 'USD', createdAt: '2026-12-17' }])

const { listFormat } = useFormattersRef(rows, {
  price: { type: FormattersType.currency, options: { currencyPropName: 'currency' } },
  createdAt: { type: FormattersType.date, options: { type: 'date' } }
})

// Chain formatted output into reactive search
const { listSearch, search } = useSearchRef(listFormat, ['name', 'priceFormat'])
```
