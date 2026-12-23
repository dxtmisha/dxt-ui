# Code Review: `InputPhoneData.ts`

**Файл:** [InputPhoneData.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone/InputPhoneData.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **76 / 100 (`C`) → 94 / 100 (`A`) → 98 / 100 (`A`) → 100 / 100 (`A`)** *(2026-12-23: все `P1` и `P2` дублирования `countryBlock` исправлены, в повторном полном регрессе добавлен пропущенный `@param activeCountry`)*
- **Автофиксы / правки по запросу:** вызов `syncFullState()` при заполненном стартовом значении в `onMounted()`, общий метод `isCompletePhone()`, параметр `partial: boolean = true` в `getPhoneInfo()`, защита `RU` `7900123456` в `isPrefixedFullPhone(..., activeCountry)`, `@param activeCountry` в TSDoc и делегирование из `InputPhoneFormat` и `InputPhoneValue`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Единый источник правды для `countryBlock`-форматирования и проверки полноты; `DesignLifecycleAbstract`. |
| Dependencies & Usages | A | `InputPhoneFormat.item` и `InputPhoneValue.clear()` переиспользуют `InputPhoneData`. |
| Modernity vs Legacy | A | `computed`, `nextTick`, `registerWatch` внутри `onMounted()`. |
| Component / Class / Hook Design | A | Порядок свойств и методов соблюдён. |
| Security | A | Нет опасных операций. |
| Accessibility & ARIA | N/A | Не рендерит DOM. |
| SSR & Isomorphism | A | Все вычисления SSR-безопасны. |
| Memory Safety | A | Watcher очищается через `stopWatch()` в `DesignLifecycleAbstract`. |
| Bugs & Edge Cases | A | `isFull` корректен после `clear()`, на пробелах, на неполных программных значениях (`7900`, `+790012`) и при `RU` `countryBlock` `7900123456` (не превращается в `KZ`). |
| Unit Tests | A | `InputPhoneData.test.ts` проверяет `7900`, `+790012`, `'   '`, `RU` `countryBlock` `7900123456` и `isCompletePhone()`. |
| Project Rules | A | Двуязычный TSDoc EN/RU, строгая типизация. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhoneData.ts:179-184, 335-343` | `P1` (исправлено по запросу разработчика)** — в `onMounted()` добавлен вызов `syncFullState()` при непустом значении; `syncFullState()` делегирует в `isCompletePhone(currentValue)`.
- **`InputPhoneData.ts:124-141, 222-250, 261-296` | `P2` (исправлено по запросу разработчика)** — добавлен `isCompletePhone(rawValue)` с передачей `cleanValue` и `partial = false` в `getPhoneInfo()`; в `isPrefixedFullPhone(cleanValue, dialCode, activeCountry)` добавлена проверка `directInfo.item.value === activeCountry && prefixedInfo.item?.value !== activeCountry`, предотвращающая ложную подстановку префикса `7` для `RU` `7900123456` (`KZ`).
- **`InputPhoneData.ts:218-221` | `P2` (автофикс TSDoc при полном регрессе `InputPhone`, 2026-12-23)** — добавлен пропущенный `@param activeCountry` в двуязычном TSDoc метода `isPrefixedFullPhone()`.
- **Проверка:** ESLint (`0`), `vue-tsc --noEmit` (`0`), `vitest` (`55/55`, `498/498`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`[RESOLVED 2026-12-23]` `P1` — После `clear()` флаг `isFull` остаётся `true`.**
- **`[RESOLVED 2026-12-23]` `P1` — Неполные программные значения (`value="7900"`, `setValue("+790012")`) остаются `isFull === true`.**
- **`[RESOLVED 2026-12-23]` `P2` — Дублирование `countryBlock`-логики между `InputPhoneData.getPhoneInfo()` и `InputPhoneFormat.formatByCountry()`.**
- **`P3` — `getDetail(rawValue)` всегда возвращает текущий `this.value().isFull.value` (`InputPhoneData.ts:134`):** при передаче произвольного `rawValue` флаг `isFull` не вычисляется для `rawValue`. На текущих местах вызова (`checkPhoneMatch`) безопасно.
- **`P3` — Повторный вызов `getDetail()` в `e164` и `digits` (`InputPhoneData.ts:79-100`):** оба `computed` вызывают `GeoPhone.getByPhoneFull` раздельно при каждом изменении.
