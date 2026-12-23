# Code Review: `InputPhoneAutofill.ts`

**Файл:** [InputPhoneAutofill.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone/InputPhoneAutofill.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **78 / 100 (`C`) → 96 / 100 (`A`)** *(2026-12-23: все `P1` исправлены)*
- **Автофиксы / правки по запросу:** замена regex `appendedPlus` на `lastIndexOf('+')` + `/^\+[\d\s()-]+$/`

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Компактный, сфокусированный класс с чистым DI через геттеры. |
| Dependencies & Usages | A | Использует `GeoPhone`, `isAutofillEvent`, `isString` из `@dxtmisha/functional`. |
| Modernity vs Legacy | A | Arrow-обработчики `onAnimationstart` / `onInput`, строгая типизация. |
| Component / Class / Hook Design | A | Порядок методов соответствует стандарту (`onAnimationstart`, `onInput`; `isAutofillInput`, `handleAutofill`, `resolveAutofill`). |
| Security | A | Регулярное выражение линейное (непересекающиеся классы символов, нет риска ReDoS). |
| Accessibility & ARIA | N/A | Обработка автозаполнения без изменения ARIA. |
| SSR & Isomorphism | A | Чистая обработка DOM-событий, не вызывается при SSR. |
| Memory Safety | A | Не хранит ссылок, таймеров и слушателей. |
| Bugs & Edge Cases | A | Корректно выделяется дописанный `+...`-номер после многосегментных кодов (`+1-829-`) и частичных цифр (`+7-900`). |
| Unit Tests | A | `InputPhoneAutofill.test.ts` (3/3) покрывает `+1-829-+7 900 123 45 67`, `+7-900+84 91 234 5678` и невалидный суффикс `+7-900-123+abc`. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`, нет аббревиатур. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhoneAutofill.ts:152-158` | `P1` (исправлено по запросу разработчика)** — выделение `appendedPlus` заменено на `rawValue.lastIndexOf('+')` + проверку `/^\+[\d\s()-]+$/`.
- **Проверка:** ESLint (`0`), `vue-tsc --noEmit` (`0`), `InputPhoneAutofill.test.ts` (`3/3`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`[RESOLVED 2026-12-23]` `P1` — Regex `appendedPlus` на многосегментных кодах и частичном вводе.**
- **`[RESOLVED 2026-12-23]` `P1` — Потеря DOM `event` при автозаполнении** (пробрасывается через `InputPhonePaste.applyFullPaste` → `FieldEventInclude.onValue`).
- **`P3` — Отсутствует проверка `event.isComposing` для `insertCompositionText` (`InputPhoneAutofill.ts:102-111`):** намеренно не менялось, так как Android Gboard / Samsung Keyboard могут слать автоподстановку номера с `insertCompositionText` и `isComposing: true`; стоит проверить отдельно на реальных Android-устройствах.
