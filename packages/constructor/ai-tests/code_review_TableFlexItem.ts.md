# Code Review: `TableFlexItem.ts`

## 1. Executive Summary & Quality Score

- **Файл:** [TableFlexItem.ts](../src/constructors/TableFlexItem/TableFlexItem.ts)
- **Оценка:** **98 (`A`)**
- **Сводный отчёт:** [code_review_TableFlexItem.md](./code_review_TableFlexItem.md)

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
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Applied Immediate Fixes

No automated fixes required (code is originally clean).

Добавлен тест: `value` выводится как `data-value`, `keyItem` задаёт `key`, пустые значения не добавляют атрибутов ([TableFlexItem.unit.test.ts](../src/constructors/TableFlexItem/__tests__/TableFlexItem.unit.test.ts)).

## 3. Detailed Findings & Bugs

### P3

- При ручном `tag="th"` унаследованный `isAriaSelected()` добавит `aria-selected` к `role="cell"`, где он не поддерживается. Таблицы сами такого не делают: ячейки-заголовки рендерит `TableFlexHeaderItem`.
