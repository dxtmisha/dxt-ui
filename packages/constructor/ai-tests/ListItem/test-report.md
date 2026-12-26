# Отчёт о визуальном и функциональном тестировании: `ListItem` (`D1ListItem`)

## 1. Executive Summary

- **Целевой компонент:** `D1ListItem` ([D1ListItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ListItem/D1ListItem.vue)) ← `ListItem` ([ListItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItem.ts), [ListItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItemDesign.tsx), [ListItemLazy.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItemLazy.ts), [ListItemLazyHeight.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem/ListItemLazyHeight.ts))
- **URL стенда:** `http://127.0.0.1:4175/component-list-item` ([DemoListItemPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoListItemPage.vue))
- **Дата и время прогона:** `2026-12-26T03:26:07+07:00` (`macOS`, Stage 4 full regression: re-review + полный кросс-браузерный прогон Playwright после регенерации и пересборки)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полная матрица + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + адаптивность `1920×1080`..`320×568` + пограничные ширины `auto*`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка на iOS Simulator не выполнялась.
- **Сводка по автотестам (Vitest):** `packages/constructor`: **`6/6` файлов, `31/31` тестов, `0` warnings / errors** ✅.
- **Покрытие и итог:** **24 кейса выполнены** (**`23 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **`0` компонентных дефектов (`visual_fail: 0`)** — оба ранее найденных `P2`-дефекта полностью подтверждены как исправленные после пересборки:
    1. **`TC-VIS-005` (`✅`)** — `controlPosition="autoSm|autoMd|autoLg|autoXl|auto2xl"` теперь выставляет корректные логические отступы (`marginLeft: 16px; marginRight: 0px; ctrlLeft: 16px` в LTR и зеркально `marginLeft: 0px; marginRight: 16px; ctrlRight: 16px` в RTL) на всех брейкпоинтах `639/640`, `767/768`, `1023/1024`, `1279/1280`, `1535/1536px` во всех 3 движках.
    2. **`TC-A11Y-002` (`✅`)** — контраст `.d1-listItem__highlight` в тёмной теме повысился с `4.15:1` до **`4.89:1` ≥ `4.5:1`** (`rgba(248, 250, 252, 0.92)` на `rgb(102, 105, 84)`), в светлой теме — **`10.87:1`**.
  - **1 предупреждение (`1 ⚠️`, `TC-A11Y-001`):** **`0` нарушений `axe-core` внутри `D1ListItem`** в Light и Dark темах; зафиксировано только предсуществующее замечание оболочки демо (`document-title` в `packages/demo/index.html`).
  - **Все ранее исправленные требования подтверждены во всех 3 браузерах:** равенство ширины `<button>` и `<div>` (`1238px === 1238px`, delta `0`), экранирование XSS с активной подсветкой (`xssInjectedImgs: 0`, `xssHighlightSpans: [[], ["img"]]`), disabled-ссылка без `href` (`role="link"`, `aria-disabled="true"`), роли `checkbox`/`radio`/`switch` (`aria-checked`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | `133` элемента `D1ListItem`, `scrollWidth === clientWidth === 1440`, `overflow: false`, `itemOverflows: []` во всех 3 движках. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Все поверхности, состояния, подсветка (`4.89:1`), иконки и тексты чёткие и читаемые во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `overflow: false`, `iconDir`, `trailing`, `badge`, `suffix` и `controlPosition` (`start`/`autoSm`..`autoXl`: `order: 4`, `marginRight: 16px`, `ctrlRight: 16px`; `end`/`auto2xl`: `order: 28`, `marginLeft: 16px`, `ctrlLeft: 16px`) зеркально отзеркалены без наложений во всех 3 движках. | `![TC-VIS-003 RTL Selection](./screenshots/TC-VIS-003-chrome-rtl-selection-closeup.png)` |
| `TC-VIS-004` | Иконки, бейджи, размеры, dense, разделители, палитры и custom fill (Chrome) | ✅ | Все 24 палитры, `hex`/`rgb`/`rgba` fill, `sm`/`md`/`lg`, `dense`, `divider`, бейджи и `iconAlign` (`center`/`edge`/`iconTop`) чисты и без обрезки. | `![TC-VIS-004 Palettes](./screenshots/TC-VIS-palettes-chrome-closeup.png)` |
| `TC-VIS-005` | Стили выбора и `controlPosition` (`start`/`end`/`auto*`, Chrome / Firefox / WebKit) | ✅ | При `1440px` в LTR: `start` и `autoSm`..`autoXl` дают `order: 4`, `marginLeft: 16px`, `marginRight: 0px`, `ctrlLeft: 16px`; `end` и `auto2xl` дают `order: 28`, `marginLeft: 0px`, `marginRight: 16px`, `ctrlRight: 16px` (`ctrlLeft: 1182px`). В RTL полностью зеркально. Идентично во всех 3 движках. | `![TC-VIS-005 Selection](./screenshots/TC-VIS-selection-chrome-closeup.png)` |
| `TC-VIS-006` | Теги (`button`/`div`/`span`/`li`/`a`), disabled link и слоты (Chrome / Firefox / WebKit) | ✅ | `button === div === span === li === a === 1238px` (`widthDeltaButtonVsDiv: 0`, `marginLeft/Right: 4px`) во всех 3 движках; `Disabled Link`: `tag="a"`, `href=null`, `role="link"`, `aria-disabled="true"`; все 8 слотов отрисованы. | `![TC-VIS-006 Tags](./screenshots/TC-VIS-tags-chrome-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Динамические состояния (`focus`/`open`/`selected`/`disabled`/`readonly`/`loading`, Chrome / Firefox / WebKit) | ✅ | Все состояния, `aria-disabled="true"` и `.d1-listItem__loading` корректно включаются и сбрасываются (внутренний узел прогресса сохраняется на время перехода при сбросе `ariaDisabled` в `null`). | `![TC-INT-001 States](./screenshots/TC-VIS-states-chrome-closeup.png)` |
| `TC-INT-002` | Защищённые состояния (`readonly`, `disabled`, `loading`, Chrome / Firefox / WebKit) | ✅ | `blockedTriggerCount: 0` во всех 3 движках после принудительных кликов (`force: true`). | — |
| `TC-INT-003` | Переключение `checkbox` и `radio` (Chrome / Firefox / WebKit) | ✅ | `checkbox`: `[true, false, true]`; `radio`: `betaChecked: true, alphaChecked: false` во всех 3 движках. | — |
| `TC-INT-004` | Подсветка и фильтрация (`highlight`, `filterMode`, `search`, Chrome / Firefox / WebKit) | ✅ | `'app'` → 4 совпадения (`App`, `app`, `app`, `Match by search metadata`); `'ban'` → 1 (`Ban`); `'a'` → 6 без подсветки; очистка → `data-highlight: null`; `filterMode: false` → 6 (подсвечен только `Ban`). | `![TC-INT-004 Highlight Dark](./screenshots/TC-VIS-002-chrome-dark-highlight-closeup.png)` |
| `TC-INT-005` | Скелетон (`isSkeleton`, Chrome / Firefox / WebKit) | ✅ | `skeletonActiveBefore: 1 → skeletonActiveAfter: 0` во всех 3 движках. | — |
| `TC-INT-006` | Ленивый рендеринг (`lazy`, `lazyMargin`, `lazyCacheHeight`, Chrome / Firefox / WebKit) | ✅ | Изначально `total: 16, visible: 4, hidden: 12, firstVisible: true, lastVisible: false`; после прокрутки `visible: 4, hidden: 12, firstVisible: false` во всех 3 движках. | — |
| `TC-INT-007` | События (`clickLite`), `expose` (`getValue`, `getDetail`) и клавиатура (Chrome / Firefox / WebKit) | ✅ | `expose`: `{"value":"list-item-value","detail":{"source":"demo"}}`; `event: clickLite`; `payload`: `{"type":"click","value":"list-item-value","detail":{"source":"demo"}}`; `keyboardActivationCount: 2` во всех 3 движках. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения (`0`, `""`, `"   "`, `undefined`, `"A"`, Unicode/emoji, Chrome / Firefox / WebKit) | ✅ | `label="0"`, `caption="0"`, `description="0"`, `badge="0"` сохранены; `"Học tiếng Việt / Привет мир 🚀🔥✨"` отрисовано чисто. | — |
| `TC-BND-002` | Длинный текст, неразрывные 72 символа и контейнер `240px` (Chrome / Firefox / WebKit) | ✅ | `containerWidth: 240`, `itemWidth: 232`, `itemScrollWidth: 232`, `itemClientWidth: 232`, `overflow: false`, `unbrokenOverflow: false` во всех 3 движках. | `![TC-BND-002 Boundary](./screenshots/TC-VIS-boundary-chrome-closeup.png)` |
| `TC-BND-003` | XSS-экранирование (обычное и с активным `highlight="img"`, Chrome / Firefox / WebKit) | ✅ | `xssInjectedImgs: 0`, `xssLiteralCount: 2`, `xssHighlightSpans: [[], ["img"]]` во всех 3 движках. | `![TC-BND-003 XSS](./screenshots/TC-VIS-boundary-chrome-closeup.png)` |
| `TC-BND-004` | Жизненный цикл `v-if` (unmount / remount ленивого элемента, Chrome / Firefox / WebKit) | ✅ | `countAfterUnmount: 0`, `countAfterRemount: 1` во всех 3 движках. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`..`375×812` + брейкпоинты `auto*` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех разрешениях; `autoSm`..`auto2xl` переключают и `order` (`28 → 4`), и `marginLeft`/`marginRight` (`0/paddingX → paddingX/0`) строго на `640`, `768`, `1024`, `1280`, `1536px` (проверено на `639/640`, `767/768`, `1023/1024`, `1279/1280`, `1535/1536`). | `![TC-RSP-001 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome / Firefox / WebKit) | ✅ | `scrollWidth === clientWidth === 320`, `overflow: false` во всех 3 движках. | `![TC-RSP-002 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `D1ListItem`** в Light и Dark темах. Зафиксировано только предсуществующее замечание оболочки демо (`document-title` в `packages/demo/index.html`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `simpleLabel 11.68:1`, `selectedLabel 7.03:1`, `openLabel 10.46:1`, `selectedChildLabel 10.41:1`, `prefix/caption/suffix/description 6.29:1`, **`highlight 10.87:1`**. Dark: `simpleLabel 9.46:1`, `selectedLabel 6.5:1`, `openLabel 7.61:1`, `selectedChildLabel 8.16:1`, `prefix/caption/suffix/description 6.61:1`, **`highlight 4.89:1`** (`rgba(248,250,252,0.92)` на `rgb(102,105,84)`). Все значения ≥ `4.5:1`. | `![TC-A11Y-002 Dark Highlight](./screenshots/TC-VIS-002-chrome-dark-highlight-closeup.png)` |
| `TC-A11Y-003` | ARIA-роли, ID, декоративный `caption`, `:focus-visible`, цели `≥ 24×24px` (Chrome) | ✅ | `option` (`aria-selected="true"`), `menuitem`, `menuitemradio` (`true`), `menuitemcheckbox` (`false`), `checkbox` (`true`), `radio` (`false`), `switch` (`true`); все 4 custom ID присутствуют; `captionDecorative` → `aria-hidden="true"`; `:focus-visible` → `4px solid rgba(30, 64, 175, 0.72)`; `below24px: []` (`133/133` ≥ `24×24px`). | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `prefers-reduced-motion: reduce` → `transitionDuration: "0s"`, `transitionProperty: "none"`; `forced-colors: active` отображает чёткие границы фокуса/выбора; WCAG 1.4.12 (`640px`): `overflow: false`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests во всех 3 движках. | — |

---

## 3. Engineering & UX Audit

- **Подтверждённая верификация всех прошлых исправлений:**
  1. `packages/constructor/src/constructors/ListItem/properties.json` + `style.scss`: `margin-left`/`margin-right` в `~controlPosition.~start.#control` и `~end.#control` сгенерированы в `packages/d1/src/components/Ui/ListItem/styleToken.scss` и подтверждены на всех 6 брейкпоинт-границах (`639/640`, `767/768`, `1023/1024`, `1279/1280`, `1535/1536px`) в LTR и RTL во всех 3 браузерах.
  2. `packages/d1/src/components/Ui/ListItem/properties.json`: `"color-opacity": "{sys.opacity.primary.high}"` в `#highlight` подтверждён в Chrome — контраст **Dark `4.89:1`** (было `4.15:1`) и **Light `10.87:1`** (было `8.26:1`).
  3. `packages/constructor/src/constructors/ListItem/style.scss`: `&:where(button)` (`width: -webkit-fill-available; width: -moz-available; width: stretch;`) обеспечивает точное равенство ширины `<button>` и `<div>` (`1238px === 1238px`, delta `0`) в Chrome 159, Firefox 162 и WebKit 27.2.
  4. `LabelHighlightInclude`: XSS-экранирование с активной подсветкой `highlight="img"` чистое во всех 3 движках (`xssInjectedImgs: 0`, `xssHighlightSpans: [[], ["img"]]`).
- **Примечания по окружению и оболочке демо:**
  - `document-title` в `axe-core` относится к `packages/demo/index.html`, а не к `D1ListItem`.
  - `xcrun simctl` / iOS Simulator недоступны; мобильная адаптивность проверена через эмуляцию viewport (`375×812`, `320×568`).
- **Переданные общие улучшения (`shared_fixes_needed`):**
  - `packages/constructor/src/classes/ProgressInclude.ts` (`P3` A11y): добавить `aria-busy="true"` при активной загрузке (не относится к блокирующим ошибкам `ListItem`).

---

## 4. Active Failure & Regression Log

- **Открытых сбоев (`❌`): `0`.**
- **`[FAIL-1]` `TC-VIS-005` (`P2`) — ✅ RESOLVED (`2026-12-26T03:26:07+07:00`)**
  - Повторно проверено после `dxt-constructor` / `dxt-ui` / rebuild: `autoSm`..`autoXl` в LTR (`1440px`) дают `order: 4`, `marginLeft: 16px`, `marginRight: 0px`, `ctrlLeft: 16px`; в RTL — `order: 4`, `marginLeft: 0px`, `marginRight: 16px`, `ctrlRight: 16px`. Все 5 брейкпоинт-переходов (`639/640`, `767/768`, `1023/1024`, `1279/1280`, `1535/1536`) подтверждены.
- **`[FAIL-2]` `TC-A11Y-002` (`P2`) — ✅ RESOLVED (`2026-12-26T03:26:07+07:00`)**
  - Повторно проверено после `dxt-ui` / rebuild: контраст `.d1-listItem__highlight` составляет **`4.89:1`** (Dark) и **`10.87:1`** (Light), оба ≥ `4.5:1` (WCAG 1.4.3).
