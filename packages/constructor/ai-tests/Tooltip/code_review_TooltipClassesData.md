# Код-ревью: `TooltipClassesData.ts`

- **Файл**: [TooltipClassesData.ts](../../src/constructors/Tooltip/TooltipClassesData.ts)

## 1. Итог и оценка качества

- **Оценка**: **регресс: `B (85/100)` → `A (100/100)`**
- **Вердикт**: ID детерминированы, поиск управляющего элемента защищён `isDomRuntime()`.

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

Регресс (`P1`, часть исправления ловушки клавиатуры, `TooltipClassesData.ts:123` и `:149`): `findFocusableControl(last)` умеет брать последний элемент в порядке `Tab` и пропускает отключённые, скрытые, `inert` и `tabindex="-1"` элементы внутри элемента управления.

Ранее в этой задаче добавлен сам `findFocusableControl()`: фокусируемый элемент управления, в том числе внутри обёртки.

## 3. Замечания

Открытых замечаний нет.
