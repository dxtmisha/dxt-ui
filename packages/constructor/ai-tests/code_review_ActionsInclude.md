# Код-ревью файла: `ActionsInclude.ts`

- **Файл:** [ActionsInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Actions/ActionsInclude.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-25
- **Статус:** **PASS (`A — 97/100`, Fast Track)**

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **A — 97 / 100** (`0` `P0`, `0` `P1`, `0` `P2`, `1` `P3`)

`ActionsInclude` чисто реализует контракт `ComponentIncludeAbstract`: сохраняет `ComponentIncludeProps`/`ComponentIncludeExtra`, корректно проверяет наличие действий в `static is()`, `static isSecondary()` (с приоритетом явного `actionsSecondary` над `actionsAttrs.listSecondary`) и `get is()`, использует `mergeProps` и пробрасывает `onClick` / `onClickTo` в `actions` / `actionsLite` / `actionsTo`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое наследование `ComponentIncludeAbstract` |
| Dependencies & Usages | A | Корректные `import type`, переиспользуется в `ActionSheet`, `Alert`, `Modal`, `Placeholder`, `SnackbarItem` |
| Modernity vs Legacy | A | `mergeProps`, опциональные спред-ключи при `!== undefined` |
| Component / Class / Hook Design | A | Статические предикаты `is()` / `isSecondary()` и геттер `get is()` согласованы без дублирования |
| Security | A | Без небезопасных операций |
| Accessibility & ARIA | N/A | Конфигурационный прокси-класс |
| SSR & Isomorphism | A | Без браузерных глобалов |
| Memory Safety | A | Нет подписок, таймеров и слушателей |
| Bugs & Edge Cases | A | Защита от перезаписи `list`/`listSecondary` значением `undefined`; корректная обработка `actionsSecondary: []` поверх `actionsAttrs.listSecondary` |
| Unit Tests | A | `ActionsInclude.test.ts` — `14/14` passed |
| Project Rules | A | Двуязычный JSDoc, `eslint`/`tsc`/`vue-tsc` — `0` ошибок |

---

## 2. Применённые автоматические исправления

Автоматические исправления не потребовались (код изначально чист).

---

## 3. Подробные замечания и баги (`P0`–`P3`)

### `P3` — Зависимость от `basicTypes.ts:36-38` (`ConstrBind<Actions['list']>`)
- Контракт `ActionsPropsInclude` (объявлен в [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Actions/basicTypes.ts#L36-L38)) оборачивает тип массива `Actions['list']` в `ConstrBind<...>`. Подробности зафиксированы в сводном отчёте [code_review_Actions.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Actions.md).

## Дополнение 2027-01-02: скелетон кнопок

- Добавлен `ActionsInclude.getSkeletonProps`: помечает `isSkeleton` элементы обоих списков, не меняя общие `buttonAttrs` / `buttonSecondaryAttrs`, чтобы не затирать значения по умолчанию дизайн-компонента. Используют `Hero` и `Result`.
- Затем на тот же способ переведены `Alert` и `ProductCard`, скелетон добавлен в `CardMedia`, `DatePicker`, `InputImage`. `toSkeletonList` стал публичным: им помечаются кнопки, которые конструктор собирает сам.
- Проверка: два новых теста `Static getSkeletonProps()`, тесты `Actions`, `Hero`, `Result` проходят.

