---
name: data-string-templates-parsing-and-query-serialization
description: Interpolate string placeholders and wrapper tags (applyTemplate), serialize nested objects/arrays into sorted URL query strings (getRequestString), auto-cast string primitives and JSON (transformation), and parse compact or partial date/time strings into Date (toDate) in @dxtmisha/functional-basic. Use when formatting text macros, building query strings from objects, parsing stringified booleans/numbers/JSON, or normalizing raw date strings.
---

# Working with Templates, Parsing & Serialization (`applyTemplate`, `transformation`, `getRequestString`, `toDate`)

Practical guide for string templating, runtime type parsing, query string serialization, and date parsing in `@dxtmisha/functional-basic`.

> Supplements `ai-types.md` with macro syntaxes, parsing rules, and security caveats that cannot be inferred from signatures alone.

---

## 1. String Templates (`applyTemplate`)

`applyTemplate(text, replacement)` supports three macro syntaxes depending on `replacement`:

```typescript
import { applyTemplate } from '@dxtmisha/functional-basic'

// 1. Positional array macros: %d = index 0, %e = index 1, ... up to %v
applyTemplate('Hello %d, you have %e messages', ['Alice', 5])
// => 'Hello Alice, you have 5 messages'

// 2. Named placeholders: [key] or {key}
applyTemplate('User {name} ([role])', { name: 'Alice', role: 'admin' })
// => 'User Alice (admin)'

// 3. Block wrapper tags: [tag]inner[/tag] or {tag}inner{/tag} using [content] / {content}
applyTemplate('Read [link]the docs[/link]', {
  link: '<a href="/docs">[content]</a>'
})
// => 'Read <a href="/docs">the docs</a>'
```

---

## 2. Query String Serialization (`getRequestString`)

`getRequestString(request, sign = '=', separator = '&')` recursively serializes nested objects and arrays and **sorts all output segments alphabetically**:

```typescript
import { getRequestString } from '@dxtmisha/functional-basic'

getRequestString({
  filter: { status: 'active' },
  tags: ['ui', 'vue'],
  page: 1
})
// => 'filter[status]=active&page=1&tags[]=ui&tags[]=vue'
```

---

## 3. Runtime String Parsing (`transformation`)

`transformation(value, isFunctionCheck = false)` converts string representations into `'undefined'`, `'null'`, booleans, JSON objects/arrays, finite floats, or safe integers:

```typescript
import { transformation } from '@dxtmisha/functional-basic'

transformation('true') // => true
transformation('42') // => 42
transformation('0123') // => '0123' (leading zeros are NOT parsed as numbers)
transformation('{"a":1}') // => { a: 1 } (invalid JSON dispatches 'transformation'/'error' to ErrorCenter)
```

> **Security Rule**: Never pass `isFunctionCheck: true` on untrusted user input — in DOM runtimes it resolves matching global functions via `window[value]`.

---

## 4. Date Parsing (`toDate`)

`toDate(value)` normalizes compact, hyphenated, and time-only strings before creating a `Date`:

```typescript
import { toDate } from '@dxtmisha/functional-basic'

toDate('20261217') // => 2026-12-17T00:00:00 (uses Geo.getTimezoneFormat(true) if no offset)
toDate('20261217 14:30:00') // => 2026-12-17T14:30:00
toDate('14:30') // => 2000-01-01T14:30:00
toDate('') // => Invalid Date (NaN)
toDate(undefined) // => current Date (new Date())
```
