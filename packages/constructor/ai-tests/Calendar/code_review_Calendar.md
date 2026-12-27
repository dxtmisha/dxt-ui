# Код-ревью: `Calendar.ts`

## 1. Резюме и оценка качества

- **Файл**: `packages/constructor/src/constructors/Calendar/Calendar.ts`
- **Итоговая оценка**: **A (98 → 100 / 100)**
- **Статус**: Fast Track (0 `P0`, 0 `P1`, 0 `P2`, 0 открытых `P3`)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Образцовый оркестратор с полной ленивой DI-инициализацией всех 12 зависимостей. |
| Dependencies & Usages | A | Делегирует рендер и бизнес-логику специализированным классам. |
| Modernity vs Legacy | A | Общий `focusedDateState` позволяет не создавать `CalendarControl` до первого клавиатурного события. |
| Component / Class / Hook Design | A | Чёткие `get aria`, `get binds`, `getItemBinds`. |
| Security | A | Нет небезопасных операций. |
| Accessibility & ARIA | A | `role="grid"`, локализованный `aria-label`, `aria-multiselectable` для `range`, `aria-readonly`. |
| SSR & Isomorphism | A | Проверено `Calendar.ssr.test.ts`. |
| Memory Safety | A | Управляется жизненным циклом `DesignLogicAbstract`. |
| Bugs & Edge Cases | A | Передаёт `edgeStart` и `edgeEnd` (учитывая `showOutsideDays === false`). |
| Unit Tests | A | `Calendar.unit.test.ts`, `Calendar.test.ts`, `Calendar.ssr.test.ts` проходят. |
| Project Rules | A | Двуязычный TSDoc, без `any`. |

## 2. Применённые исправления

- **`P3` · `Calendar.ts:399-405` + `CalendarControl.ts:24-45`**: дублирующаяся проверка вынесена в статический метод `CalendarControl.resolveFocusedDate(isDisabled, candidate, grid)`. Оба класса делегируют ему без нарушения ленивой инициализации `CalendarControl`.

## 3. Детальные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет. (Проверено: Vitest 57/57, 82/82; ESLint 0 ошибок; `packages/constructor` и `packages/d1` build exit 0; Storybook `D1Calendar` 8/8.)
