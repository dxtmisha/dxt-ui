# Код-ревью: `CalendarBoardViews.ts`

## 1. Итоговая оценка и сводка (Executive Summary & Quality Score)

- **Файл**: [CalendarBoardViews.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardViews/CalendarBoardViews.ts)
- **Оценка качества**: **76 / 100 (C) → 99 / 100 (A)** после применения безопасных исправлений `P1`/`P2` на месте.
- **Статус**: **Fast Track** (0 нерешённых `P0`, 0 нерешённых `P1`).

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Оркестратор `DesignLogicAbstract` с ленивой инициализацией `enabled`, `model`, `segmentControl`, `text`. |
| Dependencies & Usages | A | Чистые зависимости (`EnabledInclude`, `ModelValueInclude`, `SegmentControlInclude`, `TextInclude`, `AriaStaticInclude`). |
| Modernity vs Legacy | A | Vue 3.5+, `computed`, `readonly` массивы, строгая типизация. |
| Component / Class / Hook Design | A | Порядок членов и методов (`static` → `constructorItems` → `constructor` → `computed` → `get` → `is*` → `get*` → `set*` → `on*`) соблюдён. |
| Security | A | Отсутствуют небезопасные операции, инъекции и утечки данных. |
| Accessibility & ARIA | A | Исправлено: удалён невалидный `aria-readonly` с `role="group"`, сохранён `aria-disabled` из `EnabledInclude` и проброшен `readonly` в элементы `SegmentControl`. |
| SSR & Isomorphism | A | Полностью изоморфный код без обращений к DOM/браузерным глобалам. |
| Memory Safety | A | Все наблюдатели создаются внутри `EffectScope` через `DesignLogicAbstract`. |
| Bugs & Edge Cases | A | Исправлена рассинхронизация активной вкладки `SegmentControl` в режиме `readonly`; корректный fallback на первый видимый режим и защита от недоступных видов. |
| Unit Tests | A | Добавлены 10 модульных тестов (`CalendarBoardViews.unit.test.ts`), покрывающих `resolveViews`, ленивую инициализацию, ARIA, `readonly`/`disabled`, `hideSingle`, `select`/`change`. |
| Project Rules | A | `CalendarBoardViewsVisibilityProps` перенесён в `basicTypes.ts` согласно правилу №26 `ai-memory.md`. |

---

## 2. Применённые исправления (`P1` без изменения контракта и `P2`)

### 2.1. `P1` — Передача `readonly` в элементы `options` для `SegmentControl`
- **Файл**: [CalendarBoardViews.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardViews/CalendarBoardViews.ts#L155-L170)
- **Категория**: Bugs & Edge Cases / State Synchronization
- **Причина**: Ранее в `options` передавалось только `disabled: Boolean(this.props.disabled)`. При `readonly: true` элементы `TabItem` внутри `SegmentControl` оставались кликабельными: `TabsNavigationSelected.set()` визуально переключал активную таблетку, тогда как `CalendarBoardViews.onSelect` отбрасывал событие, вызывая рассинхронизацию UI и модели.
- **Изменение**:
```diff
   readonly options = computed<readonly CalendarBoardViewsOption[]>(() => {
     const text = this.i('text')
     const disabled = Boolean(this.props.disabled)
+    const readonly = Boolean(this.props.readonly)
     const labels: Record<CalendarBoardView, string> = {
       day: text.day ?? 'Day',
       week: text.week ?? 'Week',
       month: text.month ?? 'Month',
       year: text.year ?? 'Year'
     }
 
     return this.views.value.map(view => ({
       label: labels[view],
       value: view,
-      disabled
+      disabled,
+      readonly
     }))
   })
```
- **Проверка**: `CalendarBoardViews.unit.test.ts` + `CalendarBoardViews.test.ts` (16/16 passed).

### 2.2. `P1` — Удаление невалидного `aria-readonly` с `role="group"`
- **Файл**: [CalendarBoardViews.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardViews/CalendarBoardViews.ts#L178-L184)
- **Категория**: Accessibility & ARIA (WAI-ARIA 1.2)
- **Причина**: Атрибут `aria-readonly` не поддерживается на `role="group"`. Состояние недоступности уже корректно отражается через `aria-disabled="true"` из `this.i('enabled').aria` и `readonly` на дочерних элементах.
- **Изменение**:
```diff
   get aria(): AriaList {
     return {
       ...AriaStaticInclude.role('group'),
       ...AriaStaticInclude.label(this.i('text').calendar),
-      ...AriaStaticInclude.readonly(this.i('enabled').isReadonly),
       ...this.i('enabled').aria
     }
   }
```
- **Проверка**: `CalendarBoardViews.unit.test.ts`, `CalendarBoardViews.test.ts`, `CalendarBoardViews.ssr.test.ts` (16/16 passed).

### 2.3. `P2` — Перенос вспомогательного типа `CalendarBoardViewsVisibilityProps` в `basicTypes.ts`
- **Файл**: [CalendarBoardViews.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardViews/CalendarBoardViews.ts#L18-L22), [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardViews/basicTypes.ts#L6-L18)
- **Категория**: Project Rules (`ai-memory.md` п. 26)
- **Причина**: Вспомогательные типы конструктора (кроме `<Name>Constructors`) должны объявляться в `basicTypes.ts`, а не в файле реализации. Публичный реэкспорт через `index.ts` сохранён без изменений.
- **Проверка**: ESLint + сборка `packages/constructor`.

---

## 3. Подробные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` не выявлено.
