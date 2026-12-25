# Code review: TableItemInclude.ts

## 1. Executive Summary & Quality Score

**Регрессия: A, 96/100.** [TableItemInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableItem/TableItemInclude.ts): выбор слота или значения, слияние атрибутов колонки и строки, `*none`.

| Категория | Оценка |
|---|---|
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | B |
| Unit Tests | A |
| Project Rules | A |

## 2. Applied Immediate Fixes

No automated fixes required (code is originally clean).

## 3. Detailed Findings

### P3. Булево значение ячейки выводится пустым (строки 84–101)

`renderDefault` передаёт значение в `label` как есть. Для `{ active: true }` получается `label: true`: тип `label` допускает только строку и число, а Vue рендерит булев дочерний узел комментарием. Подтверждено рендером в jsdom: `true` даёт пустой `span`, `false` пустую `td`. Обход: слот колонки или форматирование данных.

### P3. Значение-объект без полей (`Date`, `Map`) выводится пустым (`getCellAttrs`)

`isObjectNotArray(new Date())` возвращает `true` (проверено), поэтому `Date` считается набором атрибутов ячейки: своих полей у него нет, а запасная метка `label` не подставляется. Вход `{ created: new Date() }` → пустая ячейка (вывод по коду и проверке предиката). Обход: форматировать дату или использовать слот колонки. Не исправлено: меняет правило разбора значения.

