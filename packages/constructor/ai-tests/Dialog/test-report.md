# Отчёт о визуальном и функциональном тестировании: `Dialog` (`D1Dialog`)

## 1. Executive Summary

- **Целевой компонент:** `D1Dialog` ([D1Dialog.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Dialog/D1Dialog.vue), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Dialog/props.ts)) ← `Dialog` ([Dialog.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dialog/Dialog.ts), [DialogDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dialog/DialogDesign.tsx), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dialog/style.scss))
- **URL стенда:** `http://127.0.0.1:4175/component-dialog` ([DemoDialogPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoDialogPage.vue))
- **Дата и время прогона:** `2026-12-26T02:58+07:00` (`macOS`, **Stage 4 Full Regression** после пересборки `constructor` и `d1`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome', headless: true }`, полный набор + `axe-core` + rAF + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright `headless: true`)
  - WebKit `27.2` (Playwright `headless: true`, включая проверку `Option+Tab` / `Shift+Option+Tab` на macOS)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
- **Скрипт прогона:** `/Users/tung/.gemini/antigravity/brain/a216e49b-6bc7-4afa-8a49-076bdbc8035e/scratch/pw_Dialog.mjs` *(записан в scratch-директорию текущей сессии вне репозитория)*
- **Покрытие и итог:** **25 кейсов выполнены** (**`23 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Оба предыдущих дефекта `FAIL-1` и `FAIL-2` полностью подтверждены как исправленные во всех 3 браузерах:**
    1. **`FAIL-1` (`P1` → ✅ Resolved):** длинный неразрывный заголовок и описание переносятся внутри `.d1-dialog__information` (`overflowWrap: "anywhere"`, `384/384` на `1440×900` и `296/296` на `320×568` в Chrome, Firefox и WebKit).
    2. **`FAIL-2` (`P2` → ✅ Resolved):** строковый `buttonClose` (`"Dismiss"`, `"Cancel"`, `"Close"`) сохраняет `d1-button--outline` во всех 3 браузерах (`Error Dialog`, `RTL imagePosition: left`, `Width (sm/md/lg/auto)`, `Custom iconError`, `All Slots`, `Open ARIA IDs Dialog`).
  - **Vitest и ESLint (Stage 1B ре-чек):** `npx vitest run src/constructors/Dialog` — **4 файла, 20 тестов passed, 0 warnings**; `npx eslint` по изменённым файлам `Dialog` / `D1Dialog` — **0 ошибок**.
  - **Обёртка и заметки `⚠️` (не дефекты `Dialog`):**
    - `TC-A11Y-001`: **`0` нарушений `axe-core` внутри `D1Dialog` в Light и Dark**; на уровне всего документа зафиксировано только предсуществующее нарушение оболочки `packages/demo/index.html` (`document-title`).
    - `TC-INT-006`: все 10 событий (`ok`, `close`, `update:open`, `update:modelOpen`, `window`, `actions`, `actionsLite`, `bars`, `barsLite`, `barsBack`) срабатывают; кнопки `.d1-actions__secondary` намеренно скрываются правилом `D1Actions/styleToken.scss:17-27` при `d1-actions--align--center` (дефолт `Dialog.ts:281-284`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Переполнение страницы `false` (`1440/1440`), `bodyWidth=384px`, `bodyHeight=160px`, `bodyBg=rgb(255,255,255)`, кнопки `Close` (`d1-button--outline`, `80×48px`) и `Proceed` (`d1-button--primary`, `98.7×48px`) чисты во всех 3 движках. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-light-1440x900.png)` `![TC-VIS-001 WebKit](./screenshots/TC-VIS-001-webkit-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `bodyBg=rgb(51,65,85)`, текст `rgba(248,250,252,0.8)`, контраст `7.02:1` (смешанный по альфе `0.8` на фоне диалога), backdrop и кнопки читаемы во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `imagePosition="left"` зеркально отображает баннер справа во всех 3 движках (`bodyWidth=640px`, `bodyFlexDir=row`, `imageIsOnRight: true`, `docOverflow=false`). Кнопка `Cancel` имеет `outline`, `Confirm` — `primary` (**`FAIL-2` ✅**). | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Статусы и иконки (`success`, `error`, `icon`+`iconAttrs`, `iconSuccess`, `iconError`, Chrome) | ✅ | `Success`: `check_circle`, `rgb(22,101,52)`; `Error`: `error`, `rgb(153,27,27)`, `Dismiss` `outline` + `Retry` `primary`; `Custom Icon`: `info` (`size--3xl`); `Custom iconSuccess`: `verified`, `rgb(22,101,52)`; `Custom iconError`: `dangerous`, `rgb(153,27,27)`, `Dismiss` `outline`. | `![TC-VIS-004 Success](./screenshots/TC-VIS-004-chrome-success-dialog.png)` `![TC-VIS-004 Error](./screenshots/TC-VIS-004-chrome-error-dialog.png)` `![TC-VIS-004 iconError](./screenshots/TC-VIS-004-chrome-custom-icon-error.png)` |
| `TC-VIS-005` | Варианты ширины (`sm`, `md`, `lg`, `auto` — Chrome / Firefox / WebKit) | ✅ | `sm=384px`, `md=512px`, `lg=640px`, `auto=354.3px` (Chrome/WebKit) / `354.2px` (Firefox) (`--d1-window-width: auto`, НЕ `768px`). Во всех 4 вариантах кнопка `Cancel` сохраняет `outline`. | `![TC-VIS-005 lg](./screenshots/TC-VIS-005-chrome-width-lg.png)` `![TC-VIS-005 auto](./screenshots/TC-VIS-005-chrome-width-auto.png)` |
| `TC-VIS-006` | Позиции изображений (`imagePosition`: `top`, `left`, `adaptiveSm..2xl`, Chrome) | ✅ | На `1440×900`: `top` (`column`, `640×392`), `left`/`adaptiveSm..Xl` (`row`, `640×160`), `adaptive2xl` (`column`, `640×392`). На `375×812`: `adaptiveLg` (`column`, `351×416`). SVG-баннеры отображаются без перекрытий. | `![TC-VIS-006 top](./screenshots/TC-VIS-006-chrome-image-top.png)` `![TC-VIS-006 left](./screenshots/TC-VIS-006-chrome-image-left.png)` |
| `TC-VIS-007` | Слоты (`#control`, `#title`, `#label`, `#description`, `#header`, `#default`, `#footer`, Chrome) | ✅ | Все 7 слотов и scoped-значения (`open: true`, `Học tiếng Việt / Привет`) отображены корректно; `Cancel` имеет `outline`, `Footer Close` (`classesWindow.close`) закрывает диалог (`closedByFooterButton: true`). | `![TC-VIS-007 Slots](./screenshots/TC-VIS-007-chrome-all-slots.png)` |
| `TC-VIS-008` | Кнопки, `buttonObjects`, `buttonClose` string, `null`, `textOk/textClose`, `actionsConfig`, `actionsHide`, `fullscreen` (Chrome / Firefox / WebKit) | ✅ | **`FAIL-2` ✅ Resolved:** строковые `button-close="Dismiss"` / `"Cancel"` / `"Close"` сохраняют `d1-button--outline` во всех 3 движках (`Error Dialog`, `Width`, `imagePosition`, `All Slots`). `buttonObjects` (`Keep Item` `outline`, `Delete Item` `primary`), `textOk/textClose` (`Back` `outline`, `Apply Changes` `primary`), `null` (`hasActions: false`, `close` `32×32px`), `actionsHide=true` (`hasActions: false`), `fullscreen` (`1440×900px`). Примечание: в `Actions Config` кнопка `Secondary` скрыта правилом `d1-actions--align--center` (поведение `D1Actions`). | `![TC-VIS-008 Outline](./screenshots/TC-VIS-008-chrome-button-close-outline.png)` `![TC-VIS-008 Actions](./screenshots/TC-VIS-008-chrome-actions-config.png)` `![TC-VIS-008 Fullscreen](./screenshots/TC-VIS-008-chrome-fullscreen.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Базовое открытие/закрытие (`Proceed`, `Escape`, backdrop — Chrome / Firefox / WebKit) | ✅ | Все 3 способа закрытия (`closedProceed`, `closedEscape`, `closedBackdrop`) работают во всех 3 браузерах (`ok: true`). | — |
| `TC-INT-002` | `clickOkAndClose=false` (Chrome / Firefox / WebKit) | ✅ | После клика `Confirm (Stays Open)` диалог остаётся открытым (`stillOpen: true`), `Last Event: ok:stay-open`, кнопка `Close` закрывает диалог (`closedStay: true`) во всех 3 движках. | — |
| `TC-INT-003` | Защищённые состояния (`disabled`, `persistent`, `closeOnEsc=false`, `autoClose=true` — Chrome / Firefox / WebKit) | ✅ | `disabledAttr: true`, `Disabled Open State: false`, `persistentStillOpen: true`, `noEscStillOpen: true`, `autoClosed: true` во всех 3 движках. | — |
| `TC-INT-004` | Двустороннее связывание `v-model:open` и `v-model:modelOpen` (Chrome / Firefox / WebKit) | ✅ | Live readout `Models` точно отражает `{ open: true, modelOpen: false }`, `{ open: false, modelOpen: true }` и `{ open: false, modelOpen: false }` во всех 3 движках. | — |
| `TC-INT-005` | Programmatic Expose API (`toOpen`, `toClose`, `toggle`, `setOpen`, `Rapid Open / Close`, Chrome / Firefox / WebKit) | ✅ | `inertWhileExposeOpen: true`, `getId(): "window--ui-10162"`, `getOpen(): true`, `hasControl: true`, `hasWindowElement: true`; `toggle()` и `Rapid Open / Close` стабильно оставляют диалог открытым во всех 3 движках. | — |
| `TC-INT-006` | Трекинг событий (`ok`, `close`, `update:open`, `update:modelOpen`, `window`, `actions`, `actionsLite`, `bars`, `barsLite`, `barsBack`, Chrome) | ⚠️ | Все 10 событий зафиксированы в `History` (`ok`, `close`, `update:open`, `update:modelOpen`, `window`, `actions`, `actionsLite`, `bars`, `barsLite`, `barsBack`). Примечание: в `Open All Events Dialog` кнопки `Extra Action 1`/`Extra Action 2` (переданные в `actionsSecondary`) имеют `display: none` из-за проектного правила `D1Actions/styleToken.scss:17-27` при `align: 'center'` (дефолт `Dialog.ts:281-284`). | — |
| `TC-INT-007` | Покадровая rAF-анимация открытия (`toOpen()`, Chrome) | ✅ | Снято `32` rAF-кадра за `531ms`: `first (t=13ms): w=0, h=0` → `mid (t=281ms): opacity=1, w=384, h=184` → `last (t=531ms): opacity=1, w=384, h=184`; `hasNaN: false`. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения (`0`, empty/whitespace, long unbroken + Unicode/emoji, narrow `240px` — Chrome / Firefox / WebKit) | ✅ | **`FAIL-1` ✅ Resolved:** `zeroLabel: "0"`, `zeroDesc: "0"`, `emptyLabel: null`, `emptyDesc: null`, узкий контейнер `238/238` (`overflow: false`). Длинный неразрывный текст переносится без переполнения во всех 3 движках: `infoScrollWidth=384 / infoClientWidth=384`, `overflow: false`, `overflowWrap: "anywhere"`, `longHasUnicode: true` (`Học tiếng Việt • Кириллица 🚀`). | `![TC-BND-001 Chrome](./screenshots/TC-BND-001-chrome-long-unicode.png)` `![TC-BND-001 Firefox](./screenshots/TC-BND-001-firefox-long-unicode.png)` `![TC-BND-001 WebKit](./screenshots/TC-BND-001-webkit-long-unicode.png)` |
| `TC-BND-002` | XSS-экранирование (`<img src=x onerror=alert(1)>`, `<script>alert('xss')</script>`, Chrome) | ✅ | Строки выведены буквально как текст; `injectedImgCount: 0`, `injectedScriptCount: 0`, `nativeDialogs: 0`. | — |
| `TC-BND-003` | Жизненный цикл `inDom: true` и `v-if` unmount/remount (Chrome) | ✅ | После закрытия узел `.d1-window.window--ui-10201` сохраняется в DOM (`exists: true`, `data-status="close"`, `display: none`, `h: 0`). При `v-if` unmount открытого диалога `openCount: 0`, `inertCount: 0`, `ariaHiddenCount: 0`, `bodyStyle: null`; после remount диалог чисто открывается (`openCount: 1`). | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `pageOverflow: false` и `dialogOverflow: false` на всех 5 разрешениях во всех 3 движках (`bodyWidth=384px` на desktop/tablet, `351px` на `375×812`, поля по `12px`). | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome / Firefox / WebKit) | ✅ | **`FAIL-1` ✅ Resolved:** базовый диалог `bodyWidth=296px` / `docScrollWidth=320px`; длинный неразрывный текст переносится без переполнения во всех 3 движках: `infoScrollWidth=296 / infoClientWidth=296`, `infoOverflow: false`, `pageOverflow: false`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` `![TC-RSP-002 Long 320](./screenshots/TC-RSP-002-chrome-long-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA / WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` в Light и Dark темах (Chrome) | ⚠️ | **Внутри `D1Dialog` `0` нарушений `axe-core` в Light (`[]`) и Dark (`[]`).** На уровне документа зафиксировано только предсуществующее нарушение обёртки демо-страницы `document-title` (`html` в `packages/demo/index.html`). | — |
| `TC-A11Y-002` | ARIA-семантика, `labelId`/`descriptionId`, уникальность `id` и контраст WCAG 1.4.3 (Chrome) | ✅ | `role="dialog"`, `aria-modal="true"`, `aria-labelledby="demo-dialog-a11y-label"` (`labelExists: true`), `aria-describedby="demo-dialog-a11y-desc"` (`descExists: true`), `duplicateIds: []`. Контраст текста (alpha-blended): Light **`11.68:1`**, Dark **`7.02:1`** (выше порога `4.5:1`). | — |
| `TC-A11Y-003` | Клавиатурная навигация, focus trap и возврат фокуса (Chrome / Firefox / WebKit) | ✅ | **Chrome & Firefox (`Tab`):** фокус при открытии на `Close`, 6×`Tab` циклически удерживаются внутри `['Proceed', 'Close']` (`trapAllInside: true`), `Escape` возвращает фокус на `Open Dialog`, `disableFocusReturn` срабатывает. **WebKit `27.2`:** стандартный `Tab` на macOS пропускает `<button>` (альтернация `BODY` ↔ `Close`, системная особенность macOS Safari/WebKit); с **`Option+Tab` (`Alt+Tab`) и `Shift+Option+Tab`** focus trap работает безупречно (`trapAllInside: true`, `unique: ['Proceed', 'Close']`, `restored: true`, `disableReturn: true`). | — |
| `TC-A11Y-004` | `:focus-visible`, цели `>= 24×24px`, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (Chrome) | ✅ | `:focus-visible`: `solid 4px rgba(30, 64, 175, 0.72)`; все цели `>= 32×32px` (`close`: `32×32`, `Cancel`/`Confirm`: `88.3×48` / `97.2×48`); `prefers-reduced-motion: reduce` → `0.0001s`; `forced-colors: active` отображает чёткие границы; WCAG 1.4.12 text spacing: высота `160→189px`, `afterOverflow: false`, `infoOverflow: false`. | `![TC-A11Y-004 forced-colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Рантайм, консоль, сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror` и сетевые запросы (Chrome / Firefox / WebKit) | ✅ | Во всех 3 браузерах (`Chrome 159`, `Firefox 162`, `WebKit 27.2`): **`0` `console.error`, `0` `console.warn`, `0` `pageerror`, `0` failed network requests, `0` native dialogs.** | — |

---

## 3. Engineering & UX Audit

1. **Кросс-браузерная стабильность:** `D1Dialog` работает и отображается консистентно в Chrome `159`, Firefox `162` и WebKit `27.2` на Light, Dark, RTL и всей адаптивной сетке (`1920×1080`..`320×568`), без единой ошибки консоли, warning, `pageerror` или неудачного сетевого запроса.
2. **Подтверждённые исправления регрессии:**
   - `width="auto"` (Stage 1) → `354.3px` / `354.2px` во всех 3 движках.
   - `@include ui.wrapAnywhere` (`FAIL-1`) → 100% перенос длинных неразрывных заголовков и токенов на `1440×900` и `320×568` во всех 3 движках.
   - `defaultButtonClose` (`FAIL-2`) → строковый `buttonClose` сохраняет `d1-button--outline` во всех 3 движках.
3. **Доступность (WCAG 2.2 AA / WAI-ARIA):** `0` нарушений `axe-core` внутри `D1Dialog` в обеих темах; валидные `aria-labelledby`/`aria-describedby`; `0` дубликатов `id`; контраст `11.68:1` / `7.02:1`; цели `>= 32×32px`; `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 работают без замечаний.
4. **Клавиатура в macOS WebKit (`TC-A11Y-003`):** подтверждено, что поведение при обычном `Tab` обусловлено настройкой macOS (пропуск `<button>` по умолчанию). При `Option+Tab` (`Alt+Tab`) и `Shift+Option+Tab` focus trap `Window` удерживает фокус строго между кнопками `Close` и `Proceed`.
5. **Поведение `D1Actions` с `actionsSecondary` (`TC-INT-006` / `TC-VIS-008`):** `D1Actions/styleToken.scss:17-27` намеренно задаёт `display: none` для `.d1-actions__secondary` и `.d1-actions__spacer` при `align: 'center'`. Поскольку `Dialog.ts:281-284` ставит `align: 'center'` по умолчанию, примеры `Actions Config` и `Open All Events Dialog` в `DemoDialogPage.vue` (передающие `actionsSecondary` без переопределения `align`) скрывают вторичные кнопки. Это ожидаемое поведение `D1Actions`; при необходимости показа `actionsSecondary` в демо следует передавать `align: 'right'` / `'left'` в `actionsAttrs`.
6. **Обёртка демо-страницы:** `packages/demo/index.html` не содержит `<title>`, вызывая `axe-core` `document-title` на уровне документа (не влияет на компонент).

---

## 4. Active Failure & Regression Log

Открытых дефектов (`❌`) нет — **`0` unresolved P0–P3**.

### Закрытые регрессии
- **✅ `FAIL-1` (`P1`, `TC-BND-001`, `TC-RSP-002`) — Обрезание длинного неразрывного текста в `.d1-dialog__information`:**
  - *Фикс:* добавлен `@include ui.wrapAnywhere;` на `&__information` и `&__label, &__description` в [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dialog/style.scss).
  - *Результат регресса `2026-12-26`:* `384/384` (`1440×900`) и `296/296` (`320×568`), `overflow: false` во всех 3 движках (Chrome `159`, Firefox `162`, WebKit `27.2`).
- **✅ `FAIL-2` (`P2`, `TC-VIS-008`) — Потеря `outline: true` у `buttonClose` при строковом значении в `D1Dialog`:**
  - *Фикс:* экспортирован `defaultButtonClose = { outline: true } as const` в [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Dialog/props.ts) и выполнено слияние в реактивном `dialogProps` в [D1Dialog.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Dialog/D1Dialog.vue).
  - *Результат регресса `2026-12-26`:* `Dismiss` / `Cancel` / `Close` имеют `d1-button--outline` во всех проверенных сценариях и во всех 3 движках.
