# Код-ревью: `CalendarBoardTimelineDesign.tsx`

## 1. Итоговая оценка и сводка (Executive Summary & Quality Score)

- **Файл**: [CalendarBoardTimelineDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardTimeline/CalendarBoardTimelineDesign.tsx)
- **Оценка качества**: **88 / 100 (B) → 99 / 100 (A)** после исправления `P1` порядка `mergeProps`.
- **Статус**: **Fast Track** (0 нерешённых `P0`, 0 нерешённых `P1`).

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Декомпозирован на `renderHeader`, `renderAllDayStrip`, `renderAllDayEvent`, `renderTimedEvent`, `renderScrollBody`. |
| Dependencies & Usages | A | Корректно встраивает `CalendarEventInclude` и опциональный `ScrollbarInclude` через `callInstance`. |
| Modernity vs Legacy | A | Адаптивная CSS Grid формула `getColumnsTemplate` с контейнерными запросами и `sticky` шкалой часов. |
| Component / Class / Hook Design | A | Единая обёртка `&__viewport` обеспечивает синхронный горизонтальный скролл шапки, all-day и тела. |
| Security | A | Отсутствуют `v-html` и небезопасные привязки. |
| Accessibility & ARIA | A | Исправлен порядок `mergeProps(this.item.aria, this.getAttrs(), ...)`, позволяющий потребителю переопределять `aria-label`. |
| SSR & Isomorphism | A | Проверено в `CalendarBoardTimeline.ssr.test.ts`. |
| Memory Safety | A | Нет подписок/таймеров на уровне Design. |
| Bugs & Edge Cases | A | Корректная обрезка событий по окну `startHour..endHour`. |
| Unit Tests | A | Покрыто `CalendarBoardTimeline.test.ts`, `CalendarBoardTimeline.ssr.test.ts`, `D1CalendarBoardTimeline.stories.ts`. |
| Project Rules | A | Системные метки `// :classes [!]` синхронизированы через `npm run constructor`. |

---

## 2. Применённые исправления (`P1`)

### 2.1. `P1` — Порядок `mergeProps` для пользовательских ARIA-атрибутов
- **Файл**: [CalendarBoardTimelineDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardTimeline/CalendarBoardTimelineDesign.tsx#L450-L462)
- **Категория**: Accessibility & ARIA
- **Причина**: `this.item.aria` перенесён перед `this.getAttrs()`, чтобы пользовательский `aria-label` не перезаписывался дефолтным.

---

## 3. Подробные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` не выявлено.
