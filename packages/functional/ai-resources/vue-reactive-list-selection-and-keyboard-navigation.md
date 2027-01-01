---
name: vue-reactive-list-selection-and-keyboard-navigation
description: Read-only `ListDataRef` list model for nested groups, `fullData`/`liteData`/`mapItems` views, selection limits, focus, search highlighting, and keyboard navigation. Use when building select dropdowns, menus, comboboxes, option groups, or multi-level selectable lists in Vue 3.
---

# Reactive List Model (`ListDataRef`)

Guide to the architecture, non-obvious normalization rules, view projections, selection limits, and keyboard navigation of `ListDataRef` in `@dxtmisha/functional` (supplements `ai-types.md`).

> `ListDataRef` is a **read-only reactive model** — it never mutates your `selected` or `focus` refs. Update selection externally (e.g. via `setValues` from `@dxtmisha/functional-basic`).

---

## 1. Initialization & Input Normalization

`new ListDataRef(list, focus?, highlight?, highlightLengthStart?, filterMode?, selected?, keyValue?, keyLabel?, lite?, min?, max?, parent?)` accepts arrays, key-value records (`{ key: label }`), or primitive arrays:

```typescript
import { ref } from 'vue'
import { ListDataRef } from '@dxtmisha/functional'

const rawItems = ref([
  { label: 'Fruits', type: 'group', value: [{ label: 'Apple', value: 'apple' }, { label: 'Banana', value: 'banana' }] },
  { label: 'Water', value: 'water' }
])

const selected = ref<string[]>(['apple'])
const focus = ref<string | undefined>('apple')
const highlight = ref<string>('')

const model = new ListDataRef(
  rawItems,
  focus,
  highlight,
  ref(2), // highlightLengthStart (default: 2)
  ref(false), // filterMode
  selected,
  ref('value'), // keyValue (default: 'value')
  ref('label'), // keyLabel (default: 'label')
  ref(100), // lite threshold
  0, // min
  2 // max (falsy value defaults to 9_999_999)
)
```

### Normalization Rules (`data`)
- **Object items**: Reads `value = item[keyValue ?? 'value']` and `label = item[keyLabel ?? 'label'] ?? value`; `type` defaults to `'item'`.
- **`index` resolution order**: `item.index` (if non-null & non-object) -> `value` (if non-null & non-object) -> `key && label`.
- **Primitive items**: Normalizes to `{ parent, index: key.toString(), type: 'item', label: item, value: key }`. For a record `{ a: 'Label' }` the value is `'a'`; for an array `['a', 'b']` the value is the **position** (`0`, `1`), not the string — pass objects or a record when `selected` must hold the strings.

---

## 2. Computed Projections (`data`, `liteData`, `fullData`, `map`, `mapItems`, `items`)

| Property | Scope | What It Contains & Non-Obvious Rules |
|---|---|---|
| `data` | Current level | Normalized entries at the current level |
| `liteData` | Current level | Stripped entries (`parent`, `index`, `type`, `label`, `description`, `value`) **only when `lite.value > 0` and `data.length > lite.value`**; otherwise returns `data` |
| `fullData` | Current level | `data` enriched with `focus`, `highlight`, `filterMode`, `selected`, and `disabled`. **Explicit `item.disabled` wins**; otherwise unselected `'item'` entries get `disabled: true` when `isSelectedMax.value` is reached |
| `map` | All nested levels | Recursively flattens `item`, `group`, and `menu` entries (retaining group/menu headers) via `getSubList(item)` |
| `mapItems` | All nested levels | Leaf `'item'` entries only from `map` |
| `items` | All nested levels | `'item' \| 'group' \| 'menu'` entries from `map` (excludes dividers/other non-item types) |

---

## 3. Nested Groups (`getSubList`), Selection Limits & Navigation

- **Nested Groups (`getSubList`)**: For `'group'` and `'menu'` items (`item.value` holds child list), `getSubList(item)` returns a cached child `ListDataRef` sharing `focus`, `highlight`, `selected`, `lite`, `min`, `max` with `parent = item.index`. The cache resets automatically when `list` ref or `item.value` identity changes.
- **Selection Scope (`selectedList` vs `selectedListInGroup`)**:
  - `selectedList`, `selectedNames`, and `selectedValues` (preserves `0` and `false`) aggregate across **`mapItems` (all levels)**.
  - `isSelectedMin` and `isSelectedMax` check **`selectedListInGroup` (current level only)**. Note that a falsy `max` (`0` or `undefined`) falls back to `9_999_999`.
- **Search Highlighting**: `highlightFirstItem` searches `map` (case-insensitive regex across `label`, `index`, `search`) once `highlight.length >= highlightLengthStart` (default `2`), returning `-1` otherwise. `isHighlightActive()` is `true` when below the threshold or when a match exists.
- **Leaf Keyboard Navigation**: `getSelectedNext()`, `getSelectedPrev()`, `getSelectedByStep(step)`, `getItemNext(item)`, `getItemPrev(item)`, `getIndexNext(index)`, and `getIndexPrev(index)` navigate **`mapItems` (leaves only)** and wrap around boundaries (positive overflow -> first leaf; negative overflow -> last leaf). Use `getFirstItemByParent(parent)` / `getLastItemByParent(parent)` to find boundary entries within a specific parent in `map`.
