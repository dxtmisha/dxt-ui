---
name: vue-reactive-i18n-translations
description: Reactive i18n translations in Vue 3 with `useTranslateRef` and its shorthand `t`, including `as const` tuple keys and `applyTemplate` replacements. Use when binding translated UI labels or language-switching text in Vue components.
---

# Reactive Translations (`useTranslateRef`, `t`)

Practical guide for resolving reactive, SSR-safe translations in Vue 3 using `useTranslateRef` and its shorthand `t` in `@dxtmisha/functional`.

> **Always Prefer `useTranslateRef` / `t`**: In Vue applications, always prioritize `useTranslateRef` (or `t`) over direct `Translate.get` / `Translate.getSync` calls — it handles SSR sync init, lazy loading, and automatic updates on language change.
>
> Always pass **`as const`** on the key array (`['save', 'cancel'] as const`) so TypeScript infers exact property names on the returned `ShallowRef<TranslateList<T>>`.

---

## 1. Basic Usage & Shorthand (`useTranslateRef`, `t`)

`useTranslateRef(names, translateInstance?)` (and its alias `t`) returns a `ShallowRef` keyed by translation key, supporting both plain keys and tuple replacements (`['key', 'arg1']`):

```typescript
import { t, useTranslateRef } from '@dxtmisha/functional'

// 1. Standard composable
const labels = useTranslateRef([
  'home.title',
  ['home.greeting', 'Alice'] // Tuple passes replacement args for 'home.greeting'
] as const)

// 2. Shorthand `t`
const actions = t(['button.save', 'button.cancel'] as const)

// Read in script via .value, or directly in <template> as {{ actions['button.save'] }}
labels.value['home.title']
```

### Dynamic / Reactive Replacements (`applyTemplate`)
`names` accepts strictly static `(string | string[])[]` values — functions, `Ref`, and `ComputedRef` are **not** supported inside tuple arguments. For dynamic or reactive values, fetch the template key via `useTranslateRef` and interpolate inside `computed()`:

```typescript
import { computed, ref } from 'vue'
import { applyTemplate } from '@dxtmisha/functional-basic'
import { useTranslateRef } from '@dxtmisha/functional'

const userName = ref('Alice')
const labels = useTranslateRef(['home.greeting'] as const)
const greeting = computed(() => applyTemplate(labels.value['home.greeting'], [userName.value]))
```

---

## 2. Key Behaviors (SSR, Cache & Race Safety)

- **Sync Init & SSR Safety**: Initializes synchronously with `translateInstance.getListSync(names, true)` (missing keys resolve to `' '` initially). On SSR (`!isDomRuntime()`), no watcher or async fetch is registered.
- **Lazy Async Fetch on Missing Keys**: In the browser (`isDomRuntime()`), `immediate` is enabled on the `GeoRef.getLanguage()` watcher **only** if at least one key was missing (`=== key` or `=== ' '`) during sync init; already-cached dictionaries avoid extra async calls.
- **Reload Trigger**: The watcher follows the **language** only, so switching region within one language (`en-US` -> `en-GB`) does not reload an existing ref.
- **Stale Update Cancellation**: Uses `flush: 'sync'` and `onCleanup` (`active = false`) so in-flight `translateInstance.getList(names)` results from a previous language or disposed component scope never overwrite newer translations.
- **Custom Scope**: Pass a custom `TranslateInstance` as the 2nd argument if isolating dictionaries from the global `Translate.getItem()` singleton.
