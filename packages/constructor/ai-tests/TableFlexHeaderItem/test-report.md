# Отчёт о визуальном и функциональном тестировании: `TableFlexHeaderItem` (`D1TableFlexHeaderItem`)

## 1. Executive Summary

- **Целевой компонент:** `D1TableFlexHeaderItem` ([D1TableFlexHeaderItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/TableFlexHeaderItem/D1TableFlexHeaderItem.vue)) ← `TableFlexHeaderItem` ([TableFlexHeaderItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlexHeaderItem/TableFlexHeaderItem.ts), [TableFlexHeaderItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlexHeaderItem/TableFlexHeaderItemDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4175/component-table-flex-header-item` ([DemoTableFlexHeaderItemPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTableFlexHeaderItemPage.vue))
- **Спецификация тестов:** [test-cases.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableFlexHeaderItem/test-cases.md)
- **Дата и время прогона:** `2026-12-26T04:50:07+07:00` (`macOS`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12 + `320×568`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Покрытие и итог:** **21 кейс выполнен** (**`20 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Внутри `D1TableFlexHeaderItem`:** **`0` дефектов P0–P3**, **`0` нарушений `axe-core`** в Light и Dark темах, **`0` ошибок консоли / `pageerror` / сети** во всех 3 браузерах.
  - **Единственное предупреждение (`1 ⚠️`, `TC-A11Y-001`):** предсуществующие замечания обёртки демо-страницы (`heading-order` `#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`, и `document-title` в `packages/demo/index.html`). Выявленное на стенде замечание `scrollable-region-focusable` устранено непосредственно в `DemoTableFlexHeaderItemPage.vue`.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие контракту

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme, роли и базовые атрибуты (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Отрендерено `45` элементов `.d1-tableFlexHeaderItem`, `overflow: false` (`scrollWidth=1440 === clientWidth=1440`) во всех 3 движках. `col`/`colgroup` → `role="columnheader"`, `row`/`rowgroup` → `role="rowheader"`, `tag="span"` применён на `Rowgroup Scope`, нативный атрибут `scope` отсутствует (`anyNativeScope: false`), `data-value="col-meta"`, `id="demo-header-label-1"`, `id="demo-header-description-1"`, все `5` `stickyTop` ячеек имеют `data-sticky-top="active"`. Шрифт: `Roboto, sans-serif`, `14px`. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-light-1440x900.png)` `![TC-VIS-001 WebKit](./screenshots/TC-VIS-001-webkit-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Все поверхности, разделители, чипы сортировки, иконки подсказок, выбранные/отключённые состояния и непрозрачные sticky-фоны чётко читаются во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL направление (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `overflow: false`; `align="left"` → `right`, `align="right"` → `left`, `Sticky Corner` закреплён справа (`insetInlineStart: 0px`, `right: 0px`, `left: auto`), разделители `border-inline-end` зеркалены чисто. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Выравнивание, разделители, `labelClamp`, `colspan`/`rowspan` (Chrome) | ✅ | `justify-content`: `flow-start` / `center` / `flow-end`; `align-content`: `start` / `center` / `end`; `No Dividers`: `borderTopWidth=0px`, `borderBottomWidth=0px`, `borderInlineEndWidth=0px`; `labelClamp`: `-webkit-line-clamp: 2`, `overflow: hidden`; `data-colspan="2"` → `flexGrow: 2`; `data-rowspan="2"` задан. | `![TC-VIS-004 Align & Spans](./screenshots/TC-VIS-004-chrome-align-spans-closeup.png)` |
| `TC-VIS-005` | Сортировка, подсказки, пользовательские иконки и слоты (Chrome) | ✅ | Все 4 слота (`#default`, `#description`, `#context`, `#tooltip`) отображаются без наложений. Чипы `Salary` (`aria-label="Sort by salary"`) и `Name` (`aria-label="Name"`) — `24×24px`, `role="button"`, `tabindex="0"`. Иконки подсказок `Revenue` (`"Gross Revenue"`), `Conversion` (`"Conversion Rate"`), `Custom Tooltip Slot` (`"Custom Tooltip Slot"`) — `24×24px`, `role="button"`, `tabindex="0"`. | `![TC-VIS-005 Sort](./screenshots/TC-VIS-005-chrome-sort-tooltip-slots-closeup.png)` `![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-closeup.png)` |
| `TC-VIS-006` | Состояния `selected`, `disabled`, `stickyTop`/`stickyLeft` и `isSkeleton` (Chrome) | ✅ | Контейнер `520×160px` прокручен до `scrollTop=43`, `scrollLeft=200`: `cornerTopDelta=0`, `cornerLeftDelta=0`, `h2TopDelta=0`, `row2StickyLeftDelta=0`, `rowPosition="sticky"`, `rowZIndex="20"`, непрозрачный фон `rgb(255, 255, 255)` без просвечивания прокрученных ячеек. `Toggle Skeleton`: `"true" → "false"`. | `![TC-VIS-006 Sticky Scrolled](./screenshots/TC-VIS-006-chrome-sticky-scrolled.png)` `![TC-VIS-006 Skeleton](./screenshots/TC-VIS-006-chrome-states-skeleton-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Трёхфазный цикл сортировки (`asc → desc → undefined → asc`) и пресеты (Chrome / Firefox / WebKit) | ✅ | Начальное состояние `Name`: `aria-sort="ascending"`, `col="name"`, `dir="asc"`. Клики: → `descending` (`{"column":"name","dir":"desc"}`) → снятие (`null`/`none`) → `ascending`. Клик `Age`: `nameAriaSort=null`, `ageAriaSort="ascending"`. Пресеты `Sort Age DESC` и `Reset Sort` работают синхронно во всех 3 браузерах. | — |
| `TC-INT-002` | Защитный сценарий: сортировка без `index` и несортируемая ячейка (Chrome) | ✅ | Клик по чипу `No Index (Guard)` не изменил `Active Column` (`"name"`), `Active Dir` (`"asc"`) и `Last Sort Payload`. В `Notes (Not Sortable)` чип сортировки отсутствует (`notesChipCount: 0`). | — |
| `TC-INT-003` | Открытие и закрытие тултипов (hover, `maxWidth`, `#tooltip`, `Escape`) (Chrome / Firefox / WebKit) | ✅ | `Revenue` показывает `"Gross Revenue / Total recognized revenue before deductions."` (`318px`); `Conversion` с исправленным `tooltipAttrs: { maxWidth: 'sm' }` применяет `d1-tooltip--maxWidth--sm` (`256px`); `Custom Tooltip Slot` рендерит `"Rendered via #tooltip scoped slot"`; `Escape` закрывает подсказку (`afterEscapeTooltipCount: 0`) во всех 3 браузерах. | `![TC-INT-003 Tooltip Open](./screenshots/TC-INT-003-chrome-tooltip-open.png)` |
| `TC-INT-004` | Динамические состояния `selected` и `disabled` (блокировка сортировки) (Chrome / Firefox / WebKit) | ✅ | `Toggle Selected` → `aria-selected="true"` и `.d1-tableFlexHeaderItem--selected`. `Toggle Disabled` → `aria-disabled="true"` на заголовке и чипе (`span[role="button"]`). Принудительный клик (`{ force: true }`) и нажатие `Enter` на отключённом чипе не изменяют `Active Column` (`"name" → "name"`) во всех 3 движках. | — |
| `TC-INT-005` | Клавиатурное управление сортировкой (`Tab`, `Enter`, `Space`) (Chrome) | ✅ | При клавиатурном фокусе (`Tab`/`Shift+Tab`) `nameChip` получает `:focus-visible` (`outline: "4px solid rgba(30, 64, 175, 0.72)"`); `Enter` → `aria-sort="descending"`, `Space` → `aria-sort=null`. | — |

### BND — Граничные значения, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения: `0`, `""`, Unicode/эмодзи и длинное слово в `300px` (Chrome / Firefox / WebKit) | ✅ | `:label="0"` рендерится как `"0"` с `aria-label="0"` на чипе сортировки; `label=""` показывает `description="Empty header"`; Unicode `"Привет · Học tiếng Việt · 🚀"` и `"Superlongunbrokenheaderlabelwithoutanyspacesforwrapping"` переносятся чисто без переполнения (`narrowScrollWidth=298 === narrowClientWidth=298`, `narrowOverflow: false`) во всех 3 движках. | `![TC-BND-001 Boundary](./screenshots/TC-BND-001-chrome-boundary-closeup.png)` |
| `TC-BND-002` | Экранирование XSS-строки (Chrome / Firefox / WebKit) | ✅ | `<img src=x onerror=alert(1)>` отображается буквально, `xssImgCount: 0`, `dialogs: []` во всех 3 движках. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount) (Chrome) | ✅ | `countUnmounted: 0`, `countRemounted: 1`, `0` ошибок консоли. | — |

### RSP — Адаптивность и рефлоу

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `scrollWidth === clientWidth` (`overflow: false`) на всех 5 разрешениях во всех 3 браузерах. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth=320 === clientWidth=320`, `overflow: false`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | Автоматический аудит `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `D1TableFlexHeaderItem`** в Light и Dark. На обёртке демо-страницы остаются только предсуществующие замечания оболочки: `heading-order` (`#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`) и `document-title` (`packages/demo/index.html`). Ранее найденный `scrollable-region-focusable` на стенде исправлен. | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 Light & Dark (Chrome) | ✅ | Light: `label 11.68:1`, `description 6.29:1`, `tooltipIcon 6.29:1`, `selectedLabel 10.67:1` (все ≥ `4.5:1`; `disabledLabel 2.45:1` исключён по WCAG 1.4.3). Dark: `label 9.46:1`, `description 6.61:1`, `tooltipIcon 6.61:1`, `selectedLabel 8.42:1` (`disabledLabel 3.11:1`). | — |
| `TC-A11Y-003` | Семантика триггера подсказки, `:focus-visible` и размеры целей (WCAG 2.4.7 / 2.5.8, Chrome) | ✅ | Триггер подсказки: `role="button"`, `tabindex="0"`, `aria-label="Gross Revenue"`, `24×24px`, при клавиатурном фокусе `focusVisible: true`, `outline: "2px solid rgba(30, 64, 175, 0.72)"`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `prefers-reduced-motion: reduce`: `tipTransition: "0s"` (унаследованный `D1Chip`: `"0.15s"`). `forced-colors: active`: чёткие границы `selected`, `disabled` и разделителей. WCAG 1.4.12 (`640px`): `overflow: false`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests, `0` HTTP ≥ 400 ответов во всех 3 браузерах (Google Chrome `159`, Mozilla Firefox `162`, WebKit `27.2`). | — |

---

## 3. Engineering & UX Audit

- **Подтверждённая готовность `D1TableFlexHeaderItem`:** все исправления Stage 1 (`data-sticky-top="active"`, `role="rowheader"` для `scope="row"`/`rowgroup`, `tooltipControlBind` `dynamic: true` + `ariaLabel` fallback, блокировка сортировки и `aria-disabled` при `disabled: true`) полностью подтверждены в живых браузерах Chrome 159, Firefox 162 и WebKit 27.2.
- **Улучшения, внесённые в стенд [DemoTableFlexHeaderItemPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTableFlexHeaderItemPage.vue):**
  - Добавлено покрытие `value="col-meta"` / `key-item="meta-key"`, защитного кейса `No Index (Guard)`, длинной неразрывной строки, синхронизации `:sort-column`/`:sort-dir` на `Conversion`, 5 дополнительных строк в sticky-таблице и `max-width: 520px` для реальной проверки горизонтальной прокрутки `stickyLeft`.
  - Исправлен некорректный проп `:tooltip-attrs="{ width: 220 }"` → `:tooltip-attrs="{ maxWidth: 'sm' }"` (реальный контракт `D1Tooltip`).
  - Добавлены `role="region"`, `aria-label="Scrollable sticky table"` и `tabindex="0"` на `.demo-table-flex-header-item-page__scroll` для устранения `axe-core` `scrollable-region-focusable`.
- **Наблюдения уровня общих/наследуемых компонентов (не блокируют `TableFlexHeaderItem`):**
  1. На узких экранах (`375px` и `320px`) 5 колонок с `flex-basis: 1px` без горизонтального скроллера сжимаются и переносятся посимвольно (`Sal / ary`) из-за `wrapAnywhere` — это корректно защищает от горизонтального переполнения страницы, но в приложениях многоколоночные таблицы следует оборачивать в прокручиваемый контейнер.
  2. Унаследованный `D1Chip` сохраняет `transitionDuration: 0.15s` при `prefers-reduced-motion: reduce` (тогда как иконка подсказки даёт `0s`).
  3. Для полной i18n-локализации `aria-label` сортировки и подсказки (`TableHeaderItem`) стоит добавить ключи `textSort` / `textTooltip` в общие `TextInclude` файлы (отмечено в Stage 1).

---

## 4. Active Failure & Regression Log

Открытых сбоев нет (`0` активных дефектов P0–P3 в `TableFlexHeaderItem` / `D1TableFlexHeaderItem`).

- **Исправлено в рамках аудита стенда (`DemoTableFlexHeaderItemPage.vue`):**
  - `TC-INT-003` (demo fixture): `:tooltip-attrs="{ width: 220 }"` заменён на `:tooltip-attrs="{ maxWidth: 'sm' }"` — подтверждено `d1-tooltip--maxWidth--sm` (`256px`) в Chrome, Firefox и WebKit.
  - `TC-A11Y-001` (demo fixture): устранён `axe-core` `scrollable-region-focusable` на `.demo-table-flex-header-item-page__scroll` — подтверждено `0` нарушений `axe-core` на области компонента и контейнера в Light и Dark.


---

## Регрессионный кроссплатформенный прогон (2026-12-26)

- **Стенд:** `http://127.0.0.1:4186/component-table-flex-header-item` (`Chrome 159`, `Firefox 162`, `WebKit 27.2`).
- **Результат:** `0` ошибок консоли/`pageerror`, `overflow: false` на `1920×1080`..`320×568`, Light/Dark/RTL, `axe-core` **`0` нарушений внутри `D1TableFlexHeaderItem`** (Light & Dark). `count: 45`, `columnheader: 43`, `rowheader: 2`, `nativeScopeLeak: 0`, `ariaSelected: 1`, `sortChips: 10`.
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в окружении; проверка на нативном iOS Simulator не выполнялась.
- **Скриншоты:** `REG-TableFlexHeaderItem-chrome-light-1440x900.png`, `REG-TableFlexHeaderItem-chrome-dark-1440x900.png`, `REG-TableFlexHeaderItem-chrome-rtl-1440x900.png`, `REG-TableFlexHeaderItem-chrome-forced-colors.png`.

## Регресс 2026-12-27

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Код сущности перепроверен вместе с `Table` / `TableFlex`; новых дефектов нет.
- На демо-странице колонки «голых» ячеек вне `TableFlex` не выровнены (самодельная flex-обёртка без общих ширин) — это не дефект компонента.
