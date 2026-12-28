# Отчёт о визуальном и функциональном тестировании: `CalendarBoardWeek` (`D1CalendarBoardWeek`)

## 1. Итоговая сводка (Executive Summary)

- **Компонент**: `D1CalendarBoardWeek` ([D1CalendarBoardWeek.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoardWeek/D1CalendarBoardWeek.vue))
- **URL**: `http://localhost:3000/component-calendar-board-week`
- **Дата прогона**: `2026-12-28 21:46 +07:00`
- **Среда**: macOS, Chromium / Blink, `1440×900` и `375×812`.
- **Покрытие**: **5 / 5** кейсов (**5 ✅ Passed**, **0 ❌ Failed**).
- **Ограничения**: Firefox, WebKit и iOS Simulator не запускались.

## 2. Матрица результатов

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Десктоп `1440×900` | ✅ | 7 колонок (`Mon 21`–`Sun 27`, `1231×660`), полоса `All day`, 10 событий с полным `title`. | — |
| `TC-INT-001` | Интерактив | ✅ | Клик по событию обновил метрику `eventClick: Weekly Planning`. | — |
| `TC-RSP-001` | Мобильный `375×812` | ✅ | Колонки `112px`, скролл `+200px` (`deltaColX = -200`), `&__gutter` остался `sticky` на `x=25` с непрозрачным фоном (`--sys-background-opacity: 1`), чисто перекрывая прокрученные события. | — |
| `TC-A11Y-001` | WAI-ARIA | ✅ | `role="region"`, `aria-label="Calendar"`, без невалидного `aria-readonly`. | — |
| `TC-LOG-001` | Консоль и сеть | ✅ | `0` ошибок консоли и `0` проваленных запросов. | — |

## 3. Активные дефекты

Активных дефектов нет.
