# Код-ревью: `CalendarBoardViewsDesign.tsx`

## 1. Итоговая оценка и сводка (Executive Summary & Quality Score)

- **Файл**: [CalendarBoardViewsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardViews/CalendarBoardViewsDesign.tsx)
- **Оценка качества**: **88 / 100 (B) → 99 / 100 (A)** после применения исправления `P1`/`P2` на месте.
- **Статус**: **Fast Track** (0 нерешённых `P0`, 0 нерешённых `P1`).

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Наследует `DesignConstructorAbstract`, делегирует логику в `CalendarBoardViews`, рендерит встроенный `SegmentControl` через отдельный метод `renderSegmentControl`. |
| Dependencies & Usages | A | Корректная интеграция с `D1CalendarBoardViews.vue` и `CalendarBoardDesign.tsx`. |
| Modernity vs Legacy | A | Используется `mergeProps`, корректный `ref: this.element`, никаких устаревших `toBind`/`getRef`. |
| Component / Class / Hook Design | A | `initExpose` экспортирует `getValue`, `setValue`, `getViews`; `initRender` возвращает `[]` при скрытии (`!this.item.isVisible()`). |
| Security | A | Отсутствуют `v-html` и небезопасные атрибуты. |
| Accessibility & ARIA | A | Исправлен приоритет `mergeProps`: пользовательские `aria-label`/`aria-labelledby`/`role` больше не перезаписываются дефолтными значениями `this.item.aria`. |
| SSR & Isomorphism | A | Проверено в `CalendarBoardViews.ssr.test.ts` (видимый и скрытый режимы). |
| Memory Safety | A | Нет подписок/таймеров на уровне Design. |
| Bugs & Edge Cases | A | Копирование `[...this.item.options.value]` защищает computed-массив от мутаций внутри `SegmentControl`. |
| Unit Tests | A | Покрыто интеграционными тестами `CalendarBoardViews.test.ts` и SSR-тестами `CalendarBoardViews.ssr.test.ts`. |
| Project Rules | A | Системные метки `// :classes [!]` не нарушены, все ARIA инкапсулированы в `CalendarBoardViews.ts`. |

---

## 2. Применённые исправления (`P1` без изменения контракта и `P2`)

### 2.1. `P1` — Порядок аргументов `mergeProps` для пользовательских ARIA-атрибутов
- **Файл**: [CalendarBoardViewsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardViews/CalendarBoardViewsDesign.tsx#L140-L152)
- **Категория**: Accessibility & ARIA / Component Design
- **Причина**: При вызове `mergeProps(this.getAttrs(), this.item.aria, ...)` дефолтные `role` и `aria-label` из `this.item.aria` шли вторым аргументом и перезаписывали пользовательские атрибуты (например, `<D1CalendarBoardViews aria-label="Режим календаря" />`). Перестановка `this.item.aria` перед `this.getAttrs()` позволяет потребителю переопределять доступные имена, сохраняя объединение `class`/`style`.
- **Изменение**:
```diff
     return h(
       'div',
       mergeProps(
-        this.getAttrs(),
         this.item.aria,
+        this.getAttrs(),
         {
           ref: this.element,
           class: this.classes?.value.main,
           style: this.styles?.value
         }
       ),
       this.renderSegmentControl()
     )
```
- **Проверка**: `CalendarBoardViews.test.ts` (проверка переопределения `aria-label="Custom View Switcher"`).

---

## 3. Подробные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` не выявлено.
