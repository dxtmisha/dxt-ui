# Test Cases: `D1InputImage` (`InputImage`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): Light / LTR (`1440×900`) — `Basic`, `Sizes` (`sm`, `md`, `lg`), `Counters/Customization/Slots`, `States`, `Expose`, `Events`, `Narrow 240px`.
- `TC-VIS-002` (P1): Dark (`html.d1-dark`, `1440×900`) — контраст dropzone, scrim, crop-рамки, кнопок действий и состояний.
- `TC-VIS-003` (P1): RTL (`html[dir="rtl"]`, `1440×900`) — `Back →`, зеркалирование подписей, действий и crop-области.

## INT — Интерактивность и состояния
- `TC-INT-001` (P0): `Set Image 1`, `Set Image 2`, `Clear`, удаление кнопкой `Cancel` внутри действий, переключение `--hasImage` и видимости dropzone.
- `TC-INT-002` (P1): Динамические переключатели `Disabled`, `Readonly`, `Skeleton` (`actions` скрываются, `tabindex` у `CropArea` снимается).
- `TC-INT-003` (P0): Expose API (`open()`, `clear()`, `setValue()`, `getValue()`, `checkValidity()`, `getValidationMessage()`) и реальная загрузка файлов (валидный PNG/SVG, невалидный `.txt`, превышение `maxFileSize`).
- `TC-INT-004` (P1): Интерактивное перетаскивание ручки `CropArea` с обновлением `crop`.
- `TC-INT-005` (P1): Жизненный цикл `v-if` (unmount/remount).

## BND — Граничные случаи
- `TC-BND-001` (P1): Узкий контейнер `240px` и отображение счётчиков (`max-pixel="2000"`, `counter-type="size"`, `counter-type="hide"`).

## RSP — Адаптивность
- `TC-RSP-001` (P1): `768×1024`, `overflowEstimatePx === 0`.
- `TC-RSP-002` (P1): `375×812`, `overflowEstimatePx === 0`.
- `TC-RSP-003` (P1): `320×568`, `overflowEstimatePx === 0`.

## A11Y — Доступность
- `TC-A11Y-001` (P0): `role`, `aria-labelledby`, `aria-describedby`, `for` на `FieldLabel`, доступное имя и видимый фокус `Tab` на `<input type="file">` при `--hasImage`.

## LOG — Состояние рантайма
- `TC-LOG-001` (P1): `0` ошибок консоли и `0` ответов `>= 400`.
