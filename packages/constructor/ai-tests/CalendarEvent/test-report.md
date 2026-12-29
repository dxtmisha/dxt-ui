# Отчёт визуального и функционального тестирования: `CalendarEvent` (`D1CalendarEvent`)

## 1. Резюме

- **Цель:** `D1CalendarEvent` ([D1CalendarEvent.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarEvent/D1CalendarEvent.vue)) / конструктор [CalendarEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarEvent/CalendarEvent.ts)
- **URL:** `http://127.0.0.1:5175/component-calendar-event` ([DemoCalendarEventPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoCalendarEventPage.vue))
- **Дата прогона:** `2026-12-28 15:53 +07:00`
- **Среда:** macOS, встроенный браузер Chromium (Blink), вьюпорты `1440×900` (desktop) и `375×812` (mobile)
- **Покрытие:** **12 / 12** кейсов пройдено (`✅ 12`, `❌ 0`, `⚠️ 0`, `⏭️ 0`) в Chromium.
- **Ограничения среды:** кросс-браузерная матрица (Firefox, WebKit) и iOS Simulator в данном прогоне не запускались.

---

## 2. Базовая матрица результатов

### VIS — Визуальное отображение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый пример и варианты (`dot`, `:dot="false"`, `icon`, `allDay`, `card` с `description`, `compact`) на `1440×900` | ✅ | Точка `.d1-calendarEvent__dot` (`8×8px`, `aria-hidden="true"`), карточка `UI Architecture Review` (`233.25×110px`) отображает 3 строки: `label` (`y=1181`), `time` (`y=1199`), `description` (`y=1217`, `"Room 4B · Design System"`). | — |
| `TC-VIS-002` | Многодневный перенос (`continuedEnd`, `continuedStart + continuedEnd`, `continuedStart`) | ✅ | Плоские стыки на переносимых краях (`border-start-*/border-end-* = 0`) и скруглённые внешние углы; ширина `233.25×20px`. | — |
| `TC-VIS-003` | Витрина палитр (`Default`..`Purple`) в режимах `pill`, `allDay`, `card` | ✅ | Все 10 палитр рендерятся корректно без обрезки и наложений. | — |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Интерактивная песочница (`Card`, `All Day`, `Selected`, `Compact`, `Tag`, `Palette`, `Reset`) | ✅ | Все переключатели и `Reset` синхронно обновляют классы (`--card`, `--allDay`, `--selected`, `--compact`), теги (`button`/`div`/`a`) и счётчики. | — |
| `TC-INT-002` | Клик и `stopPropagation` | ✅ | Клик по песочнице увеличил `Event Clicks` `0 → 1`; `Parent Wrapper Clicks` остался `0`. | — |
| `TC-INT-003` | Блокировка кликов в `disabled` и `readonly` | ✅ | Клики по `Disabled Event`, `Readonly Event`, `Locked Selection` не изменили `Guarded / Named Clicks` (`0`). | — |
| `TC-INT-004` | Теги (`button`, `div`, `a`) и слоты `#default` + `#description` | ✅ | `Anchor Link Event` рендерится как `<a href="#event-link">` с `text-decoration: none` (без подчёркивания); слоты отображаются корректно. | — |

### BND — Граничные случаи

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Узкий контейнер (`140px`) | ✅ | Строчная плашка (`140×20px`) обрезается многоточием, карточка (`140×58px`) не выходит за пределы `140px`. | — |
| `TC-BND-002` | Переключение `RTL` и `Mount/Unmount` | ✅ | `[dir="rtl"]` применяется корректно; `Mount` чисто размонтирует (`count=0`) и восстанавливает (`count=1`) компонент без ошибок. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Мобильный вьюпорт `375×812` | ✅ | `body` `width=360px`, `main` `width=336px`, `0` из `92` проверенных элементов выходят за `375px`, горизонтального скролла нет. | ![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | ARIA и клавиатура на `tag="div"` | ✅ | `aria-pressed="true"` на `selected`, `disabled` + `aria-disabled="true"` на `disabled`, `aria-hidden="true"` на dot; `Div Container Event` имеет `role="button"` и `tabindex="0"`, нажатия `Enter` и `Space` увеличили счётчик `0 → 1 → 2`. | — |

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Консоль, предупреждения Vue, сетевые запросы | ✅ | `0` ошибок консоли, `0` предупреждений Vue, `50/50` сетевых запросов успешны (`0` ошибок `>= 400`). | — |

---

## 3. Инженерный и UX-аудит

- Все замечания код-ревью (`LabelInclude`/`DescriptionInclude`, `AriaLabelPropsInclude`, клавиатурная доступность `tag="div"`, `preventDefault()` для неактивных `<a>`, чистый `style.scss` с `forcedColorsFill` и `text-decoration: none`) подтверждены в реальном браузере.
- Дефектов визуальной вёрстки, переполнений и ошибок рантайма не выявлено.

## 4. Журнал активных сбоев и регрессий

Активных сбоев нет.
