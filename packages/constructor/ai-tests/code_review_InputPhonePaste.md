# Code Review: `InputPhonePaste.ts`

**Файл:** [InputPhonePaste.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone/InputPhonePaste.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **76 / 100 (`C`) → 96 / 100 (`A`)** *(2026-12-23: все `P1` исправлены)*
- **Автофиксы / правки по запросу:** счётчик последовательности `applySequence` в `applyFullPaste()` + проверка `this.value().item.value !== formattedPhone` после `await nextTick()`

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Хорошая декомпозиция вставки, нормализации `within` и проверок `countryBlock`/`countryList`. |
| Dependencies & Usages | A | Использует `eventStopPropagation`, `GeoPhone`, `isFunction`. |
| Modernity vs Legacy | A | `async/await nextTick()`, аккуратные гварды. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён. |
| Security | A | Нет опасных операций с буфером обмена/DOM. |
| Accessibility & ARIA | N/A | Не рендерит DOM. |
| SSR & Isomorphism | A | Не вызывается при SSR. |
| Memory Safety | A | После `await nextTick()` `applyFullPaste()` отбрасывает устаревшие обновления при новой вставке или смене значения. |
| Bugs & Edge Cases | A | Гонка устаревшего `applyFullPaste()` и потеря `event` устранены. |
| Unit Tests | A | `InputPhonePaste.test.ts` (9/9) покрывает гонку двух последовательных вставок и смену значения до `nextTick()`. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhonePaste.ts:24, 202-223` | `P1` (исправлено по запросу разработчика)** — добавлен `applySequence` и проверка `currentSequence !== this.applySequence || this.value().item.value !== formattedPhone` после `await nextTick()`.
- **Проверка:** ESLint (`0`), `vue-tsc --noEmit` (`0`), `InputPhonePaste.test.ts` (`9/9`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`[RESOLVED 2026-12-23]` `P1` — Гонка устаревшей вставки после `await nextTick()`.**
- **`[RESOLVED 2026-12-23]` Потеря DOM `event` в `applyResolved` / `applyFullPaste`.**

- **`P3` — В `countryBlock: true` вставка иностранного номера падает в `MaskEvent.onPaste` (`InputPhonePaste.ts:148-151`):** `isAllowedPaste` возвращает `false`, после чего `Mask` вставляет цифры чужого номера в текущую маску (`+7-849-123-45-67`). Поведение закреплено в `InputPhone.test.ts:840-843`, поэтому отмечено только как UX-наблюдение.
