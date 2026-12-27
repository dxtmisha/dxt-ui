# Тест-кейсы: `D1CalendarSelect` (`CalendarSelect`)

- **Демо-страница**: `http://127.0.0.1:5175/component-calendar-select`
- **Конструктор**: `packages/constructor/src/constructors/CalendarSelect/`
- **UI-компонент**: `packages/d1/src/components/Ui/CalendarSelect/`

## VIS — Визуальное отображение и дизайн-токены

### [TC-VIS-001] Все 3 вида (`days` / `months` / `years`), группы кнопок `compMod` и палитры
- Priority: P1
- Steps: Открыть страницу при `1440×900`, проверить песочницу, блок из 3 режимов рядом (`days`/`months`/`years`), палитры `emerald`/`rose`/`violet`, кастомные иконки и слоты `#header`/`#weekday`/`#day`/`#dayExtra`.
- Expected result: Кнопки шапки (`title`, `navigation`) и сетки периодов (`period`, `periodSelected`) стилизованы по группам `compMod` (текстовые/круглые иконочные, выбранный период выделен `primary`), `docOverflowX: false`.

### [TC-VIS-002] RTL (`ar-SA`) с зеркальными стрелками (`iconDir`) и тёмная тема `.d1-dark`
- Priority: P1
- Steps: Проверить блок `ar-SA` (`dir="rtl"`) и `.d1-dark`.
- Expected result: На иконках навигации присутствует `d1-icon--dir` (стрелки зеркально развёрнуты `< >`), диапазон и сетка зеркалятся без переполнения.

## INT — Функциональное поведение

### [TC-INT-001] Цикл `days -> years -> months -> days` и `viewChange`
- Priority: P1
- Steps: Кликнуть по заголовку `May 2026`, выбрать год, выбрать месяц.
- Expected result: Переключение между видами работает плавно, `View Mode`, `View Date` и лог `viewChange` обновляются.

### [TC-INT-002] Экспортируемые методы (`prevMonth`, `nextMonth`, `goToToday`, `setValue`, `setViewDate`, `clear`, `Read Expose`)
- Priority: P1
- Expected result: Все методы изменяют состояние и отражаются в `Value`/`View Date`/`Expose`.

### [TC-INT-003] Режим `range`, `hover` и перенос диапазона через неделю (`10–16`)
- Priority: P1
- Expected result: Диапазон и `hover` обновляются, на `10` и `11` края продолжения прямые без скругления.

## BND — Граничные условия

### [TC-BND-001] `min`/`max`, `minYear`/`maxYear`, `disabledDates`-предикат, `disabled`, `readonly`, `isSkeleton`, `Mounted`, узкий контейнер `260px`
- Priority: P2
- Expected result: Кнопки навигации блокируются на границах, предикат отключает выходные и указанные даты, `v-if` и узкий контейнер `260px` без переполнений и ошибок.

## RSP — Адаптивность

### [TC-RSP-001] Мобильные viewport `375×812` и `320×568`
- Priority: P2
- Expected result: `overflowX: false`.

## A11Y — Доступность

### [TC-A11Y-001] `aria-expanded`, `aria-label`, `aria-pressed`, `role="grid"`
- Priority: P1
- Expected result: Кнопка заголовка имеет `aria-expanded`, элементы периодов имеют `aria-pressed`, кнопки навигации — локализованные `aria-label`.

## LOG — Ошибки и рантайм

### [TC-LOG-001] Чистая консоль (Chromium, Firefox, Safari)
- Priority: P1
- Expected result: `0` `console.error` и `0` `pageerror`.
