---
name: data-date-time-formatting-and-calendar-arithmetic
description: Manipulate, shift, clone, watch, and format dates with 1-based month math and build calendar grids using Datetime in @dxtmisha/functional-basic (instead of manual Date mutation). Use when performing day/week/month arithmetic, building datepickers or month grids, formatting ISO standard() or localized date/time strings, or reading timezone offsets.
---

# Working with Dates & Calendar Math (`Datetime`)

Practical guide for parsing, formatting, mutating, cloning, building calendar grids, and watching dates in `@dxtmisha/functional-basic`.

> **SSR Hydration Warning**: Always pass an explicit date/timestamp when rendering in SSR (`new Datetime(isoString)`). Omitting `date` uses the server's current time/timezone, which can cause hydration mismatches on the client.

---

## 1. Creating, Formatting & `GeoDate` Output Types

`new Datetime(date?, type = 'date', code = Geo.getLocation())` accepts `number | string | Date | undefined` (parsed via `toDate()`). Invalid dates dispatch `{ group: 'intl', code: 'invalid' }` to `ErrorCenter` and cause `standard()` to return `''`.

### Localized Output (`locale`) vs Standard Output (`standard`)
```typescript
import { Datetime } from '@dxtmisha/functional-basic'

const dt = new Datetime('2026-01-31T14:30:05', 'datetime', 'en-US')

// Localized formatting via GeoIntl
dt.locale() // 'Jan 31, 2026, 02:30 PM' (uses instance type & locale)
dt.locale('date', 'long') // Override type & month style without mutating `dt`
dt.setHour24(true).locale('time') // Force 24h output even in 'en-US'
dt.getHoursType() // '12' | '24' (locale default)

// Individual localized parts
dt.localeYear() // '2026'
dt.localeMonth('long') // 'January'
dt.localeDay() // '31'

// Standard ISO-like output shaped by `type`
dt.standard() // '2026-01-31T14:30:05+07:00'
dt.standard(false) // '2026-01-31T14:30:05' (omit timezone)

// Timezone styles
dt.getTimeZone() // '+07:00' (ISO8601, default)
dt.getTimeZone('RFC') // '+0700'
dt.getTimeZone('hour') // '+7'
dt.getTimeZone('minute') // '-420' (Date.getTimezoneOffset() minutes)
```

### `standard(timeZone?)` Format by `GeoDate` Type

| `GeoDate` Type | `standard(true)` Output | Notes |
|---|---|---|
| `'full'`, `'datetime'` | `YYYY-MM-DDTHH:mm:ss+HH:mm` | Includes optional timezone |
| `'date'` | `YYYY-MM-DD` | — |
| `'year-month'` | `YYYY-MM` | — |
| `'day-month'` | `MM-DD` | — |
| `'time'` | `HH:mm:ss+HH:mm` | Includes optional timezone |
| `'hour-minute'` | `HH:mm` | — |
| `'year'`, `'month'`, `'day'`, `'hour'`, `'minute'`, `'second'` | Single zero-padded segment | e.g. `'2026'`, `'01'`, `'31'` |

---

## 2. Getters & Safe Calendar Math (`set*`, `move*`, `clone*`)

- **1-based months**: `getMonth()` and `setMonth(value)` use **`1–12`** (unlike native `Date` `0–11`). `getWeekday()` returns `0–6` (`0` = Sunday); `getMaxDay()` returns `28–31` (leap-year aware).
- **Day overflow clamping**: `setYear()` and `setMonth()` clamp the day to the target month's last day (e.g., Jan 31 -> `setMonth(2)` becomes Feb 28/29, never Mar 3).
- **Safe month navigation**: `moveMonthNext()` / `moveMonthPrevious()` (and `cloneMonthNext()` / `cloneMonthPrevious()`) reset the day to `1` before shifting the month, preventing day-31 skips.
- **Locale-aware week boundaries**: `moveWeekdayFirst()`, `moveWeekdayLast()`, `moveWeekdayFirstByMonth()`, and `moveWeekdayLastByMonth()` (and their `clone*` counterparts) align to `getFirstDayCode()` (`0` Sun, `1` Mon, `5` Fri, `6` Sat).
- **Mutable vs Immutable**: `move*` mutates `this` and returns `this`; `clone*` returns a new `Datetime` preserving `type`, `code`, and `hour24` (`clone()` returns a native `Date`).

### Example: Building a Calendar Month Grid
```typescript
const cursor = dt.cloneWeekdayFirstByMonth() // First cell (start of 1st week of month)
const gridEnd = dt.cloneWeekdayLastByMonth() // Last cell (end of last week of month)
const days: string[] = []

while (cursor.getDate() <= gridEnd.getDate()) {
  days.push(cursor.standard())
  cursor.moveDayNext()
}
```

---

## 3. Change Watcher (`setWatch`)

`setWatch((date, type, hour24) => ...)` runs whenever `setDate`, `setType`, `setHour24`, `setCode`, `setYear`/`Month`/`Day`/`Hour`/`Minute`/`Second`, or any `move*` method mutates the instance:

```typescript
dt.setWatch((date, type, hour24) => {
  console.info('Updated:', date, type, hour24)
})

dt.moveByDay(7) // Fires watch once
dt.moveMonthNext() // Compound moves suppress intermediate updates and fire watch once
```

- `clone*` methods create a new `Datetime` without copying `watch` and never trigger the original instance's watcher.
