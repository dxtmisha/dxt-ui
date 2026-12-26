# Тестовая спецификация: `Table` (`D1Table`)

- **Целевой компонент:** `D1Table` (`packages/d1/src/components/Ui/Table/D1Table.vue`) ← `Table` (`packages/constructor/src/constructors/Table/`)
- **Стенд:** `http://localhost:5199/component-table` (dev-сервер `demo` из `.claude/launch.json`; страница `packages/demo/src/pages/components/DemoTablePage.vue`)
- **Движки:** Google Chrome (Blink, полный прогон + `axe-core` + CDP IME + rAF + `forced-colors` + `prefers-reduced-motion`), Mozilla Firefox (Gecko), WebKit.

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Light Theme (`1440×900`)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit; `1440×900`, светлая тема, LTR.
- **Шаги:** Открыть стенд, дождаться `networkidle`, `document.fonts.ready` и монтирования Vue. Проверить наличие таблиц, отсутствие горизонтального переполнения страницы и корректную загрузку шрифтов/иконок.
- **Ожидаемый результат:** Все таблицы `D1Table` отрендерены без переполнения страницы (`scrollWidth <= clientWidth`), наложений и обрезания.
- **Артефакты:** `TC-VIS-001-chrome-light-1440x900.png`, `TC-VIS-001-firefox-light-1440x900.png`, `TC-VIS-001-webkit-light-1440x900.png`.

### [TC-VIS-002] Dark Theme (`.d1-dark`, `1440×900`)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit; `1440×900`, тёмная тема.
- **Шаги:** Переключить тему кнопкой `Theme: Light` → `Theme: Dark` (класс `.d1-dark` на `<html>`).
- **Ожидаемый результат:** Поверхности, границы, заголовки, `caption`, `selected`-строки и текст ячеек читаемы во всех 3 движках.
- **Артефакты:** `TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] RTL (`dir="rtl"`, `1440×900`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit; `1440×900`, `dir="rtl"`.
- **Шаги:** Переключить направление кнопкой `Direction: LTR` → `Direction: RTL`.
- **Ожидаемый результат:** Порядок колонок, выравнивание и липкие элементы корректно зеркалируются в RTL без обрезания и наложений.
- **Артефакты:** `TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Базовая таблица: `caption`, `columnsWidth`, `dividerX`/`dividerY` и `selected`
- **Приоритет:** P1
- **Окружение:** Chrome; `1440×900`, Light.
- **Шаги:** Проверить первую секцию `Basic Table, Caption & Column Widths`: `<colgroup>`/`<col>` ширины (`64px`, `28%`, `22%`, `88px`, `120px`), `dividerX`/`dividerY` классы, выделенную строку (`row 2`).
- **Ожидаемый результат:** Ширины `<col>` совпадают с `columnsWidth`, разделители и подсветка `selected` корректны.
- **Артефакты:** `TC-VIS-004-chrome-basic-closeup.png`.

### [TC-VIS-005] Многострочный заголовок, подвал и все слоты
- **Приоритет:** P1
- **Окружение:** Chrome; `1440×900`, Light.
- **Шаги:** Проверить секции `Multi-Row Header & Footer` (`colspan`, `rowspan`, tooltips, `#foot-salary`, `#foot-default`) и `All Slots` (`#caption`, `#header-name`, `#header-default`, `#age`, `#default`, `#body`, `#header`, `#items`, `#foot`).
- **Ожидаемый результат:** Все слоты отрендерены, `colspan`/`rowspan` сохраняют сетку без смещений.
- **Артефакты:** `TC-VIS-005-chrome-slots-closeup.png`, `TC-VIS-005-chrome-multiheader-closeup.png`.

### [TC-VIS-006] Состояние `Skeleton` (`isSkeleton`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit; `1440×900`.
- **Шаги:** Проверить активное состояние `D1Skeleton`, затем нажать `Toggle Skeleton` и проверить выход из состояния скелетона.
- **Ожидаемый результат:** В активном состоянии отображаются плейсхолдеры (`aria-busy` / skeleton классы); после выключения таблица полностью читаема.
- **Артефакты:** `TC-VIS-006-chrome-skeleton-closeup.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Сортировка (`sort`, `sortDir`, `sortFunction`, `aria-sort`, `@sort`)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить начальную сортировку `age` (`desc`, `aria-sort="descending"`). Кликнуть по заголовку `Name` 3 раза (цикл `asc → desc → none`), проверить `@sort` payload и порядок строк. Проверить пресеты `Sort Age Desc`, `Multi-Sort [role, age]`, `Object Sort`, `Custom Length Sort`, `Clear Sort`.
- **Ожидаемый результат:** Порядок строк, `aria-sort` и `Sort Payload` синхронны на каждом шаге.

### [TC-INT-002] Поиск и фильтрация (реальный ввод, `searchColumns`, `returnEverything`, highlight)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить начальный фильтр `Developer` (`<mark>`). Очистить поле ввода `name="table-search-query"` кнопкой очистки или клавишами, ввести `"Alice"`, затем `"NoMatch"`, затем включить `Toggle Return All`, переключить `Toggle Name-Only` с запросом `"USA"`.
- **Ожидаемый результат:** Строки фильтруются корректно, `<mark>` подсвечивает совпадения, `NoMatch` возвращает 0 строк (или все при `returnEverything=true`).

### [TC-INT-003] Нативная CDP IME-композиция в поле поиска
- **Приоритет:** P1
- **Окружение:** Chrome (CDP `Input.imeSetComposition` / `Input.insertText`).
- **Шаги:** Сфокусировать `name="table-search-query"`, очистить, выполнить IME-композицию вьетнамского/японского текста (`"Nguyễn"`, `"日本語"`).
- **Ожидаемый результат:** Текст корректно фиксируется в `<input>` и синхронизируется с `Search Query`.

### [TC-INT-004] Пагинация (`page` и `rows`)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить начальную страницу `1 / 4` (5 строк). Нажать `Next Page` (`2 / 4`), проверить смену первых/последних ID строк. Нажать `Rows: 4` (`1 / 5`, 4 строки), `Rows: 10` (`1 / 2`, 10 строк), `Prev Page` (disabled на странице 1).
- **Ожидаемый результат:** Количество строк и состав страницы точно соответствуют `page` и `rows`, границы заблокированы.

### [TC-INT-005] Липкий заголовок, липкие колонки/строки, `bleed` и `stickyScrollBottom`
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить секцию `Sticky Header, Sticky Columns/Rows, Bleed & Sticky Scrollbar`: наличие `data-sticky-rows`, `data-sticky-row`, `data-sticky-header`, `stickyLeft` (`d1-tableItem--stickyLeft`), переключить `Toggle Header Top`, `Toggle Sticky Scrollbar`, `Toggle Sticky Top Row`, `Toggle Bleed`, `48 Records`. При прокрутке снять `requestAnimationFrame`-замеры позиции шапки и липкой строки.
- **Ожидаемый результат:** Атрибуты и классы липких элементов переключаются корректно; при прокрутке заголовок и липкая строка удерживаются без скачков, `d1-table--bleed` применяется.
- **Артефакты:** `TC-INT-005-chrome-sticky-scroll.png`.

### [TC-INT-006] Выделение строк и `disabled`-строки
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить начальный `selected=['row-1', 'row-4']` и disabled `row-3`. Нажать `Select Single (row-2)`, `Toggle row-4`, `Clear Selection`, `Select Multiple (row-1, row-4)`.
- **Ожидаемый результат:** Класс `d1-tableRecord--selected` / `d1-tableItem--selected` точно соответствует `Selected Keys`, `row-3` имеет `disabled`-состояние.

### [TC-INT-007] Переключатели `captionBottom`, `captionDecorative`, `dividerX`, `dividerY`, `labelClamp`
- **Приоритет:** P2
- **Окружение:** Chrome.
- **Шаги:** Последовательно нажать `Toggle Caption Bottom`, `Toggle Caption Decorative`, `Toggle Divider X`, `Toggle Divider Y`, `Toggle Label Clamp` и проверить соответствующие классы и computed-стили.
- **Ожидаемый результат:** `d1-table--captionBottom` (`caption-side: bottom`), декоративный `caption`, отключение/включение `dividerX`/`dividerY` и `labelClamp` работают корректно.

### [TC-INT-008] Порог виртуализации (`10 ↔ 100` записей)
- **Приоритет:** P1
- **Окружение:** Chrome, iOS Safari.
- **Шаги:** В блоке `Large Dataset Virtualization` нажать `Virtual: 10 Records`, затем `Virtual: 100 Records`, прокрутить таблицу.
- **Ожидаемый результат:** При `10` строках распорок нет; при `100` строки виртуализируются, липкая строка остаётся в DOM, последняя строка достижима, ошибок консоли нет.

### [TC-INT-009] Смена `columnsWidth` в виртуализированной таблице
- **Приоритет:** P1
- **Окружение:** Chrome.
- **Шаги:** Дважды нажать `Virtual: Toggle Name Width`, повторить цикл.
- **Ожидаемый результат:** Ширина колонки `name` переключается между авто и `420px` и не теряется после кадра измерения.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Граничные значения (`0`, `''`, `false`, Unicode, длинная строка, `colspan` + `*none`) и узкий контейнер `320px`
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить таблицу в `DemoBox` (`max-width: 320px`): строки с `0`, `''`, `false`, `Привет · Học tiếng Việt · 🚀`, `colspan: 2` + `*none`, и длинной непрерывной строкой.
- **Ожидаемый результат:** Нулевые и `false` значения отображаются как `0` и `false`, Unicode/emoji корректны, `*none` скрыт (`d1-tableRecord--none`), страница не переполняется.

### [TC-BND-002] Пустой список и XSS-экранирование
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить строку `<img src=x onerror=alert(1)>`, убедиться в отсутствии вставленных `<img>` и срабатывания скрипта. Нажать `Toggle Empty List` и проверить отсутствие `tbody` строк.
- **Ожидаемый результат:** XSS сохранён буквально, `injectedImg === 0`; при пустом списке таблица не ломается.

### [TC-BND-003] Жизненный цикл `v-if` (unmount / remount)
- **Приоритет:** P1
- **Окружение:** Chrome.
- **Шаги:** Нажать `Toggle Mount` (размонтирование), затем снова `Toggle Mount` (повторное монтирование).
- **Ожидаемый результат:** Количество таблиц уменьшается на 1 и восстанавливается обратно без ошибок консоли и утечек.

### [TC-BND-004] `rowspan` в строках виртуализированной таблицы
- **Приоритет:** P1
- **Окружение:** Chrome; `1440×900`.
- **Шаги:** Нажать `Virtual: Toggle Body Rowspan` (группы по `4` строки в `Status`), прокрутить большую таблицу примерно до 440-й строки.
- **Ожидаемый результат:** Все значения под своими заголовками, группы смонтированы целиком, подписи групп видны (кроме области под объединённой ячейкой липкой строки — так же, как без виртуализации).
- **Артефакты:** `TC-BND-004-chrome-rowspan-virtual-fixed.jpg`.

---

## RSP — Адаптивность и рефлоу

### [TC-RSP-001] Матрица разрешений `1920×1080`..`375×812`
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`).
- **Шаги:** Изменить viewport и проверить `document.documentElement.scrollWidth <= document.documentElement.clientWidth`.
- **Ожидаемый результат:** Отсутствие горизонтального переполнения страницы на всех разрешениях.
- **Артефакты:** `TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- **Приоритет:** P1
- **Окружение:** Chrome (`320×568`).
- **Шаги:** Изменить viewport на `320×568`, проверить `scrollWidth <= clientWidth` и доступность прокрутки таблиц внутри их обёрток.
- **Ожидаемый результат:** Нет горизонтального скролла страницы в целом (`scrollWidth <= 320`).
- **Артефакты:** `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] `axe-core` Light & Dark
- **Приоритет:** P0
- **Окружение:** Chrome (`1440×900`), Light и Dark.
- **Шаги:** Выполнить `axe.run()` по всей странице и отдельно классифицировать нарушения внутри `.d1-table` vs предсуществующую обёртку демо-страницы (`heading-order` `h4` внутри `h1`).
- **Ожидаемый результат:** `0` нарушений `axe-core` внутри `D1Table` в обеих темах.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark)
- **Приоритет:** P1
- **Окружение:** Chrome (`1440×900`), Light и Dark.
- **Шаги:** Измерить контрастность обычного текста ячеек, заголовков `th`, `caption`, `description` и `selected`-строк относительно эффективного фона.
- **Ожидаемый результат:** Все текстовые элементы ≥ `4.5:1`.

### [TC-A11Y-003] Семантика HTML, ARIA, клавиатура и размеры целей
- **Приоритет:** P1
- **Окружение:** Chrome.
- **Шаги:** Проверить `<table>`/`<caption>`/`<colgroup>`/`<thead>`/`<tbody>`/`<tfoot>`/`th[scope]`, `aria-sort` на сортируемых заголовках, активацию сортировки с клавиатуры (`Tab` + `Enter` / `Space`), `:focus-visible` индикатор и размеры интерактивных кнопок/заголовков (≥ `24×24px`).
- **Ожидаемый результат:** Семантика корректна, сортировка работает с клавиатуры, `:focus-visible` виден, размеры целей ≥ `24×24px`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 text spacing
- **Приоритет:** P1
- **Окружение:** Chrome.
- **Шаги:** Проверить `prefers-reduced-motion: reduce` (`transition-duration: 0s` у `d1-table__header`), `forced-colors: active` (сохранение границ и читаемости) и переопределение отступов текста WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`).
- **Ожидаемый результат:** Анимационный переход шапки отключён при `reduced-motion`, `forced-colors` читаем, text spacing не ломает страницу.
- **Артефакты:** `TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Собрать все события `console` (`error`), `pageerror` и `requestfailed` / HTTP ≥ 400 за весь прогон.
- **Ожидаемый результат:** `0` console errors, `0` page errors, `0` failed network requests (допустимо только предсуществующее уведомление Quirks Mode в Firefox от `packages/demo/index.html`).
