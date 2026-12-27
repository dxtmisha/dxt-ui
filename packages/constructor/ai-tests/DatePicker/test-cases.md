# Тест-кейсы: `D1DatePicker` (`DatePicker`)

- **Демо-страница**: `http://127.0.0.1:5175/component-date-picker`
- **Конструктор**: `packages/constructor/src/constructors/DatePicker/`
- **UI-компонент**: `packages/d1/src/components/Ui/DatePicker/`

## VIS — Визуальное отображение и дизайн-токены

### [TC-VIS-001] Панель с заголовком, одинарным разделителем `#actions`, `compMod.modeToggle`, палитрами и слотами
- Priority: P1
- Steps: Открыть страницу при `1440×900`, проверить песочницу, блок ручного ввода, блок `autoConfirm` (`emerald`), блок слотов `#header`/`#footer`/`#dayExtra` (`rose`).
- Expected result: Ровно один `.d1-datePicker__actions` на панель (`nestedActionsCount: 0`), кнопка `modeToggle` — круглая текстовая (`compMod.modeToggle`), `docOverflowX: false`.

### [TC-VIS-002] RTL (`ar-SA`) и тёмная тема `.d1-dark`
- Priority: P2
- Expected result: Блок `ar-SA` зеркалится корректно, `.d1-dark` сохраняет контраст.

## INT — Функциональное поведение

### [TC-INT-001] Черновик `draftValue` и подтверждение `confirm` (без двойного emit)
- Priority: P1
- Steps: Кликнуть по дню `18` (проверить, что коммит остался `14`, черновик стал `18`), затем нажать `OK`.
- Expected result: Событие `confirm` срабатывает ровно 1 раз (`confirmHits: 1`), `Committed` обновляется.

### [TC-INT-002] Отмена `cancel` и экспортируемые методы (`toggleMode`, `setMode`, `setValue`, `clear`)
- Priority: P1
- Expected result: `cancel` откатывает черновик к подтверждённому значению; программные методы обновляют состояние и лог.

### [TC-INT-003] Ручной ввод (`inputMode`) и валидация `min`/`max`
- Priority: P1
- Expected result: Поля ввода отображаются, выход за `min`/`max` блокирует подтверждение, валидная дата разблокирует и сохраняется.

## BND — Граничные условия

### [TC-BND-001] `autoConfirm`, скрытые `header`/`actions`, `disabledDates`, `disabled`, `readonly`, `isSkeleton`, `Mounted`
- Priority: P2
- Expected result: Все режимы и `v-if` работают без ошибок.

## RSP — Адаптивность

### [TC-RSP-001] Мобильные viewport `375×812` и `320×568`
- Priority: P2
- Expected result: `overflowX: false`.

## A11Y — Доступность

### [TC-A11Y-001] `aria-label`, `aria-pressed` на кнопке переключения режима и доступные подписи полей ввода
- Priority: P1
- Expected result: Все атрибуты соответствуют WAI-ARIA.

## LOG — Ошибки и рантайм

### [TC-LOG-001] Чистая консоль (Chromium, Firefox, Safari)
- Priority: P1
- Expected result: `0` `console.error` и `0` `pageerror`.
