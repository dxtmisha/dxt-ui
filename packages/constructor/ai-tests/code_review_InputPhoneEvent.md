# Code Review: `InputPhoneEvent.ts`

**Файл:** [InputPhoneEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone/InputPhoneEvent.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **92 / 100 (`A`) → 98 / 100 (`A`)** *(2026-12-23: дедупликация эмитов реализована и покрыта регресс-тестом)*
- **Правки по запросу:** добавлены флаги `hasEmitted*` и кэш `lastEmitted*` для `value`/`e164`/`digits`; `emitModel()` пропускает обращение к `data().e164`/`digits`, если соответствующие модели не переданы.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое расширение `FieldEventInclude` через `protected`-хуки `getData()` и `emitModel()`. |
| Dependencies & Usages | A | Корректные lazy-геттеры `data`, `modelE164`, `modelDigits` (с гвардами в `emitModel()`). |
| Modernity vs Legacy | A | `registerWatch` внутри `onMounted()`. |
| Component / Class / Hook Design | A | Синхронный `emitModel()` и `watch` согласованы через `Object.is` без двойного эмита. |
| Security | A | Нет опасных операций. |
| Accessibility & ARIA | N/A | Обработка событий без DOM. |
| SSR & Isomorphism | A | Нет обращений к браузерным глобалам. |
| Memory Safety | A | `stopWatch()` / `registerWatch()` корректно управляют наблюдателями. |
| Bugs & Edge Cases | A | Повторный эмит `update:*` на одном изменении устраён. |
| Unit Tests | A | `InputPhoneEvent.test.ts` проверяет отсутствие дублей при синхронном `emitModel()` + flush наблюдателей. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhoneEvent.ts:25-40, 82-126, 149-170` | `P2` (исправлено по запросу разработчика)** — введены `hasEmittedValue`/`E164`/`Digits` и `lastEmittedValue`/`E164`/`Digits`; наблюдатели пропускают дублирующие `Object.is(lastEmitted*, newValue)`, а `emitModel()` обновляет кэш и проверяет `if (this.modelE164)` / `if (this.modelDigits)`.
- **Проверка:** ESLint (`0`), `vue-tsc --noEmit` (`0`), `vitest` (`66/66`, `573/573`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`[RESOLVED 2026-12-23]` `P2` — Двойной эмит моделей на каждое изменение.**
- **`P3` — Порядок параметров конструктора (`InputPhoneEvent.ts:39-49`):** `data` стоит перед `validation`, а `form`/`modelE164`/`modelDigits` после `emits` (обусловлено совместимостью с `super(...)` — менять нельзя без breaking change).
- **`P3` — Связь с крашем `event = undefined`:** `FieldEventInclude.onValue()` (вызываемый из `InputPhoneCountry.onCountry` и `InputPhonePaste.applyFullPaste`) не передаёт DOM-событие в `onAndChange()`. Зафиксировано в [code_review_InputPhoneCountry.md](./code_review_InputPhoneCountry.md) и [code_review_InputPhonePaste.md](./code_review_InputPhonePaste.md).
