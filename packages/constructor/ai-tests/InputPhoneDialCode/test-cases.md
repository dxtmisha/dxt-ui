# Test Cases: `D1InputPhoneDialCode` (`InputPhoneDialCode`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): Light / LTR (`1440×900`) — отображение всех 12 секций, флагов, `labelType` (`none`, `code`, `name`), `iconArrowDown` (`default`, `expand_more`, `arrow_drop_down`, `undefined`, `null`).
- `TC-VIS-002` (P1): Dark (`html.d1-dark`, `1440×900`) — контраст флагов, кодов, границ и текста.
- `TC-VIS-003` (P1): RTL (`html[dir="rtl"]`, `1440×900`) — направление кодов (`labelDir: 'ltr'`, `unicodeBidi: 'isolate'`) и swap-отступов на readonly-кнопке.

## INT — Интерактивность и состояния
- `TC-INT-001` (P0): Двусторонняя привязка `v-model:model-selected`, `v-model:selected` и `:value + @update:selected`.
- `TC-INT-002` (P1): Динамическое переключение `label-type` (`none` / `code` / `name`).
- `TC-INT-003` (P1): Динамические флаги `disabled`, `readonly`, `isSkeleton` (скрытие стрелки и скелетон).
- `TC-INT-004` (P0): Заблокированные действия (`disabled`, `readonly`, `country-list="['RU']"`), `Blocked Trigger Count === 0`.
- `TC-INT-005` (P0): `country-list` (сгруппированные подкоды `DO`/`VA`, одиночная `['RU']`, одиночная многокодовая `['DO']`, пустой `[]`).
- `TC-INT-006` (P1): Поиск (`filterMode`, `highlightLengthStart`, `showSearch: false`) и локализация (`en` / `ru` / `vi`).
- `TC-INT-007` (P0): Выбор страны (`DE`) и события (`click`, `clickLite`, `update:selected`, `update:modelSelected`, `updateValue`, `window`).

## BND — Граничные случаи
- `TC-BND-001` (P1): `value=""`, `value="   "`, `value="ZZ"`, узкий контейнер `240px` (`BA`), unmount/remount.

## RSP — Адаптивность
- `TC-RSP-001` (P1): `768×1024`, отсутствие горизонтального переполнения.
- `TC-RSP-002` (P1): `375×812`, отсутствие горизонтального переполнения.
- `TC-RSP-003` (P1): `320×568`, отсутствие горизонтального переполнения.

## A11Y — Доступность
- `TC-A11Y-001` (P0): `aria-label`, `aria-haspopup`, `aria-expanded`, target size `>= 24×24px`, `Escape` и возврат фокуса при `disableFocusReturn: false`.

## LOG — Состояние рантайма
- `TC-LOG-001` (P1): `0` ошибок консоли, `0` предупреждений, `0` упавших запросов.
