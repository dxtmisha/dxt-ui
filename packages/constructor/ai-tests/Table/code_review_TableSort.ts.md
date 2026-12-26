# Code Review: `TableSort.ts`

- **Файл:** [TableSort.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableSort.ts)
- **Сущность:** `Table` (контроллер реактивной сортировки и `provide()` для ячеек заголовка)

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A (`96 → 100 / 100`)**.
- **Сводка проверок:** Vitest (`TableSort.test.ts`): **`4/4` теста пройдено, `0` предупреждений/ошибок** ✅; полный прогон `src/constructors/Table*` (`Table` + `TableFlex`): **`40` файлов, `280` тестов пройдено, `0` предупреждений/ошибок** ✅; контролируемый цикл обратной связи `@sort` пройден в `Table.test.ts` (`9/9`) ✅.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Наследует `SortInclude`, корректно инкапсулирует `isUserOverride` и `provide('sortColumn' / 'sortDir')`. |
| Dependencies & Usages | A (100) | Параметр по умолчанию сужен до `T = unknown` (согласован с `SortInclude<T = unknown>`); все `Table` и `TableFlex` тесты (`40/40` файлов, `280/280` тестов) проходят. |
| Modernity vs Legacy | A (100) | `computed`, `ref`, `watch`, `getCurrentInstance`, `provide`. |
| Component / Class / Hook Design | A (100) | Строгий порядок: публичные поля → защищённые поля → `constructor` → `onSort`. |
| Security | A (100) | Нет небезопасных операций. |
| Accessibility & ARIA | A (100) | `sortDir` возвращает `undefined` при `!isSort()`, что корректно снимает `aria-sort` в `TableHeaderItem`. |
| SSR & Isomorphism | A (100) | `provide()` выполняется под защитой `getCurrentInstance()`; нет обращений к DOM. |
| Memory Safety | A (100) | `watch` создаётся внутри `effectScope` компонента и автоматически освобождается при размонтировании. |
| Bugs & Edge Cases | A (98) | Корректный 3-кликовый сброс (`asc -> desc -> none`), повторная синхронизация при смене `props.sort`/`props.sortDir` и контролируемый feedback loop. |
| Unit Tests | A (100) | `TableSort.test.ts` (`4/4`) и новый тест контролируемого цикла `@sort` в `Table.test.ts` (`9/9`). |
| Project Rules | A (100) | Двуязычный TSDoc, ноль сокращений, ноль `any` (`T = unknown`). |

## 2. Applied Immediate Fixes

1. **`TableSort.ts:18` — `P2` (Typing / Strict TS):** Параметр по умолчанию `T = any` сужен до `T = unknown` (в соответствии с родителем `SortInclude<T = unknown>`). Проверено прогоном `src/constructors/Table` (включая `TableFlex`): `40` файлов, `280` тестов пройдено (`0` ошибок).
2. В [Table.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/__tests__/Table.test.ts) добавлен интеграционный тест контролируемого цикла обратной связи `@sort` (`asc -> desc -> none`, родитель передаёт `item.column`/`item.dir` обратно в пропсы).

## 3. Detailed Findings & Bugs

1. ✅ **`P2` (`TableSort.ts:18`)** — `TableSort<T = unknown>` приведён к контракту `SortInclude<T = unknown>` без `any`.
2. **`P3` (Edge case — `TableSort.ts:43-44`):** При ручном вызове `onSort({ column: 'name', dir: undefined })` при уже заданном `props.sortDir = 'desc'`, `SortInclude.getDefaultDir()` унаследует `props.sortDir`. В реальном UI `TableHeaderItemSort` всегда передаёт явный `dir` либо `{ column: undefined, dir: undefined }`.
