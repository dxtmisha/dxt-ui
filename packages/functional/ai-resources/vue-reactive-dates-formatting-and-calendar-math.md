---
name: vue-reactive-dates-formatting-and-calendar-math
description: Manage reactive dates, 1-based calendar math, localized date/time formatting, and ISO standard() output in Vue 3 using DatetimeRef in @dxtmisha/functional (only when reactive ComputedRef updates on date/locale changes are needed; otherwise use non-reactive Datetime from @dxtmisha/functional-basic). Use when building reactive datepickers, time pickers, or calendar grids, or checking DatetimeRef computed allocation and type/code rules.
---

# Reactive Dates & Calendar Math (`DatetimeRef`)

Practical guide for reactive date/time state, calendar mutations, and localized/ISO formatting in Vue 3 using `DatetimeRef` in `@dxtmisha/functional`.

> **Use ONLY When Reactivity Is Needed**: For one-off date math or formatting without reactive refs, use non-reactive `Datetime` from `@dxtmisha/functional-basic`.
>
> **Avoid Repeated `computed()` Calls**: Every `ComputedRef`-returning method (`getYear`, `getMonth`, `getDay`, `getHour`, `getMinute`, `getSecond`, `getMaxDay`, `getHoursType`, `getFirstDayCode`, `locale`, `standard`) allocates a **new `computed()` on each call** — store them once in `setup()`, never inside templates, render functions, or `computed()`/`watch()`.

---

## 1. Initialization, Mutations & Formatting

`new DatetimeRef(date, type = 'date', code = GeoRef.getLocation())` synchronizes input `RefOrNormal` values with an internal `Datetime` instance:

```typescript
import { ref } from 'vue'
import { DatetimeRef } from '@dxtmisha/functional'

const selectedDate = ref('2026-12-17T10:30:00')
const dt = new DatetimeRef(selectedDate, 'datetime')

// Store ComputedRef projections once in setup()
const formatted = dt.locale() // ComputedRef<string>
const iso = dt.standard() // ComputedRef<string>
const month = dt.getMonth() // ComputedRef<number> (1-12)
const maxDay = dt.getMaxDay() // ComputedRef<number> (28-31)

// Mutate calendar fields via getDatetime() — reactive projections update automatically
dt.getDatetime().moveMonthNext()
```

### Critical Rules
- **Do NOT mutate `type` or `code` via `getDatetime()`**: Calling `dt.getDatetime().setType(...)` or `setCode(...)` is prohibited because `DatetimeRef` owns `type` and `code` via constructor refs and immediately resets mismatches back to its managed refs. Pass reactive `Ref<GeoDate>` / `Ref<string>` to `new DatetimeRef(date, typeRef, codeRef)` instead.
- **SSR Hydration**: Always pass an explicit `date` timestamp or ISO string during SSR — never pass an unseeded `new Date()` that differs between server and client.
