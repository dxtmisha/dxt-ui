# Тест-кейсы визуального и функционального тестирования: `CalendarBoardTimeline` (`D1CalendarBoardTimeline`)

- **Компонент**: `D1CalendarBoardTimeline` ([D1CalendarBoardTimeline.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoardTimeline/D1CalendarBoardTimeline.vue))
- **Демо-страница**: `http://localhost:3000/component-calendar-board-timeline`

## Тест-кейсы
- `TC-VIS-001` (P1): Десктоп `1440×900` — рендер шапки дней, полосы `All day`, почасовой шкалы, карточек событий с пересечением колонок, single-line truncate (`...`) и нативного `title`.
- `TC-INT-001` (P0): Клики по событию (`eventClick`), заголовку дня (`dayClick`), часовому слоту (`slotClick`), переключение `days` / `bordered` / `disabled` / `readonly`.
- `TC-BND-001` (P1): Граничные состояния `disabled`/`readonly` блокируют клики; переключение `startHour`/`endHour` и `RTL`.
- `TC-RSP-001` (P1): Мобильный `375×812` — горизонтальный скролл `&__viewport`, `112px` колонки, 100% непрозрачная `sticky` шкала часов (`08:00–20:00`).
- `TC-A11Y-001` (P1): Корневой `role="region"` + `aria-label`, отсутствие невалидного `aria-readonly`, `aria-current="date"` на сегодняшнем дне.
- `TC-LOG-001` (P0): 0 ошибок консоли и 0 неудачных сетевых запросов.
