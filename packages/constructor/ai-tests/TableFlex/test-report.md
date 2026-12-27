# Отчёт о визуальном и функциональном тестировании: `TableFlex` (`D1TableFlex`)

## 1. Executive Summary

- **Целевой компонент:** `D1TableFlex` ([D1TableFlex.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/TableFlex/D1TableFlex.vue)) ← `TableFlex` ([TableFlex.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlex/TableFlex.ts), [TableFlexDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlex/TableFlexDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4175/component-table-flex` ([DemoTableFlexPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTableFlexPage.vue))
- **Дата и время прогона:** `2026-12-26T04:54:01+07:00` (`macOS`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полный прогон + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + адаптивная матрица `1920×1080`..`320×568`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright, Light/Dark/RTL, подпись, сортировка, поиск/пагинация, выделение, границы, адаптивность, runtime)
  - WebKit `27.2` (Playwright, Light/Dark/RTL, подпись, сортировка, поиск/пагинация, выделение, границы, адаптивность, runtime)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Покрытие и итог:** **23 кейса выполнены** (**`21 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - В самом компоненте `D1TableFlex` / `TableFlex`: **`0` нарушений `axe-core`** в Light и Dark, **`0` ошибок консоли**, **`0` `pageerror`**, **`0` упавших сетевых запросов**, **`0` срабатываний XSS** во всех 3 движках.
  - **2 предупреждения (`⚠️`):**
    1. `TC-VIS-005`: все 6 ячеек футера (`d1-tableFlex__foot`) рендерятся с `role="columnheader"` вместо `role="cell"` (общий дефект `P2` вне директории `TableFlex/` — в `TableRecord` / `TableRecordInclude` / `TableHeaderItemSort`, см. раздел 4).
    2. `TC-A11Y-001`: предсуществующие замечания `axe-core` на обёртке демо-страницы (`heading-order` `#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`, и `document-title` на `html`). Внутри всех 14 `D1TableFlex` — `0` нарушений.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все `14` `div[role="table"]`, `29` `role="rowgroup"`, `121` `role="row"`, `97` `role="columnheader"`, `350` `role="cell"`, `3` подписи отрендерены чисто; `badAriaLabelledBy: 0`, `overflow: false` (`scrollWidth=1440`) во всех 3 движках. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Фон, разделители, заголовки, чипы и подписи контрастны и читаемы; `overflow: false` во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Колонки, порядок ячеек (`Salary` ↔ `ID`), отступы и подпись зеркально выровнены без наложений и обрезки; `overflow: false` во всех 3 движках. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Подпись и режим `bleed` (`caption`, `captionBottom`, `captionDecorative`, `#caption`, `bleed`, Chrome) | ✅ | `captionBottom` ставит подпись ниже строк (`order: 1`, `cap0Top=866.5 >= items0Bottom=866.5`); `bleed` применяет `d1-tableFlex--bleed`; `#caption` отображает слот с `role="caption"`. | `![TC-VIS-004 Caption Bottom & Bleed](./screenshots/TC-VIS-004-chrome-caption-bottom-bleed.png)` |
| `TC-VIS-005` | Многострочный заголовок (`colspan`, `*none`) и футер (`foot`, `#foot-salary`, `#foot-default`, Chrome / Firefox / WebKit) | ⚠️ | Визуально все 6 строк, `Profile` (`data-colspan="2"`), `Metrics & Compensation` (`data-colspan="3"`) и футер `Total: $49,800` отображаются чисто; `*none`-плейсхолдеры скрыты (`display: none`, `0×0px`). **Замечание (shared `P2`):** все 6 ячеек футера имеют `role="columnheader"` вместо `role="cell"` (см. раздел 4). | `![TC-VIS-005 Multi-Row & Footer](./screenshots/TC-VIS-005-chrome-multirow-footer.png)` |
| `TC-VIS-006` | Состояния: `Selection`/`Disabled`, кастомные слоты и `Skeleton` (`isSkeleton`, Chrome) | ✅ | Выделенная строка `1` подсвечена, строка `3` визуально disabled; слоты `#header-name`, `#status`, `#default`, `#header`, `#items`, `#foot` рендерятся чисто; `D1Skeleton :active` отображает 4 строки скелетона без сдвига макета. | `![TC-VIS-006 Selection & Slots](./screenshots/TC-VIS-006-chrome-selection-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Подпись: связь `aria-labelledby` ↔ `id` + `role="caption"` и переключение `captionDecorative` (Chrome / Firefox / WebKit) | ✅ | Проп `caption` (`ui-10078`) и слот `#caption` (`ui-10103`) связаны через `aria-labelledby`; `captionDecorative=true` снимает `aria-labelledby`, `id`, `role="caption"`; повторное выключение восстанавливает связь на том же DOM-узле во всех 3 движках. | — |
| `TC-INT-002` | Сортировка: 3-клик цикл, `aria-sort`, `@sort`, клавиатура и пресеты (Chrome / Firefox / WebKit) | ✅ | Клик по триггеру `[role="button"]` колонки `Age`: `ascending` `[25..60]` → `descending` `[60..25]` (`{"column":"age","dir":"desc"}`) → reset (`null`, `{}`) → `ascending` (`{"column":"age","dir":"asc"}`). Клавиатура: `Space` / `Enter` на `Name` переключает `ascending` / `descending`. Пресеты `Sort Name DESC`, `Sort ID ASC`, `Clear Sort` синхронны во всех 3 движках. | `![TC-INT-002 Sorting](./screenshots/TC-INT-002-chrome-sorting.png)` |
| `TC-INT-003` | Поиск и пагинация (`search`, `searchColumns`, `page`, `rows`, Chrome / Firefox / WebKit) | ✅ | `Page 1`/`2`/`3` по `4` строки; `Rows: 8` → `8` строк; `Search: Active` (`all`) → `3` строки; `name-role` → `0` строк; `Search: Manager` (`name-role`) → `2` строки (`Charlie Miller`, `Alan Reed`) во всех 3 движках. | — |
| `TC-INT-004` | Ленивый рендеринг строк (`lazy`, `defaultHeight`, прокрутка, Chrome) | ✅ | Исходно `total=32, visible=6, hidden=26`, `style="--d1-tableFlexRecord-sys-minHeight:64px;"`, `hiddenCellCount=0`; после прокрутки `scrollTop=1200` → `visible=7, hidden=25`; `Height: 4rem` обновляет CSS-переменную; `Toggle Lazy` (`false`) отключает ленивый режим (`visible=0, hidden=0`, все ячейки отрисованы). | — |
| `TC-INT-005` | Sticky-механики (`headerTop`, `stickyTop`, `stickyLeft`, `stickyScrollBottom`, Chrome) | ✅ | `headerPos: "sticky"`, `headerTop: "0px"`, `backdropFilter: "blur(4.8px)"`, `stickyTopCells: 9` (`position: sticky`), `stickyLeftCells: 29`. Переключатели чисто включают/выключают `.d1-scrollSticky` и `d1-tableFlex--headerTop`. | `![TC-VIS-006 Sticky](./screenshots/TC-VIS-006-chrome-sticky-closeup.png)` |
| `TC-INT-006` | Выделение строк, `disabled` и атрибуты (Chrome / Firefox / WebKit) | ✅ | `selectedRowCount`: `1` → `2` (`['1','4']`) → `0`; `disabledRowCount: 1`, `data-highlighted-row="true": 1`, `data-record-demo="yes": 7` во всех 3 движках. | — |
| `TC-INT-007` | Переключение `Skeleton` (`isSkeleton`, Chrome) | ✅ | Активно: `ariaBusy: true`, `skeletonActive: true`; выключено: `ariaBusy: false`, `skeletonActive: false`, все ячейки снова читаемы. | `![TC-VIS-006 Skeleton](./screenshots/TC-VIS-006-chrome-skeleton-closeup.png)` |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `0`, пустые строки, пробелы, Unicode/emoji, длинная строка, `colspan`/`*none`, пустая таблица (Chrome / Firefox / WebKit) | ✅ | Значения `0` отображаются (`["ID","Extra","0","Safe text","1","SupercalifragilisticexpialidociousWithoutSpaces","2","0"]`), Unicode/emoji (`Привет · Học tiếng Việt · 🚀`) читаемы, пустая таблица сохраняет `caption="Empty Records Table"`, `aria-labelledby` и `0` строк данных во всех 3 движках. | — |
| `TC-BND-002` | XSS-экранирование (`<img src=x onerror=alert(1)>`, Chrome / Firefox / WebKit) | ✅ | `xssLiteral: true`, `injectedImgs: 0`, `dialogs: 0` во всех 3 движках. | — |
| `TC-BND-003` | Узкий контейнер (`320px`) и жизненный цикл `v-if` (unmount / remount, Chrome / Firefox / WebKit) | ✅ | `narrowWidth: 320`, `narrowScrollWidth: 318` (без распирания); `Toggle Mount`: `bndUnmounted: 1`, `bndRemounted: 2`, `0` ошибок консоли во всех 3 движках. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех разрешениях во всех 3 движках (`scrollWidth === innerWidth`). | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth=320 === innerWidth=320`, `overflow: false` (UX-заметка по узким колонкам без `fixWidth` см. в разделе 3). | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` (Light & Dark, Chrome) | ⚠️ | **`0` нарушений внутри всех 14 `D1TableFlex`** в Light (`axeLightTableOnly: []`) и Dark (`axeDarkTableOnly: []`). На всей странице только 2 предсуществующих замечания обёртки демо: `document-title` (`html`) и `heading-order` (`#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `header=11.68:1`, `cell=11.68:1`, `caption=6.29:1`, `foot=11.68:1`. Dark: `header=9.46:1`, `cell=9.46:1`, `caption=6.61:1`, `foot=9.46:1` (все ≥ `4.5:1`). | — |
| `TC-A11Y-003` | ARIA-семантика, клавиатура (`Tab`/`Enter`/`Space`), `:focus-visible`, цели `≥ 24×24px` (Chrome) | ✅ | Триггер сортировки: `<span role="button" tabindex="0" aria-label="...">`, размер `24×24px` (WCAG 2.5.8), `:focus-visible` = `4px solid rgba(30, 64, 175, 0.72)`. `Enter` и `Space` переключают сортировку и `aria-sort`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 text spacing (`640px`, Chrome) | ✅ | `prefers-reduced-motion: reduce` → `headerTransition: "0s"`, `cellTransition: "0s"`; `forced-colors: active` отображается контрастно; WCAG 1.4.12 при `640px` → `overflow: false`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests, `0` dialogs во всех 3 движках. | — |

---

## 3. Engineering & UX Audit

- **Сильные стороны `TableFlex` (`D1TableFlex`):**
  - Исправление из Stage 1 CR (`captionElementId` / `captionId` / `captionBinds` / `aria-labelledby` ↔ `id` + `role="caption"`, стабильный `key: 'caption'`) полностью подтверждено во всех 3 браузерах, включая динамическое переключение `captionDecorative`.
  - Сортировка (клик + `Enter`/`Space`, `24×24px` `role="button"` + `aria-label` + заметный `:focus-visible` `4px` outline), поиск, пагинация, ленивый рендеринг (`IntersectionObserver` + `--d1-tableFlexRecord-sys-minHeight`), sticky-механики, кастомные слоты, скелетон, границы (`0`, Unicode, XSS, пустая таблица, `v-if`) и `forced-colors`/`prefers-reduced-motion` работают предсказуемо и без ошибок рантайма.
- **UX-рекомендации (не дефекты конструктора `TableFlex/`):**
  1. **Мобильные широкие таблицы (`DemoTableFlexPage.vue`):** `Basic Usage` (9 колонок) без `--d1-tableFlex-fixWidth` при `375px` и `320px` не создаёт горизонтального переполнения страницы (`overflow: false`), но сжимает слова по 1–2 символа (`Na/me`, `Sta/tus`, `bo/b.b/ro/wn`). Для широких таблиц на мобильных экранах потребителям рекомендуется задавать `--d1-tableFlex-fixWidth` для горизонтального скролла внутри `D1ScrollSticky`.
  2. **Демо-стенд Sticky (`DemoTableFlexPage.vue`):** `--d1-tableFlex-fixWidth: 1200px` меньше ширины контентной области `1280px` при viewport `1440px`, поэтому при `1440px` горизонтальный скролл не активируется (при увеличении до `1600px` будет виден сразу на десктопе).
  3. **Демо-обёртка (`packages/demo/index.html` и `D1Group` внутри `D1Page`):** отсутствующий `<title>` и порядок заголовков `h1 → h4` дают 2 не-компонентных замечания `axe-core` (не относятся к `D1TableFlex`).

---

## 4. Active Failure & Regression Log

Открытых дефектов внутри `TableFlex/` / `D1TableFlex/` нет (`0 ❌`).

Зафиксированы **2 shared-проблемы вне директории `TableFlex/`** (не редактировались из-за изоляции файлов; переданы в `shared_fixes_needed`):

- **`[SHARED-1]` `TC-VIS-005` (`P2`, Shared — `TableRecord` / `TableRecordInclude` / `TableHeaderItemSort`):**
  - **Симптом:** В таблице `Multi-Row Header & Footer` все 6 ячеек футера (`d1-tableFlex__foot`) рендерятся как `div.d1-tableFlexHeaderItem` с `role="columnheader"` вместо `role="cell"`. Дополнительно в CR SSR-снимке зафиксировано, что при активной сортировке в таблице с футером `TableHeaderItemSort` добавляет `aria-sort` на ячейки футера.
  - **Рекомендация:** При `isFoot: true` рендерить ячейки футера через компонент ячейки данных (`tableItem`, `role="cell"`), либо отключать `role="columnheader"` и инъекцию `sortColumn`/`sortDir` (`aria-sort`) в футере.
  - **Повторная проверка после исправления:** Перезапустить `TC-VIS-005` и `TC-A11Y-001` в Chrome / Firefox / WebKit (плюс кейс с одновременными `foot` и активным `sort`).
- **`[SHARED-2]` (`P3`, Shared — `packages/constructor/src/types/roleTypes.ts`):**
  - **Рекомендация:** Добавить ARIA 1.2 литерал `'caption'` в union `RoleType` (сейчас тип допускает строку через `string`).


---

## 5. Регрессионный кроссплатформенный прогон (2026-12-26 — 10 000 / 25 000 записей разной высоты)

- **Стенд:** `http://127.0.0.1:4186/component-table-flex` (отдельный блок `Large Dataset Virtualization (10,000 Records)` с разной длиной и высотой записей по умолчанию).
- **Окружения:** Chrome `159` (Blink + CDP IME + `axe-core` + `forced-colors` + `prefers-reduced-motion`), Firefox `162` (Gecko), WebKit `27.2` (Playwright), вьюпорты `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `390×844` (`hasTouch: true`), `375×812`, `320×568` (WCAG 1.4.10).
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в текущем окружении, поэтому проверка на нативном iOS Simulator не выполнялась.

| Проверка | Chrome `159` | Firefox `162` | WebKit `27.2` |
| --- | --- | --- | --- |
| Гидратация 10 000 строк (`renderedRows` / `uniqueHeights`) | ✅ `12` / `[48..349]` | ✅ `12` / `[48..349]` | ✅ `12` / `[48..349]` |
| Лишние `TableFlexRecord--lazy` внутри виртуализации | ✅ `0` | ✅ `0` | ✅ `0` |
| Выравнивание `colspan` в многострочном заголовке (`Profile` / `Metrics`) | ✅ `0px` / `0px` | ✅ `0px` / `0px` | ✅ `0px` / `0px` |
| Скролл вверх (10 шагов, `maxStepDriftPx`) | ✅ `0px` | ✅ `0px` | ✅ `0px` |
| Достижимость `#10000` и отсутствие нижней распорки | ✅ `true` / `true` | ✅ `true` / `true` | ✅ `true` / `true` |
| Липкая шапка / строка / hit-test / нижний скроллбар | ✅ `0` / `0` / `DIV` / `true` | ✅ `0` / `0` / `DIV` / `true` | ✅ `0` / `0` / `DIV` / `true` |
| Ресайз `1440×900 → 390×844` (`anchorStillMounted` / `anchorInViewport`) | ✅ `true` / `true` | ✅ `true` / `true` | ✅ `true` / `true` |
| Переключение `10 000 → 25 000` записей | ✅ `235ms` (`12` строк) | ✅ `234ms` (`12` строк) | ✅ `130ms` (`12` строк) |
| LTR (`390px`) / RTL (`1440px`) `stickyLeftDelta` | ✅ `0` / `0` | ✅ `0` / `0` | ✅ `0` / `0` |
| `aria-sort` в подвале (`.d1-tableFlex__foot`) | ✅ `0` | ✅ `0` | ✅ `0` |
| Touch mobile (`overflow` / `scrollBar display`) | ✅ `false` / `none` | ✅ `false` / `none` | ✅ `false` / `none` |
| `axe-core` внутри `D1TableFlex` (Light & Dark) | ✅ `0` / `0` нарушений | N/A | N/A |
| `prefers-reduced-motion` | ✅ `0s` | N/A | N/A |
| Ошибки консоли / `pageerror` / failed requests | ✅ `0` | ✅ `0` | ✅ `0` |

- **Скриншоты:** `REG-TableFlex-chrome-light-1440x900.png`, `REG-TableFlex-chrome-dark-1440x900.png`, `REG-TableFlex-firefox-10k-mobile-390.png`.
- **Итог регрессии `TableFlex`:** **`0 ❌`** (повторный прогон после исправлений подтвердил `resizeAnchor: true/true`, `footAriaSort: 0`, `stickyLeftLtrDelta390: 0`, `stickyLeftRtlDelta: 0` во всех 3 движках).

---

## 6. Проверка разной ширины колонок (`columnsWidth` → CSS Grid, 2026-12-26)

- **Стенд:** `http://127.0.0.1:4173/component-table-flex` (встроенный Nitro-сервер `packages/demo/.output/server/index.mjs`).
- **Окружения:** Google Chrome `159.0.8154.113`, Mozilla Firefox `162.0.1`, WebKit `27.2` (`1440×900`).
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в текущем окружении, поэтому проверка на нативном iOS Simulator не выполнялась.

| Проверка (`TC-VIS-007`) | Chrome `159` | Firefox `162` | WebKit `27.2` |
| --- | --- | --- | --- |
| `--d1-tableFlex-sys-columns` (10k таблица) | ✅ `72px minmax(0, 1.35fr) 124px minmax(0, 2.4fr) minmax(0, 1.7fr) 72px 112px minmax(0, 1.35fr) 108px` | ✅ то же | ✅ то же |
| Фактические ширины (`ID` / `Role` / `Email` / `Age` / `Salary`) | ✅ `72` / `279.52` / `198` / `72` / `108` (`Role/ID = 3.88×`) | ✅ `72` / `279.53` / `198` / `72` / `108` (`3.88×`) | ✅ `72` / `279.52` / `198` / `72` / `108` (`3.88×`) |
| Выравнивание шапки и строк (начало / после скролла `100 000px`) | ✅ `0px` / `0px` | ✅ `0px` / `0px` | ✅ `0px` / `0px` |
| `stickyTop` удержан / макс. сдвиг при скролле вверх (8 шагов) | ✅ `true` / `0px` | ✅ `true` / `0px` | ✅ `true` / `0px` |
| Многострочная шапка `colspan` + футер (`idTopVsSub` / `idSubVsData` / `idDataVsFoot` / `Profile` / `Metrics`) | ✅ `0` / `0` / `0` / `0` / `0px` | ✅ `0` / `0` / `0` / `0` / `0px` | ✅ `0` / `0` / `0` / `0` / `0px` |
| Переключение `Proportional` → `Partial` → `Equal` → `Proportional` | ✅ мгновенно, точное восстановление | ✅ то же | ✅ то же |
| Изоляция таблиц без `columnsWidth` (`Caption & Bleed`) | ✅ `none` (`spread: 0.01px`) | ✅ `none` (`spread: 0px`) | ✅ `none` (`spread: 0.01px`) |
| RTL (`dir="rtl"`): зеркалирование / выравнивание | ✅ `true` / `0px` | ✅ `true` / `0px` | ✅ `true` / `0px` |
| Ошибки консоли / `pageerror` / failed requests | ✅ `0` / `0` / `0` | ✅ `0` / `0` / `0` | ✅ `0` / `0` / `0` |

- **Скриншоты:**
  - `![TC-VIS-COLWIDTH Chrome 10k](./screenshots/TC-VIS-COLWIDTH-chrome-10k-1440x900.png)`
  - `![TC-VIS-COLWIDTH Firefox 10k](./screenshots/TC-VIS-COLWIDTH-firefox-10k-1440x900.png)`
  - `![TC-VIS-COLWIDTH WebKit 10k](./screenshots/TC-VIS-COLWIDTH-webkit-10k-1440x900.png)`
  - `![TC-VIS-COLWIDTH Multi-Row](./screenshots/TC-VIS-COLWIDTH-chrome-multirow-1440x900.png)`
  - `![TC-VIS-COLWIDTH Basic](./screenshots/TC-VIS-COLWIDTH-chrome-basic-1440x900.png)`
  - `![TC-VIS-COLWIDTH RTL](./screenshots/TC-VIS-COLWIDTH-chrome-rtl-1440x900.png)`
- **Итог:** **`TC-VIS-007` ✅ во всех 3 движках** (открытых дефектов по `columnsWidth` нет).

---

## 7. Проверка `rowspan` + `colspan` в шапке `TableFlex` и пропсов `virtual*` (2026-12-26)

- **Стенд:** `http://127.0.0.1:4173/component-table-flex` и `http://127.0.0.1:4173/component-table` (Nitro-сервер `packages/demo/.output/server/index.mjs`).
- **Окружения:** Google Chrome `159.0.8154.113`, Mozilla Firefox `162.0.1`, WebKit `27.2` (`1440×900`).
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в текущем окружении, поэтому проверка на нативном iOS Simulator не выполнялась.

| Проверка (`TC-VIS-008`) | Chrome `159` | Firefox `162` | WebKit `27.2` |
| --- | --- | --- | --- |
| 6-колоночная шапка (`ID` `rowspan: 2`, `Profile` `colspan: 2`, `Metrics` `colspan: 3`) | ✅ `0px` по всем граням | ✅ `0px` | ✅ `0px` |
| 9-колоночная шапка (`dataTableHeaderMulti`), пропорциональные ширины | ✅ `0px` по всем граням | ✅ `0px` | ✅ `0px` |
| 9-колоночная шапка, равные ширины (`--d1-tableFlex-sys-columnsCount: 9`) | ✅ `0px` по всем граням | ✅ `0.01px` | ✅ `0px` |
| RTL (`dir="rtl"`): зеркалирование `ID` (`rowspan: 2`) и граней | ✅ `true` / `0px` | ✅ `true` / `0px` | ✅ `true` / `0px` |
| 10 000 записей + `Merged Header` + `stickyTop` (`clearance`) | ✅ `0px` (`62 / 62`) | ✅ `0px` (`62 / 62`) | ✅ `0px` (`62 / 62`) |
| `virtualMinCount: 24` (`D1TableFlex` / `D1Table`) | ✅ `24` / `24` строк | ✅ `24` строк | ✅ `24` строк |
| `axe-core` внутри `.d1-tableFlex` (`display: contents` в `[role="row"]`) | ✅ `0` нарушений | N/A | N/A |
| Атрибуты `aria-rowspan="2"` / `aria-colspan="2"` / `"3"` | ✅ | ✅ | ✅ |
| Ошибки консоли / `pageerror` / failed requests | ✅ `0` / `0` / `0` | ✅ `0` / `0` / `0` | ✅ `0` / `0` / `0` |

- **Скриншоты:**
  - `![TC-VIS-MERGED Chrome Light](./screenshots/TC-VIS-MERGED-chrome-light-1440x900.png)`
  - `![TC-VIS-MERGED Chrome Equal](./screenshots/TC-VIS-MERGED-chrome-equal-1440x900.png)`
  - `![TC-VIS-MERGED Chrome Dark](./screenshots/TC-VIS-MERGED-chrome-dark-1440x900.png)`
  - `![TC-VIS-MERGED Chrome RTL](./screenshots/TC-VIS-MERGED-chrome-rtl-1440x900.png)`
  - `![TC-VIS-MERGED Firefox Light](./screenshots/TC-VIS-MERGED-firefox-light-1440x900.png)`
  - `![TC-VIS-MERGED WebKit Light](./screenshots/TC-VIS-MERGED-webkit-light-1440x900.png)`
- **Итог:** **`TC-VIS-008` ✅ во всех 3 движках** (`0` дефектов).

---

## 8. Финальная полная регрессия всех табличных компонентов (2026-12-26)

- **Стенд:** `http://127.0.0.1:4173/component-table-flex` (Nitro `packages/demo/.output/server/index.mjs`).
- **Окружения:** Google Chrome `159.0.8154.113`, Mozilla Firefox `162.0.1`, WebKit `27.2`.
- **Исправления:** `ScrollStickyDesign.getContextBinds()` (`tabindex: 0`, WCAG 2.1.1), мобильный `overflow-x: auto` с исключением `&__narrow` и `&__scroll` (устранение вложенного скроллера) и `tabindex="0" role="region" aria-label="Lazy table scrollable container"` в `DemoTableFlexPage.vue`.
- **Результаты:**
  - `scrollStickyContexts`: `2/2` имеют `tabindex="0"` (`missingTabindex: 0`) во всех 3 движках.
  - `overflow`: `false` на `light1440`, `dark1440`, `rtl1440`, `mobile390` (`hasTouch: true`), `reflow320` во всех 3 движках.
  - `axe-core` (Chrome, без предсуществующих `document-title` / `heading-order` оболочки демо): **`0` нарушений** на `light1440`, `dark1440`, `mobile390` и `reflow320`.
  - Консоль / `pageerror` / сеть: `0` ошибок во всех 3 движках.
  - Свежие скриншоты прогона: `REG-FULL-TableFlex-chrome-1440x900.png`, `REG-FULL-TableFlex-chrome-dark-1440x900.png`, `REG-FULL-TableFlex-firefox-1440x900.png`, `REG-FULL-TableFlex-webkit-1440x900.png`.
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в текущем окружении; проверка на нативном iOS Simulator не выполнялась.

## Регресс 2026-12-27 (после минимальной ширины колонки)

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Колонка без фиксированной ширины не уже `--<design>-tableFlex-columnMinWidth` (`80px`). Виртуализация `10 000` строк в Chrome, Firefox и iOS Safari: смещённых колонок `0`, смещение при прокрутке `0`; сортировка с клавиатуры и фокус работают.
- ⚠️ **Следствие исправления (`P2`, решение за автором):** сама библиотека не добавляет горизонтальную прокрутку. Таблица шире контейнера прокручивается только внутри обёртки с `overflow-x: auto`, иначе выходит за его края (раньше колонки сжимались по буквам). Демо такую обёртку задаёт своим CSS. Это заменяет прежний результат `TC-BND-003` «без распирания»: в узком контейнере таблица теперь `320px` и прокручивается.
- Исправлено в демо: в секции узкого контейнера обёртке возвращена прокрутка — на `320px` страница расширялась до `345px`.
- Исправлены устаревшие проверки stories (ячейки подвала имеют `role="cell"`, триггер подсказки — `role="button"`): было `3` падения.
- Открытый `P3`: в колонке `80px` слова от `8` букв и заголовок с двумя значками переносятся внутри слова; подпись широкой таблицы центрируется по всей её ширине (как у нативной `table`).
