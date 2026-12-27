# Отчёт о визуальном и функциональном тестировании: `TableFlexRecord` (`D1TableFlexRecord`)

## 1. Executive Summary

- **Компонент:** `D1TableFlexRecord` (`packages/d1/src/components/Ui/TableFlexRecord/D1TableFlexRecord.vue`) → `TableFlexRecordDesign` / `TableFlexRecord` / `TableFlexRecordLazy` (`packages/constructor/src/constructors/TableFlexRecord/`)
- **Демо-стенд:** `http://127.0.0.1:4175/component-table-flex-record` (`packages/demo/src/pages/components/DemoTableFlexRecordPage.vue`)
- **Дата и время прогона:** `2026-12-25T21:49:39Z` (`2026-12-26 04:49 +07:00`, повторный прогон после обновления демо-страницы; Vite HMR подтвердил обновление вживую)
- **Окружение и версии браузеров:**
  - OS: macOS
  - Google Chrome (Blink): `159.0.8154.113` (полная матрица + `axe-core` Light/Dark + `forced-colors` + `prefers-reduced-motion` + WCAG 1.4.12 + responsive `1920×1080`..`320×568`)
  - Mozilla Firefox (Gecko): `162.0.1` (Light/Dark/RTL, ключевые интеракции, `stickyScroll`, responsive `1440×900` / `375×812`, логи)
  - WebKit: `27.2` (Light/Dark/RTL, ключевые интеракции, `stickyScroll`, responsive `1440×900` / `375×812`, логи)
  - **iOS Simulator (`xcrun simctl` / Mobile Safari):** недоступен в окружении (`xcrun: error: unable to find utility "simctl"`), нативное мобильное тестирование iOS Safari не выполнялось.
- **Скрипт прогона:** `/Users/tung/.gemini/antigravity/brain/4a365c5e-709f-457e-9866-2dac56ab2856/scratch/pw_TableFlexRecord.mjs` (вне репозитория; стандартный `write_file` ограничивает запись путём текущего artifact dir)
- **Итоговые счётчики (34 кейса в матрице):**
  - ✅ Пройдено: **32**
  - ⚠️ Предупреждения (только оболочка демо): **2** (`TC-A11Y-001`, `TC-A11Y-002` — 0 нарушений внутри `D1TableFlexRecord`)
  - ❌ Провалено: **0**
  - ⏭️ Пропущено: **0**
- **Покрытие контракта:** Проверены `role="row"`, `data-key`, `columns`, `item`, `colspan`, `*none`, `description`, `tableItemAttrs` (`labelClamp`, `dividerX`, `dividerY`), `tableItemColumnAttrs` (`align`), `lazy` + `IntersectionObserver`, `defaultHeight` (`48`, `80`, `'4rem'`, `'56'`, `0`, `-10`, `undefined`), `isHeader` + `@sort`, `isFoot`, по-ячеечный `isHeader`, слоты `#header-<col>`, `#header-default`, `#foot-<col>`, `#foot-default`, `#<col>`, `#default`, состояния `selected` / `disabled` / `isSkeleton`, переходы `stickyTop` (строка и ячейка) на `lazy: true` строках, скролл `stickyTop` + `stickyLeft`, Light / Dark / RTL, `forced-colors`, `prefers-reduced-motion`, WCAG 1.4.12, XSS-экранирование, пустые `columns: []`, `v-if` unmount/remount.
- **Изменения в демо-странице (`DemoTableFlexRecordPage.vue`):** Добавлены интерактивные переключатели `Toggle StickyTop Row` и `Toggle Per-Cell StickyTop` на `lazy: true` строках, дополнительные значения `defaultHeight` (`'56'`, `0`, `-10`, `undefined`), слот `#header-default`, `dividerX`/`dividerY` на базовых строках, длинный неразрывный токен и арабский RTL-текст, строка с пустыми `columns: []` (`aria-hidden="true"` внутри `role="table"`), `tabindex="0" role="region" aria-label="..."` на двух скролл-контейнерах, `min-width: 1600px` и `:sticky-left="['id']"` для реального горизонтального скролла на `1440×900`, уточнён текст слота `#header-id` (`(Row Header Slot)`). ESLint (`--fix`) прошёл с кодом `0`, Vite HMR отдал изменения наживую (`hmrUpdatedDemoDetected: true`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендеринг в светлой теме (Chrome, `1440×900`) | ✅ | `div[role="row"]`, `display: flex`, `width: 1280px`; заголовок/строки `29px` и `49px` (с `description`); `colspan=2` центрирован, `*none` скрыт, пунктирные `dividerX` (`1px`, у последней ячейки `0px`) и `dividerY` (`1px`). Нижние `lazy`-строки вне viewport корректно скрыты до скролла. | `![TC-VIS-001](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Рендеринг в тёмной теме (Chrome, `1440×900`, `.d1-dark`) | ✅ | Читаемый контрастный текст, корректная тонировка `selected`, приглушённый `disabled`, непрозрачный фон `stickyTop`/`stickyLeft`, артефакты отсутствуют. | `![TC-VIS-002](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | Рендеринг в RTL-режиме (Chrome, `1440×900`, `dir="rtl"`) | ✅ | Колонки зеркалированы (`ID` справа `left: 1104px`, `Name` слева `left: 848px`), `align: 'right'` пересчитался в `left`, `align: 'left'` в `right`, `dividerX` на логическом trailing-крае, `pageOverflow: false`. | `![TC-VIS-003](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Форматы `defaultHeight` на ленивых строках (`48`, `80`, `'4rem'`) | ✅ | Inline `--d1-tableFlexRecord-sys-minHeight` равен `48px`, `80px`, `4rem` во всех 3 движках. | — |
| `TC-VIS-005` | Варианты слотов, `isFoot`, по-ячеечный `isHeader`, `isSkeleton` | ✅ | `#foot-salary` → `$156,400 (foot-salary)`, `#foot-default` → `id: Total ...`, `#header-id` → `Engineering (Row Header Slot)`, `#header-default` → `[id] Col ID ...`, `#status` → `D1Chip Active`. В `D1Skeleton` рендерится `.d1-skeleton__textVariant` без дублирования разметки. | `![TC-VIS-005](./screenshots/TC-VIS-005-chrome-slots-skeleton.png)` |
| `TC-VIS-006` | Кросс-браузерный рендеринг: Firefox (`162.0.1`, Light/Dark/RTL) | ✅ | Идентичная геометрия (`1280px`, `29px`/`49px`), `darkApplied: true`, RTL зеркалирование (`idLeft: 1104`, `nameLeft: 848`). | `![TC-VIS-006](./screenshots/TC-VIS-006-firefox-light-1440x900.png)` |
| `TC-VIS-007` | Кросс-браузерный рендеринг: WebKit (`27.2`, Light/Dark/RTL) | ✅ | Идентичная геометрия (`1280px`, `29px`/`49px`), `:has(> .d1-tableFlexItem--stickyTop)` работает, `darkApplied: true`, RTL зеркалирование (`idLeft: 1104`, `nameLeft: 848`). | `![TC-VIS-007](./screenshots/TC-VIS-007-webkit-light-1440x900.png)` |

### INT — Функциональное поведение и интерактивные состояния

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Базовые привязки (`role="row"`, `data-key`, `colspan`, `*none`, `align`) | ✅ | Проверено в Chrome, Firefox и WebKit: `data-key="1"`, `"2"`, `"header-basic"`, `data-colspan="2"`, класс `d1-tableFlexRecord--none` на `*none`. | — |
| `TC-INT-002` | Переключение `lazy` и скролл в `IntersectionObserver` контейнере | ✅ | В Chrome, Firefox, WebKit: до скролла `lazy-16` скрыт (`--lazy--hidden`, `childCount: 0`, `height: 48px`); после скролла — `--lazy--visible`, `5` ячеек; `Toggle Lazy` снимает `--lazy` со всех строк (`Lazy Enabled: false`). | — |
| `TC-INT-003` | Динамическое изменение `defaultHeight` (`80`, `'4rem'`, `'56'`, `0`, `-10`, `undefined`, `48`) | ✅ | На `lazy-1` получены: `80px`, `4rem`, `56px`, `0px`, `""` (для `-10`), `""` (для `undefined`), `48px`. | — |
| `TC-INT-004` | Сортировка в `isHeader` (`@sort`) и `Reset Sort` | ✅ | Во всех 3 движках: клик по `Role` → `{"column":"role","dir":"asc"}`, повторный клик → `desc`, `Reset Sort` → `Sort Column: none`, `Sort Dir: none`. | — |
| `TC-INT-005` | Интерактивное переключение `selected` и `disabled` | ✅ | Во всех 3 движках: `aria-selected`/`aria-disabled` переходят `null` → `"true"` → оба `"true"` → `null` (без ложных `"false"`). | — |
| `TC-INT-006` | Переходы `stickyTop` на не-заголовочных `lazy: true` строках (row-level и per-cell) | ✅ | Во всех 3 движках: при активном `stickyTop` обе строки без `--lazy` (`position: sticky`, `top: 0px`, `z-index: 20`, 5 ячеек); при выключении получают `--lazy` и `52px` (`sticky-dynamic-lazy` видима, `sticky-per-cell-lazy` уходит в `--lazy--hidden` с `0` ячеек); при возврате `stickyTop` обе вновь `sticky` с 5 ячейками. | — |
| `TC-INT-007` | Скролл `stickyTop` и `stickyLeft` (вертикальный и горизонтальный) | ✅ | `containerScrollWidth: 1600px`, `clientWidth: 1280px`. При `scrollTop: 41, scrollLeft: 240` во всех 3 движках: `sticky-header` удержан на `headerTopDelta: 0`, ячейка `ID` (`stickyLeft`) удержана на `leftDelta: 0` (`z-index: 20` в шапке, `z-index: 16` в теле, непрозрачный `rgb(255, 255, 255)`), `Name` ушла под неё на `leftDelta: 80px`. | `![TC-INT-007](./screenshots/TC-INT-007-chrome-sticky-scroll.png)` |
| `TC-INT-008` | Переключение `isSkeleton` | ✅ | `activeCount` переключается `1` → `0` (`Skeleton Active: false`), при возврате `1`. | `![TC-VIS-005b](./screenshots/TC-VIS-005b-chrome-skeleton.png)` |

### BND — Граничные случаи, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Граничные значения (`0`, `*none`, Unicode/emoji/Arabic RTL, длинный неразрывный токен) | ✅ | `cell0 === "0"`, `status` имеет `d1-tableFlexRecord--none`, `cell1 === "Привет · Học tiếng Việt · مرحبا بالعالم · 🚀"`, `cell4` имеет `overflow-wrap: anywhere`. В контейнере `300px` строка ровно `266px` (`scrollWidth === clientWidth === 266`). | `![TC-BND-001](./screenshots/TC-BND-001-chrome-boundary.png)` |
| `TC-BND-002` | XSS-экранирование строкового контента | ✅ | `hasInjectedImg: false`, `cell2 === "<img src=x onerror=alert(1)>"`, `dialogs: []` во всех 3 движках. | — |
| `TC-BND-003` | Пустые `columns: []` и `item: {}` | ✅ | Строка `data-key="empty-columns"` рендерится без ошибок с `childCount: 0` (в демо помечена `aria-hidden="true"` внутри `role="table"`). | — |
| `TC-BND-004` | `v-if` размонтирование и повторное монтирование | ✅ | После `Toggle Mount` `data-key="boundary"` удалена (`0`), после повторного нажатия восстановлена (`1`), ошибок в консоли нет. | — |

### RSP — Адаптивная вёрстка

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | `1920×1080` (Chrome) | ✅ | `scrollWidth: 1920 === clientWidth: 1920`, `hasPageOverflow: false`. | — |
| `TC-RSP-002` | `1440×900` (Chrome, Firefox, WebKit) | ✅ | `scrollWidth: 1440 === clientWidth: 1440` во всех 3 движках. | — |
| `TC-RSP-003` | `1024×768` (Chrome) | ✅ | `scrollWidth: 1024 === clientWidth: 1024`, `hasPageOverflow: false`. | — |
| `TC-RSP-004` | `768×1024` (Chrome) | ✅ | `scrollWidth: 768 === clientWidth: 768`, `hasPageOverflow: false`. | — |
| `TC-RSP-005` | `375×812` (Chrome, Firefox, WebKit) | ✅ | `scrollWidth: 375 === clientWidth: 375` во всех 3 движках; широкая sticky-таблица остаётся внутри своего скролл-контейнера. | `![TC-RSP-005](./screenshots/TC-RSP-005-chrome-375x812.png)` |
| `TC-RSP-006` | `320×568` (Chrome, WCAG 1.4.10 Reflow) | ✅ | `scrollWidth: 320 === clientWidth: 320`, `hasPageOverflow: false`, контент переносится через `wrapAnywhere`. | `![TC-RSP-006](./screenshots/TC-RSP-006-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `axe-core` в Light теме (Chrome) | ⚠️ | **0 нарушений внутри `D1TableFlexRecord`** (`35` пройдено). Внешняя оболочка демо имеет 2 предуществующих нарушения: `document-title` (отсутствует `<title>` в `packages/demo/index.html`) и `heading-order` (`D1Page` `h1` → `D1Group` `h4`). | — |
| `TC-A11Y-002` | `axe-core` в Dark теме (Chrome) | ⚠️ | **0 нарушений внутри `D1TableFlexRecord`** (`35` пройдено). Внешняя оболочка демо имеет те же 2 предуществующих нарушения: `document-title` и `heading-order`. | — |
| `TC-A11Y-003` | Семантика ARIA, клавиатура (`Tab`/`Enter`), `:focus-visible`, цели WCAG 2.5.8 | ✅ | `Tab` фокусирует чип сортировки внутри `D1TableFlexRecord` (`matchesFocusVisible: true`, `outline: 4px solid rgba(30, 64, 175, 0.72)`), `Enter` запускает сортировку (`none` → `id`). Все 6 интерактивных целей имеют размер `>= 24×24px` (`24×24px` для иконок, `55.1×24px` для чипа `Active`). | — |
| `TC-A11Y-004` | `forced-colors: active` (Chrome) | ✅ | `selected` получает системный `outline: 2px solid rgba(5, 0, 73, 0.8)` (`Highlight`), `disabled` получает `color: rgb(96, 0, 0)` (`GrayText`), `opacity: 1`; разделители чётко видимы. | `![TC-A11Y-004](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |
| `TC-A11Y-005` | `prefers-reduced-motion: reduce` (Chrome) | ✅ | `matchMedia('(prefers-reduced-motion: reduce)').matches === true`, `transitionDuration: 0s` на строках и ячейках. | — |
| `TC-A11Y-006` | Переопределение интервалов текста WCAG 1.4.12 (Chrome) | ✅ | При `line-height: 1.5; letter-spacing: 0.12em; word-spacing: 0.16em` проверены `42` строки: `clippedRows: []`, `pageOverflow: false`. | — |

### LOG — Здоровье рантайма, консоль и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Google Chrome (`159.0.8154.113`) | ✅ | `consoleErrors: []`, `consoleWarnings: []`, `pageErrors: []`, `failedRequests: []`. | — |
| `TC-LOG-002` | Mozilla Firefox (`162.0.1`) | ✅ | `consoleErrors: []`, `consoleWarnings: []`, `pageErrors: []`, `failedRequests: []`. (Примечание: `packages/demo/index.html` в ряде окружений вызывает Quirks Mode notice в Firefox — проблема оболочки демо, в данном прогоне не проявилась.) | — |
| `TC-LOG-003` | WebKit (`27.2`) | ✅ | `consoleErrors: []`, `consoleWarnings: []`, `pageErrors: []`, `failedRequests: []`. | — |

---

## 3. Engineering & UX Audit

1. **Изоляция `stickyTop` + `lazy` выполнена корректно:** Строки с `stickyTop` (как на уровне пропса строки, так и на уровне отдельной ячейки `item[column].stickyTop`) никогда не переводятся в `lazy`, а при динамическом снятии `stickyTop` плавно переходят в `TableFlexRecordLazy` с сохранением `--d1-tableFlexRecord-sys-minHeight` и корректной отпиской наблюдателя при обратном переходе.
2. **Несколько `stickyLeft` колонок без родительского `D1TableFlex`:** Наблюдение по архитектуре (не баг `TableFlexRecord` сам по себе): в `TableItem/style.scss` все ячейки с `--stickyLeft` используют `left: ui.v('??sys.sticky.left', 0)`. При автономном использовании `D1TableFlexRecord` без родителя, вычисляющего смещения колонок, передача нескольких колонок в `:sticky-left="['id', 'name']"` даст `left: 0px` обеим ячейкам и приведёт к перекрытию при горизонтальном скролле. В демо-странице автономного компонента это исправлено на `:sticky-left="['id']"` с `min-width: 1600px`.
3. **Пустая строка `columns: []` и `role="row"`:** По контракту юнит-тестов (`TableFlexRecord.test.ts`), `TableFlexRecord` всегда рендерит `<div role="row">`, даже если `columns` пуст. Если такую строку отрендерить внутри `<div role="table">` без `aria-hidden="true"`, `axe-core` фиксирует `aria-required-children`. В реальных таблицах пустые строки с 0 колонками не должны попадать в дерево доступности; на демо-стенде строка-заглушка `empty-columns` помечена `aria-hidden="true"`.
4. **Оболочка демо-страницы:** `axe-core` стабильно сообщает о двух предуществующих замечаниях оболочки демо (`document-title` в `packages/demo/index.html` и `heading-order` `h1`→`h4` из `D1Page`→`D1Group`). Внутри `D1TableFlexRecord` нарушений `0`.
5. **Исправление контейнеров прокрутки в демо:** На первом прогоне `axe-core` указал на `scrollable-region-focusable` у двух `.demo-table-flex-record-page__scroll` в `DemoTableFlexRecordPage.vue`. Добавление `tabindex="0" role="region" aria-label="..."` полностью устранило оба нарушения на повторном прогоне.
6. **iOS Simulator:** `xcrun simctl` отсутствует в среде, поэтому мобильное поведение на реальном iOS Safari/виртуальной клавиатуре не проверялось (эмуляция viewport `375×812` и `320×568` пройдена в Blink/Gecko/WebKit).

---

## 4. Active Failure & Regression Log

Активных дефектов P0–P3 в компоненте `TableFlexRecord` / `D1TableFlexRecord` **не обнаружено** (`0 ❌`).

| Дата | Кейс | Тип | Описание и статус |
| --- | --- | --- | --- |
| `2026-12-26` | `TC-A11Y-001` / `TC-A11Y-002` | Demo fix (closed) | На первом прогоне зафиксированы `aria-required-children` (на добавленной демо-заглушке `empty-columns`) и `scrollable-region-focusable` (на `.demo-table-flex-record-page__scroll`). Исправлено в `DemoTableFlexRecordPage.vue`, перепроверено через Vite HMR + Playwright: `0` нарушений внутри `D1TableFlexRecord`. |
| `2026-12-26` | `TC-INT-007` | Demo fix (closed) | На первом прогоне `--wide` имел `min-width: 720px` (< `1280px` контейнера), поэтому горизонтального скролла не возникало. Исправлено на `min-width: 1600px` + `:sticky-left="['id']"`, перепроверено в Chrome/Firefox/WebKit (`scrollWidth: 1600`, `scrollLeft: 240`, `leftDelta: 0`). |
| `2026-12-26` | `TC-A11Y-001` / `TC-A11Y-002` | Demo wrapper (known ⚠️) | Предуществующие `document-title` и `heading-order` (`D1Page` `h1` → `D1Group` `h4`) вне зоны ответственности `TableFlexRecord`. |


---

## Регрессионный кроссплатформенный прогон (2026-12-26)

- **Стенд:** `http://127.0.0.1:4186/component-table-flex-record` (`Chrome 159`, `Firefox 162`, `WebKit 27.2`).
- **Результат:** `0` ошибок консоли/`pageerror`, `overflow: false` на `1920×1080`..`320×568`, Light/Dark/RTL, `axe-core` **`0` нарушений внутри `D1TableFlexRecord`** (Light & Dark). `count: 42`, `role="row": 42`, `lazy: 19`, `lazyVisible: 11`, `stickyTopNotLazy: 0`, `selected: 1`, `disabled: 1`.
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в окружении; проверка на нативном iOS Simulator не выполнялась.
- **Скриншоты:** `REG-TableFlexRecord-chrome-light-1440x900.png`, `REG-TableFlexRecord-chrome-dark-1440x900.png`, `REG-TableFlexRecord-chrome-rtl-1440x900.png`, `REG-TableFlexRecord-chrome-forced-colors.png`.

## Регресс 2026-12-27

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Код сущности перепроверен вместе с `Table` / `TableFlex`; новых дефектов нет.
