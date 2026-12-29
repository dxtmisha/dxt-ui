# Спецификация визуального и функционального тестирования: `CalendarEvent` (`D1CalendarEvent`)

- **Целевой компонент:** `D1CalendarEvent` (`packages/d1/src/components/Ui/CalendarEvent/D1CalendarEvent.vue`) ← `CalendarEvent` (`packages/constructor/src/constructors/CalendarEvent/`)
- **Демо-страница:** `http://127.0.0.1:5175/component-calendar-event` (`packages/demo/src/pages/components/DemoCalendarEventPage.vue`)

## Матрица тест-кейсов

### VIS — Визуальное отображение и соответствие дизайн-системе
- **`TC-VIS-001` (P1):** Базовый пример и матрица вариантов отображения (`default` с точкой, `:dot="false"`, `icon`, `allDay`, `card` с `description`, `compact`) на десктопе `1440×900` — корректная типографика, отступы, отсутствие обрезки и наложений.
- **`TC-VIS-002` (P1):** Многодневный перенос (`standalone`, `continuedEnd`, `continuedStart + continuedEnd`, `continuedStart`) — плоские стыки на переносимых краях и скруглённые внешние углы.
- **`TC-VIS-003` (P1):** Витрина палитр (`Default`, `Blue`, `Emerald`, `Violet`, `Rose`, `Amber`, `Teal`, `Orange`, `Red`, `Purple`) в режимах `pill`, `allDay`, `card` — корректные цвета и контрастность.

### INT — Функциональное поведение и интерактивные состояния
- **`TC-INT-001` (P1):** Интерактивная песочница — переключение `All Day`, `Card`, `Compact`, `Selected`, `Dot`, `Icon`, `Tag` (`button`/`div`/`a`), `Palette` и сброс (`Reset`) синхронно обновляют DOM и классы модификаторов.
- **`TC-INT-002` (P1):** Обработка клика и `stopPropagation` — клик по активному `D1CalendarEvent` увеличивает счётчик `Event Clicks`, но `Parent Wrapper Clicks` остаётся `0`.
- **`TC-INT-003` (P1):** Блокировка взаимодействия в `disabled` и `readonly` — клики по `Disabled`, `Readonly`, `Disabled + Selected` не увеличивают счётчик кликов и не добавляют запись в журнал событий.
- **`TC-INT-004` (P2):** Смена тегов (`button`, `div`, `a`) и пользовательские слоты `#default` + `#description` — корректные HTML-теги, отсутствие подчёркивания у `<a>`, рендер слотового содержимого.

### BND — Граничные случаи и устойчивость
- **`TC-BND-001` (P1):** Узкий контейнер (`140px`) — длинный заголовок в строчном режиме обрезается многоточием (`truncate`), карточка `card` корректно переносит/обрезает текст без выхода за границы контейнера.
- **`TC-BND-002` (P2):** Переключение `RTL` (`dir="rtl"`) и `Mount/Unmount` — корректное зеркалирование `border-inline-start` в режиме `card`, чистый демонтаж и повторное монтирование без ошибок.

### RSP — Адаптивность
- **`TC-RSP-001` (P1):** Мобильный вьюпорт `375×812` — страница и все секции `D1CalendarEvent` отображаются без горизонтального скролла.

### A11Y — Доступность
- **`TC-A11Y-001` (P1):** ARIA-атрибуты и клавиатура — `aria-pressed="true"` на `selected`, `aria-disabled="true"` и `disabled` на `disabled`, `aria-hidden="true"` на `.d1-calendarEvent__dot`, `role="button"` + `tabindex="0"` + активация по `Enter`/`Space` на `tag="div"`.

### LOG — Консоль и здоровье рантайма
- **`TC-LOG-001` (P1):** Отсутствие ошибок консоли, предупреждений Vue и неудачных сетевых запросов на протяжении всего сценария.
