# Тест-кейсы: `D1CalendarItem` (`CalendarItem`)

- **Демо-страница**: `http://127.0.0.1:5175/component-calendar-item`
- **Конструктор**: `packages/constructor/src/constructors/CalendarItem/`
- **UI-компонент**: `packages/d1/src/components/Ui/CalendarItem/`

## VIS — Визуальное отображение и дизайн-токены

### [TC-VIS-001] Матрица всех состояний дня и комбинаций
- Priority: P1
- Steps: Открыть страницу при `1440×900`, проверить `default`, `today`, `selected`, `today + selected`, `focused`, `selected + focused`, `outside`, `disabled`, `readonly`, `skeleton`, `hidden`.
- Expected result: Размеры кнопок `36×36`, контраст `today + selected` высокий (`color !== backgroundColor`), `hidden` имеет `opacity: 0`.

### [TC-VIS-002] Соединители диапазона, предпросмотра и переноса через неделю (LTR / RTL)
- Priority: P1
- Steps: Проверить закрытый диапазон (`11–15`), предпросмотр (`18–22`), однодневный диапазон (`25`, `::after` скрыт) и перенос через неделю (`10 → 11`). Переключить `Toggle RTL`.
- Expected result: На `rangeStart`/`rangeEnd`/`hoverStart`/`hoverEnd` отступ `insetInlineStart/End = 6px` (`calc(50% - daySize / 2)`), нет вырезов и швов на `11`/`15`, цифры `18`/`22` целиком внутри пунктирной капсулы; на переносе `10 → 11` внешние края продолжения прямые без скругления. В RTL всё зеркалится без переполнения.

### [TC-VIS-003] Палитры, слоты (`#default`, `#extra`) и тёмная тема `.d1-dark`
- Priority: P2
- Steps: Проверить палитры `blue`, `emerald`, `rose`, `violet`, `amber`, точку в `#extra`, включить `.d1-dark`.
- Expected result: Палитры и тёмная тема сохраняют контраст, точка в `#extra` не сдвигает цифру.

## INT — Функциональное поведение

### [TC-INT-001] Выбор дня и лог событий (`select`, `hover`, `focus`)
- Priority: P1
- Steps: Кликнуть `15`, затем `14`.
- Expected result: `Selected` и лог событий синхронно обновляются.

### [TC-INT-002] Блокировки `disabled` и `readonly`
- Priority: P1
- Steps: Включить `Toggle Disabled`, кликнуть по `15`; выключить `disabled`, включить `Toggle Readonly`, кликнуть по `15`.
- Expected result: `button.disabled === true`, оба режима блокируют `select`.

### [TC-INT-003] Экспортируемый метод `focus()`
- Priority: P2
- Steps: Нажать `Expose focus()`.
- Expected result: `document.activeElement` — `BUTTON[data-value="2026-05-14"]`, в логе `expose.focus: called`.

## BND — Граничные условия

### [TC-BND-001] Скелетон (`isSkeleton`) и размонтирование (`v-if`)
- Priority: P2
- Steps: Переключить `Toggle Skeleton`, затем `Toggle Mount` выключить и включить.
- Expected result: Скелетон рендерится без ошибок; повторное монтирование восстанавливает ячейку.

## RSP — Адаптивность

### [TC-RSP-001] Мобильные viewport `375×812` и `320×568`
- Priority: P2
- Steps: Проверить оба мобильных разрешения.
- Expected result: `scrollWidth <= innerWidth` (`overflowX: false`), ячейки не обрезаются.

## A11Y — Доступность

### [TC-A11Y-001] WAI-ARIA `gridcell` и WCAG 2.5.8
- Priority: P1
- Steps: Проверить `role="gridcell"`, `aria-selected`, `aria-disabled`, `aria-hidden="true"`, `aria-current="date"`, минимальный размер кнопок `≥ 24×24`, дубликаты `id`.
- Expected result: Все атрибуты и размеры соответствуют WAI-ARIA и WCAG 2.2 AA.

## LOG — Ошибки и рантайм

### [TC-LOG-001] Чистая консоль и сеть (Chromium, Firefox, Safari)
- Priority: P1
- Expected result: `0` `console.error`, `0` `pageerror`, `0` проваленных сетевых запросов.
