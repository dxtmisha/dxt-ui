# Отчёт о визуальном и функциональном тестировании: `Menu` (`D1Menu`)

## 1. Executive Summary

- **Целевой компонент:** `D1Menu` ([D1Menu.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Menu/D1Menu.vue)) ← `Menu` ([Menu.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Menu/Menu.ts), [MenuDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Menu/MenuDesign.tsx), [MenuWindow.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Menu/MenuWindow.ts), [MenuRequest.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Menu/MenuRequest.ts), [MenuValue.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Menu/MenuValue.ts), [MenuGo.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Menu/MenuGo.ts), [MenuInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Menu/MenuInclude.ts))
- **URL стенда:** `http://127.0.0.1:4175/component-menu` ([DemoMenuPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoMenuPage.vue))
- **Дата и время прогона:** `2026-12-26T04:34:05+07:00` (`macOS`, Stage 4 Full Regression после пересборки)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полный прогон + `axe-core` по 10 состояниям Light/Dark + контраст + CDP IME + rAF-анимация + `prefers-reduced-motion` + `forced-colors` + `1920×1080`..`320×568`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), проверка в iOS Simulator не выполнялась.
- **Покрытие и итог регрессионного прогона:** **25/25 кейсов выполнены** (**`24 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **`0` нарушений `axe-core` внутри `D1Menu`** во всех 10 проверках Light & Dark (`light-closed`, `light-open-basic`, `light-open-hidelist`, `light-open-search`, `light-open-a11y`, `light-open-bars`, `dark-closed`, `dark-open-basic`, `dark-open-a11y`, `dark-open-hidelist`).
  - **Все 3 предыдущих сбоя `[FAIL-1]`, `[FAIL-2]`, `[FAIL-3]` полностью закрыты и подтверждены в собранном бандле:**
    1. `MenuWindow.ts:45` (`hideList`): `role="presentation"`, `aria-modal` отсутствует, `aria-required-children` устранён; закрытие по `Escape` работает во всех 3 движках.
    2. `MenuDesign.tsx` (`Open Basic Menu`): `aria-labelledby="window--ui-10009-control"` автоматически ссылается на кнопку-триггер (`Open Basic Menu`), `aria-input-field-name` устранён в Light & Dark.
    3. `DemoMenuPage.vue:988` (`Accessible Listbox Menu`): `aria-label` содержит видимый текст кнопки (`Accessible Listbox Menu (collapsed)`), `label-content-name-mismatch` устранён.
    4. `Window.ts`: HTML `id` окна совпадает с `data-window` и `aria-controls` (`window--ui-10009`, `window--ui-10119`).
  - **Code Review Re-Check & Vitest:** все файлы `Menu/` проверены (`Grade A`, `0` открытых P0–P3). `npx vitest run src/constructors/Menu` — **30 файлов, 125 тестов passed, 0 warnings/errors**.
  - **1 `⚠️` (только обёртка демо-страницы / предсуществующие примечания, не дефект `D1Menu`):**
    - `packages/demo/index.html`: `axe-core` `document-title` (отсутствует `<title>`); в этом прогоне Quirks Mode notice в Firefox: `0`.
    - `D1Group` (`h4`, `#ui-10007`) внутри `D1Page` (`h1`): `axe-core` `heading-order`.
    - Телепортированные меню вне `<main>` (`#teleports`): `axe-core` best-practice `region`.
    - Намеренно пустые `empty-label` (`#ui-10136`) и `whitespace-label` (`#ui-10137`) в `boundaryItems`: `axe-core` `aria-toggle-field-name` (появляются после прокрутки к секции `Boundary & Edge Cases`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | `overflow: false` во всех 3 движках (`scrollWidth=1440 === clientWidth=1440`), `embeddedCount: 2`, `buttonCount: 57`, `menuAttrsLeakCount: 0`. Открытое базовое меню чисто отображает 4 пункта (`Play` выбран, `Settings` приглушён), иконки и тени ровные. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` `![TC-VIS-001 Open](./screenshots/TC-VIS-001-chrome-open-basic.png)` `![TC-VIS-001 FF](./screenshots/TC-VIS-001-firefox-light-1440x900.png)` `![TC-VIS-001 WK](./screenshots/TC-VIS-001-webkit-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `darkOverflow: false` во всех 3 движках; поверхности, границы, иконки и выбранный пункт чётко читаются. | `![TC-VIS-002 Dark Open](./screenshots/TC-VIS-002-chrome-dark-open.png)` `![TC-VIS-002 FF Dark](./screenshots/TC-VIS-002-firefox-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `rtlOverflow: false` во всех 3 движках; `Bars` (`Category Selection`, стрелка вправо `→`, `Reset` слева) и элементы меню корректно отзеркалены без наложений. | `![TC-VIS-003 RTL Open](./screenshots/TC-VIS-003-chrome-rtl-open.png)` `![TC-VIS-003 WK RTL](./screenshots/TC-VIS-003-webkit-rtl-1440x900.png)` |
| `TC-VIS-004` | Стили выбора (`checkbox`, `disabled`, Chrome) | ✅ | Чекбоксы выровнены по краю, `Play` отмечен, `Settings` приглушён, наложений нет. | `![TC-VIS-004 Checkbox](./screenshots/TC-VIS-004-chrome-selection-styles.png)` |
| `TC-VIS-005` | `Bars` заголовок, `hideList` и пользовательские слоты (Chrome) | ✅ | `Bars` с кнопкой назад и `Reset`, `hideList` (`listDisplay: "not-rendered"`, `Custom context without list`) и все 4 слота (`#title`, `#contextTop`, `#contextBottom`, `#footer`) отображаются корректно. | `![TC-VIS-005 Bars](./screenshots/TC-VIS-005-chrome-bars-open.png)` `![TC-VIS-005 HideList](./screenshots/TC-VIS-005-chrome-hidelist-open.png)` `![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-open.png)` |
| `TC-VIS-006` | Поиск и подсветка (`highlight="exam"`, Chrome) | ✅ | Подстрока `exam` подсвечена в 2 пунктах (`highlightCount: 2`: `example`, `examination`) без искажения вёрстки. | `![TC-VIS-006 Highlight](./screenshots/TC-VIS-006-chrome-highlight-open.png)` |
| `TC-VIS-007` | Большой список (`512` смешанных элементов, lazy, Chrome) | ✅ | Открытие за `549ms`; `allItems: 512`, `visibleItems: 16` (lazy-окно), `iconImgs: 14` (SVG data-URI через `.d1-image`); иконки, картинки и текст отображаются чисто. | `![TC-VIS-007 Large 512](./screenshots/TC-VIS-007-chrome-large-512-open.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Базовый выбор, `Record`, `customKey` и внешняя синхронизация `v-model:selected` (Chrome / Firefox / WebKit) | ✅ | Chrome: `basic: edit` → `Select Delete` → `delete` → `Clear Basic` → `""`; `record: Record Gamma`; `customKey: k3`. Firefox & WebKit: `edit` → `delete` → `""`. | — |
| `TC-INT-002` | Множественный выбор (`max=2`) и `autoClose: false` (Chrome) | ✅ | На `Delete` установлен `aria-disabled="true"`, клик `{ force: true }` не изменил выбор (`max=2: [ "play", "edit" ]`). При `autoClose: false` выбор `Edit` обновил модель (`autoClose: edit`) и оставил окно открытым (`status: "open"`, `display: "flex"`, `opacity: "1"`). | — |
| `TC-INT-003` | Реальный поиск, фильтрация, очистка, повторный ввод и CDP IME (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `"cher"` → `1` пункт. Chrome: `"gra"` → `1`, выбор `Grape` → `search: grape`. CDP IME (`Tiếng Việt 日本語`) → `0` видимых пунктов, после очистки → `8`. | — |
| `TC-INT-004` | Навигация `previous()` / `next()` с `step=1` и `step=2` (Chrome) | ✅ | `Next` → `color3`, `Previous` → `color2`, `Step 2` + `Next` → `color4`. | — |
| `TC-INT-005` | `AJAX`-загрузка и кэширование (`cache`) (Chrome / Firefox / WebKit) | ✅ | Chrome: загружено `4` пункта, `requestCount: "1"` после первого и повторного открытия. Firefox & WebKit: `requestCount: "1"`. | — |
| `TC-INT-006` | Expose API и события (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `setOpen(true)` → `id=window--ui-10115, open=true, isSelected=true, values=["edit"], names=["Edit"], listCount=1, loading=false, hasControl=true, hasWindow=true`; Chrome `toClose()` → `open=false`. | — |
| `TC-INT-007` | Защищённые состояния (`disabled`, `persistent`, `hideList` + `Escape`) и rAF-анимация (Chrome / Firefox / WebKit) | ✅ | `disabledAttr: true`; `persistent: true` сохраняет окно при клике вне (`persistentStillOpen: 1`); `hideList` закрывается по `Escape` (`1 → 0`) во всех 3 движках. rAF: `28` кадров (`null/h=0` → `display/h=182` → `preparation/h=182` → `open/h=182`, `opacity: "1"`). | — |
| `TC-INT-008` | Событие `clickSlot` (`data-value="slot-action"`, Chrome) | ✅ | `lastEvent: clickSlot`, `payload: "slot-action"`. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Пустой список, `0`, `""`, `"   "`, длинный текст, 72 `'A'`, Unicode в `240px` (Chrome) | ✅ | После прокрутки вьюпорта к секции: `clientWidth: 240`, `scrollWidth: 240`, `pageOverflow: false`; `hasZero: true`, `hasUnicode: true`; длинные строки и 72 `'A'` корректно переносятся без горизонтального переполнения. | `![TC-BND-001 Boundary](./screenshots/TC-BND-001-chrome-boundary-240px.png)` |
| `TC-BND-002` | XSS-экранирование `<img src=x onerror=alert(1)>` (Chrome) | ✅ | `xssLiteralInText: true`, `xssInjectedImgs: 0` (отображено буквально как текст). | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount, Chrome) | ✅ | `lcBefore: 1`, `lcOpenCount: 1`, после unmount при открытом меню → `lcAfterUnmount: 0`, `lcOpenAfterUnmount: 0`, после remount → `lcAfterRemount: 1`. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1600×900`, `1440×900`, `1024×768`, `768×1024`, `375×812` и `barsAdaptive` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех разрешениях во всех 3 движках. `barsAdaptive`: `1440:show2xl="none"`, `1600:show2xl="flex"`, `1440:showXl="flex"`, `375:showSm="none"`, `375:showAlways="flex"`. | `![TC-RSP-001 375px](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth=320 === clientWidth=320`, `overflow: false`. | `![TC-RSP-002 320px](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` в Light и Dark (10 сканов: закрытые + `Basic`, `hideList`, `Searchable`, `Accessible Listbox`, `Bars`) | ⚠️ | **`0` нарушений внутри `D1Menu`** во всех 10 сканах Light & Dark! Все 3 прошлых сбоя (`aria-required-children`, `aria-input-field-name`, `label-content-name-mismatch`) полностью устранены. `⚠️` исключительно из-за предсуществующих примечаний обёртки демо-страницы: `document-title` (`packages/demo/index.html`), `heading-order` (`D1Group` `h4` `#ui-10007` внутри `D1Page` `h1`), `region` (`#teleports` вне `<main>`), и намеренно пустых `empty-label` / `whitespace-label` (`#ui-10136`, `#ui-10137`) в тестовом наборе `boundaryItems`. | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `Play` (selected) `7.03:1`, `Edit`/`Delete` `11.68:1`, `Settings` (disabled, исключение WCAG) `2.45:1`. Dark: `Play` (selected) `6.5:1`, `Edit`/`Delete` `9.46:1`, `Settings` (disabled) `3.11:1`. Все активные пункты ≥ `4.5:1`. | — |
| `TC-A11Y-003` | Семантика ARIA, клавиатура, возврат фокуса и цели WCAG 2.5.8 (Chrome) | ✅ | `Open Basic Menu`: `triggerId="window--ui-10009-control"`, `ariaControls="window--ui-10009"` (`targetByIdExists: true`, `targetByDataExists: true`), `windowRole="presentation"`, `aria-modal=null`, `listRole="listbox"`, `aria-labelledby="window--ui-10009-control"`. `Accessible Listbox Menu`: `aria-expanded: "false"→"true"`, `windowIdMatchesControls: true`, `listAriaLabel="Demo menu 30"`, `ArrowDown` открывает, второй `ArrowDown` фокусирует `Edit` (`BUTTON`, `role="option"`), `Escape` возвращает фокус на триггер; `disableFocusReturn: true` оставляет фокус на `BODY`. Размер пункта: `146.4×40px` (≥ `24×24px`). | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (Chrome) | ✅ | `prefers-reduced-motion: reduce` → `transitionDuration: "0.0001s"`; `forced-colors: active` отображает чёткие системные рамки; WCAG 1.4.12: `spacingOverflow: false`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | Chrome `159.0.8154.113`: `0` errors / `0` warnings / `0` pageErrors / `0` failedRequests. Firefox `162.0.1`: `0` / `0` / `0` / `0` (`quirks: 0`). WebKit `27.2`: `0` / `0` / `0` / `0`. | — |

---

## 3. Engineering & UX Audit

- **Стабильность и соответствие контракту:** все механизмы `D1Menu` (`Window`, `Bars`, `List`, `v-model:selected`, `Record`, `customKey`, `max`, `autoClose`, `persistent`, `hideList`, `barsAdaptive`, `showSearch` + `filterMode` + CDP IME, `highlight`, `lazy` 512, `ajax` + `cache`, `slots` + `clickSlot`, `Expose API`, `v-if` lifecycle) работают чисто и без ошибок во всех 3 движках (Blink, Gecko, WebKit).
- **Доступность (WCAG 2.2 AA):** после пересборки подтверждено полное отсутствие нарушений `axe-core` внутри `D1Menu` в Light и Dark темах, корректные `id` ↔ `aria-controls` ↔ `aria-labelledby`, `role="presentation"` на контейнере `Window`, корректная клавиатурная навигация и возврат фокуса, контраст ≥ `6.5:1` на активных элементах, `prefers-reduced-motion`, `forced-colors` и рефлоу `320px`.
- **Косметические наблюдения (только демо-стенд, не дефект компонента):**
  - `DemoBox` внутри слотов `#title`/`#contextTop`/`#footer` в `TC-VIS-005-chrome-slots-open.png` добавляет крупные пустые отступы.
  - В `packages/demo/index.html` отсутствует `<title>` (`document-title`), а `D1Group` (`h4`) внутри `D1Page` (`h1`) даёт `heading-order`.
  - В `TC-VIS-007-chrome-large-512-open.png` первая `Mixed 512` иконка отрисована ровно, лагов нет (`549ms`).

---

## 4. Active Failure & Regression Log

Активных сбоев `D1Menu` / `Menu` **нет** (`0 ❌`, `0` открытых P0–P3).

### История закрытых сбоев
- ✅ **`[FAIL-1]` `TC-A11Y-001` (`aria-required-children`, critical)** — исправлено в [MenuWindow.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Menu/MenuWindow.ts#L45) (`role: 'presentation'` безусловно). Подтверждено в Chrome (`light-open-hidelist`, `dark-open-hidelist`): `0` нарушений.
- ✅ **`[FAIL-2]` `TC-A11Y-001` (`aria-input-field-name`, serious)** — исправлено в [MenuDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Menu/MenuDesign.tsx#L200-L256) (fallback `aria-labelledby` к `props.binds.id` триггера). Подтверждено в Chrome (`light-open-basic`, `dark-open-basic`): `aria-labelledby="window--ui-10009-control"`, `0` нарушений.
- ✅ **`[FAIL-3]` `TC-A11Y-001` (`label-content-name-mismatch`, serious, WCAG 2.5.3)** — исправлено в [DemoMenuPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoMenuPage.vue#L988). Подтверждено в Chrome (`light-open-a11y`, `dark-open-a11y`): `0` нарушений.
