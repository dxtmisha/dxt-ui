# Код-ревью: `DatePickerDesign.tsx`

## 1. Резюме и оценка качества

- **Файл**: `packages/constructor/src/constructors/DatePicker/DatePickerDesign.tsx`
- **Итоговая оценка**: **A (88 → 100 / 100)**
- **Статус**: Fast Track (0 `P0`, 1 неповеденческий `P1`-баг исправлен на месте)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чистое разделение `renderHeader`, `renderBody`, `renderCalendarView`, `renderInputView`, `renderFooter`. |
| Dependencies & Usages | A | Интеграция `Bars`, `Actions`, `CalendarSelect`, `CalendarMultiple`, `MotionAxis`, `Input`, `Button`. |
| Modernity vs Legacy | A | Безопасные VNode-сегменты и fallback на нативные `input`/`button`. |
| Component / Class / Hook Design | A | Системные метки `// :classes [!]` не нарушены. |
| Security | A | Нет `v-html`/`innerHTML`. |
| Accessibility & ARIA | A | `aria-label`, `aria-pressed` на кнопке переключения режима. |
| SSR & Isomorphism | A | Проверено SSR-тестом. |
| Memory Safety | A | Нет утечек. |
| Bugs & Edge Cases | A | Устранено двойное срабатывание `onCalendarSelect` при клике по дню в реальных `CalendarSelect`/`CalendarMultiple`. |
| Unit Tests | A | `DatePickerDesign.test.ts`, `DatePicker.test.ts` проходят. |
| Project Rules | A | Двуязычный TSDoc, без `any`. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **`DatePickerDesign.tsx:171-174`** (`P1`, неповеденческий баг — двойной emit): При выборе дня в реальном `Calendar` одновременно генерируются `update:modelValue` и `select`. Ранее оба события вызывали `state.onCalendarSelect`, что приводило к дублированию `select`/`input` и двойному `confirm` при `autoConfirm`. Исправлено: `onUpdate:modelValue` только синхронизирует `state.draftValue.value`, а `onSelect` вызывает `state.onCalendarSelect`.

```diff
-      'onUpdate:modelValue': (value: CalendarValue) => state.onCalendarSelect({ value }, value),
+      'onUpdate:modelValue': (value: CalendarValue) => {
+        state.draftValue.value = value
+      },
       'onSelect': (event: CalendarDayEvent, value: CalendarValue) => state.onCalendarSelect(event, value)
```

## 3. Детальные замечания (`P0`–`P3`)

Замечаний нет.
