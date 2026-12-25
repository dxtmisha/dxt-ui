# Тест-кейсы Chip (`D1Chip`)

Стенд: `http://127.0.0.1:4173/component-chip` (`packages/demo/src/pages/components/DemoChipPage.vue`).

## VIS — Визуальный рендеринг

### [TC-VIS-001] Базовые чипы, иконки, 4 размера, 24 палитры, `inverse`, состояния и варианты (Light/LTR)
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`1440×900`, Light/LTR)
- Ожидаемый результат: `117` чипов без переполнения; размеры `24`/`32`/`40`/`48px`; `25` элементов в группе палитр; `text-align`: `left`/`center`/`right` соответствуют `justify-content`.

### [TC-VIS-002] Тёмная тема (`html.d1-dark`)
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`1440×900`, `html.d1-dark`)
- Ожидаемый результат: Все палитры (включая `black`/`white`), `selected`, `assistive`, `disabled` и `loading` читаемы.

### [TC-VIS-003] RTL-направление (`dir="rtl"`)
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`1440×900`, `dir="rtl"`)
- Ожидаемый результат: Иконки, `iconDir` и `trailingDirOnly` зеркалируются, горизонтального переполнения нет.

## INT — Интерактивность и состояния

### [TC-INT-001] Переключение `selected` по клику
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit
- Ожидаемый результат: `Click to Select` переключает класс `d1-chip--selected` (`false -> true`).

### [TC-INT-002] События (`click`, `Enter`, `Space`), `value: 0`, fallback `index` и `expose`
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit
- Ожидаемый результат: `clickLite` передаёт `value` и `detail`; `value: 0` сохраняется как `0`; без `value` подставляется `index: 9`; `getValue()`/`getDetail()` обновляются после смены данных.

### [TC-INT-003] Блокировка событий в `disabled`, `readonly`, `loading`
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit
- Ожидаемый результат: `Blocked Click Count: 0` после клика, `Enter` и `Space`; `cursor: default`; `d1-chip--loading` выставлен при загрузке.

### [TC-INT-004] Управляемые переключатели (`Skeleton`, `Selected`, `Assistive`, `Rounded`)
- Приоритет: P2
- Окружение: Chromium, Firefox, WebKit
- Ожидаемый результат: `Dynamic Target Chip` получает `d1-chip--selected`, `d1-chip--assistive`, `d1-chip--roundedFull`.

### [TC-INT-005] Формы (`submit`/`reset`) и роутер (`to`) без перезагрузки
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit
- Ожидаемый результат: `Submit Chip` даёт `Form submitted`, `Reset Chip` — `Form reset`; `Router Link (Object)` переходит на `/` с `stayedSameDoc: true`.

### [TC-INT-006] Жизненный цикл (`Toggle Mount`) и потребители (`ChipGroup`, `MenuChip`)
- Приоритет: P2
- Окружение: Chromium, Firefox, WebKit
- Ожидаемый результат: `Mounted Chip`: `1 -> 0 -> 1`; `D1ChipGroup` рендерит встроенные `.d1-chip`.

## BND — Граничные случаи и безопасность

### [TC-BND-001] `""`, `"   "`, `0`, `-42`, `3.14`, Unicode, XSS и узкий контейнер `180px`
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit
- Ожидаемый результат: Значения и Unicode отображаются, XSS экранирован (`<img>`/`<script>` = `0`), длинное слово переносится/обрезается внутри `180px`.

## RSP — Адаптивность

### [TC-RSP-001] Отсутствие переполнения на `1440`, `1024`, `768`, `375`, `320`
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit
- Ожидаемый результат: `scrollWidth <= clientWidth` на всех 5 ширинах.

## A11Y — Доступность

### [TC-A11Y-001] Роли, `aria-disabled`, `labelId`, `axe-core` (WCAG 2.2 AA)
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit (`axe-core` в Chromium)
- Ожидаемый результат: `0` нарушений WCAG 2.2 AA на `Chip`.

### [TC-A11Y-002] Видимый фокус `:focus-visible` по `Tab` и `forced-colors`
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit
- Ожидаемый результат: Контур `4px solid rgba(30, 64, 175, 0.72)`; в `forced-colors: active` выбранный чип имеет `outline-style: solid`.

## LOG — Консоль и сеть

### [TC-LOG-001] Отсутствие ошибок консоли, исключений страницы и упавших запросов
- Приоритет: P1
- Окружение: Chromium, Firefox, WebKit
- Ожидаемый результат: `0` ошибок консоли, `0` `pageerror`, `0` упавших запросов.
