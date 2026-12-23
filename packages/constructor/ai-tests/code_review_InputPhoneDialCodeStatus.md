# Code Review: `InputPhoneDialCodeStatus.ts`

**Файл:** [InputPhoneDialCodeStatus.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhoneDialCode/InputPhoneDialCodeStatus.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **85 / 100 (`B`, Frozen) → 99 / 100 (`A`, Fast Track)**
- **Исправления:** `countryList.length <= 1` → `countryList.length === 1` (синхронизировано с `InputPhoneCountryList.ts:31-36` и `MenuCountry`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Хорошая инкапсуляция логики `disabled` / `readonly` / авто-блокировки. |
| Dependencies & Usages | A | Использует `GeoPhone.getCodes()` и `isArray`. |
| Modernity vs Legacy | A | Строгие типы возвращаемых значений. |
| Component / Class / Hook Design | A | Корректно различает `['RU']` (auto-readonly), `['DO']` (несколько подкодов — доступно) и `[]` (без ограничения — все страны). |
| Security | A | Нет опасных операций. |
| Accessibility & ARIA | A | Корректно выставляет `disabled` / `readonly` для кнопки и меню. |
| SSR & Isomorphism | A | Полностью SSR-безопасен. |
| Memory Safety | A | Нет подписок/таймеров. |
| Bugs & Edge Cases | A | `countryList: []` и `menuCountryAttrs: { list: [] }` больше не блокируют компонент и показывают все страны с флагом и стрелкой. |
| Unit Tests | A | `InputPhoneDialCodeStatus.test.ts` (`1/1`) обновлён и проходит. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhoneDialCodeStatus.ts:74-81` | `P1`** — заменено `countryList.length <= 1` на `countryList.length === 1` в соответствии с `InputPhoneCountryList.ts:31-36`.
- **`InputPhoneDialCodeStatus.ts:61-67` | `P2` (TSDoc регресс)** — обновлён комментарий `isReadonly()`: «at most one» / «не более чем из одной» → «exactly one» / «ровно из одной».
- **Связанное исправление:** `MenuCountryInclude.ts:49` и `MenuCountryList.ts:3, 200-209` — пустой `list: []` передаётся как `undefined` (показывать все страны).
- **Проверка:** ESLint (`0`), `vue-tsc` (`0`), Vitest (`62/62`, `520/520`), Chromium (`TC-INT-005` `text: "+1"`, `readonly: false`, `hasArrow: true`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых замечаний нет.
