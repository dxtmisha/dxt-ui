# Отчёт о визуальном и функциональном тестировании: `CalendarBoardYear` (`D1CalendarBoardYear`)

## 1. Итоговая сводка (Executive Summary)

- **Компонент**: `D1CalendarBoardYear` ([D1CalendarBoardYear.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoardYear/D1CalendarBoardYear.vue))
- **URL**: `http://localhost:3000/component-calendar-board-year`
- **Дата прогона**: `2026-12-28 22:19 +07:00`
- **Среда**: macOS, Chromium / Blink, `1440×900` и `375×812`.
- **Покрытие**: **5 / 5** кейсов (**5 ✅ Passed**, **0 ❌ Failed**).
- **Ограничения**: Firefox, WebKit и iOS Simulator не запускались.

## 2. Матрица результатов

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Десктоп `1440×900` | ✅ | 12 мини-месяцев (Январь–Декабрь) в 5-колоночной сетке (`854.7px`), точки-индикаторы событий под датами. | — |
| `TC-INT-001` | Клик по дню с событиями (`#dotSelected`) и заголовку месяца | ✅ | Клик по 17 февр. повесил класс `.d1-calendarBoardYear__dotSelected` (контрастная белая точка на синем круге) и обновил `dayClick: 2026-02-17 (1 events)`; клик по `March` обновил `monthClick: 2026-03-01`. | — |
| `TC-RSP-001` | Мобильный `375×812` | ✅ | Перестроилось в 1 колонку (`310px`, `0` горизонтального переполнения). | — |
| `TC-A11Y-001` | WAI-ARIA | ✅ | `role="region"`, `aria-label="2026"`, невалидный `aria-readonly` отсутствует. | — |
| `TC-LOG-001` | Консоль и сеть | ✅ | `0` ошибок консоли и `0` проваленных сетевых запросов. | — |

## 3. Активные дефекты

Активных дефектов нет.
