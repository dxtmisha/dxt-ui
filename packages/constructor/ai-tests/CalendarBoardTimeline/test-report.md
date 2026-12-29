# Отчёт о визуальном и функциональном тестировании: `CalendarBoardTimeline` (`D1CalendarBoardTimeline`)

## 1. Итоговая сводка (Executive Summary)

- **Компонент**: `D1CalendarBoardTimeline` ([D1CalendarBoardTimeline.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoardTimeline/D1CalendarBoardTimeline.vue))
- **URL**: `http://localhost:3000/component-calendar-board-timeline`
- **Дата прогона**: `2026-12-28 21:46 +07:00`
- **Среда**: macOS, Chromium / Blink, `1440×900` и `375×812`.
- **Покрытие**: **6 / 6** кейсов (**6 ✅ Passed**, **0 ❌ Failed**).
- **Ограничения**: Firefox, WebKit и iOS Simulator не запускались.

## 2. Матрица результатов

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Десктоп `1440×900` | ✅ | `1231×660`, шапка, `All day` (`Winter Offsite`), 4 временные карточки с `truncate` и полными `title` (`Architecture Sync\n09:00 AM – 10:30 AM\nRoom 4B · Core Team`). | — |
| `TC-INT-001` | Клики по событию, дню и слоту | ✅ | Обновления метрик: `eventClick: Architecture Sync`, `dayClick: 2026-12-28`, `slotClick: 2026-12-27 @ 11:00`. | — |
| `TC-BND-001` | Режимы колонок и границы | ✅ | Переключение `3 Days` / `7 Days` работает корректно. | — |
| `TC-RSP-001` | Мобильный `375×812` | ✅ | В `7 Days` `&__viewport` (`310px`) прокрутился на `+150px` (`112px` колонки), `&__gutter` остался `sticky` на `x=25` с непрозрачным фоном (`--sys-background-opacity: 1`). Исправлено правило `gutterWidth: 48px` на `< sm` (перенесено внутрь `#viewport`). | — |
| `TC-A11Y-001` | WAI-ARIA | ✅ | `role="region"`, `aria-label="Calendar"`, невалидный `aria-readonly` отсутствует. | — |
| `TC-LOG-001` | Консоль и сеть | ✅ | `50` сетевых запросов, `0` ошибок (`status >= 400`), `0` ошибок консоли. | — |

## 3. Инженерный аудит

- В ходе теста выявлено и сразу исправлено: `@container (width <= 639px)` для `gutterWidth: 48px` ранее был привязан к самому контейнеру `.d1-calendarBoardTimeline` (self-targeting), из-за чего в автономном режиме ширина шкалы оставалась `64px`; перенесено в дочерний `#viewport`.

## 4. Активные дефекты

Активных дефектов нет.
