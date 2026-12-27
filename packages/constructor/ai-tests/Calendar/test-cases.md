# Тест-кейсы: `D1Calendar` (`Calendar`)

- **Демо-страница**: `http://127.0.0.1:5175/component-calendar`
- **Конструктор**: `packages/constructor/src/constructors/Calendar/`
- **UI-компонент**: `packages/d1/src/components/Ui/Calendar/`

## VIS — Визуальное отображение и дизайн-токены

### [TC-VIS-001] Сетка месяца, диапазон с переносом через неделю (`10–16`), ограничения и палитры
- Priority: P1
- Steps: Открыть страницу при `1440×900`, проверить основную сетку, диапазон `10–16` (прямой край продолжения на `10` и `11`), блоки `min/max`, `disabledDates` (массив и предикат), палитры `emerald`/`rose`, скелетон и слоты `#weekday`/`#day`/`#dayExtra`.
- Expected result: 7 колонок, контраст `today + selected`, отсутствие вырезов на диапазоне, `docOverflowX: false`.

### [TC-VIS-002] Режим RTL (`ar-SA`) и тёмная тема `.d1-dark`
- Priority: P2
- Steps: Проверить блок `ar-SA` (`dir="rtl"`) и `.d1-dark`.
- Expected result: Столбцы и соединители диапазона зеркалятся, контраст в тёмной теме достаточный.

## INT — Функциональное поведение

### [TC-INT-001] Одиночный выбор, `selectDate()` и очистка `clear()`
- Priority: P1
- Steps: Кликнуть по дню, нажать `selectDate(20)`, `getValue()`, `clear()`.
- Expected result: `Single Value`, `Expose` и лог событий обновляются синхронно.

### [TC-INT-002] Выбор диапазона и предпросмотр при наведении (`hover`)
- Priority: P1
- Steps: Включить `Toggle Range`, выбрать начальную дату, навести курсор на другую дату, кликнуть для завершения диапазона.
- Expected result: `hover` и `inHoverRange` обновляются, диапазон сохраняется корректно.

### [TC-INT-003] Клавиатурная навигация (`ArrowRight`, `PageDown`) и `focusDate()`
- Priority: P1
- Steps: Сфокусировать `2026-05-14`, нажать `ArrowRight`, затем `PageDown`; проверить `focusDate(15)`.
- Expected result: `ArrowRight` переносит фокус на `2026-05-15`; `PageDown` генерирует `navigate` и переключает на `2026-06`.

## BND — Граничные условия

### [TC-BND-001] `min`/`max`, массив и предикат `disabledDates`, `fixedWeeks`
- Priority: P1
- Expected result: Даты вне границ и выходные/заблокированные имеют `disabled`; при `fixedWeeks` всегда 6 строк недель.

### [TC-BND-002] Переключение `showToday`, `showWeekdays`, `showOutsideDays`, `allowOutsideSelection`, `disabled`, `readonly`, `isSkeleton`, `Mounted`
- Priority: P2
- Expected result: Все опции и `v-if` монтирование/размонтирование работают без ошибок.

## RSP — Адаптивность

### [TC-RSP-001] Мобильные viewport `375×812` и `320×568`
- Priority: P2
- Expected result: `overflowX: false`, сетка читаема.

## A11Y — Доступность

### [TC-A11Y-001] WAI-ARIA `grid` семантика
- Priority: P1
- Expected result: `role="grid"`, `aria-multiselectable="true"` в режиме `range`, `rowgroup`, `row`, `gridcell`, roving `tabindex`.

## LOG — Ошибки и рантайм

### [TC-LOG-001] Чистая консоль (Chromium, Firefox, Safari)
- Priority: P1
- Expected result: `0` `console.error` и `0` `pageerror`.
