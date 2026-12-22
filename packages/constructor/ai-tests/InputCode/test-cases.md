# Test Cases: `D1InputCode` (`InputCode`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): Light / LTR (`1440×900`) — `Basic`, `Dynamic Length`, размеры (`sm`, `md`, `lg`, `display`), `Success`/`Loading`/`loading-only`, `Validation`/`Warning`/`Disabled`, `Hide`/`Alpha`/`Skeleton`, `Slots`.
- `TC-VIS-002` (P1): Dark (`html.d1-dark`, `1440×900`) — контраст рамок, состояний и **заполненных ячеек** (`1 2 3 4`, `A 1`).
- `TC-VIS-003` (P1): RTL (`html[dir="rtl"]`, `1440×900`) — порядок ячеек, `Back →`, арабский пример `ic-rtl`.

## INT — Интерактивность и состояния
- `TC-INT-001` (P0): Реальный ввод `1,2,3,4`, отклонение `'a'`, `Backspace` с конца и из середины с уплотнением (`1234 -> 134`), `ArrowLeft`/`ArrowRight`, отсутствие эхо-эмита при `Set 4291`.
- `TC-INT-002` (P1): Динамический `length` (`6 -> 4 -> 6`), переключатели `Validation`/`Disabled`, `Hidden PIN` (`•`), `Alphanumeric`.
- `TC-INT-003` (P0): Expose API (`set`, `getValue`, `toFocus`, `reset`), `FormData` (единый hidden `form-otp`), `v-if` mount/unmount.

## BND — Граничные случаи
- `TC-BND-001` (P1): Узкий контейнер `260px` (6 ячеек), мультиязычность, RTL, XSS-экранирование (`img=0`).

## RSP — Адаптивность
- `TC-RSP-001` (P1): `768×1024`, `overflowEstimatePx === 0`.
- `TC-RSP-002` (P1): `375×812`, `overflowEstimatePx === 0`.
- `TC-RSP-003` (P1): `320×568`, `overflowEstimatePx === 0`.

## A11Y — Доступность
- `TC-A11Y-001` (P1): `role="group"`, `aria-labelledby`, `aria-describedby`, отсутствие `aria-labelledby` при `loading`-only, `aria-invalid`, `aria-disabled`, roving `tabindex`, `Tab`.

## LOG — Состояние рантайма
- `TC-LOG-001` (P1): `0` ошибок консоли и `0` ответов `>= 400`.
