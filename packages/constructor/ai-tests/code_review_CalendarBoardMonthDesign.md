# Код-ревью: `CalendarBoardMonthDesign.tsx`

## 1. Итоговая оценка и сводка (Executive Summary & Quality Score)

- **Файл**: [CalendarBoardMonthDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardMonth/CalendarBoardMonthDesign.tsx)
- **Оценка качества**: **86 / 100 (B) → 99 / 100 (A)** после исправления `P1` порядка `mergeProps` и `P2` константы `MAX_COMPACT_DOTS`.
- **Статус**: **Fast Track** (0 нерешённых `P0`, 0 нерешённых `P1`).

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Декомпозирован на `renderEventNode`, `renderDayCell`, `renderMoreCell`, `renderWeekRow`, `renderAgenda`. |
| Dependencies & Usages | A | Корректно использует `CalendarWeekdaysInclude`, `CalendarEventInclude`, `ButtonInclude`, `WindowInclude`. |
| Modernity vs Legacy | A | Мобильный режим `< sm` (компактные точки + панель `agenda`) работает через CSS Container Queries. |
| Component / Class / Hook Design | A | Магическое число `4` вынесено в `MAX_COMPACT_DOTS`. |
| Security | A | Без `v-html` и небезопасных атрибутов. |
| Accessibility & ARIA | A | Исправлен порядок `mergeProps(this.item.aria, this.getAttrs(), ...)`; `dotsAria` берётся из `CalendarBoardMonth.ts`. |
| SSR & Isomorphism | A | Проверено в `CalendarBoardMonth.ssr.test.ts`. |
| Memory Safety | A | Без утечек. |
| Bugs & Edge Cases | A | Корректное отображение пустого состояния `No events` в попапе и в мобильной панели agenda. |
| Unit Tests | A | `CalendarBoardMonth.test.ts`, `CalendarBoardMonth.ssr.test.ts`, `D1CalendarBoardMonth.stories.ts`. |
| Project Rules | A | Системные метки `// :classes [!]` синхронизированы через `npm run constructor`. |

---

## 2. Применённые исправления (`P1` и `P2`)

### 2.1. `P1` — Порядок `mergeProps` для пользовательских ARIA-атрибутов
- **Файл**: [CalendarBoardMonthDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardMonth/CalendarBoardMonthDesign.tsx#L416-L426)
- **Категория**: Accessibility & ARIA

### 2.2. `P2` — Вынесение магического числа `4` в константу `MAX_COMPACT_DOTS`
- **Файл**: [CalendarBoardMonthDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardMonth/CalendarBoardMonthDesign.tsx#L28-L30)
- **Категория**: Clean Code

---

## 3. Подробные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` не выявлено.
