# Спецификация визуального и функционального тестирования: `TableFlex` (`D1TableFlex`)

- **Компонент:** `D1TableFlex` ([D1TableFlex.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/TableFlex/D1TableFlex.vue)) ← `TableFlex` ([TableFlex.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlex/TableFlex.ts), [TableFlexDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlex/TableFlexDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4175/component-table-flex` ([DemoTableFlexPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTableFlexPage.vue))
- **Браузерная матрица:** Chrome (Blink, полный прогон + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + адаптивная матрица `1920×1080`..`320×568`), Firefox (Gecko, Light/Dark/RTL, ключевые интеракции, адаптивность, runtime), WebKit (Light/Dark/RTL, ключевые интеракции, адаптивность, runtime).
- **Примечание:** iOS Simulator (`xcrun simctl`) и нативные устройства не входят в доступное окружение.

---

## VIS — Визуальный рендеринг

### [TC-VIS-001] Light Theme (`1440×900`, Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Предусловия:** Открыт `/component-table-flex`, шрифты загружены (`document.fonts.ready`).
- **Шаги:** Отрендерить страницу в светлой теме при `1440×900`, проверить все `D1TableFlex` (`div[role="table"]`, `role="rowgroup"`, `role="row"`, `role="columnheader"`, `role="cell"`), убедиться в отсутствии наложений, обрезанного текста и горизонтального переполнения страницы.
- **Ожидаемый результат:** Все 12 демо-таблиц отрендерены чисто, без наложения колонок/заголовков и без горизонтального скролла `document.documentElement`.

### [TC-VIS-002] Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Шаги:** Включить `.d1-dark` на `html`/`body` (через класс темы D1), дождаться перерисовки, снять скриншот.
- **Ожидаемый результат:** Фон, границы, заголовки (включая `backdrop-filter` на `__header`), подписи (`__caption`), ячейки, чипы и выделенные строки читаемы и контрастны.

### [TC-VIS-003] RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Шаги:** Установить `dir="rtl"` на `document.documentElement`, дождаться перерисовки, проверить выравнивание ячеек, подписей и sticky-колонок.
- **Ожидаемый результат:** Структура таблицы, порядок колонок и отступы корректно зеркалятся без обрезания и наложений.

### [TC-VIS-004] Подпись и режим `bleed` (`caption`, `captionBottom`, `captionDecorative`, `#caption`, `bleed`) (Chrome)
- **Приоритет:** P1
- **Шаги:** В группе `Caption & Bleed` проверить исходный вид, переключить `Toggle Caption Bottom`, `Toggle Caption Decorative`, `Toggle Bleed`, проверить таблицу со слотом `#caption`.
- **Ожидаемый результат:** `captionBottom` перемещает `__caption` ниже строк (`order: 1`, `captionRect.top >= itemsRect.bottom - 1`); `bleed` добавляет класс `d1-tableFlex--bleed`; `#caption` отображается с кастомной разметкой; `captionDecorative` снимает `id`, `role="caption"` и `aria-labelledby`.

### [TC-VIS-005] Многострочный заголовок (`colspan`, `*none`) и футер (`foot`, `#foot-salary`, `#foot-default`) (Chrome)
- **Приоритет:** P1
- **Шаги:** Проинспектировать группу `Multi-Row Header`, проверить `data-colspan`, отсутствие `*none`-ячеек и атрибуты ячеек футера.
- **Ожидаемый результат:** Заголовки `Profile` (`data-colspan="2"`) и `Metrics & Compensation` (`data-colspan="3"`) корректно распределены; `*none` не рендерятся; ячейки футера отображают `Total: $49,800`; зафиксированы любые shared-дефекты `role="columnheader"`/`aria-sort` на ячейках футера.

### [TC-VIS-006] Состояния: `Selection`/`Disabled`, кастомные слоты и `Skeleton` (`isSkeleton`) (Chrome)
- **Приоритет:** P1
- **Шаги:** Проверить группу `Selection, Disabled Rows`, `Custom Slots` (`#header-name`, `#status`, `#default`, `#header`, `#items`, `#foot`) и `Skeleton State` (вкл./выкл.).
- **Ожидаемый результат:** Выбранная строка `1` визуально выделена; строка с `disabled: true` отмечена состоянием disabled; кастомные слоты рендерят чипы и заголовки без поломок; `D1Skeleton :active` переводит таблицу в скелетон-режим (`aria-busy="true"`) и чисто восстанавливает её при выключении.

### [TC-VIS-007] Разная ширина колонок (`columnsWidth`) в `TableFlex` (Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Шаги:**
  1. Открыть `Large Dataset Virtualization (10,000 Records)` с `dataTableFlexColumnsWidth` (`id: 72`, `name: '1.35fr'`, `status: 124`, `role: '2.4fr'`, `email: '1.7fr'`, `age: 72`, `country: 112`, `city: '1.35fr'`, `salary: 108`).
  2. Измерить `getComputedStyle(row).gridTemplateColumns` и совпадение границ заголовка и строк данных (начало списка, после скролла на `100 000px`, а также при `dir="rtl"`).
  3. Проверить выравнивание `colspan` (`Profile`, `Metrics & Compensation`) и футера в `Multi-Row Header` с `compactColumnsWidth`.
  4. Переключить режимы `Partial Widths` → `Equal Widths` → `Proportional Widths` в `Basic Usage` и убедиться, что соседние таблицы без `columnsWidth` сохраняют равные колонки (`--d1-tableFlex-sys-columns: none`).
- **Ожидаемый результат:** Колонки пропорционально распределены (`Role` > `2.5×` `ID`), границы шапки, строк данных, `colspan`-групп и футера совпадают с погрешностью `≤ 0.5px`, `maxUpwardDrift === 0px`, RTL зеркалится чисто, вложенные/соседние таблицы без `columnsWidth` остаются с равными дорожками.

### [TC-VIS-008] Объединение ячеек шапки `rowspan` + `colspan` и пропсы виртуализации `virtual*` (Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Шаги:**
  1. Открыть `Multi-Row Header (colspan, rowspan, *none) & Footer` (6-колоночную и 9-колоночную таблицы `dataTableHeaderMulti`) в пропорциональном и равном (`Toggle Equal Widths`) режимах, в Light, Dark и RTL.
  2. Проверить геометрию `rowspan: 2` (`ID`) и `colspan` (`Profile`, `Metrics & Compensation`, `Main info`, `Work`, `Address & Compensation`), атрибуты `aria-rowspan` / `aria-colspan`, а также `axe-core` внутри `.d1-tableFlex`.
  3. Включить `Toggle Merged Header` на таблице `10 000` записей, прокрутить на `60 000px` и проверить зазор между липкой двухстрочной шапкой и `stickyTop`-строкой.
  4. Переключить контролы `virtualInitialCount`, `virtualThreshold`, `virtualMinCount` (`Min: 24`), `virtualOverscan`, `virtualChunkSize` на `/component-table-flex` и `/component-table`.
- **Ожидаемый результат:** `rowspan` и `colspan` совпадают с сеткой с погрешностью `≤ 0.5px`, `0` нарушений `axe-core`, `clearance >= 0px`, `Min: 24` монтирует `24` строки.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Подпись: связь `aria-labelledby` ↔ `id` + `role="caption"` и переключение `captionDecorative` (Chrome / Firefox / WebKit)
- **Приоритет:** P0
- **Шаги:**
  1. Проверить связь `aria-labelledby` у `div[role="table"]` с `id` у `div.d1-tableFlex__caption[role="caption"]` для пропа `caption` и слота `#caption`.
  2. Нажать `Toggle Caption Decorative` и проверить снятие `aria-labelledby`, `id`, `role="caption"`.
  3. Нажать снова и убедиться, что связь восстанавливается на том же DOM-узле.
- **Ожидаемый результат:** Доступная связь и переключение работают без пересоздания DOM-узла подписи.

### [TC-INT-002] Сортировка: клики по заголовкам (3-клик цикл), `aria-sort`, `@sort` и пресеты (Chrome / Firefox / WebKit)
- **Приоритет:** P0
- **Шаги:**
  1. Проверить начальную сортировку `age` (`aria-sort="ascending"`).
  2. Кликнуть по сортируемому заголовку `Age` (переход `asc → desc`), кликнуть снова (`desc → reset/none`), кликнуть снова (`none → asc`).
  3. Кликнуть по `Name`, проверить `aria-sort`, `Last Event: sort`, `Active Sort`, `Active Sort Direction`, `Sort Payload`.
  4. Нажать пресеты `Sort Name DESC`, `Sort ID ASC`, `Clear Sort`.
- **Ожидаемый результат:** Порядок строк, `aria-sort` и live-вывод `@sort` полностью синхронизированы на каждом шаге.

### [TC-INT-003] Поиск и пагинация (`search`, `searchColumns`, `page`, `rows`) (Chrome / Firefox / WebKit)
- **Приоритет:** P0
- **Шаги:**
  1. Проверить 4 строки на `Page 1` (`rows=4`).
  2. Нажать `Page 2`, `Page 3`, убедиться в смене строк.
  3. Нажать `Rows: 8`, убедиться в показе 8 строк.
  4. Нажать `Search: Active`, `Search: Manager`, `Search: Developer`, `Toggle Search Columns`, `All`.
- **Ожидаемый результат:** Количество и состав строк соответствуют активному фильтру, колонкам поиска, странице и размеру страницы; пустых или дублирующихся ID нет.

### [TC-INT-004] Ленивый рендеринг строк (`lazy`, `defaultHeight`, прокрутка) (Chrome)
- **Приоритет:** P1
- **Шаги:**
  1. В группе `Lazy Rendering` проверить наличие классов ленивых строк (`lazy`, `visible`/`hidden`) и стиля `min-height: 64px` (`--d1-tableFlexRecord-minHeight`).
  2. Прокрутить контейнер `.demo-table-flex-page__scroll` вниз и проверить, что видимые строки рендерят ячейки.
  3. Переключить `Height: 48`, `Height: 4rem`, `48 Records`, `Toggle Lazy` (`false → true`).
- **Ожидаемый результат:** Ленивые строки используют корректный `min-height`, подгружают ячейки при прокрутке и полностью рендерятся при `lazy=false`.

### [TC-INT-005] Sticky-механики (`headerTop`, `stickyTop`, `stickyLeft`, `stickyScrollBottom`) (Chrome)
- **Приоритет:** P1
- **Шаги:**
  1. Проверить, что строка `1` имеет `data-sticky-top="active"` и остаётся отрисованной.
  2. Проверить работу переключателей `Toggle headerTop` и `Toggle stickyScrollBottom` (`D1ScrollSticky`).
  3. Выполнить горизонтальную прокрутку широкой таблицы (`--d1-tableFlex-fixWidth: 1200px`).
- **Ожидаемый результат:** Переключатели корректно включают/выключают классы и `D1ScrollSticky`; `stickyTop`/`stickyLeft` не ломают раскладку.

### [TC-INT-006] Выделение строк, `disabled` и атрибуты (`selected`, `tableRecordAttrs`, `tableRowAttrs`, `tableItemAttrs`) (Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Шаги:** Проверить исходный выбор строки `'1'`, нажать `Select Rows 1 & 4`, затем `Clear Selection`, затем `Select Row 1`. Проверить `data-record-demo="yes"`, `data-highlighted-row="true"` и `disabled` на 3-й строке.
- **Ожидаемый результат:** `Selected` и визуальное/ARIA-состояние строк синхронно обновляются; пользовательские атрибуты проброшены на нужные элементы.

### [TC-INT-007] Переключение `Skeleton` (`isSkeleton`) (Chrome)
- **Приоритет:** P1
- **Шаги:** Проверить активный скелетон (`aria-busy="true"`), нажать `Toggle Skeleton`, убедиться в снятии скелетон-состояния и читаемости ячеек.
- **Ожидаемый результат:** Без дублирования разметки, без потери данных и без артефактов.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] `0`, пустые строки, пробелы, Unicode/emoji, длинная строка без пробелов, `colspan`/`*none`, пустая таблица (Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Шаги:** Проверить группу `Boundary Values, Empty State, Narrow Container & Lifecycle`: ячейки со значением `0`, `''`, `'   '`, `'Привет · Học tiếng Việt · 🚀'`, `'SupercalifragilisticexpialidociousWithoutSpaces'`, объединённая ячейка `colspan: 2` + `*none`, пустая таблица `Empty Records Table` (`list=[]`).
- **Ожидаемый результат:** Числовой `0` отображается (не исчезает как falsy), Unicode/emoji читаемы, пустая таблица сохраняет `role="table"`, `caption` и `header` без ошибок.

### [TC-BND-002] XSS-экранирование (`<img src=x onerror=alert(1)>`) (Chrome)
- **Приоритет:** P0
- **Шаги:** Проверить текст ячейки `notes` в первой строке boundary-таблицы и посчитать элементы `img` внутри таблицы.
- **Ожидаемый результат:** Строка отображается буквально как текст, число внедрённых `<img>` равно `0`, диалоги `alert` не вызываются.

### [TC-BND-003] Узкий контейнер (`320px`) и жизненный цикл `v-if` (unmount / remount) (Chrome)
- **Приоритет:** P1
- **Шаги:**
  1. Измерить `scrollWidth`/`clientWidth` обёртки `.demo-table-flex-page__narrow` (`max-width: 320px`).
  2. Нажать `Toggle Mount` (размонтировать таблицу), убедиться в отсутствии DOM-узла таблицы и ошибок.
  3. Нажать `Toggle Mount` повторно, убедиться в чистом повторном монтировании с `role="table"` и данными.
- **Ожидаемый результат:** Вузком контейнере нет утечки за пределы страницы; unmount/remount проходит без исключений и ошибок консоли.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit)
- **Приоритет:** P1
- **Шаги:** Последовательно изменить viewport, дождаться перерасчёта, проверить `document.documentElement.scrollWidth <= window.innerWidth + 1` (и намеренную горизонтальную прокрутку внутри широкой таблицы).
- **Ожидаемый результат:** Отсутствие нежелательного горизонтального переполнения страницы на всех разрешениях во всех 3 движках.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome)
- **Приоритет:** P1
- **Шаги:** Установить viewport `320×568`, проверить ширину документа и снять скриншот.
- **Ожидаемый результат:** Страница корректно укладывается в `320px` (таблицы с фиксированной шириной прокручиваются внутри собственных контейнеров, не распирая страницу).

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark, Chrome)
- **Приоритет:** P0
- **Шаги:** Запустить `axe.run()` на странице целиком и отдельно на всех `.d1-tableFlex` в светлой и тёмной темах.
- **Ожидаемый результат:** `0` нарушений `axe-core` внутри `D1TableFlex` в Light и Dark. Предсуществующий `heading-order` обёртки демо-страницы (`D1Group` `h4` внутри `D1Page` `h1`) фиксируется как `⚠️` wrapper note.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark, Chrome)
- **Приоритет:** P1
- **Шаги:** Измерить фактический контраст текста заголовков, ячеек, подписей (`__caption`) и выделенных строк на фоне в Light и Dark темах.
- **Ожидаемый результат:** Контраст читаемого текста ≥ `4.5:1` (для крупного ≥ `3:1`).

### [TC-A11Y-003] ARIA-семантика, клавиатурная навигация (`Tab`/`Enter`/`Space`), `:focus-visible`, цели `≥ 24×24px` (Chrome)
- **Приоритет:** P1
- **Шаги:** Проверить `role="table"`, `role="rowgroup"`, `role="row"`, `role="columnheader"`, `role="cell"`, `role="caption"`, `aria-labelledby`, `aria-sort`; пройтись `Tab` по сортируемым заголовкам и активировать сортировку с клавиатуры (`Enter`/`Space`), проверить `:focus-visible` outline и размеры интерактивных целей (`≥ 24×24px`).
- **Ожидаемый результат:** Семантика и клавиатурная активация сортировки работают, фокус видим, цели не меньше `24×24px`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 text spacing (Chrome)
- **Приоритет:** P1
- **Шаги:**
  1. Проверить поведение при `prefers-reduced-motion: reduce`.
  2. Проверить визуальное отображение и читаемость при `forced-colors: active` со скриншотом.
  3. Применить переопределения WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) и проверить отсутствие обрезания/переполнения страницы.
- **Ожидаемый результат:** Всё читаемо и доступно во всех режимах.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror`, failed network requests (Chrome / Firefox / WebKit)
- **Приоритет:** P0
- **Шаги:** Собрать все события `console` (`error`/важные `warning`), `pageerror` и `requestfailed`/HTTP `>= 400` на протяжении всего прогона в 3 браузерах.
- **Ожидаемый результат:** `0` ошибок консоли, `0` uncaught exceptions, `0` упавших сетевых запросов (в Firefox допускается предсуществующее уведомление Quirks Mode из `packages/demo/index.html`).
