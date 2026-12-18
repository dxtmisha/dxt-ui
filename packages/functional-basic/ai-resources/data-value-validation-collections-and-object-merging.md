---
name: data-value-validation-collections-and-object-merging
description: Check value emptiness (including 0 and '0' rules), toggle single/multi-select values, sort multi-column object lists, and deep-merge or clone objects using isFilled, isFilledOrNumber, setValues, sortList, replaceRecursive, and copyObject in @dxtmisha/functional-basic. Use instead of manual emptiness checks, array toggle logic, Array.sort, Object.assign, or structuredClone.
---

# Working with Validation, Collections & Merging (`isFilled`, `setValues`, `sortList`, `replaceRecursive`, `copyObject`)

Practical guide for emptiness checks, selection state toggling, multi-column sorting, and object cloning/merging in `@dxtmisha/functional-basic`.

> Supplements `ai-types.md` with edge-case behaviors and defaults that cannot be inferred from signatures alone.

---

## 1. Emptiness Checks (`isFilled` vs `isFilledOrNumber`)

`isFilled` treats `0`, `'0'`, `false`, `'false'`, `'null'`, `'undefined'`, `'[]'`, empty arrays/objects/Maps/Sets, and invalid `Date` as empty (`false`):

```typescript
import { isFilled, isFilledOrNumber } from '@dxtmisha/functional-basic'

isFilled(0) // => false
isFilled('0') // => false
isFilled('0', true) // => true (zeroTrue = true)
isFilledOrNumber(0) // => true (treats 0 and '0' as valid)
isFilledOrNumber('0') // => true
```

---

## 2. Selection Toggling (`setValues`)

`setValues(selected, value, options?)` manages both single and multi-select values immutably:

```typescript
import { setValues } from '@dxtmisha/functional-basic'

// Multiple mode: toggles value in/out of array
setValues(['a', 'b'], 'b', { multiple: true }) // => ['a']
setValues(['a'], 'a', { multiple: true, notEmpty: true }) // => ['a'] (keeps last item)
setValues(['a', 'b'], 'c', { multiple: true, maxlength: 2 }) // => ['a', 'b'] (cap reached)
setValues('a', 'b', { multiple: true, maxlength: 1 }) // => ['b'] (replaces scalar)

// Single mode: returns value, or preserves current when alwaysChange: false
setValues('a', 'a', { alwaysChange: false }) // => 'a'
```

---

## 3. Multi-Column Sorting (`sortList`)

`sortList(list, sortColumns, customSort?)` uses natural numeric collation (`Intl.Collator` with `numeric: true, sensitivity: 'base'`), supports dot-paths, and **always places `null` / `undefined` last** (even when `dir: 'desc'`):

```typescript
import { sortList } from '@dxtmisha/functional-basic'

const sorted = sortList(items, [
  { column: 'meta.priority', dir: 'desc' },
  { column: 'title', dir: 'asc' }
])
```

---

## 4. Deep Merging & Cloning (`replaceRecursive`, `copyObject`)

```typescript
import { copyObject, replaceRecursive } from '@dxtmisha/functional-basic'

// isMerge: true (default) merges arrays with deduplication; false overwrites arrays
replaceRecursive({ tags: ['a'], cfg: { x: 1 } }, { tags: ['b', 'a'], cfg: { y: 2 } })
// => { tags: ['a', 'b'], cfg: { x: 1, y: 2 } }

replaceRecursive({ tags: ['a'] }, { tags: ['b'] }, false)
// => { tags: ['b'] }

// Uses structuredClone -> JSON fallback -> returns original reference if non-cloneable (e.g. functions)
const cloned = copyObject({ nested: { count: 1 } })
```
