# Код-ревью: `TooltipPosition.ts`

- **Файл**: [TooltipPosition.ts](../../src/constructors/Tooltip/TooltipPosition.ts)

## 1. Итог и оценка качества

- **Оценка**: **`A (100/100)`**
- **Вердикт**: Центрирование, прижатие к краям (`shift`) и переворот сверху/снизу проверены в браузерах.

| Категория | Оценка |
| --- | :---: |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | N/A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Применённые исправления

Добавлены `isControlInside()`, `isOwnElement()`, `restoreFocus()` (возврат фокуса на кнопку, если закрывается подсказка с фокусом внутри).

## 3. Замечания

Открытых замечаний нет.
