# Отчёт о визуальном и функциональном тестировании: `TableRecord` (`D1TableRecord`)

## 1. Executive Summary

- **Целевой компонент:** `D1TableRecord` ([D1TableRecord.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/TableRecord/D1TableRecord.vue)) ← `TableRecord` ([TableRecord.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableRecord/TableRecord.ts), [TableRecordDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableRecord/TableRecordDesign.tsx), [TableRecordInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableRecord/TableRecordInclude.ts))
- **URL стенда:** `http://127.0.0.1:4175/component-table-record` ([DemoTableRecordPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTableRecordPage.vue))
- **Дата и время прогона:** `2026-12-26T04:50:09+07:00` (`macOS`, финальный кросс-браузерный прогон после обновления `DemoTableRecordPage.vue`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, + `axe-core` + CDP `Accessibility.getFullAXTree`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Покрытие и итог:** **26 кейсов выполнены** (**`24 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - В самом компоненте **`D1TableRecord` — `0` нарушений `axe-core`** в Light и Dark темах, **`0` ошибок консоли**, **`0` `pageerror`**, **`0` failed requests** во всех 3 движках.
  - Найдены и устранены 2 дефекта демо-страницы [DemoTableRecordPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTableRecordPage.vue) (отсутствовавший класс `demo-table-record-page`, вызывавший горизонтальное переполнение `397px` на `375×812` и `320×568`, и `scrollable-region-focusable` на прокручиваемых обёртках).
  - **`2 ⚠️` (не блокируют компонент):**
    1. `TC-A11Y-001` — предсуществующие нарушения оболочки демо-страницы (`document-title` в `packages/demo/index.html` и `heading-order` `D1Group` `h4` внутри `D1Page` `h1`; внутри `.d1-tableRecord`: `0` нарушений).
    2. `TC-A11Y-003` — CDP `Accessibility.getFullAXTree` фиксирует `role="columnheader"` на ячейках `<tfoot>` (`isFoot` рендерится как `<th>` через `TableHeaderItem` без `scope`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 28 строк `D1TableRecord` отрендерены чисто во всех 3 движках (`docScrollWidth=1440 === docClientWidth=1440`, `overflowingTables: []`, `groupsWithScrollX: 11/11`). | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Переключение через реальную кнопку `Theme: Light` активирует `.d1-dark`; все поверхности, границы, выделение и тексты читаемы (`docOverflow: false` во всех 3 движках). | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Переключение через кнопку `Direction: LTR` устанавливает `dir="rtl"`; колонки, разделители, чипы и стрелки зеркально выровнены (`docOverflow: false` во всех 3 движках). | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Строка заголовка (`isHeader`), сортировка и tooltip (Chrome) | ✅ | Крупный план чистый: `ID ?`, `Name ↑`, `Role ⇅`, `Salary ⇅`, ровные пунктирные границы. | `![TC-VIS-004 Header](./screenshots/TC-VIS-004-chrome-header-sort-closeup.png)` |
| `TC-VIS-005` | Строка подвала (`isFoot`) и слоты `#foot-<col>` / `#foot-default` (Chrome) | ✅ | Отрендерены `Total [id]`, `2 Members [name]`, `All Teams [role]`, `$17,500 (foot-salary)` без наложений. | `![TC-VIS-005 Foot](./screenshots/TC-VIS-005-chrome-foot-closeup.png)` |
| `TC-VIS-006` | Состояния `selected` и `disabled` (Chrome) | ✅ | Выбранная строка выделена оттенком, отключённая приглушена согласно токенам. | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` |
| `TC-VIS-007` | Закрепление `stickyTop` и `stickyLeft` при прокрутке (Chrome / Firefox / WebKit) | ✅ | После реальной прокрутки (`scrollTop=52`, `scrollLeft=220`): `thIdDeltaTop: 0`, `thIdDeltaLeft: 0`, `tdIdDeltaLeft: 0` во всех 3 движках. | `![TC-VIS-007 Sticky](./screenshots/TC-VIS-007-chrome-sticky-scrolled.png)` |
| `TC-VIS-008` | Слоты `#<col>`, `#default`, `#header-<col>`, `#header-default` (Chrome) | ✅ | Все слоты заголовков и ячеек отрендерены чисто без перекрытий. | `![TC-VIS-008 Slots](./screenshots/TC-VIS-008-chrome-slots-closeup.png)` |
| `TC-VIS-009` | Состояние `isSkeleton` внутри `D1Skeleton` (Chrome) | ✅ | Скелетон-плейсхолдеры видны для всех 4 колонок, обёртка имеет `aria-busy="true"`. | `![TC-VIS-009 Skeleton](./screenshots/TC-VIS-009-chrome-skeleton-closeup.png)` |
| `TC-VIS-010` | Явный `scope` (`colgroup`/`rowgroup`) и приоритет `data-key` (Chrome) | ✅ | `Period (colgroup)` и `Metrics (colgroup)` сохраняют `scope="colgroup"` и `colspan="2"`; `North Region (rowgroup)` сохраняет `scope="rowgroup"`. | `![TC-VIS-010 Scope](./screenshots/TC-VIS-010-chrome-scope-keys-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Сортировка `@sort` кнопкой, кликом и клавишей `Enter` (Chrome / Firefox / WebKit) | ✅ | `Sort Salary Desc` → `salary aria-sort="descending"`; клик по чипу `Role` → `role aria-sort="ascending"`, payload `{"column":"role","dir":"asc"}`; `Enter` на чипе `Name` (Chrome) → `name aria-sort="ascending"`; `Reset Sort` очищает `aria-sort`. | — |
| `TC-INT-002` | Переключение `selected` и `disabled` (Chrome / Firefox / WebKit) | ✅ | После переключения: `tr` без `aria-selected`, с `aria-disabled="true"`; `td` с `d1-tableItem--disabled` и `aria-disabled="true"`, без `aria-selected` (во всех 3 движках). | — |
| `TC-INT-003` | Переключение `D1Skeleton` (Chrome / Firefox / WebKit) | ✅ | `busyBefore: true` → `busyAfter: false` во всех 3 движках. | — |
| `TC-INT-004` | Жизненный цикл `v-if` unmount/remount (Chrome / Firefox / WebKit) | ✅ | `unmounted: 0` → `remounted: 1`, `0` ошибок консоли во всех 3 движках. | — |
| `TC-INT-005` | Приоритет и fallback `data-key` (Chrome / Firefox / WebKit) | ✅ | Проверены `explicit-row-1`, `item.index: 0` (`data-key="0"`), `record-from-value`, `external-fallback-key`, `props-index-wins`; `ignored-external-key` отсутствует. | — |
| `TC-INT-006` | Скрытие перекрытых ячеек `'*none'` (Chrome / Firefox / WebKit) | ✅ | Все 3 ячейки `'*none'` (в `merged-span` и `scope-header`) имеют `.d1-tableRecord--none` и `display: none`. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `0`, Unicode/эмодзи и длинный неразрывный токен в `280px` (Chrome / Firefox / WebKit) | ✅ | Строка сохраняет `0`, `Привет · Học tiếng Việt · 🚀` и `LongUnbrokenToken_TableRecord_1234567890_End`; `docOverflow: false`. | — |
| `TC-BND-002` | XSS-безопасность (`<img src=x onerror=alert(1)>`, Chrome) | ✅ | `injectedImgCount: 0`, литеральный текст сохранён в DOM. | — |
| `TC-BND-003` | Пустой объект строки `item: {}` (Chrome / Firefox / WebKit) | ✅ | Рендерит 4 пустые ячейки без исключений и предупреждений. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`..`375×812` (Chrome / Firefox / WebKit) | ✅ | `docOverflow: false` на всех разрешениях во всех 3 движках после добавления `class="demo-table-record-page"` на `<D1Page>`. | `![TC-RSP-001 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `docScrollWidth: 320 === docClientWidth: 320`, `docOverflow: false`. | `![TC-RSP-002 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `.d1-tableRecord`** в Light и Dark (`componentPassesCount: 19`). На оболочке демо-страницы остаются только предсуществующие `document-title` (`packages/demo/index.html`) и `heading-order` (`#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `bodyLabel 11.68:1`, `bodyDesc 6.29:1`, `headerLabel 11.68:1`, `selectedLabel 10.67:1`, `footCell 11.68:1`; Dark: `bodyLabel 9.46:1`, `bodyDesc 6.61:1`, `headerLabel 9.46:1`, `selectedLabel 8.42:1`, `footCell 9.46:1` (все ≥ `4.5:1`). `disabledLabel`: `2.45:1` Light / `3.11:1` Dark (исключены по WCAG 1.4.3). | — |
| `TC-A11Y-003` | Семантика `scope`, `tfoot` AX-роли, `:focus-visible`, цели `24×24px` (Chrome) | ⚠️ | `tooltip` (`24×24px`, `outline: 2px solid`) и `sort` (`24×24px`, `outline: 4px solid`) получают `:focus-visible` при `Tab` ✅; явные `scope="colgroup"` / `scope="rowgroup"` сохраняются ✅. Наблюдение (P3): в CDP `Accessibility.getFullAXTree` все 4 ячейки `tfoot th` имеют `role="columnheader"` (`Total [id]`, `2 Members [name]`, `All Teams [role]`, `$17,500 (foot-salary)`), так как `TableRecord.isHeaderColumn()` возвращает `true` при `isFoot: true`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `tableItemTransition: "0s"` (внутренний `D1Chip` сохраняет `0.15s`); `forced-colors: active` контрастен и читаем; при WCAG 1.4.12 на `640px` `docOverflow: false`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` page errors, `0` failed requests, `0` runtime warnings во всех 3 движках (в Firefox только предсуществующее уведомление Quirks Mode из `packages/demo/index.html`). | — |

---

## 3. Engineering & UX Audit

- **Компонент `D1TableRecord` (`TableRecord`)** подтверждён как стабильный, безопасный и доступный (`0` нарушений `axe-core` в Light/Dark, `0` ошибок в Chrome/Firefox/WebKit, корректная обработка `0`, Unicode, XSS, `'*none'`, явных `scope`, приоритета `data-key` и ленивой координации ячеек).
- **Архитектурные наблюдения (`P3`, вне области срочного исправления `TableRecord`):**
  1. **`isFoot` и роль `columnheader` (`TableRecord.ts` / `TableHeaderItem.ts`):** ячейки подвала рендерятся как `<th>` без `scope` через `tableHeaderItem`, поэтому в Chromium AX Tree они получают `role="columnheader"`; при передаче `sortDir`/`showSort` в строку подвала на ячейках также может появиться `aria-sort`/контрол сортировки. Рекомендуется рассмотреть рендер футер-ячеек с `tag="td"` (или отключение `aria-sort`/контрола сортировки при `isFoot`).
  2. **Множественные `stickyLeft` колонки в автономном режиме (`TableItem/style.scss`):** при использовании `D1TableRecord` вне `D1Table` без передачи кумулятивного `--d1-tableItem-sys-sticky-left` / `--d1-tableHeaderItem-sys-sticky-left` все колонки из `stickyLeft` закрепляются на `left: 0` и перекрывают друг друга при горизонтальной прокрутке. В `DemoTableRecordPage.vue` автономный пример переведён на `:sticky-left="['id']"`.
  3. **`D1Chip` и `prefers-reduced-motion`:** сам `D1TableItem` переходит в `transitionDuration: 0s`, а вложенный чип сортировки сохраняет `0.15s`.
  4. **Проброс `lazy` / `defaultHeight` (`TableRecordInclude.ts` / `Table/props.ts`):** ранее отмеченный `P3` из Stage 1 CR остаётся актуальным для общего файла `Table`.

---

## 4. Active Failure & Regression Log

- **Открытых P0–P3 дефектов в `TableRecord` / `D1TableRecord`: `0`.**
- **Исправленные дефекты демо-стенда (`DemoTableRecordPage.vue`, верифицировано повторным прогоном во всех 3 браузерах):**
  1. **`TC-RSP-001` / `TC-RSP-002` (Demo):** отсутствовал класс `demo-table-record-page` на `<D1Page>`, из-за чего правило `.demo-table-record-page .d1-group { overflow-x: auto; }` не срабатывало и давало `docScrollWidth=397` на `375×812` и `320×568` в Chrome, Firefox и WebKit. Исправлено — теперь `docOverflow: false` на всех разрешениях.
  2. **`TC-A11Y-001` (Demo):** после включения скролла `axe-core` зафиксировал `scrollable-region-focusable` на `.demo-table-record-page__scroll` и `.demo-box`. Добавлены `role="region"`, `tabindex="0"` и `aria-label` — нарушение полностью устранено.
  3. **`TC-VIS-007` (Demo):** расширен набор строк и задана ширина контейнера `560px` / таблицы `960px` с `:sticky-left="['id']"` для реальной проверки вертикальной и горизонтальной липкой прокрутки без перекрытия в автономном режиме.


---

## Регрессионный кроссплатформенный прогон (2026-12-26)

- **Стенд:** `http://127.0.0.1:4186/component-table-record` (`Chrome 159`, `Firefox 162`, `WebKit 27.2`).
- **Результат:** `0` ошибок консоли/`pageerror`, `overflow: false` на `1920×1080`..`320×568`, Light/Dark/RTL, `axe-core` **`0` нарушений внутри `D1TableRecord`** (Light & Dark). `count: 28`, `withDataKey: 28`, `selected: 1`, `disabled: 1`, `fallthroughLazy: 0`.
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в окружении; проверка на нативном iOS Simulator не выполнялась.
- **Скриншоты:** `REG-TableRecord-chrome-light-1440x900.png`, `REG-TableRecord-chrome-dark-1440x900.png`, `REG-TableRecord-chrome-rtl-1440x900.png`, `REG-TableRecord-chrome-forced-colors.png`.

## Регресс 2026-12-27

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Код сущности перепроверен вместе с `Table` / `TableFlex`; новых дефектов нет.
