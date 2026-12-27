# Тест-кейсы: `D1CalendarWeekdays` (`CalendarWeekdays`)

- **Демо-страница**: `http://127.0.0.1:5175/component-calendar-weekdays`
- **Конструктор**: `packages/constructor/src/constructors/CalendarWeekdays/`
- **UI-компонент**: `packages/d1/src/components/Ui/CalendarWeekdays/`

## VIS — Визуальное отображение и дизайн-токены

### [TC-VIS-001] Форматы `narrow`, `short`, `long` и сетка из 7 колонок
- Priority: P1
- Steps: Открыть страницу при `1440×900`, проверить все форматы и многоязычные блоки (`ru-RU`, `vi-VN`, `ja-JP`, `ar-SA`).
- Expected result: В каждом экземпляре ровно 7 колонок (`repeat(7, minmax(0, 1fr))`), ровное центрирование, `docOverflowX: false`.

### [TC-VIS-002] Тёмная тема `.d1-dark` и RTL (`ar-SA`)
- Priority: P2
- Steps: Включить `.d1-dark` и переключить `RTL`.
- Expected result: Контраст текста сохранён, порядок столбцов зеркалится в RTL без переполнения.

## INT — Функциональное поведение

### [TC-INT-001] Переключение локали, формата и `firstDayOfWeek`
- Priority: P1
- Steps: Переключать `en-US` + `Sun (0)`, `ru-RU` + `Mon (1)`, `ar-SA` + `Sat (6)`, `narrow`/`short`/`long`.
- Expected result: Порядок дней (`data-value`) и подписи обновляются мгновенно.

### [TC-INT-002] Экспортируемый метод `getList()`
- Priority: P2
- Steps: Нажать `getList()`.
- Expected result: Возвращаются 7 элементов в текущем порядке отображения с `weekday`, `label`, `fullLabel`.

## BND — Граничные условия

### [TC-BND-001] Кастомный массив `weekdays`, слот `#default`, `isSkeleton`, `v-if` и узкий контейнер `220px`
- Priority: P2
- Steps: Проверить блок 4 (кастомные подписи + красные выходные), узкий контейнер `220px`, переключить `Skeleton` и `Mounted`.
- Expected result: Слот и скелетон не ломают 7-колоночную сетку, повторное монтирование без ошибок.

## RSP — Адаптивность

### [TC-RSP-001] Мобильные viewport `375×812` и `320×568`
- Priority: P2
- Expected result: `overflowX: false`, 7 колонок читаемы.

## A11Y — Доступность

### [TC-A11Y-001] Семантика `role="row"` и `role="columnheader"`
- Priority: P1
- Expected result: У корневого элемента `role="row"`, у всех 7 ячеек `role="columnheader"` и полный `aria-label`.

## LOG — Ошибки и рантайм

### [TC-LOG-001] Чистая консоль (Chromium, Firefox, Safari)
- Priority: P1
- Expected result: `0` `console.error` и `0` `pageerror`.
