# Тест-кейсы: `D1InputDate` (`InputDate`)

- **Демо-страница**: `http://127.0.0.1:5175/component-input-date`
- **Конструктор**: `packages/constructor/src/constructors/InputDate/`
- **UI-компонент**: `packages/d1/src/components/Ui/InputDate/`

## VIS — Визуальное отображение и дизайн-токены

### [TC-VIS-001] Поля single/range, разделитель `rangeSeparator`, состояния, RTL (`ar-SA`) и узкий контейнер `240px`
- Priority: P1
- Steps: Открыть страницу при `1440×900` (Chromium, Firefox), проверить поля single/range, форму, блок границ, кастомный разделитель ` → `, `disabled`/`readonly`, `ar-SA` RTL и узкий контейнер `240px`.
- Expected result: Иконка календаря видна справа (в RTL слева), `docOverflowX: false`, все 10 полей рендерятся без наложений.

### [TC-VIS-002] Тёмная тема `.d1-dark` и адаптивный popup (`menu` на десктопе `>= 768px`, `modal` на мобильных `< 768px`)
- Priority: P1
- Expected result: В `.d1-dark` и светлой теме контраст и позиционирование корректны; на десктопе открывается всплывающее меню у поля (`--sys-type-body: "--MENU--"`, `data-window-menu="menu"`, `width: auto`), на мобильных — центрированное модальное окно (`--sys-type-body: "--MENU-WINDOW--"`, `data-window-menu="modal"`).

## INT — Функциональное поведение

### [TC-INT-001] Открытие popup (клик), выбор даты, `confirm` и автозакрытие
- Priority: P1
- Expected result: Открывается `Window` с `DatePicker`; выбор `20` и клик `OK` обновляют видимый текст (`20 May 2026`), live readout (`2026-05-20`), скрытый `<input type="hidden">` и закрывают окно (`openWindows: 0`).

### [TC-INT-002] Закрытие по `Escape` и очистка через кнопку `×`
- Priority: P1
- Expected result: `Escape` закрывает окно без изменения подтверждённого значения (`20 May 2026`); кнопка очистки очищает поле (`""`).

### [TC-INT-003] Интеграция с `D1Form`, нативный `FormData` и `Reset Form`
- Priority: P1
- Expected result: `Submit Form` сериализует `bookingDate` и `stayRange` (`2026-05-20,2026-05-25`) в `FormData`; `Reset Form` сбрасывает значения.

## BND — Граничные условия

### [TC-BND-001] `disabled`, `readonly` и `Mounted` (`v-if`)
- Priority: P1
- Expected result: Клик по `disabled` и `readonly` полям НЕ открывает popup (`openCountAfterClicks: 0`); переключение `Mounted` (`v-if`) размонтирует и повторно монтирует поле без ошибок.

## RSP — Адаптивность

### [TC-RSP-001] Брейкпоинт `768px` / `767px` и мобильные viewport `375×812`, `320×568`
- Priority: P1
- Expected result: При `768px` — `menu` (`"--MENU--"`), при `767px`, `375×812`, `320×568` — `modal` (`"--MENU-WINDOW--"`), `bodyFitsViewport: true`, `docOverflowX: false`.

## A11Y — Доступность

### [TC-A11Y-001] `aria-haspopup="dialog"`, `aria-expanded`, связь `id`/`label`, `Escape`
- Priority: P1
- Expected result: Все 10 полей имеют `id`, связанный `<label for>`, `aria-haspopup="dialog"`; при открытии `aria-expanded="true"`; `Escape` закрывает popup.

## LOG — Ошибки и рантайм

### [TC-LOG-001] Чистая консоль (Chrome, Firefox)
- Priority: P1
- Expected result: `0` `console.error` и `0` `pageerror`.
