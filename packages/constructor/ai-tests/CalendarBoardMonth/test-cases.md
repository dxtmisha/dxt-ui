# Тест-кейсы визуального и функционального тестирования: `CalendarBoardMonth` (`D1CalendarBoardMonth`)

- **Компонент**: `D1CalendarBoardMonth` ([D1CalendarBoardMonth.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoardMonth/D1CalendarBoardMonth.vue))
- **Демо-страница**: `http://localhost:3000/component-calendar-board-month`

## Тест-кейсы
- `TC-VIS-001` (P1): Десктоп `1440×900` — 7-колоночная сетка месяца, многодневные полосы, подсветка today/weekends, `+N more` триггер.
- `TC-INT-001` (P0): Клик по `+N more` открывает `Window`-попап со всеми событиями дня; клики по событию и дню обновляют метрики; `disabled`/`readonly` блокируют клики.
- `TC-RSP-001` (P1): Мобильный `375×812` — компактные ячейки `56px` с точками-индикаторами, скрытые десктопные дорожки, видимая панель `&__agenda` под сеткой, обновляющаяся при клике по дню.
- `TC-A11Y-001` (P1): `role="grid"`, `aria-label`, `role="row"`, `role="gridcell"`, `aria-current="date"`.
- `TC-LOG-001` (P0): 0 ошибок консоли и 0 неудачных сетевых запросов.
