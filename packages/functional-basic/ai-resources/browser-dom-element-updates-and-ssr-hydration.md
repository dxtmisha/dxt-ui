---
name: browser-dom-element-updates-and-ssr-hydration
description: Set DOM element inline styles, HTML attributes, or DOM properties dynamically via setElementItem, and serialize or parse custom XSS-safe <script type="application/json"> SSR hydration tags via getElementSafeScript and getHydrationData in @dxtmisha/functional-basic. Use when updating arbitrary DOM element properties/attributes or embedding custom JSON hydration scripts in SSR HTML.
---

# Working with DOM & SSR Hydration Helpers (`setElementItem`, `getElementSafeScript`, `getHydrationData`)

Practical guide for unified DOM property/attribute/style updates and XSS-safe SSR hydration script transfer in `@dxtmisha/functional-basic`.

> All helpers are SSR-safe (`isDomRuntime()` guarded).

---

## 1. Unified Element Updates (`setElementItem`)

`setElementItem(element, index, value)` automatically routes updates by key:
1. `index === 'style'` -> delegates to `setElementItemStyle(item, value)`.
2. Key does **not** exist on the DOM element (`!(index in item)`) -> delegates to `setElementItemAttribute` (`null`, `undefined`, or `false` removes the attribute).
3. Key exists on the element -> delegates to `setElementItemProperty`.

```typescript
import { setElementItem } from '@dxtmisha/functional-basic'

setElementItem('#card', 'style', { padding: '12px' }) // Updates inline style
setElementItem('#card', 'data-state', 'open') // Sets attribute (not in element)
setElementItem('#card', 'data-state', false) // Removes attribute
setElementItem('#input', 'value', 'hello') // Sets DOM property ('value' in input)
```

---

## 2. SSR-to-Client Hydration Scripts (`getElementSafeScript`, `getHydrationData`)

`getElementSafeScript` serializes JSON safely into a `<script type="application/json">` tag (escaping `</script>` and `<!--` to prevent XSS breakout; `undefined` becomes `'null'`). `getHydrationData` parses it on the client and **removes the `<script>` tag by default** (`remove = true`):

```typescript
import { getElementSafeScript, getHydrationData } from '@dxtmisha/functional-basic'

// Server (SSR): embed safe JSON script in HTML
const scriptTag = getElementSafeScript('app-state', { userId: 42 })

// Client (DOM): read, parse, and remove <script id="app-state"> from DOM
// Invalid JSON dispatches { group: 'hydration', code: 'error' } to ErrorCenter
const state = getHydrationData('app-state', { userId: 0 })
```
