# Тест-кейсы визуального и функционального тестирования: `CalendarBoardYear` (`D1CalendarBoardYear`)

- **Компонент**: `D1CalendarBoardYear` ([D1CalendarBoardYear.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoardYear/D1CalendarBoardYear.vue))
- **Демо-страница**: `http://localhost:3000/component-calendar-board-year`

## Тест-кейсы
- `TC-VIS-001` (P1): Десктоп `1440×900` — сетка 12 мини-месяцев (`Calendar`), цветные точки-индикаторы событий под датами.
- `TC-INT-001` (P0): Клик по дню с событиями выделяет его, точка события меняет цвет на контрастный белый (`#dotSelected` / `onPrimary`), обновляется `dayClick`; клик по заголовку месяца вызывает `monthClick`.
- `TC-RSP-001` (P1): Мобильный `375×812` — мини-месяцы перестраиваются в 1 колонку без горизонтального переполнения.
- `TC-A11Y-001` (P1): `role="region"`, `aria-label` (год), отсутствие невалидного `aria-readonly`.
- `TC-LOG-001` (P0): 0 ошибок консоли и 0 проваленных сетевых запросов.
