# Тест-кейсы: `D1InputDate` (`InputDate`)

- **Демо-страница**: `http://127.0.0.1:5175/component-input-date`
- **Конструктор**: `packages/constructor/src/constructors/InputDate/`
- **UI-компонент**: `packages/d1/src/components/Ui/InputDate/`

## VIS — Визуальное отображение и дизайн-токены

### [TC-VIS-001] Поля single/range, разделитель `rangeSeparator`, состояния, RTL (`ar-SA`) и узкий контейнер `240px`
- Priority: P1
- Steps: Открыть страницу при `1440×900`, проверить поля single/range, форму, блок границ (`ru-RU`), кастомный разделитель ` → `, `disabled`/`readonly`, `ar-SA` RTL и узкий контейнер `240px`.
- Expected result: Иконка календаря видна справа (в RTL слева), подписи и значения не обрезаются, `docOverflowX: false`.

### [TC-VIS-002] Тёмная тема `.d1-dark` и открытое всплывающее окно `Window`
- Priority: P2
- Expected result: В `.d1-dark` и внутри открытого `Window` контраст и позиционирование корректны.

## INT — Функциональное поведение

### [TC-INT-001] Открытие popup (`toOpen()` / клик), выбор даты, `confirm` и автозакрытие
- Priority: P1
- Expected result: Открывается `Window` с `DatePicker`; выбор и `OK` обновляют видимый текст, скрытый `<input type="hidden">` и закрывают окно.

### [TC-INT-002] Закрытие по `Escape` / `toClose()`, `toFocus()`, `clear()` и `cancel`
- Priority: P1
- Expected result: `cancel` и `Escape` закрывают окно без изменения подтверждённого значения; `clear()` очищает поле и скрытый input.

### [TC-INT-003] Интеграция с `D1Form`, нативный `FormData` и `Reset Form`
- Priority: P1
- Expected result: `Submit Form` сериализует `bookingDate` и `stayRange` (ISO CSV) в `FormData`; `Reset Form` сбрасывает значения.

## BND — Граничные условия

### [TC-BND-001] `min`/`max`, `disabledDates`, `disabled`, `readonly`, `Mounted` (`v-if`)
- Priority: P2
- Expected result: `disabled`/`readonly` не открывают popup; `v-if` монтирование/размонтирование без ошибок.

## RSP — Адаптивность

### [TC-RSP-001] Мобильные viewport `375×812` и `320×568`
- Priority: P2
- Expected result: `overflowX: false`.

## A11Y — Доступность

### [TC-A11Y-001] `aria-haspopup="dialog"`, связь `id`/`label`, фокус
- Priority: P1
- Expected result: Все поля корректно связаны с `<label>` и объявляют диалог.

## LOG — Ошибки и рантайм

### [TC-LOG-001] Чистая консоль (Chromium, Firefox, Safari)
- Priority: P1
- Expected result: `0` `console.error` и `0` `pageerror`.
