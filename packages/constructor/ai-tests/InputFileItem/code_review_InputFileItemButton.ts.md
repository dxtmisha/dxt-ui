# Code Review: `InputFileItemButton.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`86 -> 97 / 100`)
- **Файл**: `packages/constructor/src/constructors/InputFileItem/InputFileItemButton.ts`
- **Статус**: P2-замечания по ленивым фабрикам зависимостей, `Readonly<Props>` и сигнатуре `onClick` исправлены; `InputFileItemButton.test.ts` (8/8) зелёный.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 9.5/10 | Зависимости переведены на чистые фабрики `() => SubClass`. |
| Dependencies & Usages | 10/10 | Использует `AriaStaticInclude`, только `import type` для хелперов. |
| Modernity vs Legacy | 10/10 | Чистый TypeScript без `any`. |
| Component / Class / Hook Design | 10/10 | Общая логика вынесена в `protected getButton`. |
| Security | 10/10 | Безопасная сборка пропов. |
| Accessibility & ARIA | 9.5/10 | Передаёт `aria-label`, `aria-disabled`, `aria-readonly`, `title`. |
| SSR & Isomorphism | 10/10 | Без обращения к DOM. |
| Memory Safety | 10/10 | Без побочных эффектов. |
| Bugs & Edge Cases | 9.5/10 | Корректно различает `confirmDelete === false` и `true`. |
| Unit Tests | 9.5/10 | Покрыты `crop`, `delete`, `retry`, `disabled`, `readonly` + `testWarnings`. |
| Project Rules | 9.5/10 | `Readonly<InputFileItemPropsBasic>`, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

1. **`InputFileItemButton.ts` (`P2`, Architecture / Project Rules)**
   - **Причина**: Конструктор принимал готовые экземпляры `event` и `text` вместо ленивых фабрик `() => ...`, `props` не был обёрнут в `Readonly<>`, а `onClick` в `getButton` был сужен до `MouseEvent` при том, что `InputFileItemEvent` принимает `Event`.
   - **Исправление**:
     ```diff
     -    protected readonly props: InputFileItemPropsBasic,
     -    protected readonly event: InputFileItemEvent,
     -    protected readonly text: TextInclude
     +    protected readonly props: Readonly<InputFileItemPropsBasic>,
     +    protected readonly event: () => InputFileItemEvent,
     +    protected readonly text: () => TextInclude
     ```
     В геттерах вызовы заменены на `this.event()` и `this.text()`; `onClick` расширен до `(event?: Event) => void`.
   - **Проверка**: `InputFileItemButton.test.ts` (8/8) прошёл с 0 предупреждений.

## 3. Detailed Findings & Bugs

- **✅ P2 — `InputFileItemButton.ts`**: Прямые экземпляры в конструкторе вместо фабрик `() => ...`, отсутствие `Readonly<>`, суженный тип `MouseEvent` у `onClick`. Исправлено.
- **ℹ️ P3 — `InputFileItemButton.ts`**: Одновременное задание `title` и `aria-label` избыточно для скринридеров, но безопасно для отображения подсказки на icon-only кнопках.
