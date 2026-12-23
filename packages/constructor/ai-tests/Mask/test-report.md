# Отчёт о визуальном и функциональном тестировании: `Mask` (`D1Mask`)

## 1. Executive Summary

- **Целевой компонент:** `D1Mask` (`packages/d1/src/components/Ui/Mask/D1Mask.vue`) → `MaskDesign` / `Mask` (`packages/constructor/src/constructors/Mask/`)
- **URL стенда:** `http://localhost:3002/component-mask` (`packages/demo/src/pages/components/DemoMaskPage.vue`, CSR Vite с runtime-патчем новых правил `Mask/style.scss` поверх `styleToken.css` до пересборки `dist/`)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Связанное код-ревью:** [code_review_Mask.md](../code_review_Mask.md) *(статус: **`88/100 B, Frozen`** — `FAIL-001` и `FAIL-002` закрыты; открыт выбор варианта для `defaultValue` + `pattern` в `Rubber mask`)*
- **Дата полного регресса:** `2026-12-23` (`UTC+7`)
- **Окружение:** Puppeteer headless `Chrome/160.0.8195.19` (Blink), macOS, `deviceScaleFactor: 1`, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), `1440×900` / `768×1024` / `375×812` / `320×568`, реальные `keyboard.type` / `setSelectionRange` / `Backspace` / `Delete` / CDP IME.
- **Ограничения среды:** `xcrun simctl` недоступен — **iOS Simulator** не проверялся. **Firefox/WebKit** не запускались. `npm run build` / `npm run library` не запускались (`dist/` не пересобирался).
- **Сводка (`14` сценариев):**
  - ✅ Passed: **13** (`TC-VIS-001..002`, `TC-INT-001..007`, `TC-BND-001`, `TC-RSP-001`, `TC-A11Y-001`, `TC-LOG-001`)
  - ⚠️ Warning / Partial: **1** (`TC-VIS-003` — только `type="text"` телефонная маска без явного `dir="ltr"` в RTL)
  - ❌ Failed: **0**

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | `63` маски, `issuesCount: 0` (все `diffLeft=0`, `diffRight=0`). `Visible`/`Hidden`/`Partly` (`86.39×24px`), `align`, `LTR mask` (`12__`), `RTL mask` (`__12` — цифры `12` не перевёрнуты!), скрытие нативного `<input>` при фокусе (`bg/color: rgba(0,0,0,0)`, `caretColor: rgb(2,6,23)`). | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900-light.png) |
| `TC-VIS-002` | Dark (`html.d1-dark`, `1440×900`) | ✅ | Контраст значений, плейсхолдеров и кнопок читаемый. | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-1440x900-dark.png) |
| `TC-VIS-003` | RTL (`html[dir="rtl"]`, `1440×900`) | ⚠️ | `issuesCount: 0`, `charDisplay: "block"`. Дата **`02/12/2005`** (`right`), `datetime` **`mm/dd/yyyy, hh:mm` / `mm/dd/yyyy, hh:mm:ss`**, число **`123,456.0`**, валюта **`€123,456.70`**, `LTR mask` **`12__`**, `RTL mask` / `align` **`__12`**. Заметка (`P3`): `Phone mask with value` (`type="text"` без `dir="ltr"`) в RTL следует нативному Unicode Bidi (`123-45-67 )900( 7+`) — для телефонных масок вне `InputPhone` нужно явно передавать `dir="ltr"`. | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-1440x900-rtl.png) |

### INT — Функциональное поведение и цепочки состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Телефон, `Delete`, префикс, `groupSave` | ✅ | `9991234567` → `+7 (999) 123-45-67`; `Delete` перед `-` → `+7 (999) 123-56-7`; `Delete` на `0` → `+7 (` цел; `groupSaveOn` → `1_3-456` (`1~3-456`); `groupSaveOff` → `134-56`. | — |
| `TC-INT-002` | `number-format`, `currency`, `-`, частичное выделение | ✅ | `0.0` (`hasValueClass: false`); `-.23` → `-0.23`; `.56` → `0.56`; `[0, 2]` + `Backspace` на `-5.23` → `0.23`; `[0, 2]` + `7` → `7.23`; `USD` → `$123,456.70` (`--end`); `Hide Currency` → снимает `--end` *(заметка `P3`: `inputValue: "123,456.7"` vs `overlayText: "123,456.70"`)*. `Negative`: `42.` ↔ `-42.`. | ![TC-INT-002](./screenshots/TC-INT-002-chromium-number-negative.png) |
| `TC-INT-003` | Смена `language` на пустом `number-format` | ✅ | `en-US` → `0.00` (`hasValueClass: false`), `ru-RU` → `0,00` (`hasValueClass: false`), ввод `5` → `5,00` (`5.0`), `-,45` → `-0,45`, `-` + `en-US` → `-0.00` (`hasValueClass: false`). | — |
| `TC-INT-004` | Динамическая смена маски и multi-pattern | ✅ | `12-34-56` ↔ `123-456` (`dynamicMask: 123456`). Multi-pattern `123456` + `78` → `1234-5678`. | — |
| `TC-INT-005` | `date` и `time`: календарная валидация и локаль | ✅ | `ru-RU` → `12.02.2005` (`2005-02-12`); `02302023` → `errorCount: 2` (`dateValue:` пусто); `02292024` → `errorCount: 0` (`2024-02-29`). | — |
| `TC-INT-006` | `rubber`, `match`, `pattern`, `check`, `fullOnly` | ✅ | `rubber`: `123-45` *(при вводе 1 цифры `877-8` цифра `8` красная из-за `defaultValue: '0'` + `pattern: '[0-9]{2}'` — см. `code_review_Mask.md`)*; `hex`: `A1`; `letters`: `ab`; `Global check`: `1299` (`errorCount: 4`) → `1234` (`0`); `Function check`: `Invalid` → `Valid`; `fullOnly`: `12` (`Value:`) → `1234` (`Value: 1234`). | ![TC-INT-006](./screenshots/TC-INT-006-chromium-global-check-error.png) |
| `TC-INT-007` | `disabled`/`readonly`, `Form`, `Exposed API`, `Events`, `Lifecycle`, CDP IME | ✅ | `disabled: true`, `readonly: true` (`654-321`), `Reset Form` → `___-___`, `clear()` → `000-`, `toFocus()` → `focused=true`, `Unmount`/`Mount` → `0`/`456-789`, CDP IME → `"1234-"`. | ![TC-INT-007](./screenshots/TC-INT-007-chromium-exposed-events.png) |

### BND — Границы, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые значения, Unicode/emoji, XSS, `240px` | ✅ | `""`/`"   "`/`undefined` → `____`; Unicode без `\uFFFD`, `Backspace` чисто удаляет `✨`, **`unicodeSpellcheck: "false"` — красное подчёркивание под `Привет` исчезло**; XSS экранирован (`imgCount: 0`); `overflow`: `240px` / `219.73px`. | ![TC-BND-001](./screenshots/TC-BND-001-chromium-boundaries.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | `768×1024`, `375×812`, `320×568` | ✅ | `768px` / `375px` / `320px`: везде `overflowsDoc: false`. | ![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-hidden`, `aria-label`, `aria-describedby`, `id` | ✅ | `63/63` `.d1-mask__character` имеют `aria-hidden="true"`, `aria-describedby="demo-mask-a11y-hint"`, `inputmode="numeric"`, `0` дубликатов `id`, `73.8×24px`. | — |

### LOG — Консоль, сеть и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Ошибки консоли и сети | ✅ | `Mask`: `1664` запросов, `0` failed, `0` errors, `0` warnings. Регресс `InputPhone`: `96/96` масок `diffLeft=0`/`diffRight=0`, `3327` + `1664` запросов, `0` failed, `0` errors, `0` warnings. | — |

## 3. Engineering and UX Audit

- Полный регресс всех 28 `.ts/.tsx` файлов и `style.scss` прошёл чисто; `Mask.ts` (`d1-mask--ltr`, `spellcheck: false`), `MaskMatch.ts` (`toRegExp` + hoisted matchers) и `Mask/style.scss` (`display: block` + `&--ltr`) подтверждены в Vitest (`130/130`, `1037/1037`) и Chromium (`Mask` + `InputPhone` + deep `InputPhone`).
- Открытое продуктовое решение: `defaultValue: '0'` + `pattern: '[0-9]{2}'` в `Rubber mask` (`877-8_` красная `8` при `rubberValue: 877-80`).

## 4. Active Failure and Regression Log

Критических сбоев нет.

- **[FAIL-001] `TC-VIS-003` / `TC-VIS-001` (`P1`, закрыт 2026-12-23):** исправлено в `Mask.ts` (`d1-mask--ltr`) и `Mask/style.scss` (`display: block` + `&--ltr` + синхронный `text-align`). Подтверждено в Chromium и Vitest.
- **[FAIL-002] `TC-BND-001` (`P2`, закрыт 2026-12-23):** исправлено добавлением `spellcheck: false` в `Mask.ts:376-380`. Подтверждено в Chromium (`unicodeSpellcheck: "false"`, красное подчёркивание отсутствует).
