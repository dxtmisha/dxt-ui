---
name: i18n-geo-locale-units-phone-and-value-formatting
description: Locale, country, and timezone state (Geo), value formatting (GeoIntl), unit conversion (GeoUnit), E.164 phone parsing (GeoPhone), and flag lists (GeoFlag). Use when handling locale state, formatting numbers, currency, dates, or relative time, converting units, parsing phones, or building country selectors.
---

# Working with Geo, Formatting, Units, Phones & Flags (`Geo*`)

Practical guide for managing locale state, formatting numbers/dates/plurals, converting measurement units, parsing/masking phone numbers, and building country/language selectors in `@dxtmisha/functional-basic`.

> Use `Geo` / `GeoIntl` / `GeoUnit` / `GeoPhone` / `GeoFlag` instead of ad-hoc `Intl.*` wrappers or manual locale parsing.

---

## 1. Locale & Country State (`Geo`)

`Geo` is a static facade backed by `ServerStorage` (`__ui:geo-instance__`), so active locale, country, language, and timezone are **isolated per SSR request**.

- **Startup resolution order**: `Cookie` (`ui-geo-code`) -> DOM (`DataStorage` -> `<html lang>` -> `navigator.language`) -> `Geo.setValueDefault(...)` -> `'en-GB'`.
- **Persistence**: `Geo.set('vi-VN', true)` saves to both `DataStorage` and `Cookie`; omit `save` (or pass `false`) for temporary or SSR request-scoped switching.
- **Shared Country Registry (`GeoList`)**: Country metadata comes from a process-wide shared copy of `@dxtmisha/media`. Use `Geo.add(country, item)` or `Geo.addList(...)` at startup to extend/override countries (call `GeoPhone.reset()` afterward if phone masks or codes changed).
- **Timezone Offsets (`GeoTimezone`)**: `Geo.setTimezone(minutes)` follows `Date.prototype.getTimezoneOffset()` semantics (**negative** east of UTC, **positive** west of UTC — e.g., `-420` formats as `'+07:00'`). `Geo.getTimezoneFormat(true)` returns `''` if the offset was not explicitly configured.

```typescript
import { Geo } from '@dxtmisha/functional-basic'

Geo.setValueDefault('en-US')
Geo.set('vi-VN', true) // Persists to DataStorage & Cookie

const locale = Geo.getLocation() // 'vi-VN'
const country = Geo.getCountry() // 'VN'
const language = Geo.getLanguage() // 'vi'
const standard = Geo.getStandard() // 'vi-VN'

Geo.setTimezone(-420)
const tz = Geo.getTimezoneFormat() // '+07:00'
```

### Region, season and time of day

Read these from the current country instead of keeping own lookup tables (the same methods exist on `GeoInstance`).

| Method | Returns |
| :--- | :--- |
| `Geo.getRegion()` | `GeoRegion`, world region |
| `Geo.getHemisphere()` / `Geo.isSouthernHemisphere()` | `'north' \| 'south'` / `boolean` |
| `Geo.getClimate()` | `GeoClimate`, climatic belt |
| `Geo.getSeason(date?)` | `'winter' \| 'spring' \| 'summer' \| 'autumn'`, inverted in the southern hemisphere |
| `Geo.getTimeOfDay(date?)` | `'morning' \| 'day' \| 'evening' \| 'night'` |

---

## 2. Locale-Aware Formatting (`GeoIntl`)

`GeoIntl.getInstance(code?)` (and `new GeoIntl(code?)`) **caches one shared instance per standard locale** (up to `32` entries by default via `GeoIntl.setMaxItems()`).

> **SSR Warning**: During SSR, `errorCenter` is `undefined` by default so formatting errors do not leak across requests. Never pass a request-scoped `ErrorCenter.getItem()` into `new GeoIntl()` or `setErrorCenter()` during SSR.

```typescript
import { GeoIntl } from '@dxtmisha/functional-basic'

const intl = GeoIntl.getInstance('en-US')

// Numbers, currency & percentages
intl.number(1234.56) // '1,234.56'
intl.decimal() // '.'
intl.currency(99.5, 'USD') // '$99.50' (also auto-parses suffix like '99.5 USD')
intl.currency('99.5 EUR', undefined, true) // '99.50' (numberOnly)
intl.currencySymbol('VND') // '₫'
intl.percent(0.25) // '25%'
intl.percentBy100(25) // '25%'

// File sizes & units
intl.sizeFile(1572864) // '1.5 MB' (auto-scales byte -> KB -> MB... at > 1024)
intl.unit('15 kilometer') // '15 km' (or intl.unit(15, 'kilometer'))

// Plurals: 'one|two|few|many|other|zero' (2 to 6 pipe-separated forms)
intl.plural(3, 'apple|apples') // '3 apples'
intl.list(['A', 'B', 'C']) // 'A, B, and C' by the rules of the locale

// Dates, relative time & calendar helpers
intl.date(new Date(), 'date') // 'Dec 17, 2026' ('full' | 'datetime' | 'date' | 'year-month' | 'time' | ...)
intl.time(new Date()) // Formatted time
intl.relative(Date.now() - 3600_000) // '1 hour ago'
intl.relativeLimit(date, 7) // Relative within ±7 days, standard date() beyond
intl.months() // [{ label: '', value: undefined }, { label: 'January', value: 1 }, ...]
intl.weekdays() // Respects country's firstDay ('Mo', 'Sa', 'Fr', 'Su')
intl.hoursType() // '12' | '24'

// Display names, full names & collation
intl.countryName('VN') // 'Vietnam'
intl.languageName('vi') // 'Vietnamese'
intl.fullName('Nguyen', 'Anh', 'Minh') // Ordered by country's nameFormat
const sorted = intl.sort(items, (a, b) => [a.name, b.name])
```

---

## 3. Automatic Unit Conversion (`GeoUnit`)

`GeoUnit.getInstance(code?)` accepts **metric** values and automatically converts them to local units for non-metric regions (`US`, `MM`, `LR`, etc.) based on `GeoItem.unit`, then formats via `GeoIntl`:

- Supported units: `'millimeter'`, `'centimeter'`, `'meter'`, `'kilometer'`, `'square-meter'`, `'hectare'`, `'gram'`, `'kilogram'`, `'tonne'`, `'milliliter'`, `'liter'`, `'celsius'`, `'kilometer-per-hour'`.

```typescript
import { GeoUnit } from '@dxtmisha/functional-basic'

const usUnits = GeoUnit.getInstance('en-US')
usUnits.kilometer(10) // '6.214 mi'
usUnits.celsius(25) // '77°F'
usUnits.format(5, 'kilogram') // '11.023 lb'
usUnits.toNumber(10, 'kilometer') // 6.21371192
usUnits.getTargetUnit('kilometer') // 'mile'
usUnits.unit('kilometer') // 'mi'
```

---

## 4. Phone Parsing & Masking (`GeoPhone`)

`GeoPhone` builds a cached prefix tree (Trie) from `Geo.getList()`. Call `GeoPhone.reset()` after dynamically adding countries/masks with `Geo.add()`.

```typescript
import { GeoPhone } from '@dxtmisha/functional-basic'

// Parse & format a full or in-progress phone number
const info = GeoPhone.getByPhone('+84901234567') // { item: GeoPhoneMap, phone: '901234567' }
const formatted = GeoPhone.getByPhoneFull('84901234567')
// { full: '84901234567', format: '+84-90-1234-567', e164: '+84901234567', digits: '84901234567', ... }

// Pass isPartial = true for live input masking of incomplete numbers
const typing = GeoPhone.getByPhoneFull('84901', true)

// Lookup masks/prefixes by country & clean digits
const masks = GeoPhone.getByCode('VN') // { mask, maskFull, info, ... }
const prefixes = GeoPhone.getCodes('US') // Distinct dial codes without '+'
const digits = GeoPhone.cleanPhone('+84 (90) 123-45-67') // '84901234567'
```

---

## 5. Country & Language Selectors (`GeoFlag`)

`GeoFlag` resolves localized country/language labels, flag icon identifiers (`f-<code>`), and phone codes for UI lists:

```typescript
import { GeoFlag } from '@dxtmisha/functional-basic'

const flags = new GeoFlag('en-US')

const vn = flags.get('VN') // { label: 'Vietnam', value: 'VN', icon: 'f-vn', phoneCode: '84', ... }
const icon = flags.getFlag('VN') // 'f-vn'

const countries = flags.getList(['VN', 'US', 'JP']) // Sorted by localized label
const languages = flags.getListLanguage(['VN', 'US', 'JP']) // Deduplicated by languageCode
const nativeCountries = flags.getNational(['VN', 'JP']) // Endonyms: nationalCountry, nationalLanguage
```
