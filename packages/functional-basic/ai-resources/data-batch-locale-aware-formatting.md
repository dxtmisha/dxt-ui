---
name: data-batch-locale-aware-formatting
description: Batch-format data objects and arrays by appending locale-aware *Format display properties using Formatters and FormattersType in @dxtmisha/functional-basic (instead of manual array.map with GeoIntl). Use when preparing table rows, cards, or API view models with formatted currency, dates, numbers, plurals, units, or person full names.
---

# Batch Data Formatting (`Formatters`)

Practical guide for adding locale-formatted `*Format` fields to objects and arrays using `Formatters` and `FormattersType` in `@dxtmisha/functional-basic`.

> Use `Formatters` instead of manually mapping arrays with `GeoIntl` calls when preparing table rows, cards, or API view models.

---

## 1. Basic Usage (Single Item & Lists)

`new Formatters(options, list?)` accepts either a **single object** or an **array of objects** and returns the same shape from `.to()` (or `undefined` when no `list` is set), appending `${toCamelCase(column)}Format` string properties to each item:

```typescript
import { Formatters, FormattersType } from '@dxtmisha/functional-basic'

const formatter = new Formatters({
  price: { type: FormattersType.currency, options: { currencyPropName: 'currency' } },
  'meta.createdAt': { type: FormattersType.date, options: { type: 'date' } }, // Outputs `metaCreatedAtFormat`
  fullName: {
    type: FormattersType.name,
    options: { firstPropName: 'first', lastPropName: 'last', short: true }
  },
  items: { type: FormattersType.plural, options: { words: 'item|items' } },
  status: {
    transformation: (value) => String(value).toUpperCase() // Custom formatter
  }
})

// Reuse the same formatter as data updates
const rows = formatter.setList([
  {
    price: 49.5,
    currency: 'USD',
    meta: { createdAt: '2026-12-17' },
    first: 'Alice',
    last: 'Johnson',
    items: 3,
    status: 'active'
  }
]).to()
// rows[0].priceFormat -> '$49.50'
// rows[0].metaCreatedAtFormat -> 'Dec 17, 2026'
// rows[0].fullNameFormat -> 'A. Johnson'
// rows[0].itemsFormat -> '3 items'
// rows[0].statusFormat -> 'ACTIVE'
```

---

## 2. Supported `FormattersType` Modes & Behaviors

All built-in types delegate to `GeoIntl.getInstance()`:

| Type | Key `options` | Behavior & Fallbacks |
|---|---|---|
| `currency` | `options?`, `currencyPropName?`, `numberOnly?` | Uses `options.options`, else `item[currencyPropName]` or `item.currency`. |
| `date` | `type?` (`GeoDate`), `options?`, `hour24?` | Formats via `GeoIntl.date(...)`. |
| `name` | `lastPropName?`, `firstPropName?`, `surname?`, `short?` | Reads `'lastName'`, `'firstName'`, `'surname'` by default; returns `''` if first or last name is missing. |
| `number` | `options?` (`Intl.NumberFormatOptions`) | Formats via `GeoIntl.number(...)`. |
| `plural` | `words`, `options?`, `optionsNumber?` | Formats via `GeoIntl.plural(...)` (falls back to `String(value)` if `words` is omitted). |
| `unit` | `unit` (`string \| Intl.NumberFormatOptions`) | Formats via `GeoIntl.unit(...)`. |
| *(omitted)* | `transformation?: (val, item, opts) => string` | Uses custom `transformation` if provided, else `String(value)`. |

- **Empty values**: When `isFilled(valueOriginal)` is `false`, `Formatters` outputs `''` (except `FormattersType.name`, which inspects `item`'s name properties directly).
- **Nested paths**: Keys like `'user.profile.score'` resolve via `getItemByPath` and produce `userProfileScoreFormat`.

---

## 3. Which API Fields to Format

Pass **only user-facing display fields** from an API response into `Formatters`; original raw fields remain untouched on each item for sorting, filtering, and mutations, while UI renders the generated `*Format` fields:

- **Send to `Formatters`**:
  - **Money, prices, totals, balances** -> `currency` (bind per-row `currencyPropName` or fixed `options`, use `numberOnly: true` when rendering the symbol separately).
  - **Dates & timestamps** (`createdAt`, `updatedAt`, `publishedAt`, `dueDate`) -> `date` (set `GeoDate` `type`: `'date'`, `'datetime'`, `'time'`, etc.).
  - **Numbers, counts & quantities** -> `number` or `plural` (when paired with a unit noun like `'day|days'`).
  - **Measurements** (distance, weight, temperature, volume) -> `unit`.
  - **Split person names** (`firstName`, `lastName`, `surname`) -> `name` (respects locale `nameFormat`).
  - **Nested display fields** -> use dot-paths directly (e.g., `'billing.total'`, `'author.createdAt'`).
- **Do NOT send to `Formatters`**:
  - Technical/machine fields (`id`, `uuid`, `slug`, `url`, `email`, booleans, raw `currency` code) or raw enum keys unless mapped to a localized label via `transformation`.
