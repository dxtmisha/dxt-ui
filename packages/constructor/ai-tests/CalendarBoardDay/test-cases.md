# Тест-кейсы визуального и функционального тестирования: `CalendarBoardDay` (`D1CalendarBoardDay`)

- **Компонент**: `D1CalendarBoardDay` ([D1CalendarBoardDay.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoardDay/D1CalendarBoardDay.vue))
- **Демо-страница**: `http://localhost:3000/component-calendar-board-day`

## Тест-кейсы
- `TC-VIS-001` (P1): Десктоп `1440×900` — 1 колонка дня, all-day баннер, почасовая сетка, боковая раскладка пересекающихся карточек, `title`-подсказки.
- `TC-INT-001` (P0): Клики по событию, слоту часа, заголовку дня и состояния `disabled`/`readonly`.
- `TC-RSP-001` (P1): Мобильный `375×812` — 100% ширины без горизонтального скролла, узкая колонка часов `48px`, читаемые карточки.
- `TC-A11Y-001` (P1): `role="region"`, `aria-label`, без невалидного `aria-readonly`.
- `TC-LOG-001` (P0): 0 ошибок консоли и 0 неудачных сетевых запросов.
