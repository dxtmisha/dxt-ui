---
name: vue-reactive-locale-formatting-units-and-flags
description: Manage reactive Vue locale/country/language state (GeoRef), reactive Intl formatting for numbers, currency, percentages, file sizes, relative time, dates, and plurals (useGeoIntlRef, GeoIntlRef), reactive metric/imperial unit conversion (useGeoUnitRef, GeoUnitRef), and reactive country/language flag lists (GeoFlagRef) in @dxtmisha/functional (instead of raw Intl.* in Vue). Use ONLY when reactive ComputedRef updates on locale/input changes are required; never call inside existing computed() or watch() scopes.
---

# Reactive Geo, Formatting, Units & Flags (`GeoRef`, `GeoIntlRef`, `GeoUnitRef`, `GeoFlagRef`)

Practical guide for reactive Vue 3 locale state and locale-aware formatting in `@dxtmisha/functional`.

> **Use ONLY When Reactivity Is Needed**: If reactive updates are unnecessary, use the non-reactive classes from `@dxtmisha/functional-basic` (`Geo`, `GeoIntl`, `GeoUnit`, `GeoFlag`). For reactive batch formatting of arrays/objects, see `useFormattersRef` in `@dxtmisha/functional:vue-reactive-list-search-and-batch-formatting.md`.
>
> **Never Call Inside an Existing Reactive Scope**: Every method on `GeoIntlRef`, `GeoUnitRef`, and `GeoFlagRef` allocates a **new `computed()` (`ComputedRef`) on every call**. Never invoke them inside `computed(() => ...)`, `watch(...)`, or `.map()` loops inside reactive getters — inside an already-reactive context, track `GeoRef.getLocation().value` and call non-reactive `GeoIntl` / `GeoUnit` / `GeoFlag` directly.

---

## 1. Reactive Locale State (`GeoRef`)

`GeoRef` is a static reactive facade caching a `shallowRef(Geo.get())` and `ComputedRef` projections in `ServerStorage` (isolated per SSR request; projections run inside `EffectScopeGlobal`):

```typescript
import { GeoRef } from '@dxtmisha/functional'

const location = GeoRef.getLocation() // ComputedRef<string>, e.g. 'en-GB'
const country = GeoRef.getCountry() // ComputedRef<string>, e.g. 'GB'
const language = GeoRef.getLanguage() // ComputedRef<string>, e.g. 'en'

// Persist locale change and update all reactive projections
GeoRef.set('vi-VN')
```

- Projections available: `get()`, `getCountry()`, `getFirstDay()`, `getLanguage()`, `getLocation()`, `getLocationCountry()`, `getLocationLanguage()`, `getStandard()`, plus `set(code)` and `setValueDefault(code)`.

---

## 2. Reactive Formatting, Units & Flags (`GeoIntlRef`, `GeoUnitRef`, `GeoFlagRef`)

Each wrapper accepts an optional `code?: RefOrNormal<string | undefined>` (falling back to `GeoRef.getLocation().value`) and exposes methods that accept `RefOrNormal` values and return `ComputedRef`:

```typescript
import { ref } from 'vue'
import { GeoFlagRef, useGeoIntlRef, useGeoUnitRef } from '@dxtmisha/functional'

const price = ref(150)
const distanceKm = ref(10)

// Instantiate once in setup() or an executeUse* service — NOT inside computed()/watch()
const intl = useGeoIntlRef() // or new GeoIntlRef(code)
const units = useGeoUnitRef() // or new GeoUnitRef(code)
const flags = new GeoFlagRef()

const formattedPrice = intl.currency(price, 'EUR') // ComputedRef<string>
const formattedDistance = units.kilometer(distanceKm) // ComputedRef<string>
const vietnamFlag = flags.get('VN') // ComputedRef<GeoFlagItem | undefined>
```

### Avoiding Throwaway `computed()` Allocations
- **Rule**: Call `intl.currency(price)` once at setup/service level and read `formattedPrice.value` in templates or downstream code.
- **Anti-Pattern (creates a new `computed()` on every re-run)**:
  ```typescript
  // BAD: allocates a new ComputedRef on every evaluation of summary
  const summary = computed(() => useGeoIntlRef().currency(price.value, 'USD').value)
  ```
- **Correct Inside `computed()` / `watch()`**:
  ```typescript
  import { GeoIntl } from '@dxtmisha/functional-basic'
  import { GeoRef } from '@dxtmisha/functional'

  // GOOD: tracks GeoRef.getLocation().value without allocating nested computed()s
  const summary = computed(() =>
    GeoIntl.getInstance(GeoRef.getLocation().value).currency(price.value, 'USD')
  )
  ```
