# Отчёт о визуальном и функциональном тестировании: `CalendarBoardDay` (`D1CalendarBoardDay`)

## 1. Итоговая сводка (Executive Summary)

- **Компонент**: `D1CalendarBoardDay` ([D1CalendarBoardDay.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoardDay/D1CalendarBoardDay.vue))
- **URL**: `http://localhost:3000/component-calendar-board-day`
- **Дата прогона**: `2026-12-28 21:46 +07:00`
- **Среда**: macOS, Chromium / Blink, `1440×900` и `375×812`.
- **Покрытие**: **5 / 5** кейсов (**5 ✅ Passed**, **0 ❌ Failed**).
- **Ограничения**: Firefox, WebKit и iOS Simulator не запускались.

## 2. Матрица результатов

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Десктоп `1440×900` | ✅ | 1 колонка (`Sun 27`, `1231×660`), 4 события (`Company Holiday`, `Year-End Review`, `Coffee with Design`, `Roadmap Draft`), у всех нативный `title`. | — |
| `TC-INT-001` | Клики по событию, слоту, дню | ✅ | `eventClick: Year-End Review`, `slotClick: 2026-12-27 @ 09:00`, `dayClick: 2026-12-27`. | — |
| `TC-RSP-001` | Мобильный `375×812` | ✅ | 100% ширины (`310px`), `0` горизонтального скролла (`deltaDayX = 0`), карточки читаемы; правило `gutterWidth: 48px` перенесено в `#viewport`. | — |
| `TC-A11Y-001` | WAI-ARIA | ✅ | `role="region"`, `aria-label="Calendar"`, без невалидного `aria-readonly`. | — |
| `TC-LOG-001` | Консоль и сеть | ✅ | `0` ошибок консоли и `0` проваленных запросов. | — |

## 3. Активные дефекты

Активных дефектов нет.
