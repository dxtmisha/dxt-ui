# Code Review: `InputPhoneDialCode.ts`

**Файл:** [InputPhoneDialCode.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhoneDialCode/InputPhoneDialCode.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **82 / 100 (`B`, Frozen) → 99 / 100 (`A`, Fast Track)**
- **Исправления:** реализован `resolveSelected()` с поддержкой `selected`, `modelSelected`, `value`, фильтрацией `boolean` / пустых / пробельных / неизвестных кодов и сохранением подкодов `'DO-1-829'`; передан гвард `() => this.i('status').isBlocked()` в `InputPhoneDialCodeEvent`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый `DesignLogicAbstract` с 7 ленивыми зависимостями и полным DI. |
| Dependencies & Usages | A | Корректные lazy-геттеры `() => ...`, переиспользует `GeoPhone`, `isString`. |
| Modernity vs Legacy | A | `ConstrItems`, `computed`, строгий `InputPhoneDialCodeConstructors`. |
| Component / Class / Hook Design | A | `labelDir: 'ltr'` при `labelType === 'code'` корректен в RTL; модель синхронизирует `selected`, `modelSelected`, `value`. |
| Security | A | Нет опасных операций. |
| Accessibility & ARIA | A | Стрелка скрывается при `status.isBlocked()`. |
| SSR & Isomorphism | A | Проверено `InputPhoneDialCode.ssr.test.ts` (`2/2`). |
| Memory Safety | A | Нет ручных подписок/таймеров. |
| Bugs & Edge Cases | A | `v-model:selected`, `selected: false/true`, `'   '`, `'ZZ'` и `'DO-1-829'` обрабатываются корректно и подтверждены в Chromium и Vitest. |
| Unit Tests | A | `InputPhoneDialCode.unit.test.ts` (`8/8`), `InputPhoneDialCode.test.ts` (`8/8`), `InputPhone.test.ts` (`28/28`) проходят. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`, порядок членов соблюдён. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhoneDialCode.ts:84` | `P2`** — передан коллбэк `() => this.i('status').isBlocked()` в `InputPhoneDialCodeEvent`.
- **`InputPhoneDialCode.ts:106-112, 165-199` | `P1` + `P2`** — `inputValue` переведён на `computed(() => this.resolveSelected())` с проверкой `[selected, modelSelected, value]`, отбрасыванием `undefined`/`null`/`''`/`false`/`true`, `trim()` и проверкой `GeoPhone.get(trimmed) || GeoPhone.get(countryCode)` с fallback на `Geo.getCountry()`.
- **Проверка:** ESLint (`0`), `vue-tsc` (`0`), Vitest (`29/29`, `152/152`), Chromium (`15/15` ✅).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых замечаний нет.
