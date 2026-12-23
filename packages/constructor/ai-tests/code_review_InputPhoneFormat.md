# Code Review: `InputPhoneFormat.ts`

**Файл:** [InputPhoneFormat.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone/InputPhoneFormat.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **90 / 100 (`A`) → 98 / 100 (`A`)** *(2026-12-23: делегирует форматирование в `InputPhoneData.getDetail()`, дублирование и расхождения устранены)*
- **Правки по запросу:** удалён `formatByCountry()` и прямой импорт `GeoPhone`; `item` возвращает `this.data().getDetail(currentValue).format`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Единый источник правды: делегирует в `InputPhoneData.getDetail()`. |
| Dependencies & Usages | A | Не дублирует `GeoPhone`; параметр конструктора `country` сохранён для совместимости сигнатуры. |
| Modernity vs Legacy | A | Чистый `computed<string>`. |
| Component / Class / Hook Design | A | Порядок членов соблюдён. |
| Security | A | Нет опасных операций. |
| Accessibility & ARIA | N/A | Форматирование строки без DOM. |
| SSR & Isomorphism | A | Полностью SSR-безопасен. |
| Memory Safety | A | Нет подписок/таймеров. |
| Bugs & Edge Cases | A | Полное совпадение с `InputPhoneData` для `RU` `countryBlock` `7900123456` и пробелов `'   '`. |
| Unit Tests | A | `InputPhoneFormat.test.ts` переписан с реальными `InputPhoneData` + `InputPhoneCountry`. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhoneFormat.ts:1-42` | `P2` (исправлено по запросу разработчика)** — удалён метод `formatByCountry()` и импорт `GeoPhone`; `item` делегирует в `this.data().getDetail(currentValue).format`.
- **Проверка:** ESLint (`0`), `vue-tsc --noEmit` (`0`), `vitest` (`66/66`, `573/573`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`[RESOLVED 2026-12-23]` `P2` — Дублирование и расхождение логики `countryBlock` с `InputPhoneData.getPhoneInfo()`.**
- **`[RESOLVED 2026-12-23]` `P2` — Пробельная строка `'   '` возвращается без обрезки.**
