# Тест-кейсы визуального и функционального тестирования: `CalendarBoardWeek` (`D1CalendarBoardWeek`)

- **Компонент**: `D1CalendarBoardWeek` ([D1CalendarBoardWeek.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoardWeek/D1CalendarBoardWeek.vue))
- **Демо-страница**: `http://localhost:3000/component-calendar-board-week`

## Тест-кейсы
- `TC-VIS-001` (P1): Десктоп `1440×900` — 7 колонок недели, многодневные полосы `All day`, пересекающиеся карточки с `title`.
- `TC-INT-001` (P0): Клики по событию, слоту часа, заголовку дня и состояния `disabled`/`readonly`.
- `TC-RSP-001` (P1): Мобильный `375×812` — горизонтальный скролл `+200px`, колонки `112px`, `sticky` шкала часов `08:00–20:00` с 100% непрозрачным фоном.
- `TC-A11Y-001` (P1): `role="region"`, `aria-label`, без невалидного `aria-readonly`.
- `TC-LOG-001` (P0): 0 ошибок консоли и 0 неудачных сетевых запросов.
