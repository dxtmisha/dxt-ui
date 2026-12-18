---
name: i18n-translation-dictionaries-and-localization
description: Configure, register, batch-load, and read localized i18n translation strings and lazy locale JSON files using Translate, TranslateInstance, and TranslateFile in @dxtmisha/functional-basic. Use when translating UI text keys, interpolating localized message templates, preloading translation batches, or registering static and async locale dictionaries.
---

# Working with Translations & Localization (`Translate`)

Practical guide for configuring, registering, batch-loading, and reading localized text in `@dxtmisha/functional-basic`.

> `Translate` uses a **process-wide singleton** `TranslateInstance` (shared across SSR requests, as translation dictionaries are user-independent).
> Keys and files resolve along the fallback chain: **`location`** (e.g. `'en-US'`) -> **`language`** (e.g. `'en'`) -> **`'global'`**.

---

## 1. Configuration (`Translate.setConfig`)

```typescript
import { Translate } from '@dxtmisha/functional-basic'

Translate.setConfig({
  url: '/api/translate/{locale}', // Default: '/api/translate' ({locale}/{country}/{language} resolved via Api)
  propsName: 'list', // Query param key sent to API (default: 'list')
  readApi: true // Set false to disable API fallback and use local files/dictionaries only
})
```

- For isolated translation scopes, instantiate `new TranslateInstance(url, propsName, new TranslateFile(...))` directly.

---

## 2. Registering Translations (Static & Lazy Files)

```typescript
import { Translate } from '@dxtmisha/functional-basic'

// 1. Synchronous registration for the current Geo location
Translate.addSync({ save: 'Save', cancel: 'Cancel' })

// 2. Synchronous registration by explicit location / language / 'global' (does not overwrite existing keys)
Translate.addSyncByLocation({
  'en-US': { color: 'Color' },
  en: { save: 'Save' },
  global: { brand: 'DXT UI' }
})

// 3. Lazy async file loaders (deduplicates concurrent loads & caches results)
Translate.addSyncByFile({
  'en-US': () => import('./locales/en-US.json').then(m => m.default),
  en: () => import('./locales/en.json').then(m => m.default),
  global: () => import('./locales/global.json').then(m => m.default)
})

// 4. Environment-aware helper: calls addSync() on localhost, or batches add() via API/files elsewhere
await Translate.addNormalOrSync({ greeting: 'Hello' })
```

---

## 3. Reading Translations & Template Replacements

```typescript
import { Translate } from '@dxtmisha/functional-basic'

// Async: returns cached value or queues a 160ms debounced batch (from TranslateFile first, else API)
const title = await Translate.get('welcome', { name: 'Alice' })
const items = await Translate.getList([
  'save',
  ['itemsCount', '5'] // Tuple format passes ['5'] as replacement args for 'itemsCount'
])

// Sync: reads already-loaded translations without network/file I/O
// Pass first = true to return ' ' instead of the key name when missing
const label = Translate.getSync('save', false)
const labels = Translate.getListSync(['save', ['hello', 'Bob']], true)

// Preload keys in advance
await Translate.add(['profile.title', 'profile.subtitle'])
```

### Key Behaviors
- **Locale-pinned batching**: `add()` / `get()` group queued keys by `(location, language, resolvedPath)` captured at call time, so changing `Geo` during the 160ms debounce or async load will not mix locales or corrupt cache writes.
- **File vs API priority**: If `TranslateFile` has a matching loader (`location` -> `language` -> `'global'`), `Translate` loads from that file and skips the API request.
- **Localhost guard**: `Translate.get()` skips automatic `add()` calls when `Api.isLocalhost()` is `true` (use `addSync` / `addSyncByLocation` / `addSyncByFile` or explicit `Translate.add()`).
- **Reserved markers**: `'__TRANSLATE_START__'` and `'__TRANSLATE_END__'` are ignored during batch collection.
