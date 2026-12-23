# Test Report: `D1Button` (`Button`)

## 1. Executive Summary

- **Компонент:** `D1Button` (`packages/d1/src/components/Ui/Button`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/Button`)
- **URL стенда:** `http://localhost:3002/component-button` (`packages/demo/src/pages/components/DemoButtonPage.vue`, CSR Vite)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Связанное код-ревью:** [code_review_Button.md](../code_review_Button.md) *(статус: **`98/100 A, Fast Track`** — `FAIL-003` и `d1-button--loading` закрыты)*
- **Дата прогона:** `2026-12-23` (`UTC+7`, регрессия на реально пересобранных `@dxtmisha/constructor` и `@dxtmisha/d1` без CSR-патчей и алиасов)
- **Окружение:** Puppeteer headless `Chrome/160.0.8195.19` (Blink), macOS, `deviceScaleFactor: 1`, Light/Dark (`html.d1-dark`), LTR/RTL (`lang="en" dir="ltr"`, `dir-rtl`, `lang="en" dir="rtl"`, `lang="ar" dir="rtl"`), `1440×900` / `768×1024` / `375×812` / `320×568`.
- **Ограничения среды:** `xcrun simctl` недоступен — **iOS Simulator** не проверялся. **Firefox/WebKit** не запускались.
- **Сводка (`18` сценариев: `13` базовых + `5` `TC-REG`):**
  - ✅ Passed: **17** (`TC-VIS-001..003`, `TC-INT-001..005`, `TC-BND-001`, `TC-RSP-001..003`, `TC-A11Y-001`, `TC-LOG-001`, `TC-REG-001`, `TC-REG-002`, `TC-REG-004`, `TC-REG-005`)
  - ⚠️ Warning / Partial: **1** (`TC-REG-003` — контраст Light ≥ `4.84:1`, Dark ≥ `6.03:1`, `:focus-visible` `4px solid rgba(30, 64, 175, 0.72)`, но при `prefers-reduced-motion: reduce` `transitionDuration` остаётся `0.15s`)
  - ❌ Failed: **0**

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | `15` секций, `138` кнопок. `Sizes`: `32`/`40`/`48`/`56`/`64px`; `Align`: `flow-start`/`center`/`flow-end`; все 4 стиля, 24 палитры, иконки и `labelDir`-примеры (`text size="sm"`) чистые. *(Заметка: `Icon Hide` штатно резервирует место через `opacity: 0` в `Icon/style.scss`; `Skeleton` светлый на белом фоне.)* | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900-light.png) ![States](./screenshots/TC-VIS-001-chromium-states.png) |
| `TC-VIS-002` | Dark (`html.d1-dark`, `1440×900`) | ✅ | Контраст всех стилей, 24 палитр и иконок читаемый. | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-1440x900-dark.png) |
| `TC-VIS-003` | RTL (`html[lang="en"][dir="rtl"]`, `1440×900`) | ✅ | Зеркалирование `iconDir`, `trailingDirOnly`, `Both Icons` и `overflowsDoc: false` работают. Все 5 `labelDir` кнопок (`text size="sm"`, `docLang: "en"`, `docDir: "rtl"`) дают точный swap отступов: `+84` `icon` (`ltr`) → `paddingLeft: 10.24px`, `paddingRight: 16px`; `+84` `icon-trailing` (`ltr`) → `paddingLeft: 16px`, `paddingRight: 10.24px`; `+84` оба (`ltr`) → `16px`/`16px`; `مرحبا` `icon` (`rtl`) → `paddingLeft: 10.24px`, `paddingRight: 16px`; `مرحبا` `icon-trailing` (`rtl`) → `paddingLeft: 16px`, `paddingRight: 10.24px`. *(Регрессия `InputPhone`: `96/96` масок, `0` наложений, `countryReadonly`/`singleCountry` RTL `8.192px`/`12.8px`.)* | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-1440x900-rtl.png) ![Icons RTL](./screenshots/TC-VIS-003-chromium-icons-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | `Interactive State Toggles` | ✅ | `Skeleton` снимает `d1-skeleton__background`, `Disabled` выставляет `disabled: true`, `Loading` выставляет `aria-disabled="true"`, `Selected` добавляет `d1-button--selected`. | - |
| `TC-INT-002` | `Blocked & Guarded Actions` | ✅ | Все 3 блокируют клики (`Blocked Click Count: 0`). `Blocked Disabled`: `disabled: true`; `Blocked Readonly`: `disabled: false`, **`ariaDisabled: "true"`**; `Blocked Loading`: `disabled: false`, `ariaDisabled: "true"`. | - |
| `TC-INT-003` | `Tags, Links & Form Integration` | ✅ | `Submit Form` / `Reset Form` (`Form submitted` / `Form reset`), `href`/`rel="noopener noreferrer"`/`target="_blank"`, `Router Link` и `Span Role Button` (`role="button"`, `tabindex="0"`) работают. `Span Disabled`: `tag="SPAN"`, `role="button"`, `tabindex="0"`, `ariaDisabled: "true"`, **`disabledAttr: false`**. `Link Disabled`: `tag="A"`, `href="https://example.com"`, `rel="noopener noreferrer"`, `target="_blank"`, `role: null`, **`tabindex: "-1"`**, **`ariaDisabled: "true"`**, **`disabledAttr: false`**. | - |
| `TC-INT-004` | `Events & Expose Methods` | ✅ | `clickLite`: `{"type":"click","value":"primary-action","detail":{"action":"submit","step":1}}`; после переключения `getValue(): "secondary-action", getDetail(): {"action":"secondary-action","step":2}`. | - |
| `TC-INT-005` | `Lifecycle & Conditional Mount` | ✅ | `unmounted: 1` (осталась кнопка `Toggle Mount`), `remounted: 2`. | - |

### BND — Границы и безопасность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | `""`, `"   "`, `0`, `-42`, `3.14`, Unicode, XSS, `180px` | ✅ | `0`/`-42`/`3.14`, `Tiếng Việt / Кириллица / 🚀 & <>` чистые; XSS экранирован (`xssImgCount: 0`); `narrow` `180px` → кнопка `146px` с `text-overflow: ellipsis` (`AAAAAAAA...`). | ![TC-BND-001](./screenshots/TC-BND-001-chromium-boundaries.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024` | ✅ | `docScrollWidth: 768`, `overflowsDoc: false`. | - |
| `TC-RSP-002` | Mobile `375×812` | ✅ | `docScrollWidth: 375`, `overflowsDoc: false`. | ![TC-RSP-002](./screenshots/TC-RSP-002-chromium-375x812.png) |
| `TC-RSP-003` | Narrow mobile `320×568` | ✅ | `docScrollWidth: 320`, `overflowsDoc: false`. | - |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-label`, `label-id`, focus, target size, `rel` | ✅ | `Settings` (`48×48px`, `aria-label="Settings"`), `demo-button-custom-label` существует, `spanFocus: true`, `smallTargetsCount: 0`, `relUnsafeCount: 0`, корректные `aria-disabled`/`tabindex` на `a[disabled]`, `span[disabled]` и `<button readonly>`. | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | `1354` запросов (`packages/d1/dist` без патчей), `failedRequestsCount: 0`, `consoleErrorsCount: 0`, `consoleWarningsCount: 0`. | - |

### REG — Углублённая регрессия (`Button` + потребители)

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-REG-001` | `d1-button--loading`, таймлайн спиннера, `cursor` и клавиатура `Blocked` | ✅ | После фикса `Button.ts:199-214`: `Dynamic Target` получает `hasLoadingClass: true` и `cursor: "default"` с `+50ms`, `progressVisibleClass: true` и `labelOpacity: 0.222` → `0`. `Blocked Loading`: `d1-button--loading`, `cursor: "default"`, `ariaDisabled: "true"`. `Blocked Disabled`/`Readonly`/`Loading` на `Enter`/`Space` → `Blocked Click Count: 0`. | - |
| `TC-REG-002` | `Link Disabled` / `Readonly` / `Loading` & `Span Disabled` (клик, `href`, `defaultPrevented`) | ✅ | `Link Disabled`: `href: null`, `tabindex: "-1"`, `ariaDisabled: "true"`, `disabledAttr: false`, `cursor: "default"`, `defaultPreventedByComponent: true`. `Link Readonly`: `href: null`, `ariaDisabled: "true"`, `disabledAttr: false`, `cursor: "default"`, `defaultPreventedByComponent: true`. `Link Loading`: `href: null`, `ariaDisabled: "true"`, `disabledAttr: false`, `hasLoadingClass: true`, `cursor: "default"`, `defaultPreventedByComponent: true`. `Span Disabled`: `role="button"`, `tabindex="0"`, `ariaDisabled: "true"`, `disabledAttr: false`, `cursor: "default"`. | - |
| `TC-REG-003` | WCAG 2.2 AA Light (контраст, `:focus-visible`, `prefers-reduced-motion`) | ⚠️ | Контраст Light: `Primary` **`6.09:1`**, `Secondary` **`4.84:1`**, `Outline` **`5.30:1`**, `Text` **`5.30:1`** (все ≥ `4.5:1`). `:focus-visible` **`4px solid rgba(30, 64, 175, 0.72)`** (чёткий видимый фокус). При `prefers-reduced-motion: reduce` `transitionDuration: "0.15s"`. | - |
| `TC-REG-004` | `labelDir` в 4 режимах направления и языка | ✅ | `lang="en" dir="ltr"`: `+84` `16`/`10.24`, `10.24`/`16`, `16`/`16`; `مرحبا` `16`/`10.24`, `10.24`/`16`. `lang="en" dir="rtl"` и `lang="ar" dir="rtl"`: все 5 идентично (`+84` `10.24`/`16`, `16`/`10.24`, `16`/`16`; `مرحبا` `10.24`/`16`, `16`/`10.24`). `.dir-rtl` (вместе с `dir="ltr"` в стенде) корректно сработал для `labelDir="ltr"`. | - |
| `TC-REG-005` | WCAG 2.2 AA Dark контраст + потребители (`InputPhoneDialCode`, `InputPhone`) | ✅ | Контраст Dark: `Primary` **`11.01:1`**, `Secondary` **`6.03:1`**, `Outline` **`7.15:1`**, `Text` **`7.15:1`**. `InputPhoneDialCode`: `15/15` ✅ (`focusReturned: true`, `readonlyBtn` RTL `8.192px`/`12.8px`, `1353` reqs, `0` errors). `InputPhone`: `96/96` масок, `0` наложений, `2705` reqs, `0` errors. | - |

---

## 3. Engineering and UX Audit

- **Сильные стороны:** стабильная вёрстка всех 4 стилей, 5 размеров (`32–64px`), 24 палитр в Light и Dark, контраст текста ≥ `4.84:1` (Light) и ≥ `6.03:1` (Dark), точный swap отступов `labelDir` во всех режимах `lang`/`dir`, класс `d1-button--loading` и `cursor: default` при загрузке, корректная блокировка `Enter`/`Space` на `Blocked`-кнопках, чистая регрессия `InputPhoneDialCode` (`15/15`) и `InputPhone` (`96/96`).
- **Ограничения среды:** `xcrun simctl` недоступен; Firefox/WebKit не прогонялись.

---

## 4. Active Failure and Regression Log

Активных сбоев нет.

- **[RESOLVED] [FAIL-003] `TC-REG-002` (`P1`, открыт и закрыт 2026-12-23):** в `Button.ts:222-227` `event.href` добавляется только при `this.i('enabled').isEnabled`; в `EventClickInclude.ts:154-224` блокируется навигация `href`/`to` при `!options && !this.isEnabled() && getTargetType !== 'icon-trailing'` (и `Enter` в `onKeydown`). Подтверждено в Vitest (`55/55`, `362/362`) и Chromium (`Link Disabled`, `Link Readonly`, `Link Loading` — у всех `href: null`, `ariaDisabled: "true"`, `disabledAttr: false`, `defaultPreventedByComponent: true`).
- **[RESOLVED] `TC-REG-001` (`P2`, открыт и закрыт 2026-12-23):** добавлен `[this.naming.getStatusClass('loading')]: loading` в `Button.ts:199-214` (по аналогии с `TabItem.ts:191`) → `hasLoadingClass: true`, `cursor: "default"`.
- **[RESOLVED] [FAIL-001] `TC-VIS-003` (`P1`, открыт и закрыт 2026-12-23):** `:dir(rtl)`/`:dir(ltr)` в `Button/style.scss:115-118` заменены на `[dir="rtl"]`/`.dir-rtl` и `[dir="ltr"]`/`.dir-ltr`; подтверждено на `lang="en" dir="rtl"`, `lang="ar" dir="rtl"`, `lang="en" dir="ltr"` и в регрессиях `InputPhoneDialCode` / `InputPhone`. *(Требуется пересборка `packages/d1`, когда разработчик запросит сборку.)*
- **[RESOLVED] [FAIL-002] `TC-INT-003` (`P1`, открыт и закрыт 2026-12-23):** в `Button.ts:153-191` атрибут `disabled` ограничен `this.tag === 'button'`; для `<a>` при `!enabled.isEnabled` выставляется `aria-disabled="true"` (и `tabindex="-1"` при `disabled`); для `<button readonly>` выставляется `aria-disabled="true"`.
