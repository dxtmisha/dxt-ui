# Тест-кейсы визуального и функционального тестирования: `CalendarBoard` (`D1CalendarBoard`)

- **Компонент**: `D1CalendarBoard` ([D1CalendarBoard.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoard/D1CalendarBoard.vue))
- **Демо-страница**: `http://localhost:3000/component-calendar-board`

## Тест-кейсы
- `TC-VIS-001` (P1): Десктоп `1440×900` — единый тулбар (заголовок, переключатель `Day/Week/Month/Year`, `< [today] > [+]`) и все 4 вида (`Month`, `Week`, `Day`, `Year`).
- `TC-INT-001` (P0): Переключение видов, навигация `previous`/`next`/`goToday`, клик по месяцу в `Year` проваливается в `Month`, `expose`-методы работают.
- `TC-RSP-001` (P1): Мобильный `375×812` — 2-строчный тулбар, `Month` с точками + `agenda`, `Week` с горизонтальным скроллом и 100% непрозрачной `sticky` шкалой `48px`, `Day` на 100% ширины с `48px` шкалой.
- `TC-A11Y-001` (P1): `role="region"`, `aria-label`, `role="toolbar"`, валидные ARIA-подписи кнопок навигации.
- `TC-LOG-001` (P0): 0 ошибок консоли и 0 проваленных сетевых запросов.
