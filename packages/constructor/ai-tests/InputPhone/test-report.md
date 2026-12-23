# Test Report: `D1InputPhone` (`InputPhone`)

## 1. Executive Summary

- **Компонент:** `D1InputPhone` (`packages/d1/src/components/Ui/InputPhone`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/InputPhone`)
- **URL стенда:** `http://localhost:3002/component-input-phone` (`packages/demo/src/pages/components/DemoInputPhonePage.vue`, **CSR-режим** Vite с алиасами исходников `packages/constructor/src` и патчами `Button`/`Mask`/`InputPhone`; SSR-режим Nitro `:3000` в песочнице возвращает HTTP `500` из-за `EPERM`, SSR проверен через `InputPhone.ssr.test.ts` в Node; сборка `dist/` не выполнялась)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Связанное код-ревью:** [code_review_InputPhone.md](../code_review_InputPhone.md) · [code_review_ResizeObserverInstance.md](../code_review_ResizeObserverInstance.md) · [code_review_FieldSize.md](../code_review_FieldSize.md)
- **Дата последнего полного регресса:** 2026-12-23 (UTC+7, полный совместный регресс `InputPhoneDialCode` + `InputPhone`: аудит кода + `62/62` Vitest + `26/26` сценариев Chromium)
- **Окружение:** Puppeteer headless `Chrome/160.0.8195.19` (Blink), macOS, `deviceScaleFactor: 1`, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), Dark+RTL, `1920×1080` / `1440×900` / `1024×768` / `768×1024` / `375×812` / `320×568`.
- **Напоминание про iOS Simulator и cross-browser:** `xcrun simctl` недоступен (только Command Line Tools без Xcode) — проверка в iOS Simulator не выполнялась. Автоматизированный прогон выполнен только в Chromium (Firefox/WebKit не запускались).
- **Сводка (`26` сценариев):**
  - ✅ Passed: **26** (`TC-VIS-001..004`, `TC-INT-001..014`, `TC-BND-001`, `TC-RSP-001..004`, `TC-A11Y-001`, `TC-LOG-001..002`)
  - ⚠️ Warning / Partial: **0**
  - ❌ Failed: **0**

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | `21` секция, `102` поля, `96/96` масок (`overlapsCount: 0`, `maskIssuesCount: 0`, `diffLeft=0`, `diffRight=0`). `US Default`: `83px/51px`, `Germany Default`: `83px/52px`. `placeholder === "Enter phone number"`, `::placeholder` прозрачный (`rgba(0, 0, 0, 0)`), `innerInputClass === "d1-mask__input"`. Невидимый `<input>` при hover+focus подтверждён (`bgColor: rgba(0,0,0,0)`, `bgImage: none`, `borderRadius: 0px`, `boxShadow: none`, `outlineStyle: none`, `caretColor: rgb(2,6,23)`). `Align Left/Center/Right`: `diffLeft=0, diffRight=0`. `Appearances & Layout`: `Filled` без перекрытия (`leafBottom: 2202.5`, `maskTop: 2202.5`, `gap: 0px`, `overlaps: false`), вырез `Outlined`/`isValue`/`Custom Width (280px)`/`Block Width` чистый (`borderTopColor: rgba(0,0,0,0)`), `Block Width` занимает `1246px`; у `Tonal`/`Boxed`/`Basic` label скрыт штатным `@include textHide` (`opacity: 0`) при `isValue`. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) ![Appearances](./screenshots/TC-VIS-001-chromium-appearances.png) ![Sizes & Align](./screenshots/TC-VIS-001-chromium-sizes-align.png) |
| `TC-VIS-002` | Dark (`html.d1-dark`, `1440×900`) | ✅ | Читаемый контраст (`bodyBg: rgb(30,41,59)`, `bodyColor: rgba(248,250,252,0.8)`, `msgColor: rgba(254,202,202,0.8)`). Hover+focus на `.d1-mask__input`: фона/рамки/тени нет, каретка `rgb(248,250,252)`. | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-1440x900-dark.png) |
| `TC-VIS-003` | RTL (`html[dir="rtl"]`, `1440×900`) | ✅ | Свежая загрузка **без resize**: `102` поля, `96/96` масок (`overlapsCount: 0`, `maskIssuesCount: 0`, `diffLeft=0`, `diffRight=0`). `US Default`: `83px/51px`, `Germany Default`: `84px/51px`. `Dial Code Label (code)`: `+84` (`labelDir: 'ltr'`, `unicodeBidi: 'isolate'`). `Country Readonly` & `Single Country List`: `+7` с корректным swap отступов (`paddingLeft: 8.192px`, `paddingRight: 12.8px`). `Dial Code Label (name)`: реальный ввод `2025` → `+1-202-5` (`caret: 8`) → `Backspace` → `+1-202-` (`caret: 7`), каретка субпиксельно между `5` и `_`, фона при hover+focus нет. Plain `<input dir="ltr">` (`Disabled`/`Readonly`): `textAlign: 'right'`, `paddingLeft: 23px`, `paddingRight: 59px`. `Align Left/Center/Right`: `diffLeft=0, diffRight=0`. | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-1440x900-rtl.png) ![RTL Focus Caret](./screenshots/TC-VIS-003-chromium-dial-name-focus-rtl.png) ![Country Readonly RTL](./screenshots/TC-VIS-003-chromium-country-readonly-rtl.png) |
| `TC-VIS-004` | Dark + RTL (`html.d1-dark[dir="rtl"]`, `1440×900`) | ✅ | Свежая загрузка **без resize**: `102` поля, `96/96` масок (`overlapsCount: 0`, `maskIssuesCount: 0`). Hover+focus на `.d1-mask__input`: `bgColor: rgba(0,0,0,0)`, `color: rgba(0,0,0,0)`, `outlineStyle: none`, `caretColor: rgb(248,250,252)`. | ![TC-VIS-004](./screenshots/TC-VIS-004-chromium-dark-rtl-1440x900.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Ввод `9001234567` → `Backspace × 3` → `blur` | ✅ | `+1-900-123-4567` (`Value: +1-900-123-4567`) → `+1-900-123-4` (`Value:`) → на `blur`: `aria-invalid="true"`, `"Please enter a valid phone number"`. | - |
| `TC-INT-002` | Выбор `VN` в `DialCode` и закрытие по `Escape` | ✅ | `openBeforeEsc="true"` → `Escape` закрывает (`ariaExpanded="false"`, `windows: 0`); повторное открытие + поиск `Vietnam` + `Escape` закрывает (`ariaExpanded="false"`, `windows: 0`); выбор `Vietnam` → `+84-` → ввод `912345678` → `+84-91-2345-678`. | - |
| `TC-INT-003` | Реактивный `countryDefault = DE` | ✅ | `Untouched`: `+49-` (`Value: DE -> empty`); `Modified`: остался `+7-900-123-45-67` (`Value: 79001234567`). *(См. `P1` в `InputPhoneCountry.ts:306-321` для пользовательского номера `Geo.getCountry()`.)* | - |
| `TC-INT-004` | `format-output` и мульти-модель | ✅ | `mask`: `+1-202-555-0147`, `e164`: `+12025550147`, `digits`: `84912345678`; переключения: `VN` (`+84912345678` / `84912345678`) → `DE` (`493012345678` / `+493012345678`) → `RU` (`+79001234567` / `+79001234567`). | - |
| `TC-INT-005` | Префиксы `8` (RU) и `0` (VN) | ✅ | RU `89001234567` → `+7-900-123-45-67`; VN `0912345678` → `+84-91-2345-678`. | - |
| `TC-INT-006` | `Event Tracker` (ввод, `blur`, выбор `DE`) | ✅ | После `blur`: `Event Name: blur`, `{"eventType":"blur"}`. После выбора `DE` (`+49-`): `ariaExpandedAfterDE="false"`, `Event Name: focus`, `{"eventType":"focus"}` (возврат фокуса на `<input>`), **`newConsoleErrors: 0`**. | - |
| `TC-INT-007` | Валидация (`required`, partial, `pattern`, `phoneMatch`) | ✅ | `pattern="^7[0-9]{10}$"`: неполный `+7-900-` отклонён (`aria-invalid="true"`, `"Enter 11 digits starting with 7"`), полный `+7-900-900-12-34` валиден (`aria-invalid: null`, `message: ""`). `Required`: `valid=false`; `Incomplete`: `valid=true`; `phoneMatchMap`/`Regex`/`Callback`: `valid=false` с ожидаемыми сообщениями. | - |
| `TC-INT-008` | Expose API (`Read`, `setValue`, `clear`) | ✅ | `Read`: `reactive=1, value=undefined, valid=false, country=US, e164=+1, isFull=false, changed=false`; `setValue('4930123456')`: `valid=true, country=DE, e164=+4930123456, isFull=true`; `clear()`: `reactive=undefined, value=undefined, valid=false, country=DE, e164=none, isFull=false, changed=false`. | - |
| `TC-INT-009` | `Form Integration` (`submit`, `reset`) | ✅ | Пустая форма заблокирована (`Form blocked (required)`), валидный номер отправлен (`Form submitted (+1-202-555-0147)`). После `Reset Form`: `Form Status: Form reset`, маска `+1-`, сообщение `"Phone is required"` (поле остаётся `changed=true` на нативном `form reset`). | - |
| `TC-INT-010` | `Cancel`, `Disabled`/`Readonly`, `Skeleton` | ✅ | `"Clear phone"` очистил поле до `+1-`; `Blocked Trigger Count: 0`; `Skeleton` переключился (`.d1-skeleton` count=`2`). | - |
| `TC-INT-011` | Paste → `Backspace × 2` → ввод `99` → select-all → `×` → ввод | ✅ | Paste `+49 30 12345678` → `+49-301-234-5678` → `Backspace × 2` → `+49-30-123-456` → `99` → `+49-301-234-5699` → select-all `79001234567` → `+7-900-123-45-67` → `×` → `+7-` (`Value:`) → `9001234567` → `+7-900-123-45-67`. | - |
| `TC-INT-012` | CDP IME-композиция | ✅ | `imeSetComposition('202')` → `+1-202` (`caret: 6`) → `insertText('2025550147')` → `+1-202-555-0147` (`Value: +1-202-555-0147`). | - |
| `TC-INT-013` | Autofill `appendedPlus` | ✅ | `insertReplacementText` с `"+1-829-+7 900 123 45 67"` → `+7-900-123-45-67` (переключение на `RU` без дублирования префикса). | - |
| `TC-INT-014` | `countryBlock: true` (`Locked to Germany (DE)`) | ✅ | Отображается цветной readonly-флаг Германии (`d1-button--readonly`, `opacity: 1`, `filter: none`, `hasTrailingArrow: false`, клик не открывает меню: `windowsOpen: 0`, `ariaExpanded: "false"`, `flagMaskOverlap: false`, `--d1-field-sys-left: 59px`); ввод `3012345678` → `+49-301-234-5678`, очистка `×` → `+49-`. | ![Country Block Flag](./screenshots/TC-INT-014-chromium-country-block-flag.png) |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустое/пробел/`0`/Unicode/XSS/`240px` | ✅ | `Empty`/`Whitespace`/`Zero` → `+1-`; Unicode `"Unicode / Việt / Emoji 🚀"` рендерится чисто; `<img src=x onerror=alert(1)>` экранирован (`xssImgCount: 0`); узкий контейнер `240px`. | - |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024` | ✅ | `docScrollWidth: 768`, `mainWidth: 736`, `firstInputWidth: 258.5`, `overflowsDoc: false`, `overflowsInput: false`. | - |
| `TC-RSP-002` | Mobile `375×812` | ✅ | `docScrollWidth: 375`, `mainWidth: 351`, `firstInputWidth: 253.5`, `overflowsDoc: false`, `overflowsInput: false`. | ![TC-RSP-002](./screenshots/TC-RSP-002-chromium-375x812.png) |
| `TC-RSP-003` | Narrow mobile `320×568` | ✅ | `docScrollWidth: 320`, `mainWidth: 296`, `firstInputWidth: 253.5`, `overflowsDoc: false`, `overflowsInput: false`. | ![TC-RSP-003](./screenshots/TC-RSP-003-chromium-320x568.png) |
| `TC-RSP-004` | Wide `1920×1080` и laptop `1024×768` | ✅ | `1920×1080`: `docScrollWidth: 1920`, `overflowsDoc: false`; `1024×768`: `docScrollWidth: 1024`, `overflowsDoc: false`. | - |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | ARIA, атрибуты и target sizes | ✅ | `<input id="demo-phone-a11y">`: `aria-label="Accessible telephone input"`, `aria-describedby="demo-phone-helper-id"`, `autocomplete="tel"`, `inputmode="tel"`, `tabindex="0"`, `128.84×24px` (`>= 24×24px` WCAG 2.2 AA 2.5.8; внутри `48px`-контейнера `.d1-field__body`). Кнопка кода: `aria-haspopup="listbox"`, `aria-expanded="false"`, `aria-label="Country dial code selector"`, `56.06×32px`. `Escape` подтверждён в `TC-INT-002`. | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть (базовый прогон) | ✅ | `3327` запросов, `failedRequestsCount: 0`, `consoleErrorsCount: 0`, `consoleWarningsCount: 0`. | - |
| `TC-LOG-002` | Консоль и сеть (расширенный прогон) | ✅ | `1664` запросов, `failedRequestsCount: 0`, `consoleErrorsCount: 0`, `consoleWarningsCount: 0`. | - |

---

## 3. Engineering and UX Audit

- **Подтверждено в регрессе 2026-12-23:**
  - `Mask/style.scss`: `inline-grid` + `grid-area: 1 / 1` + `!important` скрытие нативного `<input>` с видимой `caret-color` — `96/96` масок с `diffLeft=0`/`diffRight=0` в Light, Dark, LTR и RTL; отсутствие фона/рамки/тени при hover+focus.
  - `Button` `~labelDir` (`'ltr' | 'rtl'`) + `InputPhoneDialCode.ts` (`labelDir: 'ltr'` при `labelType === 'code'`): `+84` и `+7` читаются корректно с правильными отступами от флага.
  - `ResizeObserverInstance.ts` + `FieldSize.ts`: при первичной загрузке без resize — `96/96` масок без наложений в LTR и RTL; в ходе регресса исправлены `disconnect()` (`targets = new WeakMap()`) и `appliedElement` в `FieldSize.ts`.
  - `InputPhone/style.scss`: в RTL plain `<input dir="ltr">` (`Disabled`/`Readonly`) имеет `text-align: right` и симметрично перевёрнутые `padding-inline-start/end`.
- **Оставшиеся наблюдения вне текущего объёма правок:**
  - В `DemoBox` у `Outlined`/`isValue`/`Custom Width`/`Block Width` верхняя рамка карточки примыкает вплотную к вынесенному floating-label (косметический отступ обёртки демо).
  - В `DemoInputPhonePage.vue` поля `Align Left`/`Align Center`/`Align Right` имеют фиксированную ширину `264px` (без `block`); при `460px` выравнивание подтверждено во всех 3 режимах LTR и RTL.
  - Нативный `<form reset>` не сбрасывает `FieldChangeInclude` (`change`), поэтому после `Reset Form` сразу показывается `"Phone is required"`.
  - `Exposed Target` без `validation-code` использует нативный браузерный текст (`"Заполните это поле."` в RU-локали браузера).
- **Ограничения среды:** Nitro SSR loopback `:3000` возвращает `EPERM` (проверка в браузере шла в CSR-режиме Vite, `dist/` не пересобирался); `xcrun simctl` недоступен; Firefox/WebKit не прогонялись.

---

## 4. Active Failure and Regression Log

Активных сбоев нет.

### Resolved History (2026-12-23)

- **[RESOLVED] `FAIL-005` (`TC-VIS-001`, `P1`):** `Mask.ts:372-380`, `Mask/style.scss:47-50` — `placeholder` сохраняется в DOM (`"Enter phone number"`) и скрыт визуально (`::placeholder` `rgba(0,0,0,0)`); `Field/style.scss:462` — `Filled` `sys.title.shift` `1.625` (без перекрытия: `leafBottom: 2202.5`, `maskTop: 2202.5`); `DemoInputPhonePage.vue:484-497` — `Block Width` `1246px`.

- **[RESOLVED] `FAIL-001` (`TC-INT-006` / `TC-LOG-001`, `P1`):** `FieldEventInclude.ts`, `InputPhoneCountry.ts`, `InputPhonePaste.ts` — проброс `event`; подтверждено `0` ошибок консоли.
- **[RESOLVED] `FAIL-002` (`TC-INT-008`, `P1`):** `InputPhoneValue.ts`, `InputPhoneData.ts` — `isFull=false` после `clear()`.
- **[RESOLVED] `FAIL-003` (`TC-VIS-003`, `P1`):** `Mask/style.scss`, `Button` `~labelDir`, `InputPhoneDialCode.ts`, `InputPhone/style.scss`, `FieldSize.ts` + `ResizeObserverInstance.ts` — `96/96` масок `diffLeft=0, diffRight=0`, `0` наложений без resize, каретка `+1-202-5|__-____` субпиксельно точна, `+84`/`+7` с корректными отступами.
- **[RESOLVED] `FAIL-004` (`TC-INT-002`, `P1`):** `WindowEsc.ts` — `Escape` закрывает меню стран (в т.ч. при фокусе в поиске).
- **[RESOLVED] `FAIL-006` (`TC-INT-007`, `P2`):** `InputPhoneValidation.ts` — `pattern` проверяет `cleanValue`.
- **[RESOLVED] `FAIL-007` (`TC-INT-009`, `P2`):** `InputPhoneValue.ts`, `InputPhoneMask.ts`, `DemoInputPhonePage.vue` — `Reset Form` восстанавливает `+1-` и показывает `"Phone is required"`.
- **[RESOLVED] `REGR-P2-001` (2026-12-23):** `ResizeObserverInstance.ts` (`disconnect()` сбрасывает `targets = new WeakMap()`, методы отсортированы) и `FieldSize.ts` (`appliedElement` + сброс кэша в `onUnmounted()`).
