# Code Review: `InputPhoneValue.ts`

**Файл:** [InputPhoneValue.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone/InputPhoneValue.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **80 / 100 (`B`) → 94 / 100 (`A`) → 98 / 100 (`A`)** *(2026-12-23: `P1` в `getOriginal()` и `P2` в `override clear()` исправлены)*
- **Автофиксы / правки по запросу:** ранний `return undefined` в `getOriginal()` при `this.props.value === '' || this.props.modelValue === ''`; `override clear()` делегирует в `this.data().isCompletePhone(currentValue)`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое расширение `FieldValueInclude` с поддержкой `formatOutput` и `e164`/`digits`, единый `isCompletePhone()`. |
| Dependencies & Usages | A | Использует `anyToString`, `isFilled`, `RefOrNormal`; удалён неиспользуемый импорт `GeoPhone`. |
| Modernity vs Legacy | A | `computed`, `registerWatch` в `onMounted()`. |
| Component / Class / Hook Design | A | Порядок свойств и методов соблюдён. |
| Security | A | Нет опасных операций. |
| Accessibility & ARIA | N/A | Не рендерит DOM. |
| SSR & Isomorphism | A | Нет обращений к браузерным глобалам. |
| Memory Safety | A | Watcher очищается через `stopWatch()`. |
| Bugs & Edge Cases | A | `getOriginal()` возвращает `undefined` при `''`, а `override clear()` учитывает префикс активной страны в `countryBlock: true`. |
| Unit Tests | A | `InputPhoneValue.test.ts` проверяет очистку `modelValue = ''`/`value = ''` и `override clear()` в `countryBlock: true`. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhoneValue.ts:185-190` | `P1` (исправлено по запросу разработчика)** — при `this.props.value === '' || this.props.modelValue === ''` `getOriginal()` возвращает `undefined` (в соответствии с контрактом `FieldValueInclude.getOriginal()`).
- **`InputPhoneValue.ts:118-126` | `P2` (исправлено по запросу разработчика)** — удалён неиспользуемый импорт `GeoPhone`; `override clear()` делегирует проверку полноты в `this.data().isCompletePhone(currentValue)`.
- **Проверка:** ESLint (`0`), `vue-tsc --noEmit` (`0`), `vitest` (`66/66`, `573/573`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`[RESOLVED 2026-12-23]` `P1` — Очистка `v-model` / `value` в `''` при привязанных `e164`/`digits`.**
- **`[RESOLVED 2026-12-23]` `P2` — `override clear()` в режиме `countryBlock: true` (`InputPhoneValue.ts:118-126`).**
- **`P3` — Внешняя установка `props.e164 = ''` или `props.digits = ''` (`InputPhoneValue.ts:93-108`):** вызывает `this.set('')`, что при оставшемся `isFull = true` приводит к несогласованному состоянию (связано с [code_review_InputPhoneData.md](./code_review_InputPhoneData.md)).
- **`[ADDED 2026-12-23]` Сброс `value`/`modelValue` в `''` (`InputPhoneValue.ts:68-92`) и `override clear()` (`InputPhoneValue.ts:118-135`):** восстанавливают `valueDefault` и `isFull = false` при сбросе формы и `clear()`. Подтверждено в Chromium (`TC-INT-008` и `TC-INT-009`).
