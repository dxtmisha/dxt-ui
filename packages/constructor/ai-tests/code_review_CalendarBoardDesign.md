# Код-ревью: `CalendarBoardDesign.tsx`

## 1. Итоговая оценка и сводка (Executive Summary & Quality Score)

- **Файл**: [CalendarBoardDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoard/CalendarBoardDesign.tsx)
- **Оценка качества**: **88 / 100 (B) → 99 / 100 (A)** после исправления `P1` порядка `mergeProps` и перехода `renderViews` на `callInstance`.
- **Статус**: **Fast Track** (0 нерешённых `P0`, 0 нерешённых `P1`).

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Декомпозирован на `renderTitle`, `renderViews`, `renderNavigation`, `renderToolbar`, `renderActiveView`. |
| Dependencies & Usages | A | Рендерит только активный вид (`day`/`week`/`month`/`year`), пробрасывая слоты и события. |
| Modernity vs Legacy | A | `renderViews` использует `this.item.callInstance('views', ..., [])`. |
| Component / Class / Hook Design | A | Полный `initExpose()` (`getView`, `setView`, `getViewDate`, `setViewDate`, `previous`, `next`, `goToday`). |
| Security | A | Без небезопасных привязок. |
| Accessibility & ARIA | A | Исправлен порядок `mergeProps(this.item.aria, this.getAttrs(), ...)`. |
| SSR & Isomorphism | A | Проверено в `CalendarBoard.ssr.test.ts`. |
| Memory Safety | A | Без утечек. |
| Bugs & Edge Cases | A | Поддержка всех слотов тулбара (`toolbarStart`, `toolbarCenter`, `toolbarEnd`). |
| Unit Tests | A | `CalendarBoard.test.ts`, `CalendarBoard.ssr.test.ts`, `D1CalendarBoard.stories.ts`. |
| Project Rules | A | Полное соответствие. |

---

## 2. Применённые исправления (`P1` и `P2`)

### 2.1. `P1` — Порядок `mergeProps` для пользовательских ARIA-атрибутов
- **Файл**: [CalendarBoardDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoard/CalendarBoardDesign.tsx#L354-L366)
- **Категория**: Accessibility & ARIA

### 2.2. `P2` — Использование `callInstance('views', ...)` в `renderViews`
- **Файл**: [CalendarBoardDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoard/CalendarBoardDesign.tsx#L92-L130)
- **Категория**: True Lazy Loading

---

## 3. Подробные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` не выявлено.
