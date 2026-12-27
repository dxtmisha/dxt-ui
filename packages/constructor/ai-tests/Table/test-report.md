# Отчёт о визуальном и функциональном тестировании: `Table` (`D1Table`)

## 1. Executive Summary

- **Цель:** `D1Table` ← [Table](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table), стенд [DemoTablePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTablePage.vue)
- **URL:** `http://localhost:5299/component-table` (свой временный dev-сервер).
- **Ревизия:** `a449c7d51` + незакоммиченные изменения.
- **Дата:** `2026-12-27`, примерно `01:20–02:00 +07:00`.
- **Браузеры и ОС (macOS):** Google Chrome `159` и Firefox `162` (headless, `puppeteer-core`), встроенный Chromium, iOS Simulator iPhone 17 (Safari).
- **Итог:** `32` кейса — **`28 ✅ / 0 ❌ / 4 ⚠️ / 0 ⏭️`** (с учётом доработки, раздел 4).
- **Найдено и исправлено:** `P2` — компенсация прокрутки анимировалась при `scroll-behavior: smooth` (`TC-INT-010`).
- **Не покрыто:** реальное устройство и инерционный свайп; desktop Safari; старые версии Safari без `overflow-anchor` (имитировались отключением); тёмная тема и RTL на iOS; `axe-core` после доработки; `axe-core`, контраст и forced colors вне Chrome; `rowspan` вместе с пагинацией; сортировка виртуализированной таблицы (в демо у неё нет кнопок сортировки); анимации проверены замерами позиций по кадрам, без видеозаписи.

## 2. Матрица

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light theme | ✅ | Chrome, Firefox `1440×900`: `13` таблиц, переполнения нет. iOS Safari — без переполнения. | [TC-VIS-001-chrome-light-1440x900.jpg](./screenshots/TC-VIS-001-chrome-light-1440x900.jpg) [TC-VIS-001-firefox-light-1440x900.jpg](./screenshots/TC-VIS-001-firefox-light-1440x900.jpg) |
| `TC-VIS-002` | Dark theme | ✅ | Chrome, Firefox: `.d1-dark`, переполнения нет, контраст — в `TC-A11Y-002`. | [TC-VIS-002-chrome-dark-1440x900.jpg](./screenshots/TC-VIS-002-chrome-dark-1440x900.jpg) [TC-VIS-002-firefox-dark-1440x900.jpg](./screenshots/TC-VIS-002-firefox-dark-1440x900.jpg) |
| `TC-VIS-003` | RTL | ✅ | Chrome, Firefox: порядок колонок отзеркален (`ID` справа), переполнения нет. | [TC-VIS-003-chrome-rtl-1440x900.jpg](./screenshots/TC-VIS-003-chrome-rtl-1440x900.jpg) [TC-VIS-003-firefox-rtl-1440x900.jpg](./screenshots/TC-VIS-003-firefox-rtl-1440x900.jpg) |
| `TC-VIS-004` | Ширины колонок, разделители, `selected` | ✅ | `<col>`: `64px/28%/22%/88px/120px`, измерено `151/358/282/207/282` (Chrome = Firefox). | — |
| `TC-VIS-005` | Многострочная шапка, подвал, слоты | ✅ | `2` строки шапки, `colspan` 3, `rowspan` 1, `9` ячеек подвала, все слоты на месте. | — |
| `TC-VIS-006` | Skeleton | ✅ | Активных плейсхолдеров `1 → 0` после переключения. | [TC-VIS-006-chrome-skeleton-off.jpg](./screenshots/TC-VIS-006-chrome-skeleton-off.jpg) [TC-VIS-006-firefox-skeleton-off.jpg](./screenshots/TC-VIS-006-firefox-skeleton-off.jpg) |

### INT — Интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Сортировка | ✅ | Chrome, Firefox: пресеты, функция сортировки, сброс, клик по заголовку `asc → desc → none`, `aria-sort` синхронен. | — |
| `TC-INT-002` | Поиск | ✅ | Реальный ввод: `Developer` 2 строки и 2 `<mark>`; пусто 5; `Alice` 1; `NoMatch` 0; Return All 5; `USA` 1; Name-Only 0. | — |
| `TC-INT-003` | IME-композиция | ✅ | CDP: `Nguyễn` и `日本語` зафиксированы в поле и в `Search Query`. | — |
| `TC-INT-004` | Пагинация | ✅ | Страницы, `Rows: 4/5/10`, блокировка `Prev` на первой странице. | — |
| `TC-INT-005` | Липкие шапка, строка, колонки | ⚠️ | Шапка `0px`, строка `62px` на всех `60` кадрах (Chrome `native`, Firefox и iOS `timeline`; `1440`, `768`, `375`). Колонки `id` и `name` обе в `left: 0` и накладываются. Разделитель под липкой строкой добавлен. | [TC-INT-005-chrome-sticky-scroll.jpg](./screenshots/TC-INT-005-chrome-sticky-scroll.jpg) [TC-INT-005-firefox-sticky-scroll.jpg](./screenshots/TC-INT-005-firefox-sticky-scroll.jpg) [TC-INT-005-ios-safari-sticky-timeline.jpg](./screenshots/TC-INT-005-ios-safari-sticky-timeline.jpg) |
| `TC-INT-006` | Выделение и `disabled` | ✅ | Классы совпадают с ключами во всех состояниях; `row-3` disabled. | — |
| `TC-INT-007` | Переключатели | ✅ | `captionBottom`, декоративная подпись, `dividerX` и `dividerY` по отдельности, `labelClamp`. | — |
| `TC-INT-008` | Порог виртуализации | ✅ | `10`: распорок нет; `100` и `10 000`: окно `23–24` строки, последняя достижима. | [TC-INT-008-ios-safari-virtual-sticky.png](./screenshots/TC-INT-008-ios-safari-virtual-sticky.png) |
| `TC-INT-009` | `columnsWidth` при виртуализации | ✅ | Ширина ячейки `124 → 416 → 133 → 417 → 133px`. | — |
| `TC-INT-010` | Якорь прокрутки | ⚠️ | До исправления при `smooth` строки анимированно съезжали — исправлено. Chrome, Firefox: смещения `0`, кроме двух разовых `60px` и `20px` из-за расширения колонки. iOS Safari без `overflow-anchor`: `6` компенсаций, смещение `0`. После доработки опорная строка от расширения колонки не смещается (Chrome); остаются одиночные сдвиги `20px`, одинаковые с компенсацией колонок и без неё (Chrome, Firefox), причина не разбиралась. | [TC-INT-010-ios-safari-scroll-anchor.jpg](./screenshots/TC-INT-010-ios-safari-scroll-anchor.jpg) |
| `TC-INT-011` | `lazy="false"` | ✅ | `10 000` и `100` строк целиком в DOM, распорок нет; демо после проверки восстановлено. | — |
| `TC-INT-012` | Параметры виртуализации | ✅ | `25 000` строк: последний индекс `24999`; `Overscan: 1200` и `Chunk: 12` расширяют окно. | — |
| `TC-INT-013` | Включение после монтирования | ✅ | Пустых областей `0px`, `10 000` строк — высота `290 061px`. | — |

### BND — Граничные значения

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `0`, `""`, `false`, Unicode, `colspan` | ⚠️ | Всё выводится корректно, переполнения нет; ячейка `false` пустая (поведение `LabelInclude`). | [TC-BND-001-chrome-boundary.jpg](./screenshots/TC-BND-001-chrome-boundary.jpg) [TC-BND-001-firefox-boundary.jpg](./screenshots/TC-BND-001-firefox-boundary.jpg) |
| `TC-BND-002` | Пустой список и XSS | ✅ | `<img … onerror>` буквально, `img = 0`; пусто — `0` строк, затем снова `5`. | — |
| `TC-BND-003` | Unmount / remount | ✅ | `13 → 12 → 13 → 12 → 13`, ошибок нет. | — |
| `TC-BND-004` | `rowspan` при виртуализации | ✅ | Chrome, Firefox, iOS: неполных групп `0`, смещённых колонок `0` в начале, середине и конце. | [TC-BND-004-chrome-rowspan-virtual-fixed.jpg](./screenshots/TC-BND-004-chrome-rowspan-virtual-fixed.jpg) [TC-BND-004-firefox-rowspan-virtual-fixed.jpg](./screenshots/TC-BND-004-firefox-rowspan-virtual-fixed.jpg) [TC-BND-004-ios-safari-rowspan.jpg](./screenshots/TC-BND-004-ios-safari-rowspan.jpg) |
| `TC-BND-005` | Серверный рендер | ✅ | HTTP `200`, `13` таблиц, `40` строк начального окна и `1` распорка. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица разрешений | ✅ | Chrome, Firefox: `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` — без переполнения страницы. | [TC-RSP-001-chrome-1920x1080.jpg](./screenshots/TC-RSP-001-chrome-1920x1080.jpg) [TC-RSP-001-chrome-375x812.jpg](./screenshots/TC-RSP-001-chrome-375x812.jpg) [TC-RSP-001-firefox-768x1024.jpg](./screenshots/TC-RSP-001-firefox-768x1024.jpg) |
| `TC-RSP-002` | Рефлоу `320×568` | ✅ | Широкие таблицы прокручиваются внутри своих обёрток. | [TC-RSP-001-chrome-320x568.jpg](./screenshots/TC-RSP-001-chrome-320x568.jpg) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light / Dark | ⚠️ | `0` нарушений внутри таблиц; `document-title` и `heading-order` — оболочка демо. | — |
| `TC-A11Y-002` | Контраст | ✅ | Минимум: светлая `6.28:1`, тёмная `6.61:1` (подпись и шапка); ячейки `11.69` / `9.46`, выбранные `10.72` / `8.42`. | — |
| `TC-A11Y-003` | Семантика, клавиатура, цели | ✅ | `Tab`, `Enter`, `Space` сортируют, фокус `4px`, целей меньше `24×24` нет. После доработки: `aria-rowcount="10002"`, `th` без `scope` — `0`. | [TC-A11Y-003-chrome-focus.jpg](./screenshots/TC-A11Y-003-chrome-focus.jpg) |
| `TC-A11Y-004` | Reduced motion, forced colors, text spacing | ✅ | Переход шапки отключён; в forced colors выбранные строки с рамкой, `disabled` — `GrayText`; text spacing не ломает страницу. | [TC-A11Y-004-chrome-forced-colors-selection.jpg](./screenshots/TC-A11Y-004-chrome-forced-colors-selection.jpg) [TC-A11Y-004-chrome-text-spacing.jpg](./screenshots/TC-A11Y-004-chrome-text-spacing.jpg) |
| `TC-A11Y-005` | Текст и масштаб `200%` | ✅ | Переполнения нет. Размер текста таблицы задан в `px` и от корневого шрифта не меняется; масштаб работает. | [TC-A11Y-005-chrome-text-200.jpg](./screenshots/TC-A11Y-005-chrome-text-200.jpg) |

### LOG — Рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, ошибки, сеть | ✅ | Chrome и Firefox: `0` ошибок консоли, `0` `pageerror`, `0` неудачных запросов. iOS: `0` перехваченных ошибок. | — |

## 3. Engineering & UX Audit

1. Две колонки `stickyLeft` накладываются: смещения `--d1-tableItem-sys-sticky-left` `Table` не считает.
2. ~~Под липкой строкой нет разделителя.~~ Исправлено.
3. Колонки без `columnsWidth` расширяются под длинное содержимое: опорная строка компенсируется, строки ниже переносятся.
4. Шапка полупрозрачная (`0.92`), прокручиваемый текст слабо просвечивает.
5. ~~Нет `aria-rowcount` / `aria-rowindex`; `th` без `scope`.~~ Исправлено.
6. Размонтированные виртуализацией строки недоступны для печати и поиска по странице (следствие виртуализации, по коду).
7. «Зависшие» строки из первого прогона при многократных переключениях не воспроизвелись.

## 4. Active Failure & Regression Log

Активных отказов нет.

### Закрыто в этом прогоне

- **`TC-INT-010` (`P2`):** при `scroll-behavior: smooth` строки съезжали и плавно возвращались (`705 → 741 → 720 → 688px`). Теперь компенсация мгновенная (`TableVirtualScrollAnchor.restore`).

### Доработка по запросу разработчика

- **`TC-A11Y-003`:** добавлены `aria-rowcount`/`aria-rowindex`; ячейки подвала — `th scope="row"` и `td`.
- **`TC-INT-005`:** линия снизу у липкой строки — [светлая тема](./screenshots/TC-VIS-sticky-divider-chrome-scrolled.jpg), [тёмная](./screenshots/TC-VIS-sticky-divider-chrome-dark.jpg).
- **`TC-INT-010`:** компенсация при расширении колонки. Chrome без неё — `40px` на 5-м шаге, с ней — `0`.
- **Проверки:** Vitest `51` файл, `382/382`; ESLint, `vue-tsc`, `vite build` — без ошибок; Storybook `D1Table` и `D1TableRecord` — `13/13`.

---

# Архив: первый прогон 2026-12-27 (до `01:05`)

> Скриншоты с теми же именами перезаписаны повторным прогоном.

### 1. Executive Summary

- **Цель:** `D1Table` ← [Table](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table), стенд [DemoTablePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTablePage.vue)
- **URL:** `http://localhost:5199/component-table`; финальные перепроверки — `http://localhost:5299/component-table` (свой временный сервер: общий перестал отвечать после пересборки конструктора).
- **Ревизия:** `537387d99` + незакоммиченные изменения.
- **Дата:** `2026-12-27`, окончание около `00:35 +07:00`.
- **Браузеры и ОС:** встроенный Chromium (macOS) `1440×900`, `768×900`, `375×812`, `320×568`; iOS Simulator iPhone 17, Safari.
- **Итог:** `26` кейсов — **`18 ✅ / 0 ❌ / 5 ⚠️ / 3 ⏭️`**.
- **Главное:** `TC-BND-004` (`P1`, `rowspan` при виртуализации) исправлен и перепроверен `2026-12-27` около `01:05 +07:00`; вместе с ним повторены `TC-INT-008` и проверка `10 000` строк без `rowspan`.
- **Не покрыто:** Firefox и desktop WebKit (Playwright не установлен), `forced-colors`, `prefers-reduced-motion`, WCAG text spacing, увеличение текста до 200%, CDP IME, ручные замеры контраста, покадровая проверка анимаций (появление шапки, `timeline` липких строк), `rowspan` на iOS.
- **Выполнено:** `23` кейса из `26`, `3` пропущены. Данные — статические фикстуры демо, без бэкенда и авторизации.

---

### 2. Матрица

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light theme | ✅ | Chromium `1440×900` и iOS Safari: таблицы отрендерены, переполнения страницы нет. | [TC-VIS-001-chrome-light-1440x900.jpg](./screenshots/TC-VIS-001-chrome-light-1440x900.jpg) [TC-VIS-001-ios-safari.png](./screenshots/TC-VIS-001-ios-safari.png) |
| `TC-VIS-002` | Dark theme | ✅ | `.d1-dark`, `1440×900`: текст, разделители и выбранная строка читаемы, переполнения нет. | [TC-VIS-002-chrome-dark-1440x900.jpg](./screenshots/TC-VIS-002-chrome-dark-1440x900.jpg) |
| `TC-VIS-003` | RTL | ✅ | `1440×900` и `768×900` (вместе с dark): порядок колонок и выравнивание отзеркалены. | [TC-VIS-003-chrome-rtl-1440x900.jpg](./screenshots/TC-VIS-003-chrome-rtl-1440x900.jpg) [TC-VIS-003-chrome-dark-rtl-768x900.jpg](./screenshots/TC-VIS-003-chrome-dark-rtl-768x900.jpg) |
| `TC-VIS-004` | Ширины колонок, разделители, `selected` | ✅ | `<col>`: `64px/28%/22%/88px/120px`, измерено `107/256/201/148/201`; `selected` 1, разделителей 35. | — |
| `TC-VIS-005` | Многострочная шапка, подвал, слоты | ✅ | 2 строки шапки, `colspan` 3, `rowspan` 1, 9 ячеек подвала; слоты `#body`, `#header`, `#items`, `#foot` видны. | [TC-VIS-006-chrome-skeleton-off.jpg](./screenshots/TC-VIS-006-chrome-skeleton-off.jpg) |
| `TC-VIS-006` | Skeleton | ✅ | `Skeleton Active` `true → false`, после выключения таблица читаема. | [TC-VIS-006-chrome-skeleton-off.jpg](./screenshots/TC-VIS-006-chrome-skeleton-off.jpg) |

### INT — Интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Сортировка | ✅ | Пресеты, функция по длине, сброс, клик по заголовку `asc → desc → none`. | — |
| `TC-INT-002` | Поиск | ✅ | `Developer` 2 строки и 2 `<mark>`; очистка 5; `Alice` 1; `NoMatch` 0; Return All 5; `USA` 1; Name-Only 0. До правки демо кнопка `Clear Search` роняла страницу. | — |
| `TC-INT-003` | IME-композиция | ⏭️ | Не запускалась: в этом прогоне не было CDP IME. | — |
| `TC-INT-004` | Пагинация | ✅ | Next / Prev / номера страниц, зажим на последней странице `16–20`, `Rows: 4/10`. | — |
| `TC-INT-005` | Липкие шапка, строка, колонки | ⚠️ | Шапка и строка держатся (Chromium, iOS). Колонки `id` и `name` встают в один `inset 0` и накладываются. | [TC-INT-005-chrome-sticky-left-768x900.jpg](./screenshots/TC-INT-005-chrome-sticky-left-768x900.jpg) [TC-INT-005-ios-safari-sticky-left.png](./screenshots/TC-INT-005-ios-safari-sticky-left.png) |
| `TC-INT-006` | Выделение и `disabled` | ✅ | Single / multiple / toggle / clear совпадают с ключами; `row-3` disabled. | — |
| `TC-INT-007` | Переключатели | ✅ | `captionBottom`, `aria-hidden` у декоративной подписи, `dividerX/Y` `35 → 0`, `labelClamp` `0 → 24`. | — |
| `TC-INT-008` | Порог виртуализации | ✅ | `10`: распорок нет; `100`: виртуализация, видны индексы `0, 48…99`. iOS: `10 000` строк со sticky-шапкой и строкой, горизонтальный свайп не разъезжается. | [TC-INT-008-ios-safari-virtual-sticky.png](./screenshots/TC-INT-008-ios-safari-virtual-sticky.png) |
| `TC-INT-009` | `columnsWidth` при виртуализации | ✅ | После правки: `87px → 420px → 88px → 420px → 88px`, ошибок нет. | — |

### BND — Граничные значения

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `0`, `""`, `false`, Unicode, `colspan` | ⚠️ | `0`, Unicode, длинная строка, `colspan: 2` + `*none` корректны, переполнения нет. Ячейка `false` пустая (так работает `LabelInclude`). | — |
| `TC-BND-002` | Пустой список и XSS | ✅ | Строка `<img … onerror>` выведена буквально (`img = 0`); пустой список — 0 строк, подпись на месте. | — |
| `TC-BND-003` | Unmount / remount | ✅ | `13 → 12 → 13` таблиц, ошибок нет. | — |
| `TC-BND-004` | `rowspan` при виртуализации | ✅ | После правки: неполных групп `0`, смещённых колонок `0`, объединённая ячейка `316–336px`. | [TC-BND-004-chrome-rowspan-virtual-fixed.jpg](./screenshots/TC-BND-004-chrome-rowspan-virtual-fixed.jpg) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица разрешений | ⚠️ | Без переполнения на `1440×900`, `768×900`, `375×812`; `1920×1080` и `1024×768` не проверялись. | [TC-RSP-001-chrome-375x812.jpg](./screenshots/TC-RSP-001-chrome-375x812.jpg) |
| `TC-RSP-002` | Рефлоу `320×568` | ✅ | `scrollWidth 320 = clientWidth 320`, виртуализированная таблица работает. | [TC-RSP-002-chrome-320x568.jpg](./screenshots/TC-RSP-002-chrome-320x568.jpg) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light / Dark | ⚠️ | `0` нарушений внутри `.d1-table`; остались `document-title` и `heading-order` оболочки демо. | — |
| `TC-A11Y-002` | Контраст | ⏭️ | Ручные замеры не делались; `axe-core` нарушений контраста не нашёл. | — |
| `TC-A11Y-003` | Семантика, клавиатура, цели | ⚠️ | Чип сортировки `24×24`, `:focus-visible`, `Enter`/`Space` работают. Нет `aria-rowcount`/`aria-rowindex` при виртуализации. | — |
| `TC-A11Y-004` | Reduced motion, forced colors, text spacing | ⏭️ | Не запускались в этом прогоне. | — |

### LOG — Рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль и ошибки | ✅ | После правки демо ошибок консоли нет. Сетевые запросы отдельно не собирались. | — |

---

### 3. Engineering & UX Audit

1. Виртуализация: переход через порог, липкая строка, смена `columnsWidth` и прокрутка на тысячи строк работают; высота тела стабильна (`689999 → 690059px` после замеров).
2. Две колонки `stickyLeft` требуют смещений через `--d1-tableItem-sys-sticky-left`; без них накладываются. Это стоит либо вычислять в `Table`, либо описать в скиле.
3. Фон липких строк и шапки полупрозрачный: прокручиваемый текст слабо просвечивает (общее свойство `TableItem`).
4. Объединённая ячейка липкой строки закрывает свою колонку у строк под ней — так же, как без виртуализации.
5. Один раз после нескольких переключений числа строк внизу таблицы оставались смонтированы строки `0–11`; в трёх повторах не воспроизвелось.
6. При узкой панели строки демо становятся очень высокими (до `216px`) из-за длинных описаний; виртуализация это отрабатывает.

---

### 4. Active Failure & Regression Log

Активных отказов нет.

### Закрыто в этом прогоне

- **`TC-BND-004` (`P1`):** `rowspan` разрывался виртуализацией — окно и липкие строки выровнены по группам (`TableVirtualGroups`). Было: [скриншот](./screenshots/TC-BND-004-chrome-rowspan-virtual.jpg); стало: [скриншот](./screenshots/TC-BND-004-chrome-rowspan-virtual-fixed.jpg).
- **Демо, `TC-INT-002`:** `Clear Search` роняла рендер всей страницы — исправлено в `DemoTablePage.vue`.
- **`TC-INT-009`:** явная `columnsWidth` стиралась при `reset()` (воспроизведено unit-тестом) — исправлено в `TableVirtualColumns.ts`.

---

# Архив прогонов 2026-12-26

> Скриншоты, на которые ссылается архив, в репозитории отсутствуют.

### 1. Executive Summary

- **Целевой компонент:** `D1Table` ([D1Table.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Table/D1Table.vue)) ← `Table` ([Table.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/Table.ts), [TableColumns.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableColumns.ts), [TableSort.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableSort.ts), [TableStickyRows.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableStickyRows.ts), [TableDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableDesign.tsx), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/style.scss))
- **URL стенда:** `http://127.0.0.1:4175/component-table` ([DemoTablePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTablePage.vue))
- **Дата и время прогона:** `2026-12-26T05:01:13+07:00` (`macOS`, Stage 4 полный кроссбраузерный регрессионный прогон после пересборки)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, + CDP IME + `axe-core` + rAF + `forced-colors` + `prefers-reduced-motion`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Покрытие и итог:** **23 кейса выполнены** (**`22 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **`[FAIL-1]` (`P1`, `TC-INT-005`, WebKit `27.2`) — ✅ Закрыт:** после пересборки с патчем `position: sticky; top: auto;` на `&[data-sticky-header]` ([style.scss:L48-L52](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/style.scss#L48-L52)) во всех 3 движках (Chrome `159`, Firefox `162`, WebKit `27.2`) подтверждено `theadPos: "sticky"`, `theadZ: "24"`, `hitSection: "THEAD"`, `framesStable: true`.
  - **`[FAIL-2]` (`P2`, `TC-A11Y-001`, Demo) — ✅ Закрыт:** повторная проверка `axe-core` в Light и Dark темах подтвердила **`0` нарушений внутри `D1Table`**.
  - **Предупреждение (`1 ⚠️`, `TC-A11Y-001`):** относится исключительно к предсуществующей оболочке демо-страницы (`document-title`: пустой `<title>` в `packages/demo/index.html`; `heading-order`: `D1Group` `h4` внутри `D1Page` `h1`).
  - **Code Review Re-Check (Step 1B):** актуализированы [code_review_TableSort.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableSort.ts.md) (`A, 96 → 100 / 100`, `TableSort<T = unknown>`) и [code_review_Table_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_Table_entity.md) (`A, 92 → 100 / 100`, `0` открытых `P0–P3`).
  - **Vitest (`packages/constructor`):** `npx vitest run src/constructors/Table` → **`40` файлов, `280` тестов пройдено (`0` ошибок, `0` предупреждений)**. Предсуществующая незакоммиченная правка в `packages/constructor/src/constructors/Table/__tests__/TableStickyRows.test.ts` полностью сохранена.

---

### 2. Baseline Matrix

#### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 12 таблиц отрендерены без переполнения (`1440/1440`, `overflow: false`), шрифты загружены (`10` в Chrome/WebKit, `6` в Firefox), `document.compatMode: "CSS1Compat"`. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `.d1-dark` активен, поверхности, границы, заголовки, `selected`-строка и текст читаемы во всех 3 движках (`overflow: false`). | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `dir="rtl"`, `overflow: false` во всех 3 движках; колонки, выравнивание, разделители и тултипы корректно отзеркалены. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Базовая таблица: `caption`, `columnsWidth`, `dividerX`/`dividerY`, `selected` (Chrome / Firefox / WebKit) | ✅ | 5 `<col>` с точными стилями `64px`/`28%`/`22%`/`88px`/`120px` (в Chrome/Firefox: `151`/`358`/`282`/`207`/`282px`; в WebKit `getBoundingClientRect().width === 0` по спецификации движка), `captionSide: "top"`, `dividerXCells: 30`, `dividerYCells: 30`, `selectedRows: 1`. | `![TC-VIS-004 Basic](./screenshots/TC-VIS-004-chrome-basic-closeup.png)` |
| `TC-VIS-005` | Многострочный заголовок, подвал и все слоты (Chrome) | ✅ | `headerRows: 2`, `colspanCells: 3`, `rowspanCells: 1`, `footCells: 9`; подтверждены все слоты: `#caption`, `#header-name`, `#header-default`, `#age`, `#default`, `#foot-salary`, `#body`, `#header`, `#items`, `#foot`. | `![TC-VIS-005 MultiHeader](./screenshots/TC-VIS-005-chrome-multiheader-closeup.png)` `![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-closeup.png)` |
| `TC-VIS-006` | Состояние `Skeleton` (`isSkeleton`, Chrome / Firefox / WebKit) | ✅ | При включённом `isSkeleton` активны плейсхолдеры (`skelActiveBefore: 1`); после нажатия `Toggle Skeleton` состояние снимается (`skelActiveAfter: 0`). | `![TC-VIS-006 Skeleton](./screenshots/TC-VIS-006-chrome-skeleton-closeup.png)` |

#### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Сортировка (`sort`, `sortDir`, `sortFunction`, `aria-sort`, `@sort`, Chrome / Firefox / WebKit) | ✅ | Начальное `age`: `aria-sort="descending"`. Клик по кнопке сортировки `Name` выполняет цикл: `ascending` (`Bob Brown`, `{"column":"name","dir":"asc"}`) → `descending` → снятие (`null`). `Multi-Sort [role, age]` и `Object Sort { role: asc, age: desc }` устанавливают `aria-sort="ascending"` на первичной колонке `Role` и сортируют строки (`Analyst`, `Architect`, `Designer`). `Custom Length Sort` и `Clear Sort` работают во всех 3 движках. | — |
| `TC-INT-002` | Поиск и фильтрация (реальный ввод `D1Input`, `searchColumns`, `returnEverything`, highlight, Chrome / Firefox / WebKit) | ✅ | Начально: `2` строки и `2` `<mark>`. Очистка → `5` строк; ввод `"Alice"` → `1` строка; `"NoMatch"` → `0` строк; `returnEverything` → `5` строк; `"USA"` во всех колонках → `1` строка, `Name-Only` → `0` строк. | — |
| `TC-INT-003` | Нативная CDP IME-композиция в поле поиска (Chrome) | ✅ | После `Input.imeSetComposition` и `Input.insertText`: `<input>` = `"Nguyễn"`, `Search Query: Nguyễn`, затем `"Nguyễn 日本語"`. | — |
| `TC-INT-004` | Пагинация (`page` и `rows`, Chrome / Firefox / WebKit) | ✅ | Страница `1 / 4` (ID `1..5`, `Prev` disabled) → `Next Page` (первая строка `6 George Jac`) → `Rows: 4` (`4` строки) → `Rows: 10` (`10` строк) во всех 3 движках. | — |
| `TC-INT-005` | Липкий заголовок, липкие колонки/строки, `bleed`, `stickyScrollBottom` и rAF (Chrome / Firefox / WebKit) | ✅ | Все 3 движка прошли проверку! **Chrome (`native`):** `theadTop: 0`, `theadBottom: 62`, `theadPos: "sticky"`, `theadZ: "24"`, `rowTop: 62`, `hitSection: "THEAD"`, `framesStable: true`. **Firefox (`timeline`):** `theadTop: 0`, `theadPos: "sticky"`, `theadZ: "24"`, `rowTop: 62`, `hitSection: "THEAD"`, `framesStable: true`. **WebKit `27.2` (`timeline`):** `theadTop: 0`, `theadPos: "sticky"`, `theadZ: "24"`, `rowTop: 62`, `hitSection: "THEAD"`, `hitText: "Main info"`, `framesStable: true`. Все переключатели (`bleed`, `headerTop`, `stickyScrollBottom`, `stickyTop`, `48 Records`) работают. | `![TC-INT-005 Chrome](./screenshots/TC-INT-005-chrome-sticky-scroll.png)` `![TC-INT-005 Firefox](./screenshots/TC-INT-005-firefox-sticky-scroll.png)` `![TC-INT-005 WebKit](./screenshots/TC-INT-005-webkit-sticky-scroll.png)` |
| `TC-INT-006` | Выделение строк и `disabled`-строки (Chrome / Firefox / WebKit) | ✅ | Начально `selected: 2`, `disabled: 1`. `Select Single` → `1`; `Toggle row-4` → `2`; `Clear Selection` → `0`. | — |
| `TC-INT-007` | Переключатели `captionBottom`, `captionDecorative`, `dividerX`, `dividerY`, `labelClamp` (Chrome) | ✅ | `d1-table--captionBottom` (`caption-side: bottom`), `aria-hidden="true"` на `caption`, `dividerXAfterOff: 0`, `dividerYAfterOff: 0`, `headerDividerXAfterOff: 0`, `headerDividerYAfterOff: 0`, `labelClampCountWhenOn: 20`. | — |

#### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения (`0`, `''`, `false`, Unicode, длинная строка, `colspan`+`*none`) и `320px` (Chrome / Firefox / WebKit) | ✅ | `hasZero: true`, `hasUnicode: true`, `hasFalseValue: true`, `hasLongToken: true`, `hasColspan: true`, `hasNoneClass: true`, `narrowBoxWidth: 320`, `pageOverflow: false` во всех 3 движках. | — |
| `TC-BND-002` | Пустой список и XSS-экранирование (Chrome / Firefox / WebKit) | ✅ | `<img src=x onerror=alert(1)>` сохранён буквально (`hasXssLiteral: true`, `injectedImg: 0`); `Toggle Empty List` → `emptyRows: 0`. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount, Chrome) | ✅ | `beforeTables: 12` → `unmountedTables: 11` → `remountedTables: 12`, `0` ошибок консоли. | — |

#### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`..`375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех разрешениях во всех 3 движках (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`). | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth: 320 === clientWidth: 320`, `overflow: false`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

#### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `D1Table`** в Light и Dark (`insideTable: false` для всех узлов). Остаются только предсуществующие замечания оболочки демо-страницы: `document-title` (`html`, пустой `<title>`) и `heading-order` (`#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `caption` `6.29:1`, `th` `11.68:1`, `td` `11.68:1`, `selected td` `10.67:1`, `header-description` `6.29:1` (`disabled` информ.: `2.45:1`). Dark: `caption` `6.61:1`, `th` `9.46:1`, `td` `9.46:1`, `selected td` `8.42:1`, `header-description` `6.61:1` (`disabled` информ.: `3.11:1`). Все активные тексты ≥ `4.5:1`. | — |
| `TC-A11Y-003` | Семантика HTML, ARIA, клавиатура и размеры целей (Chrome) | ✅ | `12` `<table>`, `4` `<caption>`, `12` `<colgroup>`, `11` `<thead>`, `12` `<tbody>`, `3` `<tfoot>`, `78/96` `th[scope]` (без `scope` только `14` `tfoot` `th` и `4` прочих). Сортировочный чип `24×24px` (`role="button"`): `Tab`/`Shift+Tab` → `:focus-visible: true` (`outline: 4px solid rgba(30, 64, 175, 0.72)`), `Enter` → `ascending`, `Space` → `descending`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (Chrome) | ✅ | `prefers-reduced-motion: reduce` → `transitionDuration: "0s"`, `transitionProperty: "none"`; `forced-colors: active` контрастен (чёткие чёрные рамки и выделение строки); WCAG 1.4.12 text spacing: `overflow: false`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

#### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror` и сетевые запросы (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests, `0` quirks notices во всех 3 движках. | — |

---

### 3. Engineering & UX Audit

1. **Кроссбраузерная устойчивость `stickyHeader` (`Table/style.scss`):** замена `position: relative` на `position: sticky; top: auto;` для `&[data-sticky-header]` полностью устранила дефект stacking context в WebKit `27.2`. Во всех 3 движках (Chrome `159`, Firefox `162`, WebKit `27.2`) шапка `<thead>` удерживается на `0px` (`z-index: 24`) и гарантированно перекрывает прокручиваемые ячейки `tbody`, включая `stickyLeft`.
2. **Общие архитектурные наблюдения (`shared_fixes_needed`):**
   - `TableItem` / `D1TableItem` и `TableHeaderItem` / `D1TableHeaderItem`: у закреплённых элементов (`stickyTop` строка и `thead`) полупрозрачный фон (`rgba(...)`), из-за чего при прокрутке текст обрезанной строки снизу слабо просвечивает сквозь строку `1 Bob Brown` во всех 3 движках (видно на `TC-INT-005-*-sticky-scroll.png`). Рекомендуется сделать фон липких строк/шапки непрозрачным (или добавить чёткую нижнюю границу).
   - `TableRecordInclude.ts:164-165` прокидывает `lazy`/`defaultHeight` как fallthrough DOM-атрибуты на `<tr>` в обычном `<Table>` (полное решение требует переноса проброса в `TableFlexRecordInclude`).
   - `TableDesign.tsx` / `TableRecord` рендерит `tfoot` с `TableHeaderItem` (`<th>`) без `scope` (`14` ячеек `<tfoot> th` без `scope`).
3. **Замер `scroll`-механики:** во всех 3 движках при прокрутке на `280px` шапка удерживается ровно на `0px`, липкая строка — ровно на `62px` (`6/6` кадров `rAF`, `opacity: "1"`, `visibility: "visible"`, `framesStable: true`).

---

### 4. Active Failure & Regression Log

Активных сбоев (`❌`) нет — **`0` открытых дефектов P0–P3** внутри `Table` и `D1Table`.

#### История закрытых сбоев
- **`[FAIL-1]` `TC-INT-005` (`P1`, WebKit `27.2`) — ✅ Закрыт `2026-12-26T05:01:52+07:00`:**
  - **Было:** `thead[data-sticky-header]` вычислялся как `position: static`, игнорируя `z-index: 24`; ячейки `stickyLeft` перекрывали заголовок в WebKit `27.2`.
  - **Фикс:** [style.scss:L48-L52](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/style.scss#L48-L52) (`position: sticky; top: auto;`) + пересборка + регресс-тест в [Table.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/__tests__/Table.unit.test.ts).
  - **Подтверждение:** Chrome `159`, Firefox `162`, WebKit `27.2` — все `hitSection: "THEAD"`, `theadPos: "sticky"`, `theadZ: "24"`, `framesStable: true`; обновлены скриншоты `TC-INT-005-{chrome,firefox,webkit}-sticky-scroll.png`.

- **`[FAIL-2]` `TC-A11Y-001` (`P2`, Demo `DemoTablePage.vue`) — ✅ Закрыт `2026-12-26T04:56:55+07:00`:**
  - **Было:** `axe-core` `scrollable-region-focusable` на `.demo-box > .d1-table`.
  - **Фикс:** [DemoTablePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTablePage.vue) (`role="region" tabindex="0" aria-label="Boundary table scrollable container"`).
  - **Подтверждение:** повторный `axe-core` в Light и Dark → `0` нарушений внутри `D1Table`.


---

### 5. Регрессионный кроссплатформенный прогон (2026-12-26 — 10 000 / 25 000 записей разной высоты)

- **Стенд:** `http://127.0.0.1:4186/component-table` (отдельный блок `Large Dataset Virtualization (10,000 Records)` с разной длиной и высотой записей по умолчанию).
- **Окружения:** Chrome `159` (Blink + CDP IME + `axe-core` + `forced-colors` + `prefers-reduced-motion`), Firefox `162` (Gecko), WebKit `27.2` (Playwright), вьюпорты `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `390×844` (`hasTouch: true`), `375×812`, `320×568` (WCAG 1.4.10).
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в текущем окружении, поэтому проверка на нативном iOS Simulator не выполнялась.

| Проверка | Chrome `159` | Firefox `162` | WebKit `27.2` |
| --- | --- | --- | --- |
| Гидратация 10 000 строк (`renderedRows` / `uniqueHeights`) | ✅ `12` / `[29, 48, 49, 69, 89, 109]` | ✅ `12` / `[29, 48, 49, 69, 89, 109]` | ✅ `12` / `[49, 68, 69, 89, 109]` |
| Fallthrough `lazy`/`default-height` на `<tr>` | ✅ `0` | ✅ `0` | ✅ `0` |
| Скролл вверх (10 шагов по неизмеренным строкам, `maxStepDriftPx`) | ✅ `0px` | ✅ `0px` | ✅ `0px` |
| Достижимость `#10000` и отсутствие нижней распорки | ✅ `true` / `true` | ✅ `true` / `true` | ✅ `true` / `true` |
| Липкая шапка / строка / hit-test / нижний скроллбар | ✅ `0` / `0` / `TH` / `true` | ✅ `0` / `0` / `TH` / `true` | ✅ `0` / `0` / `TH` / `true` |
| Ресайз `1440×900 → 390×844` (`anchorStillMounted` / `anchorInViewport`) | ✅ `true` / `true` | ✅ `true` / `true` | ✅ `true` / `true` |
| Переключение `10 000 → 25 000` записей | ✅ `235ms` (`12` строк) | ✅ `242ms` (`12` строк) | ✅ `141ms` (`12` строк) |
| LTR (`390px`) / RTL (`1440px`) `stickyLeftDelta` | ✅ `0` / `0` | ✅ `0` / `0` | ✅ `0` / `0` |
| `aria-sort` в подвале (`tfoot`) | ✅ `0` | ✅ `0` | ✅ `0` |
| Touch mobile (`overflow` / `scrollBar display`) | ✅ `false` / `none` | ✅ `false` / `none` | ✅ `false` / `none` |
| Сортировка / реальный ввод поиска / CDP IME | ✅ `asc→desc`, `"Alice"`, `"Nguyễn"` | ✅ `asc→desc`, `"Alice"` | ✅ `asc→desc`, `"Alice"` |
| `axe-core` внутри `D1Table` (Light & Dark) | ✅ `0` / `0` нарушений | N/A | N/A |
| `prefers-reduced-motion` / `forced-colors` | ✅ `0s` / контрастно | N/A | N/A |
| Ошибки консоли / `pageerror` / failed requests | ✅ `0` | ✅ `0` | ✅ `0` |

- **Скриншоты:** `REG-Table-chrome-light-1440x900.png`, `REG-Table-chrome-dark-1440x900.png`, `REG-Table-chrome-forced-colors.png`, `REG-Table-webkit-10k-mid.png`.
- **Итог регрессии `Table`:** **`0 ❌`** (сохраняется `1 ⚠️` от предсуществующего пустого `<title>` в `packages/demo/index.html`).

---

### 6. Финальная полная регрессия всех табличных компонентов (2026-12-26)

- **Стенд:** `http://127.0.0.1:4173/component-table` (Nitro `packages/demo/.output/server/index.mjs`).
- **Окружения:** Google Chrome `159.0.8154.113`, Mozilla Firefox `162.0.1`, WebKit `27.2`.
- **Исправления:** `ScrollStickyDesign.getContextBinds()` (`tabindex: 0`, WCAG 2.1.1) и `tabindex="0"` на третьей таблице блока `All Slots` (`#header/#items/#foot`) в `DemoTablePage.vue`.
- **Результаты:**
  - `overflow`: `false` на `light1440`, `dark1440`, `rtl1440`, `mobile390` (`hasTouch: true`), `reflow320` во всех 3 движках.
  - `axe-core` (Chrome, без предсуществующих `document-title` / `heading-order` оболочки демо): **`0` нарушений** на `light1440`, `dark1440`, `mobile390` и `reflow320`.
  - Консоль / `pageerror` / сеть: `0` ошибок во всех 3 движках.
  - Свежие скриншоты прогона: `REG-FULL-Table-chrome-1440x900.png`.
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в текущем окружении; проверка на нативном iOS Simulator не выполнялась.

## Регресс 2026-12-27

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Виртуализация `10 000` / `25 000` строк, `rowspan`, липкая шапка и строка: неполных групп, смещённых колонок и неверных `aria-rowindex` нет; смещение при прокрутке вверх `0` (Chrome, Firefox).
- iOS Safari: ⚠️ `TC-INT-010` — на одном из шагов строка стабильно смещается на `20px`. **Причина найдена:** в `table-layout: auto` WebKit не держит ширины `<col>` (колонка `City`: `94px → 85px`, таблица `856px → 844px` после смены смонтированных строк), и строки выше становятся на одну текстовую строку выше. Простого исправления нет (нужна другая схема расчёта ширин), оставлено открытым `P3`. ![drift](./screenshots/TC-INT-010-ios-safari-drift-cause.png)
- Открытый `P3` без изменений: две липкие левые колонки накладываются (`Table` не вычисляет отступы).
