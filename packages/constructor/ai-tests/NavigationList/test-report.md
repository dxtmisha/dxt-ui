# Отчёт о визуальном и функциональном тестировании (Stage 4 Full Regression): `NavigationList` (`D1NavigationList`)

## 1. Executive Summary

- **Целевой компонент:** `D1NavigationList` ([D1NavigationList.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/NavigationList/D1NavigationList.vue)) ← `NavigationList` ([NavigationList.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationList/NavigationList.ts), [NavigationListDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationList/NavigationListDesign.tsx), [NavigationListInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationList/NavigationListInclude.ts))
- **URL стенда:** `http://127.0.0.1:4175/component-navigation-list` ([DemoNavigationListPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoNavigationListPage.vue))
- **Дата и время прогона:** `2026-12-26T04:44:28+07:00` (`macOS`, Stage 4 Full Regression после пересборки с `ListMenu/ListMenu.ts:72` `closeOnEsc: true` и `ListMenu/ListMenuOpen.ts`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полная матрица + `axe-core` Light/Dark/open-menu + контраст + CDP IME + rAF + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12 + `1920×1080`..`320×568`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`unable to find utility "simctl"`), проверка в iOS Simulator не выполнялась.
- **Скрипт Playwright:** [pw_NavigationList.mjs](file:///Users/tung/.gemini/antigravity/brain/63602562-6e59-446e-91c7-a891ee69cc73/scratch/pw_NavigationList.mjs) *(сырые результаты: [pw_results.json](file:///Users/tung/.gemini/antigravity/brain/63602562-6e59-446e-91c7-a891ee69cc73/scratch/pw_results.json))*
- **Повторное код-ревью и юнит-тесты:**
  - [code_review_NavigationList_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/NavigationList/code_review_NavigationList_entity.md) — **`99/100 (Grade A)`** (0 открытых P0–P3 внутри `NavigationList`)
  - `npx vitest run src/constructors/NavigationList`: **`5/5 files, 20/20 tests passed, 0 warnings`**
  - `npx eslint` по `NavigationList`, `D1NavigationList` и `DemoNavigationListPage.vue`: **`0 errors, 0 warnings`**
- **Покрытие и итог:** **28 кейсов выполнены** (**`26 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **✅ Исправление `ListMenu/ListMenu.ts:72` (`closeOnEsc: true` + `ListMenuOpen.ts`) ПОЛНОСТЬЮ ПОДТВЕРЖДЕНО во всех 3 движках!**
    - В `TC-INT-004` нажатие `Escape` при открытом подменю `Integrations` (`#window--ui-10037[role="menu"]`) **закрывает подменю в пределах `100ms`** (`openCount: 0` на `100/300/600/1000ms`), **возвращает фокус** на триггер `<a role="option">Integrations...</a>`, и меню без блокировки открывается повторно (`reopenedCount: 1`) и закрывается кликом вне области (`afterOutsideCount: 0`) в **Chrome, Firefox и WebKit**.
    - Подтверждены и все прошлые фиксы: `openAriaControls.dangling: []` (`2/2` валидны: `ui-10035-body` и `window--ui-10037`), вложенные пункты подменю имеют `role="menuitem"` внутри `role="menu"`.
  - **`axe-core` WCAG 2.2 AA (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`):** **`0` нарушений внутри `D1NavigationList`** в темах Light, Dark и при открытом подменю `Integrations`! *(Правило `region` из `best-practice` срабатывает на телепортированный в `<body>` `.d1-window` вне `<main>`.)*
  - **Предсуществующие замечания обёртки демо-страницы (`⚠️`, не дефекты компонента):** `document-title` и `heading-order` (`D1Group` `h4` внутри `D1Page` `h1`) в `packages/demo`.
  - **Остаточные некритичные наблюдения (`⚠️`, `0` блокирующих дефектов):** поиск с диакритикой (`TC-INT-005`, `ListDataRef`) и отображение внутренней галочки `D1Checkbox` в `forced-colors: active` (`TC-A11Y-004`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | `27` экземпляров `D1NavigationList`, `scrollWidth: 1440 === clientWidth: 1440`, `docOverflow: false`, `overflowingLists: []` во всех 3 движках. | `![TC-VIS-001 Light](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `docOverflow: false`, `overflowingLists: []`, поверхности, выделение, бейджи и галочки чётко различимы во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `docOverflow: false`, `overflowingLists: []`; иконки, чекбоксы, радиокнопки, галочки, бейджи и стрелки корректно зеркалированы во всех 3 движках. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Базовый список, множественный выбор, Record и custom keys (Chrome) | ✅ | Состояния `selected`, `focus`, `disabled`, бейдж `12`, Record и `keyLabel`/`keyValue` отображаются чисто без наложений. | `![TC-VIS-004 Basic](./screenshots/TC-VIS-004-chrome-basic-closeup.png)` |
| `TC-VIS-005` | Структурированная иерархия (`subtitle`, `line`, `space`, `group`, `menu`, слот, HTML, Chrome) | ✅ | `Workspace`, разделители, `Team Management`, `Integrations`, `Custom Navigation Slot` и `<strong>Navigation Badge</strong>` отображаются корректно. | `![TC-VIS-005 Structured](./screenshots/TC-VIS-005-chrome-structured-closeup.png)` |
| `TC-VIS-006` | Оси (`x`/`y`), теги (`div`/`button`/`a`/`span`) и `selectionStyle` (Chrome / Firefox / WebKit) | ✅ | `axis="x"`: `flexDirection: "row"`, `aria-orientation="horizontal"` во всех 3 движках. В `selection-style="checkmark"` у выбранного `Analytics` (`aria-selected="true"`) видимая иконка `24×24px` (`opacity: 1`, `visibility: "visible"`). | `![TC-VIS-006 Axis & Styles](./screenshots/TC-VIS-006-chrome-axis-styles-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Одиночный выбор, внешние кнопки и `disabled`-пункт (Chrome / Firefox / WebKit) | ✅ | Клик `Analytics` → `analytics`; клик `Billing` заблокирован (`billingBlocked: true`); `Select Settings` → `settings`; `Clear Single` → `""`; `Focus Settings` → `settings` во всех 3 движках. | — |
| `TC-INT-002` | Множественный выбор `max=2` (`checkbox`, `aria-multiselectable="true"`, Chrome / Firefox / WebKit) | ✅ | На 3-м элементе `Settings` установлен `aria-disabled="true"`, клик заблокирован (`["dashboard","analytics"]`); снятие `Dashboard` → `["analytics"]`; выбор `Settings` → `["analytics","settings"]` во всех 3 движках. | — |
| `TC-INT-003` | Record и custom keys (`keyLabel="title"`, `keyValue="slug"`, Chrome / Firefox / WebKit) | ✅ | Клик `Workspace Three` → `selectedCustomKey: "ws-3"` во всех 3 движках. | — |
| `TC-INT-004` | Группа (`rAF`), подменю `Integrations`, `aria-controls`, `role="menuitem"`, `axe-core` и `Escape` (Chrome / Firefox / WebKit) | ✅ | `Members`/`Roles` видны (`rAF`: `46` кадров, `762ms`, `48px → 144px`); `Webhooks`/`API Keys` имеют `role="menuitem"` внутри `#window--ui-10037[role="menu"]`; `openAriaControls.dangling: []` (`2/2` валидны) во всех 3 движках; `0` нарушений WCAG 2.2 AA внутри `D1NavigationList` при открытом подменю (только `best-practice` `region` на телепортированном окне вне `<main>`). **`Escape` закрывает подменю во всех 3 движках** (`openCount: 0` на `100/300/600/1000ms`), фокус возвращается на `<a role="option">Integrations...</a>`, повторное открытие (`reopenedCount: 1`) и клик вне меню (`afterOutsideCount: 0`) работают без блокировки. | `![TC-INT-004 Expanded](./screenshots/TC-INT-004-chrome-group-expanded.png)` |
| `TC-INT-005` | Поиск (`showSearch`, `filterMode`), очистка, `textNotFound`, диакритика и `highlight` (Chrome / Firefox / WebKit) | ⚠️ | `"manag"` → `2`, очистка → `4`, `"zzzz-not-found"` → `"No navigation match"`, кнопки подсветки → `"role"` / `""` во всех 3 движках. Поиск с диакритикой `"rôle"` возвращает `0` совпадений против `"Role Permissions"` (`ListDataRef` не нормализует диакритику). | `![TC-VIS-007 Search](./screenshots/TC-VIS-007-chrome-search-highlight-closeup.png)` |
| `TC-INT-006` | Нативная CDP IME-композиция (вьетнамский, Chrome) | ✅ | `compositionstart` → `compositionupdate` (`"Tiếng"`, `"Tiếng Việt"`) → `compositionend` (`"Tiếng Việt"`), итоговое значение: `"Tiếng Việt"`. | — |
| `TC-INT-007` | Переключение `lite` (`liteThreshold=3`, Chrome / Firefox / WebKit) | ✅ | `lite: true → false → true`, все `5` элементов сохраняются во всех 3 движках. | `![TC-VIS-008 Lite & Skeleton](./screenshots/TC-VIS-008-chrome-lite-skeleton-closeup.png)` |
| `TC-INT-008` | Expose API и события (`click`, `clickLite`, Chrome / Firefox / WebKit) | ✅ | `{"isSelected":true,"selectedList":["dashboard"],"selectedNames":["Dashboard"],"selectedValues":["dashboard"]}` → клик `Settings` → `eventName: "clickLite"`, `selectedList: ["settings"]` → `Clear Selection` → `isSelected: false, selectedList: []` во всех 3 движках. | — |
| `TC-INT-009` | Клавиатурная навигация (`control=false` и `control=true`, Chrome / Firefox / WebKit) | ✅ | При `control=false` (`Tab`): `tabindex="0"`, `:focus-visible` = `4px solid rgba(30, 64, 175, 0.72)`, `ArrowDown×2` + `Enter` выбирают `Analytics`. При `control=true`: `tabindex: null`, `Escape` генерирует `eventName: "close"` и возвращает кнопку к `Enable Keyboard Control` во всех 3 движках. | — |
| `TC-INT-010` | Заблокированный корневой список (`disabled`, Chrome / Firefox / WebKit) | ✅ | Принудительные клики по `Dashboard` и `Analytics` заблокированы (`Blocked Click Count: "0"`) во всех 3 движках. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Пустой список (`[]`) и `list="undefined"` (Chrome / Firefox / WebKit) | ✅ | `[]` визуально отображает `"Empty navigation fallback"` (подтверждено в `TC-VIS-009`), `undefined` рендерится без ошибок во всех 3 движках. | `![TC-VIS-009 Boundary](./screenshots/TC-VIS-009-chrome-boundary-narrow-closeup.png)` |
| `TC-BND-002` | Числовой ноль (`0`), пустой `label` и Unicode/emoji (Chrome / Firefox / WebKit) | ✅ | Все значения отображаются корректно (`"0Numeric zero entry"`, `"Empty label fallback"`, `"Tiếng Việt / Кириллица / 🚀Multilingual content"`), `aria-selected="true"` и видимая галочка `24×24px` (`opacity: 1`) на `0` во всех 3 движках. | `![TC-VIS-009 Boundary](./screenshots/TC-VIS-009-chrome-boundary-narrow-closeup.png)` |
| `TC-BND-003` | XSS-экранирование (`<img src=x onerror=alert(1)>`, `<svg onload=alert(1)>`, Chrome / Firefox / WebKit) | ✅ | Строки отрендерены буквально как текст, `injectedImgCount: 0`, `injectedSvgOnload: 0`, `dialogs: []` во всех 3 движках. | — |
| `TC-BND-004` | Узкий контейнер `240px` (Chrome / Firefox / WebKit) | ✅ | Длинный текст и `AAAA...` корректно переносятся (`narrowContainerW: 240`, `narrowNavW: 206`, `narrowNavSW: 206`, `narrowOverflow: false`) во всех 3 движках. | `![TC-VIS-009 Boundary](./screenshots/TC-VIS-009-chrome-boundary-narrow-closeup.png)` |
| `TC-BND-005` | Жизненный цикл `v-if` (unmount / remount, Chrome / Firefox / WebKit) | ✅ | `beforeUnmount: 1 → unmounted: 0 → remounted: 1`, `0` ошибок во всех 3 движках. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Адаптивная матрица `1920×1080`..`375×812` (Chrome / Firefox / WebKit) | ✅ | `docOverflow: false` на всех разрешениях во всех 3 движках. На `375×812` у `Horizontal navigation axis` (`axis="x"`) работает штатный горизонтальный скролл (`overflowX: "auto"`, `clientWidth: 325`, `scrollWidth: 448`). | `![TC-RSP-001 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth: 320 === clientWidth: 320`, `docOverflow: false`; `axis="x"` использует штатный `overflowX: "auto"` (`clientWidth: 270`, `scrollWidth: 448`). | `![TC-RSP-002 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark + open submenu (Chrome) | ✅ | **`0` нарушений WCAG 2.2 AA внутри `D1NavigationList`** в Light, Dark и при открытом подменю `Integrations`. Примечания `⚠️` (вне WCAG-ошибок компонента): `document-title`, `heading-order` (обёртка демо) и `best-practice` `region` на телепортированном `Window` в `<body>`. | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | `selectedDashboard`: `7.02:1` (Light) / `6.50:1` (Dark); `checkmarkAnalytics`: `11.65:1` / `9.44:1`; `subtitle`: `11.65:1` / `9.44:1`; `.d1-navigationList__none` (`"No navigation match"`): `6.27:1` / `6.64:1`; `navItemDisabled`: `2.46:1` / `3.10:1` (исключение WCAG для disabled). | — |
| `TC-A11Y-003` | ARIA-семантика, разделение поиска, `:focus-visible` и размеры целей WCAG 2.5.8 (Chrome) | ✅ | `27/27` списков имеют `aria-label`; `axis="x"` → `aria-orientation="horizontal"`; `hasInnerRoleWhenSearch: true`, `filterInputInsideRole: false`; `searchInputAriaLabel: "Search"`; `menuMultiselectable: null`; `:focus-visible` = `4px solid rgba(30, 64, 175, 0.72)`; проверено `95` целей `.d1-navigationItem`, `smallTargets: []` (все ≥ `24×24px`). | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ⚠️ | `prefers-reduced-motion: reduce` → `itemTransition: "0s"`; WCAG 1.4.12 (`640px`): `overflow: false` (`640 === 640`). В `forced-colors: active` системные рамки чёткие, **однако** внутренняя галочка отмеченного `D1Checkbox` (`Dashboard`, `Analytics`) не отображается системным цветом. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests, `0` dialogs во всех 3 движках. | — |

---

## 3. Engineering & UX Audit

- **Подтверждённые исправления Stage 4 (все 3 движка):**
  - `ListMenu/ListMenu.ts:72` (`closeOnEsc: true`) и `ListMenu/ListMenuOpen.ts`: нажатие `Escape` закрывает открытое подменю `Integrations` в пределах `100ms` во всех 3 движках, возвращает фокус на триггер `Integrations` (`role="option"`) и не блокирует повторное открытие меню (`reopenedCount: 1 -> afterOutsideCount: 0`).
  - `Window.ts`: корневой элемент окна получает `id` равный `data-window` (`openAriaControls.dangling: []`, `2/2` валидны).
  - `List.ts` (`getItemMenu`): пункты подменю `Integrations` (`webhooks`, `api-keys`) имеют `role="menuitem"` внутри `role="menu"` (`0` нарушений WCAG 2.2 AA).
  - Визуальный аудит всех 13 скриншотов (Light, Dark, RTL, 6 closeups, open submenu, `375×812`, `320×568`, `forced-colors`): без наложений, обрезки, невидимого текста или сломанных иконок.
- **Некритичные наблюдения в общих модулях (P3, не блокируют `NavigationList`):**
  1. **`TC-INT-005` (`⚠️`)**: Поиск с диакритикой (`"rôle"` vs `"Role Permissions"`) возвращает `0` совпадений в `ListDataRef` (`@dxtmisha/functional`) — отсутствует нормализация диакритики (`normalize('NFD')`).
  2. **`TC-A11Y-004` (`⚠️`)**: В `forced-colors: active` границы `D1Checkbox` видимы, но внутренняя галочка отмеченного состояния не окрашивается системным цветом (`CanvasText`/`Highlight`).
  3. **`axe-core` `region` (`best-practice`, moderate)**: телепортированный в `<body>` `.d1-window[role="menu"]` находится вне `<main>`, что формально триггерит `best-practice` правило `region` (не WCAG 2.2 AA).

---

## 4. Active Failure & Regression Log

**Активных отказов (`❌`) нет.** Компонент `NavigationList` (`D1NavigationList`) успешно прошёл полную регрессию во всех 3 движках (`26 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`).

### Закрытые регрессии (подтверждены в этом прогоне)
- **✅ `[FIXED]` `TC-INT-004` (`Escape` закрытие подменю `Integrations`):** `ListMenu/ListMenu.ts:72` (`closeOnEsc: true`) + `ListMenuOpen.ts`. Подтверждено в Chrome `159.0.8154.113`, Firefox `162.0.1` и WebKit `27.2`: `openCount: 0` за `100ms`, фокус возвращается на триггер, повторное открытие и клик вне меню работают штатно.
- **✅ `[FIXED]` `TC-INT-004` (`aria-controls`):** `Window.ts` добавляет `id` равный `data-window` (`openAriaControls.dangling: []`, `2/2` валидны во всех 3 движках).
- **✅ `[FIXED]` `TC-INT-004` (`aria-required-children` / `aria-required-parent`):** `List.ts` (`getItemMenu`) задаёт `role: 'menuitem'` по умолчанию внутри `ListMenu[role="menu"]` (`0` нарушений WCAG 2.2 AA).
- **✅ `[FIXED]` `TC-A11Y-001`:** `0` нарушений WCAG 2.2 AA внутри `D1NavigationList` в Light, Dark и открытом подменю.
- **✅ `[FIXED]` `TC-A11Y-003` (`searchInputAriaLabel`), `TC-VIS-006`, `TC-BND-002`, `TC-A11Y-002`.**
