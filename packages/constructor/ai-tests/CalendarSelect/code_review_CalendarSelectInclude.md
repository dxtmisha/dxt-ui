# Код-ревью: `CalendarSelectInclude.ts`

## 1. Резюме и оценка качества

- **Файл**: `packages/constructor/src/constructors/CalendarSelect/CalendarSelectInclude.ts`
- **Итоговая оценка**: **A (96 → 100 / 100)**
- **Статус**: Fast Track (0 `P0`, 0 `P1`, 1 `P2` исправлено)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Стандартный `ComponentIncludeAbstract` с проксированием expose-методов. |
| Dependencies & Usages | A | Использует `mergeProps` из `vue`. |
| Modernity vs Legacy | A | Явные `override`, строгие типы. |
| Component / Class / Hook Design | A | Сохраняет пользовательские обработчики событий из `calendarSelectAttrs`. |
| Security | A | Нет рисков. |
| Accessibility & ARIA | N/A | Адаптер подключения. |
| SSR & Isomorphism | A | SSR-безопасен. |
| Memory Safety | A | Нет утечек. |
| Bugs & Edge Cases | A | Исправлено перезаписывание обработчиков событий через spread. |
| Unit Tests | A | `CalendarSelectInclude.test.ts` проверяет адаптер. |
| Project Rules | A | Двуязычный TSDoc, без `any`. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **`CalendarSelectInclude.ts:144-150`** (`P2`, event listener preservation): Заменён `{ ...binds, onSelect: ... }` на `mergeProps(binds, { onSelect: ... })`, чтобы не затирать обработчики, переданные вызывающей стороной через `calendarSelectAttrs`.

```diff
-    return {
-      ...binds,
+    return mergeProps(binds, {
       onSelect: this.onSelect,
       onInput: this.onInput,
       onChange: this.onChange,
       onViewChange: this.onViewChange
-    }
+    }) as Partial<ConstrBind<PropsExtra>>
```

## 3. Детальные замечания (`P0`–`P3`)

Замечаний нет.
