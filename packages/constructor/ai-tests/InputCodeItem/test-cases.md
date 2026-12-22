# Test Cases: `D1InputCodeItem` (`InputCodeItem`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): Light / LTR (`1440×900`) — размеры (`sm`, `md`, `lg`, `display`), состояния (`default`, `hide`, `success`, `error`, `disabled`, `blur`, `skeleton`), все 24 палитры.
- `TC-VIS-002` (P1): Dark (`html.d1-dark`, `1440×900`) — контраст рамок, состояний, placeholder и введённых значений.
- `TC-VIS-003` (P1): RTL (`html[dir="rtl"]`, `1440×900`) — зеркалирование, центрирование и `Back →`.

## INT — Интерактивность и состояния
- `TC-INT-001` (P1): Динамические переключатели (`Disable`, `Hide`, `Success`, `Error`, `Blur`, `Skeleton`) и отображение точки `•` при `hide`.
- `TC-INT-002` (P0): Цифровая навигация по соседним ячейкам (`move: true`), автопереход, стрелки, `Backspace` на заполненной/пустой ячейке, отклонение недопустимых символов, многосимвольная вставка.
- `TC-INT-003` (P1): Буквенно-цифровой `match`, `move: false`, `hex`, проверка IME.
- `TC-INT-004` (P0): Expose API (`set`, `reset`, `toFocus`, `setTabindex`, `getValue`, `index`) и блокировка событий на `disabled`.
- `TC-INT-005` (P1): Интеграция с `<form>` и цикл монтирования `v-if`.

## BND — Граничные случаи
- `TC-BND-001` (P1): Пустой/пробельный placeholder, все `inputMode`, отсутствие `index`, узкий контейнер `240px`.

## RSP — Адаптивность
- `TC-RSP-001` (P1): `768×1024`, `overflowEstimatePx === 0`.
- `TC-RSP-002` (P1): `375×812`, `overflowEstimatePx === 0`.
- `TC-RSP-003` (P1): `320×568`, `overflowEstimatePx === 0`.

## A11Y — Доступность
- `TC-A11Y-001` (P1): `aria-label` (1-based и строковый), `aria-invalid`, `aria-disabled`, roving `tabindex`, `Tab`.

## LOG — Состояние рантайма
- `TC-LOG-001` (P1): `0` ошибок консоли и `0` ответов `>= 400`.
