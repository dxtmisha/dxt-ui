# Тест-кейсы: `D1CalendarMultiple` (`CalendarMultiple`)

- **Демо-страница**: `http://127.0.0.1:5175/component-calendar-multiple`
- **Конструктор**: `packages/constructor/src/constructors/CalendarMultiple/`
- **UI-компонент**: `packages/d1/src/components/Ui/CalendarMultiple/`

## VIS — Визуальное отображение и дизайн-токены

### [TC-VIS-001] Десктопные колонки (`1`/`2`/`3 cols`), центрирование заголовков, `compMod.navigation` и мобильная лента
- Priority: P1
- Steps: Открыть страницу при `1440×900`, проверить десктопный блок (2 колонки, межмесячный диапазон 24 мая → 5 июня), мобильную ленту `ru-RU`, одиночный режим `emerald`, слоты `#monthTitle`/`#dayExtra`.
- Expected result: Заголовки месяцев растянуты (`flexGrow: 1`) и выровнены над колонками, кнопки навигации круглые текстовые (`compMod.navigation`), в мобильном режиме есть sticky-дни недели и `MotionScroll`.

### [TC-VIS-002] RTL (`ar-SA`) с зеркальными стрелками (`iconDir`) и тёмная тема `.d1-dark`
- Priority: P1
- Expected result: Иконки навигации имеют `d1-icon--dir`, порядок колонок и диапазонов зеркалится, контраст в `.d1-dark` достаточный.

## INT — Функциональное поведение

### [TC-INT-001] Навигация `prevMonth()` / `nextMonth()` / `setViewDate()` / `clear()` / `Read Expose`
- Priority: P1
- Expected result: Месяцы сдвигаются синхронно, `View Date` и `Expose` обновляются.

### [TC-INT-002] Переключение `adaptive` (`mobileSm` / `mobileMd` / `mobileLg` / `desktop` / `mobileAlways`), автопереход по ширине viewport и количество колонок (`1` / `2` / `3`)
- Priority: P1
- Expected result: При `adaptive="mobileAlways"` и при сужении viewport ниже `640px` (`mobileSm`, `--sys-calendar-layout: "--MOBILE--"`) появляются `.d1-calendarMultiple__scroll` и sticky `.d1-calendarMultiple__weekdays`, событие `layoutChange` попадает в лог.

## BND — Граничные условия

### [TC-BND-001] Границы `min`/`max` в мобильном скролле, `disabled`, `readonly`, `isSkeleton`, `Mounted`
- Priority: P2
- Expected result: Окно месяцев ограничено `min`/`max`, состояния и `v-if` работают без ошибок.

## RSP — Адаптивность

### [TC-RSP-001] Мобильные viewport `375×812` и `320×568`
- Priority: P2
- Expected result: `overflowX: false`.

## A11Y — Доступность

### [TC-A11Y-001] Локализованные `aria-label` стрелок и `role="grid"`
- Priority: P1
- Expected result: Кнопки навигации и сетки месяцев имеют корректные ARIA-атрибуты.

## LOG — Ошибки и рантайм

### [TC-LOG-001] Чистая консоль (Chromium, Firefox, Safari)
- Priority: P1
- Expected result: `0` `console.error` и `0` `pageerror`.
