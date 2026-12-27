# Отчёт о визуальном и функциональном тестировании: `TableHeaderItem` (`D1TableHeaderItem`)

## 1. Executive Summary

- **Целевой компонент:** `D1TableHeaderItem` ([D1TableHeaderItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/TableHeaderItem/D1TableHeaderItem.vue)) ← `TableHeaderItem` ([TableHeaderItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableHeaderItem/TableHeaderItem.ts), [TableHeaderItemSort.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableHeaderItem/TableHeaderItemSort.ts), [TableHeaderItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableHeaderItem/TableHeaderItemDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4175/component-table-header-item` ([DemoTableHeaderItemPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTableHeaderItemPage.vue))
- **Дата и время прогона:** `2026-12-26T05:01:29+07:00` (`macOS`, Stage 4 Full Regression после пересборки `FAIL-1` и `FAIL-2`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полная матрица + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Покрытие и итог регрессионного прогона:** **22 кейса выполнены** (**`21 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **`FAIL-1` (`axe-core` `aria-command-name` на `#default` + `#tooltip`)** и **`FAIL-2` (двойная вложенность объектного конфига `iconArrowUp`/`iconArrowDown` у `Rank`)** — **полностью исправлены и подтверждены во всех 3 движках**!
  - **Vitest:** `6/6` файлов, `38/38` тестов, `0` предупреждений. **ESLint:** `0` ошибок, `0` предупреждений.
  - **Примечания по обёртке демо-страницы и смежным компонентам (не дефекты `TableHeaderItem`):**
    - `packages/demo/index.html`: предупреждение Quirks Mode в Firefox и пустой `<title>` (`document-title` в `axe-core`).
    - `D1Group` (`h4`) внутри `D1Page` (`h1`): предсуществующее замечание `heading-order` (`#ui-10007`) на оболочке демо-страницы.
    - Внутри самого **`D1TableHeaderItem`**: **`0` нарушений `axe-core`** в Light и Dark темах!
    - `TC-A11Y-004` отмечен как `⚠️` только из-за `transition-duration: 0.15s` на смежном `D1Chip` при `prefers-reduced-motion: reduce` (сам `d1-tableHeaderItem__tooltip` — `0s`; `forced-colors` и WCAG 1.4.12 пройдены на 100%).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все `42` ячейки `D1TableHeaderItem` без переполнения (`1440 === 1440`, `docOverflow: false`); `dividerX`/`dividerY` точны во всех 3 движках (`Default Dividers`: `bottom 1px solid`, `inlineEnd 1px dashed`; `No DividerX`: `inlineEnd 0px none`; `No DividerY`: `bottom 0px none`). | `![TC-VIS-001 Light](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `.d1-dark` активна во всех 3 движках (`darkOverflow: false`); поверхности, границы, описания, иконки (включая `Rank`) и состояния `selected`/`disabled` чётко читаются. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL-режим (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `dirValue: "rtl"`, `docOverflow: false` во всех 3 движках; `borderLeft: 1px`, `borderRight: 0px`, `borderInlineEnd: 1px`; выравнивание, иконки и `stickyLeft` зеркалируются чисто. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | `scope`, `colspan`/`rowspan`, `tag="td"`, `align`/`alignVertical` (Chrome / Firefox / WebKit) | ✅ | `scopes: ["col", "colgroup", "row", "rowgroup"]`, `data-value="col-header"`, `id="demo-th-col-label"`/`demo-th-col-desc`, `colspan="2"`; на `tag="td" scope="col"` атрибут `scope` отсутствует (`tdScopeAttr: null`). | `![TC-VIS-004 Align](./screenshots/TC-VIS-004-chrome-align-closeup.png)` |
| `TC-VIS-005` | Кастомные иконки (`Rank` объектными конфигами), `chipAttrs`, `#default`/`#description`/`#context`/`#tooltip` (Chrome / Firefox / WebKit) | ✅ | **`FAIL-2` ЗАКРЫТ:** `data-custom-chip="score-sort"`, `hasIndigo: true`, все 4 слота без наложений (`Slotted Header Label`, `Slotted subtitle`, `Beta`, `?` с `aria-labelledby="ui-10090"` → `"Slotted Header Label"`). У колонки `Rank` иконки видны и корректно меняются во всех 3 движках: `sort` → `keyboard_arrow_up` → `keyboard_arrow_down` → `sort` (`21×21px`, `opacity: 1`). | `![TC-VIS-005 Rank Asc](./screenshots/TC-VIS-005-chrome-rank-asc-closeup.png)` `![TC-VIS-005 Rank Desc](./screenshots/TC-VIS-005-chrome-rank-desc-closeup.png)` `![TC-VIS-005 Unsorted](./screenshots/TC-VIS-005-chrome-rank-unsorted-closeup.png)` `![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-closeup.png)` |
| `TC-VIS-006` | Состояния `selected`, `disabled`, `stickyTop`/`stickyLeft`, `isSkeleton` (Chrome / Firefox / WebKit) | ✅ | Все состояния визуально различимы и чисты; `selected` с фоновой подложкой, `disabled` приглушён, скелетон скрывает содержимое при `aria-busy="true"`. | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | 3-шаговый цикл сортировки, `aria-sort` и пресеты (Chrome / Firefox / WebKit) | ✅ | `Age`: `descending` → клик → `null`; `Name`: `ascending → descending → null`; пресет `Sort Age Asc` → `ascending`, `Clear Sort` → `null` во всех 3 движках. | — |
| `TC-INT-002` | Кастомная сортировка (`Score` / `Rank`, Chrome / Firefox / WebKit) | ✅ | `rankAscSort: "ascending"`, `scoreClearedSort: null`, `rankDescSort: "descending"`, `rankClearedSort: null` во всех 3 движках. | — |
| `TC-INT-003` | Интерактивный тултип: клик, `Enter`, `Escape` (Chrome / Firefox / WebKit) | ✅ | Клик открывает (`tipClickVisible: true`), `Escape` закрывает (`tipAfterEscape: false`), свежий фокус + `Enter` открывает (`Default Tooltip`: проверено отдельно — `true`; `Slotted Tooltip`: `slotTipVisible: true`) во всех 3 движках. *(Примечание по смежному `D1Tooltip`: повторный `Enter` сразу после `Escape` без снятия фокуса остаётся закрытым — см. раздел 3.)* | `![TC-INT-003 Tooltip](./screenshots/TC-INT-003-chrome-tooltip-open.png)` |
| `TC-INT-004` | `selected`, `disabled` и блокировка `@sort` при `disabled` (Chrome / Firefox / WebKit) | ✅ | `enabled`: `0 → 1`; при `disabled=true` чип получает `aria-disabled="true"` и `.d1-chip--disabled`, принудительный клик не эмитит `@sort` (`1 → 1`) во всех 3 движках. | — |
| `TC-INT-005` | Переключатели `Toggle Label Clamp` и `Toggle Skeleton` (Chrome) | ✅ | `labelClamp`: `true → false`; `aria-busy` скелетона: `"true" → "false"`. | — |
| `TC-INT-006` | Sticky-прокрутка по X и Y (Chrome) | ✅ | После `scrollLeft=220`, `scrollTop=60`: `Pinned Header` удерживает `offsetX: 0`, `offsetY: 0`, `position: sticky`, `zIndex: 20`, непрозрачный фон `rgb(255, 255, 255)`. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `0`, `""`, Unicode/emoji, длинная неразрывная строка, отсутствие `index` (Chrome / Firefox / WebKit) | ✅ | `0` → `"0"`, `emptyHasBody: false`, `"Привет · Học tiếng Việt · 🚀"` отображается целиком; клик по `No Index Sort` не эмитит `@sort` (`1 → 1`) во всех 3 движках. | — |
| `TC-BND-002` | XSS-экранирование (Chrome / Firefox / WebKit) | ✅ | `<img src=x onerror=alert(1)>` отображается буквально, `xssImgCount: 0` во всех 3 движках. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount, Chrome) | ✅ | Количество ячеек: `6 → 0 → 6`, `0` ошибок консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`..`375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех разрешениях (`1920`, `1440`, `1024`, `768`, `375`) во всех 3 движках. | `![TC-RSP-001 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth: 320 === clientWidth: 320`, `overflow: false`. | `![TC-RSP-002 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ✅ | **`FAIL-1` ЗАКРЫТ: `0` нарушений `axe-core` внутри `D1TableHeaderItem` в Light и Dark!** На обёртке демо-страницы остаются только предсуществующие `document-title` (`html`) и `heading-order` (`#ui-10007`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `label 11.68:1`, `description 6.29:1`, `tooltipIcon 6.29:1`, `activeSortChip 10.41:1`, `selectedLabel 10.66:1`; Dark: `label 9.46:1`, `description 6.61:1`, `tooltipIcon 6.61:1`, `activeSortChip 7.7:1`, `selectedLabel 8.42:1` (все ≥ `4.5:1`). `disabledLabel`: `2.45:1` / `3.11:1` (исключён по WCAG 1.4.3). | — |
| `TC-A11Y-003` | Клавиатура `Tab`, `:focus-visible`, ARIA и цели `24×24px` (Chrome) | ✅ | Все `4` триггера тултипа (`role="button"`, `tabindex="0"`, `24×24px`, `resolvedName`: `"Column Info"`, `"Calculation Formula"`, `"Slotted Tooltip"`, `"Slotted Header Label"`) и все `10` чипов сортировки (`role="button"`, `tabindex="0"`, `24×24px`, непустой `aria-label`). Реальный `Tab`: `:focus-visible` виден (`chip`: `4px solid rgba(30, 64, 175, 0.72)`, `tooltip`: `2px solid rgba(30, 64, 175, 0.72)`). | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (Chrome) | ⚠️ | `forced-colors` (реальный `Tab`): **`activeIsTooltip: true`, `activeMatchesFocusVisible: true`, `tipOutline: "2px dashed rgb(0, 0, 0)"`**, `selectedOutline: "2px solid rgba(5, 0, 73, 0.8)"`, `disabledColor: "rgb(96, 0, 0)"` ✅. WCAG 1.4.12 (`640px`): `overflow: false` (`640 === 640`) ✅. `prefers-reduced-motion`: `tipTransition: "0s"` ✅, но `chipTransition: "0.15s"` (смежный `D1Chip`, не `TableHeaderItem`). | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests во всех 3 движках. | — |

---

## 3. Engineering & UX Audit

- **Подтверждение фиксов (`FAIL-1` и `FAIL-2`):**
  - В `TableHeaderItem.ts` привязка `'aria-labelledby': hasSlotLabel ? this.i('label').id : undefined` корректно разрешается браузером (`"Slotted Header Label"`), давая `0` нарушений `axe-core` внутри `D1TableHeaderItem` в Light и Dark темах.
  - В `TableHeaderItemSort.ts` проверка `isObjectNotArray(this.props.iconArrowUp) || isObjectNotArray(this.props.iconArrowDown)` полностью устранила двойную вложенность `{ icon: { icon: ... } }` — иконки `Rank` (`sort` → `keyboard_arrow_up` → `keyboard_arrow_down`) отчётливо видны на скриншотах и во всех 3 браузерных движках.
- **Проверка `DemoTableHeaderItemPage.vue`:** покрывает полный публичный контракт (`scope`, `showSort`, `sortColumn`, `sortDir`, `@sort`, строковые и объектные иконки, `chipAttrs`, все tooltip-пропсы и `#tooltip`, `align`/`alignVertical`, `dividerX`/`dividerY`, `labelClamp`, `colspan`/`rowspan`, `tag="td"`, `selected`/`disabled`, `stickyTop`/`stickyLeft`, все 4 слота, `isSkeleton`, граничные значения, XSS и `v-if`).
- **Наблюдения вне границ `TableHeaderItem` (информационные, не блокируют):**
  - `D1Chip`: при `prefers-reduced-motion: reduce` сохраняется `transition-duration: 0.15s`.
  - `D1Tooltip`: после закрытия тултипа клавишей `Escape` фокус остаётся на триггере, и немедленный повторный `Enter` без снятия фокуса не открывает тултип (при свежем фокусе `Enter` работает корректно).
  - `packages/demo/index.html`: добавить непустой `<title>` и проверить `<!doctype html>` (Quirks Mode в Firefox).
  - `packages/constructor/src/types/textTypes.ts` + `TextIncludeInstance.ts` + `TextInclude.ts`: добавить локализуемые ключи `textSort`/`textTooltip` для `aria-label`.

---

## 4. Active Failure & Regression Log

Активных сбоев **`0`**. История закрытых дефектов:

### `[FAIL-1]` `TC-A11Y-001` (`P1`, serious) — ✅ RESOLVED & VERIFIED (`2026-12-26`)
- **Проблема (до фикса):** `aria-command-name` на `.tooltip--ui-10092` для ячейки `index="all-slots"` со слотами `#default` и `#tooltip` без пропсов `label`/`tooltipLabel`/`tooltipDescription`.
- **Исправление:** [TableHeaderItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableHeaderItem/TableHeaderItem.ts#L205-L225) (`aria-labelledby` → `this.i('label').id`, fallback `ariaLabel` → `props.index`).
- **Подтверждение:** `axe-core` Light & Dark (`0` нарушений внутри `D1TableHeaderItem`), `tipAriaLabelledBy: "ui-10090"` → `"Slotted Header Label"`, `TableHeaderItem.test.ts` (`6/6`).

### `[FAIL-2]` `TC-VIS-005` (`P1`, visual/functional) — ✅ RESOLVED & VERIFIED (`2026-12-26`)
- **Проблема (до фикса):** Чип сортировки `Rank` с объектными конфигами `iconArrowUp`/`iconArrowDown` отображался пустым квадратом из-за двойной вложенности `{ icon: { icon: ... } }`.
- **Исправление:** [TableHeaderItemSort.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableHeaderItem/TableHeaderItemSort.ts#L133-L150) (`isObjectNotArray` guard).
- **Подтверждение:** Chrome `159`, Firefox `162`, WebKit `27.2` — `Rank` отображает `sort` (unsorted) → `keyboard_arrow_up` (asc) → `keyboard_arrow_down` (desc) → `sort` (cleared), `21×21px`, `opacity: 1`; скриншоты `TC-VIS-005-chrome-rank-*.png` проверены визуально.

---

## Использованные навыки и правила
- `ai-prompt.md`, `packages/constructor/ai-developer.md`, `packages/constructor/ai-memory.md`
- `constructor-component-visual-testing.md`
- `test-browser-visual-and-functional-testing.md`
- `demo-create-component-test-page.md`
- `a11y-web-ui-accessibility-wcag-and-aria.md`
- `vue-component-implementation-standards.md`
- `constructor-architecture-and-scaffolding.md`
- `code-review-js-ts-architecture-security-and-quality.md`
- `test-vitest-unit-component-and-ssr-testing.md`


---

## Регрессионный кроссплатформенный прогон (2026-12-26)

- **Стенд:** `http://127.0.0.1:4186/component-table-header-item` (`Chrome 159`, `Firefox 162`, `WebKit 27.2`).
- **Результат:** `0` ошибок консоли/`pageerror`, `overflow: false` на `1920×1080`..`320×568`, Light/Dark/RTL, `axe-core` **`0` нарушений внутри `D1TableHeaderItem`** (Light & Dark). `count: 42`, `tooltipsWithAriaLabel: 4/4`, цикл сортировки подтверждён (`initial: null` with `:focus-visible: true` → `click1: ascending` → `click2: descending`) во всех 3 движках.
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в окружении; проверка на нативном iOS Simulator не выполнялась.
- **Скриншоты:** `REG-TableHeaderItem-chrome-light-1440x900.png`, `REG-TableHeaderItem-chrome-dark-1440x900.png`, `REG-TableHeaderItem-chrome-rtl-1440x900.png`, `REG-TableHeaderItem-chrome-forced-colors.png`.

## Регресс 2026-12-27

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Код сущности перепроверен вместе с `Table` / `TableFlex`; новых дефектов нет.
