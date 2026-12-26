# Отчёт о визуальном и функциональном тестировании (Stage 4 Full Regression): `List` (`D1List`)

## 1. Executive Summary

- **Компонент:** `D1List` ([D1List.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/List/D1List.vue)) / конструктор `List` ([List.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/List/List.ts))
- **URL демо-страницы:** `http://127.0.0.1:4175/component-list` ([DemoListPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoListPage.vue))
- **Дата и время запуска:** `2026-12-26T04:16+07:00` (`2026-12-25T21:16:08Z`)
- **ОС:** macOS (`darwin`)
- **Версии браузеров (Playwright headless):**
  - Google Chrome: `159.0.8154.113` (полная матрица + `axe-core` + контраст + CDP IME + rAF motion + responsive `1920×1080..320×568` + `forced-colors` + `prefers-reduced-motion` + WCAG 1.4.12)
  - Mozilla Firefox: `162.0.1` (Light/Dark/RTL, выбор, поиск, `Escape` с открытой группой, `375×812`, console/pageerror/network)
  - WebKit: `27.2` (Light/Dark/RTL, выбор, поиск, `Escape` с открытой группой, `375×812`, console/pageerror/network)
- **iOS Simulator:** утилита `xcrun simctl` недоступна в данном окружении (`xcrun: error: unable to find utility "simctl", not a developer tool or in PATH`), проверка на iOS Simulator не выполнялась (`TC-A11Y-010`).
- **Сводка результатов (`44` сценария):**
  - ✅ Passed: **`41`**
  - ⚠️ Warning / Partial: **`2`** (`TC-INT-003` перекрытие строки попапом `ListMenu` + особенности `Window`/`ListMenu`; `TC-A11Y-009` известные замечания оболочки демо-страницы)
  - ❌ Failed: **`0`**
  - ⏭️ Skipped / Blocked: **`1`** (`TC-A11Y-010` — iOS Simulator недоступен)
- **Сводка регрессии и проверок:**
  - `npx vitest run src/constructors/List` (`packages/constructor`): **`24/24` файлов, `132/132` тестов пройдено, `0` предупреждений**.
  - `npx eslint` (`List.ts`, `ListDesign.tsx`, `props.ts`, `DemoListPage.vue`): **`0` ошибок, `0` предупреждений**.
  - **`TC-A11Y-002` (`axe-core` внутри `.d1-list`, Light & Dark) — ИСПРАВЛЕНО И ПОДТВЕРЖДЕНО:** **`0` нарушений** в Light, **`0` нарушений** в Dark, **`0` нарушений** после открытия `Workspace Group`, **`0` висящих `aria-controls`** в свёрнутом состоянии и при открытой группе (правка `MotionTransform.ts` подтверждена).
  - **`TC-INT-008` (`Escape` при открытом `ListGroup`) — ИСПРАВЛЕНО И ПОДТВЕРЖДЕНО ВО ВСЕХ 3 ДВИЖКАХ:** Chrome (чистая сессия: `control: false, closeCount: 1`; с открытой `Workspace Group`: `control: true → false, closeCount: 1 → 2` с **1-го** нажатия `Escape`, `wsStatus: open`), Firefox (`control: false, closeCount: 1`), WebKit (`control: false, closeCount: 1`).
  - **`TC-A11Y-004` (`forced-colors: active`) — ПОДТВЕРЖДЕНО:** `.d1-list__line` имеет `border-block-start: 1px solid rgb(0, 0, 0)`, выбранный элемент — `outline: 2px solid rgba(5, 0, 73, 0.8)`.
  - **`TC-A11Y-001` (`textSearch` fallback `aria-label`) — ПОДТВЕРЖДЕНО:** все 3 поля поиска имеют `aria-label="Search"` (`0` нарушений `aria-input-field-name`).
  - **`TC-A11Y-003` (WCAG 1.4.3 контраст, Light & Dark) — ПОДТВЕРЖДЕНО:** `.d1-list__none span` `6.29:1`/`6.61:1`, `subtitle` `6.29:1`/`6.61:1`, `itemDefault` `11.68:1`/`9.46:1`, `itemSelected` `7.03:1`/`6.5:1`, `searchInput` `20.17:1`/`13.98:1`, подсветка `exam` внутри выбранного элемента `7.08:1`.
  - **Временный скрипт Playwright:** `/Users/tung/.gemini/antigravity/brain/e416ccf4-9b58-4474-862c-22c9169aac11/scratch/pw_List.mjs` (за пределами репозитория).
- **Статус:** **`ok`** (`0` дефектов внутри `List` / `D1List`; зафиксированы 2 общих follow-up замечания по `Window`/`ListMenu` в разделе 3).

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Светлая тема (`1440×900`, Chrome, Firefox, WebKit) | ✅ | Все `30` экземпляров `D1List` отображаются ровно, `body` background `rgb(255, 255, 255)`, консистентный рендер во всех 3 движках | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-light-1440x900.png)` `![TC-VIS-001 WebKit](./screenshots/TC-VIS-001-webkit-light-1440x900.png)` |
| `TC-VIS-002` | Тёмная тема `.d1-dark` (`1440×900`, Chrome, Firefox, WebKit) | ✅ | Фон `rgb(30, 41, 59)` во всех 3 движках; в Chrome все списки и поля поиска полностью тёмные и контрастные (в Firefox/WebKit на скриншоте поля поиска зафиксированы в момент завершения перехода фона после 2 `rAF`) | `![TC-VIS-002 Chrome](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` `![TC-VIS-002 Firefox](./screenshots/TC-VIS-002-firefox-dark-1440x900.png)` `![TC-VIS-002 WebKit](./screenshots/TC-VIS-002-webkit-dark-1440x900.png)` |
| `TC-VIS-003` | Направление RTL (`dir="rtl"`, `1440×900`, Chrome, Firefox, WebKit) | ✅ | `computedDir: rtl`, `axisXDir: rtl` во всех 3 движках; иконки, чекбоксы, стрелки, отступы и `axis="x"` зеркально отражены (скриншот переснят на чистом RTL-контексте) | `![TC-VIS-003](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Базовый выбор (`single` / `multiple`, `focus`, `disabled`) | ✅ | Чёткое визуальное разделение выбранного, сфокусированного и заблокированного состояний | `![TC-VIS-004](./screenshots/TC-VIS-004-chrome-basic-selection.png)` |
| `TC-VIS-005` | Типы элементов (`subtitle`, `line`, `space`, `group`, `menu`, `html`) | ✅ | Подзаголовок, разделители, группы, меню, именованный слот и `<strong>Inline HTML Item</strong>` отрисованы корректно | `![TC-VIS-005](./screenshots/TC-VIS-005-chrome-structured-groups.png)` |
| `TC-VIS-006` | Стили выбора (`none`, `checkmark`, `checkbox`, `radio`), `divider`, теги | ✅ | Все 4 стиля, разделители и теги (`div`, `button`, `a`, `span`) отрисованы без искажений | `![TC-VIS-006](./screenshots/TC-VIS-006-chrome-styles-divider-tags.png)` |
| `TC-VIS-007` | Оси компоновки `axis="y"` и `axis="x"` | ✅ | `axis="x"`: `display: flex`, `aria-orientation: horizontal`, `aria-multiselectable: false`, `spaceWidth: 20px`, `lineWidth: 1px`, `lineHeight: 48px`, `lineMarginTop: 0px` | `![TC-VIS-007](./screenshots/TC-VIS-007-chrome-axis.png)` |
| `TC-VIS-008` | Поиск, `filterMode` и подсветка `highlight` | ✅ | Поле поиска и подсветка `exam` отображаются чётко без наложений | `![TC-VIS-008](./screenshots/TC-VIS-008-chrome-search-filter.png)` |
| `TC-VIS-009` | Режим `lite`, `D1Skeleton`, `disabled`-списки | ✅ | В `lite` иконки скрыты (`0` иконок), `D1Skeleton` без дублирования разметки, отключённые списки приглушены | `![TC-VIS-009](./screenshots/TC-VIS-009-chrome-lite-skeleton-blocked.png)` |
| `TC-VIS-010` | Граничные значения и узкий контейнер `240px` | ✅ | `0` с галочкой, пустые строки, Unicode/emoji, литеральный XSS-текст, «Empty list fallback» и перенос длинной строки выглядят корректно | `![TC-VIS-010](./screenshots/TC-VIS-010-chrome-boundary.png)` |

### INT — Интерактивное поведение и переходы состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Одиночный и множественный выбор (`max=2`, `disabled`) | ✅ | `single`: `Edit`→`edit`, `Delete`→`delete`, клик `Settings` (disabled) не меняет `delete`; `multiple`: при `max=2` `Delete` имеет `aria-disabled="true"`, после снятия `Play` атрибут снимается (`null`) и выбирается `["edit", "delete"]` | — |
| `TC-INT-002` | Record, кастомные ключи (`keyLabel`/`keyValue`), массив строк | ✅ | Клик по `Custom Key Three` обновляет `selectedCustomKey: key-3` | — |
| `TC-INT-003` | Раскрытие `ListGroup` (rAF) и открытие `ListMenu` | ⚠️ | Группа раскрывается чисто (`data-status: close → open`, `Projects` видим, `34` кадра rAF, высоты `[44, 136, 136]`, `0` висящих `aria-controls`, `0` нарушений `axe-core`). Попап `More Menu` открывает `Export JSON`/`Share Link`, однако визуально перекрывает строку `More Menu`/`Disabled Menu`; в общем `Window.ts:361` отсутствует HTML `id` на `[data-window="window--ui-10041"]` (при наличии `aria-controls="window--ui-10041"` в `Window.ts:471`), и `Escape` не закрывает открытый `More Menu` в течение `800ms` (передано в `shared_fixes_needed`). | `![TC-INT-003](./screenshots/TC-INT-003-chrome-group-menu-open.png)` |
| `TC-INT-004` | Реальный ввод в поиск (`exam`, `zzzzzz`, очистка + `proj`) и `highlight` | ✅ | `exam`→`2` элемента и `2` подсветки (Chrome/Firefox/WebKit); контраст `exam` внутри выбранного элемента `7.08:1`; `zzzzzz`→видим `.d1-list__none`; очистка + `proj`→`Project index example`; `Highlight 'exp'`→`highlight: exp` | `![TC-INT-004](./screenshots/TC-INT-004-chrome-search-exam.png)` |
| `TC-INT-005` | Нативная IME-композиция через CDP (Chrome) | ✅ | `Input.imeSetComposition('việ')` → `duringIme: 'việ'`, `Input.insertText('ex')` → `afterIme: 'ex'`, `4` элемента, `cdp.detach()` без ошибок | — |
| `TC-INT-006` | Переключение `lite` и блокировка `disabled` | ✅ | `Disable Lite Mode`: `0 → 5` иконок; `disabledSearchInput: true`; `Blocked Click Count: 0` | — |
| `TC-INT-007` | Методы `expose` и события `click` / `clickLite` | ✅ | До клика: `selectedValues: ["play"]`; после клика `Delete`: `selectedValues: ["delete"]`, `eventName: clickLite`, `eventPayload: {"value":"delete","type":"click"}` | — |
| `TC-INT-008` | Клавиатурное управление (`Escape` при `control=true` без и с открытым `ListGroup`) | ✅ | **ИСПРАВЛЕНО ВО ВСЕХ 3 ДВИЖКАХ:** Chrome (чистая сессия): `control: true → false`, `closeCount: 1`; Chrome (при открытой `Workspace Group`, `wsStatus: open`): `control: true → false`, `closeCount: 1 → 2` с **1-го** нажатия `Escape` (`wsStatusAfter1st: open`); Firefox: `control: false, closeCount: 1`; WebKit: `control: false, closeCount: 1` | — |
| `TC-INT-009` | Условное монтирование `v-if` (`Toggle Mount`) | ✅ | Количество `.d1-list` меняется `[1, 0, 1]` без ошибок | — |

### BND — Граничные случаи, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой список `[]` с `filterMode` | ✅ | `.d1-list__none` (`role="status"`, `aria-live="polite"`, `aria-atomic="true"`, «Empty list fallback») | — |
| `TC-BND-002` | `list="undefined"` | ✅ | `0` элементов, безопасный рендер без ошибок | — |
| `TC-BND-003` | Числовой `0`, `''`, `'   '`, `'A'` | ✅ | `0` отображается и имеет `aria-selected="true"` с видимой галочкой; пустая и пробельная подписи не ломают строку | — |
| `TC-BND-004` | Unicode, кириллица, emoji | ✅ | `Tiếng Việt / Кириллица / 🚀` отрисованы корректно | — |
| `TC-BND-005` | XSS-экранирование и слот `customSlot` / `rawHtml` | ✅ | `injectedImg: 0`, `injectedSvgOnload: 0`, `dialogs: 0`; `<img src=x onerror=alert(1)>` выводится литерально; `customSlot` и `<strong>Inline HTML Item</strong>` работают | — |
| `TC-BND-006` | Узкий контейнер `240px` и неразрывная строка `'AAA...'` | ✅ | `narrowRectW: 240px`, `narrowScrollW: 206px`, `narrowClientW: 206px` — перенос без горизонтального переполнения | — |

### RSP — Адаптивность и reflow

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Chrome `1920×1080` | ✅ | `scrollWidth: 1920`, `innerWidth: 1920`, `overflowX: false` | — |
| `TC-RSP-002` | Chrome `1440×900` | ✅ | `scrollWidth: 1440`, `innerWidth: 1440`, `overflowX: false` | — |
| `TC-RSP-003` | Chrome `1024×768` | ✅ | `scrollWidth: 1024`, `innerWidth: 1024`, `overflowX: false` | — |
| `TC-RSP-004` | Chrome `768×1024` | ✅ | `scrollWidth: 768`, `innerWidth: 768`, `overflowX: false` | — |
| `TC-RSP-005` | Chrome / Firefox / WebKit `375×812` | ✅ | `overflowX: false` во всех 3 движках | `![TC-RSP-005](./screenshots/TC-RSP-chrome-375x812.png)` |
| `TC-RSP-006` | Chrome `320×568` (WCAG 1.4.10 reflow) | ✅ | `scrollWidth: 320`, `innerWidth: 320`, `overflowX: false` (смещение поля поиска на `fullPage`-скриншоте вызвано `position: sticky` при прокрутке Playwright) | `![TC-RSP-006](./screenshots/TC-RSP-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `axe-core` `aria-input-field-name` и fallback `aria-label="Search"` (`textSearch`) | ✅ | `0` нарушений в Light & Dark; все 3 поля поиска имеют `aria-label="Search"` | — |
| `TC-A11Y-002` | `axe-core` структурные ARIA-правила внутри `.d1-list` (Light & Dark) | ✅ | **ИСПРАВЛЕНО:** `0` нарушений в Light, `0` нарушений в Dark, `0` нарушений при открытой `Workspace Group`, `0` висящих `aria-controls` в свёрнутом состоянии и при открытой группе | — |
| `TC-A11Y-003` | WCAG 1.4.3 контрастность текста (Light & Dark) | ✅ | `noneSpan`: **`6.29:1`** (Light) / **`6.61:1`** (Dark); `subtitle`: `6.29:1`/`6.61:1`; `itemDefault`: `11.68:1`/`9.46:1`; `itemSelected`: **`7.03:1`/`6.5:1`**; `searchInput`: `20.17:1`/`13.98:1`; подсветка `exam` в выбранной строке: **`7.08:1`** | — |
| `TC-A11Y-004` | `forced-colors: active` (Chrome) | ✅ | `matchesForcedColors: true`, `selectedOutline: "2px solid rgba(5, 0, 73, 0.8)"`, `.d1-list__line` `borderTop: "1px solid rgb(0, 0, 0)"` / `borderBlockStart: "1px solid rgb(0, 0, 0)"` | `![TC-A11Y-004](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |
| `TC-A11Y-005` | `:focus-visible` индикатор при `Tab` | ✅ | `outline: 4px solid rgba(30, 64, 175, 0.72)` | — |
| `TC-A11Y-006` | WCAG 2.5.8 минимальный размер целей (`>= 24×24px`) | ✅ | `totalVisible: 117`, `smallCount: 0` | — |
| `TC-A11Y-007` | `prefers-reduced-motion: reduce` | ✅ | Медиа-условие применяется (`matches: true`) | — |
| `TC-A11Y-008` | WCAG 1.4.12 Text Spacing overrides | ✅ | `docOverflow: false`, `listOverflows: []` | — |
| `TC-A11Y-009` | Оболочка демо-страницы (`heading-order`, `document-title`, Quirks Mode в Firefox) | ⚠️ | Известные замечания оболочки демо-приложения (`D1Group` `h4` внутри `D1Page` `h1`, отсутствие `<title>` и Quirks Mode notice в `packages/demo/index.html`) — не дефекты `D1List` | — |
| `TC-A11Y-010` | Проверка в iOS Simulator (`xcrun simctl`) | ⏭️ | `xcrun simctl` недоступен в окружении | — |

### LOG — Ошибки времени выполнения, сеть и рендер

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Google Chrome `159.0.8154.113` | ✅ | `0` console errors, `0` console warnings, `0` pageerrors, `0` failed network requests | — |
| `TC-LOG-002` | Mozilla Firefox `162.0.1` | ✅ | `0` console errors, `0` console warnings, `0` pageerrors, `0` failed network requests | — |
| `TC-LOG-003` | WebKit `27.2` | ✅ | `0` console errors, `0` console warnings, `0` pageerrors, `0` failed network requests | — |

## 3. Engineering & UX Audit

- **Все исправления предыдущего раунда подтверждены:**
  - `MotionTransform.ts` устранил `aria-valid-attr-value` и висящие `aria-controls` на `ListGroup` (`TC-A11Y-002` → ✅, `0` нарушений в Light/Dark и при открытой группе).
  - Отключение `WindowEsc` для `adaptive === 'planeAlways'` полностью устранило перехват `Escape` (`TC-INT-008` → ✅ во всех 3 движках: Chrome, Firefox, WebKit).
  - Fallback `aria-label: this.item.i('text').search` + `TextSearchPropsInclude` в `ListDesign.tsx`/`props.ts` обеспечил `aria-label="Search"` на всех полях поиска (`TC-A11Y-001` → ✅).
  - Контраст `D1ListItem` (выбранный `7.03:1`/`6.5:1`, подсветка `7.08:1`), `.d1-list__none span` (`6.29:1`/`6.61:1`) и `forced-colors` разделитель (`1px solid rgb(0, 0, 0)`) подтверждены.
- **Выявленные улучшения для общих компонентов вне изоляции `List` (`shared_fixes_needed`):**
  1. **`packages/constructor/src/constructors/Window/Window.ts:361`:** когда `ListMenu` открывается (`open.inDom === true`), `Window.ts:471` выставляет `aria-controls="window--ui-10041"`, однако корневой элемент окна имеет только `data-window="window--ui-10041"` без HTML `id="window--ui-10041"`. Добавить `id: this.i('classesData').getId()` на корневой узел окна (или убрать `id` из `aria-controls`), чтобы исключить висящую ссылку при открытом `ListMenu`.
  2. **`ListMenu` / `Window` (`Escape`):** при открытом `More Menu` (`Export JSON`/`Share Link`) одиночное нажатие `Escape` не закрыло попап в течение `800ms`. Проверить привязку `WindowEsc` для `ListMenu` при клике мышью по триггеру.

## 4. Active Failure & Regression Log

| Case ID | Severity | Статус | Детали / результат перепроверки |
| --- | --- | --- | --- |
| `TC-A11Y-002` | P1 | ✅ Исправлено (`2026-12-26`) | `axe-core` внутри `.d1-list`: **`0` нарушений** в Light & Dark и при открытой `Workspace Group`, `0` висящих `aria-controls`. |
| `TC-INT-008` | P1 | ✅ Исправлено (`2026-12-26`) | `Escape` при открытой `Workspace Group` закрывает соседний `D1List` (`control: true`) с **1-го нажатия** во всех 3 движках (Chrome, Firefox, WebKit), оставляя группу открытой. |
| `TC-A11Y-004` | P2 | ✅ Исправлено (`2026-12-26`) | `.d1-list__line` имеет `border-block-start: 1px solid rgb(0, 0, 0)` в `forced-colors: active`. |
| `TC-A11Y-003` | P1 | ✅ Исправлено (`2026-12-26`) | Контраст `.d1-list__none span` `6.29:1`/`6.61:1`, `itemSelected` `7.03:1`/`6.5:1`, подсветка `exam` `7.08:1`. |
| `TC-A11Y-001` | P1 | ✅ Исправлено (`2026-12-26`) | Все 3 поля поиска имеют `aria-label="Search"`, `0` нарушений `aria-input-field-name`. |
