# Спецификация тест-кейсов: D1TableFlex

- **Компонент**: `D1TableFlex`
- **Путь к исходному коду**: `packages/d1/src/components/Ui/TableFlex`, `packages/constructor/src/constructors/TableFlex`, `packages/demo/src/pages/components/DemoTableFlexPage.vue`
- **Целевой URL**: `http://localhost:3000/component-table-flex`
- **Справочные материалы**: `Отсутствуют`
- **Дата последней проверки**: `2026-12-17`
- **Всего тест-кейсов**: `12`

---

## 1. Матрица покрытия

| Категория | Код | Кол-во | Приоритеты | Область проверки |
| :--- | :--- | :--- | :--- | :--- |
| **Визуальный рендеринг и токены** | `VIS` | 3 | P0, P1 | Базовый `role="table"` (`<div>` без `<table>`), слоты ячеек/слотов, `caption` / `captionBottom` / `captionDecorative` / `#caption` / `bleed`, многострочный `header` (`colspan`, `*none`), `foot` (`#foot-*`, `#foot-default`) и `isSkeleton` |
| **Интерактивность и функциональность** | `INT` | 4 | P0, P1 | 3-состоятельная сортировка (`asc` -> `desc` -> сброс, `aria-sort`, `@sort`), поиск (`search`, `searchColumns`), пагинация (`page`, `rows`), `lazy` + `defaultHeight` (`64`/`48`/`4rem`), `stickyTop` / `stickyLeft` / `stickyScrollBottom` / `headerTop`, выделение `selected` и `v-if` mount/unmount |
| **Граничные значения и безопасность** | `BND` | 2 | P1 | Число `0`, пустой `list="[]"`, длинный неразрывный текст в `.demo-table-flex-page__narrow` (`320px`), Unicode и экранирование XSS (`<img ...>`) |
| **Адаптивность и разрешения** | `RSP` | 1 | P1 | Проверка всех 6 разрешений (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) на отсутствие переполнения страницы |
| **Доступность (A11y)** | `A11Y` | 1 | P1 | Семантическая ARIA-иерархия `role="table"` -> `role="rowgroup"` -> `role="row"` -> `role="columnheader"`/`role="cell"` и `aria-selected`/`aria-disabled` |
| **Консоль и среда выполнения** | `LOG` | 1 | P0 | Отсутствие `console.error`, `[Vue warn]`, `pageerror` и сетевых сбоев (`>= 400`) |

---

## 2. Подробные тест-кейсы

### 2.1 Визуальный рендеринг (`VIS`)

#### [TC-VIS-001] Базовый рендер `role="table"` на `<div>` без нативных тегов `<table>` и кастомный слот ячейки `#age`
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Визуальный рендеринг`
- **Предусловия**: Открыть `http://localhost:3000/component-table-flex`, вьюпорт `1440×900`.
- **Шаги проверки**:
  1. Проверить наличие 11 групп `D1Group` и 14 экземпляров `.d1-tableFlex`, отсутствие нулевых габаритов и отсутствие `<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<colgroup>`, `<col>`, `<tr>`, `<th>`, `<td>`.
  2. Проверить рендеринг `D1Chip` внутри слота `#age` в группе `Basic Usage`.
- **Ожидаемый результат**: Вся табличная структура построена на `div[role="table"]`, слот `#age` отрендерен чисто.
- **Тип подтверждения**: `Screenshot` (`./screenshots/TC-VIS-001.png`)

#### [TC-VIS-002] Подпись `caption`, `captionBottom`, `captionDecorative`, слот `#caption` и модификатор `bleed`
- **Приоритет**: `P1 (High)`
- **Категория**: `Визуальный рендеринг`
- **Предусловия**: Группа `Caption & Bleed`.
- **Шаги проверки**:
  1. Переключить `Toggle Caption Bottom`, `Toggle Caption Decorative`, `Toggle Bleed`.
  2. Проверить классы `.d1-tableFlex--captionBottom`, `.d1-tableFlex--bleed`, порядок `caption` и отображение кастомного слота `#caption`.
- **Ожидаемый результат**: Все 3 переключателя корректно меняют классы и расположение подписи.
- **Тип подтверждения**: `Console/Log`

#### [TC-VIS-003] Многострочная шапка (`colspan`, `*none`), футер (`foot`, `#foot-*`, `#foot-default`), слоты и `isSkeleton`
- **Приоритет**: `P1 (High)`
- **Категория**: `Визуальный рендеринг`
- **Предусловия**: Группы `Multi-Row Header & Footer`, `Custom Slots` и `Skeleton State (isSkeleton)`.
- **Шаги проверки**:
  1. Проверить многострочную шапку (`data-colspan`) и `.d1-tableFlex__foot`.
  2. Проверить кастомные слоты `#header-<col>`, `#status`, `#default` с `D1TableFlexRecord`, а также переключение `Toggle Skeleton`.
- **Ожидаемый результат**: Слоты, `foot` и состояние скелетона отображаются без клиппинга.
- **Тип подтверждения**: `Console/Log`

### 2.2 Интерактивность и функциональность (`INT`)

#### [TC-INT-001] 3-состоятельная сортировка (`sort`, `sortDir`, `aria-sort` и событие `@sort`)
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Интерактивность и функциональность`
- **Предусловия**: Группа `Sorting`.
- **Шаги проверки**:
  1. Проверить начальный `aria-sort="ascending"` на колонке `Age` (`Active Sort: age`, `Active Sort Direction: asc`).
  2. Кликнуть заголовок `Age` для смены на `descending`, нажать `Sort Name DESC`, затем `Clear Sort`.
- **Ожидаемый результат**: Строки перестраиваются, `@sort` обновляет `DemoValue`, `aria-sort` синхронизирован.
- **Тип подтверждения**: `Screenshot` (`./screenshots/TC-INT-001.png`)

#### [TC-INT-002] Фильтрация (`search`, `searchColumns`) и пагинация (`page`, `rows`)
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Интерактивность и функциональность`
- **Предусловия**: Группа `Search & Pagination`.
- **Шаги проверки**:
  1. Нажать `Search: Developer`, `Toggle Search Columns`, затем `All`.
  2. Нажать `Rows: 4`, `Page 2`, `Page 3`, проверяя количество строк в `.d1-tableFlex__items`.
- **Ожидаемый результат**: Поиск и пагинация точно фильтруют и разбивают записи по страницам.
- **Тип подтверждения**: `Console/Log`

#### [TC-INT-003] Ленивый рендеринг (`lazy`, `defaultHeight`: `64` / `48` / `4rem`) и динамический размер данных (`16` / `48`)
- **Приоритет**: `P1 (High)`
- **Категория**: `Интерактивность и функциональность`
- **Предусловия**: Группа `Lazy Rendering & Default Height`.
- **Шаги проверки**:
  1. Проверить CSS-токен высоты `--d1-tableFlexRecord-sys-minHeight` (`64px`), переключить `Height: 48` и `Height: 4rem`.
  2. Проверить `Toggle Lazy` и `48 Records` -> `16 Records`.
- **Ожидаемый результат**: Высота строк-плейсхолдеров и количество строк корректно обновляются.
- **Тип подтверждения**: `Console/Log`

#### [TC-INT-004] Закрепление (`headerTop`, `stickyLeft`, `stickyTop`, `stickyScrollBottom`), выделение `selected` и `Toggle Mount`
- **Приоритет**: `P1 (High)`
- **Категория**: `Интерактивность и функциональность`
- **Предусловия**: Группы `Sticky Header...`, `Selection...` и `Boundary... & Lifecycle`.
- **Шаги проверки**:
  1. Переключить `Toggle headerTop` и `Toggle stickyScrollBottom` (проверяя `.d1-tableFlex--headerTop` и обёртку `D1ScrollSticky`).
  2. Нажать `Select Row 1`, `Select Rows 1 & 4`, `Clear Selection` (проверяя `aria-selected`, `aria-disabled`, `data-record-demo="yes"`).
  3. Дважды нажать `Toggle Mount`, убеждаясь в чистом размонтировании и повторном монтировании.
- **Ожидаемый результат**: Липкие области, выделение и условный жизненный цикл работают безошибочно.
- **Тип подтверждения**: `Console/Log`

### 2.3 Граничные значения и безопасность (`BND`)

#### [TC-BND-001] Граничные значения (`0`, пустой список `list="[]"`), Unicode и защита от XSS
- **Приоритет**: `P1 (High)`
- **Категория**: `Граничные значения`
- **Предусловия**: Группа `Boundary Values, Empty State, Narrow Container & Lifecycle`.
- **Шаги проверки**:
  1. Проверить отсутствие `img[onerror]`, отображение Unicode и числового `0`, а также `Empty Records Table` (`list="[]"`).
- **Ожидаемый результат**: XSS экранирован как текст (`injectedXssImg === 0`), пустая таблица и `0` не вызывают сбоев.
- **Тип подтверждения**: `Console/Log`

#### [TC-BND-002] Узкий контейнер `.demo-table-flex-page__narrow` (`max-width: 320px`) и длинные неразрывные строки
- **Приоритет**: `P1 (High)`
- **Категория**: `Граничные значения`
- **Предусловия**: Группа `Boundary Values, Empty State, Narrow Container & Lifecycle`.
- **Шаги проверки**:
  1. Измерить ширину и `scrollWidth` контейнера `.demo-table-flex-page__narrow`.
- **Ожидаемый результат**: Неразрывный текст корректно укладывается без выхода за границы (`<= 320px`).
- **Тип подтверждения**: `Console/Log`

### 2.4 Адаптивность (`RSP`)

#### [TC-RSP-001] Проверка адаптивности на 6 разрешениях (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`)
- **Приоритет**: `P1 (High)`
- **Категория**: `Адаптивность`
- **Предусловия**: Открыта `http://localhost:3000/component-table-flex`.
- **Шаги проверки**:
  1. Последовательно переключить все 6 разрешений и проверить `document.documentElement.scrollWidth <= innerWidth`.
  2. Снять мобильный скриншот `375×812`.
- **Ожидаемый результат**: На всех 6 вьюпортах отсутствует горизонтальное переполнение страницы.
- **Тип подтверждения**: `Screenshot` (`./screenshots/TC-RSP-001.png`)

### 2.5 Доступность (`A11Y`)

#### [TC-A11Y-001] Полная ARIA-иерархия `role="table"` -> `role="rowgroup"` -> `role="row"` -> `role="columnheader"`/`role="cell"`
- **Приоритет**: `P1 (High)`
- **Категория**: `Доступность`
- **Предусловия**: Страница загружена.
- **Шаги проверки**:
  1. Проверить наличие `role="table"`, `role="rowgroup"` на секциях `header`/`items`/`foot`, `role="row"`, `role="columnheader"` и `role="cell"`, и отсутствие `scope` / `<table>`.
- **Ожидаемый результат**: ARIA-семантика полностью соответствует спецификации WAI-ARIA Table.
- **Тип подтверждения**: `Console/Log`

### 2.6 Консоль и среда выполнения (`LOG`)

#### [TC-LOG-001] Отсутствие ошибок консоли, Vue-предупреждений и сетевых сбоев
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Консоль и среда выполнения`
- **Предусловия**: Собрать все события `console`, `pageerror`, `response >= 400` за весь прогон в Chrome и Firefox.
- **Шаги проверки**:
  1. Проверить накопленные массивы после всех кликов и ресайзов.
- **Ожидаемый результат**: `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`.
- **Тип подтверждения**: `Console/Log`
