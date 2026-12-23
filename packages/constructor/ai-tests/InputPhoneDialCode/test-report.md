# Test Report: `D1InputPhoneDialCode` (`InputPhoneDialCode`)

## 1. Executive Summary

- **Компонент:** `D1InputPhoneDialCode` (`packages/d1/src/components/Ui/InputPhoneDialCode`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/InputPhoneDialCode`)
- **URL стенда:** `http://localhost:3002/component-input-phone-dial-code` (`packages/demo/src/pages/components/DemoInputPhoneDialCodePage.vue`, **CSR-режим** Vite)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Связанное код-ревью:** [code_review_InputPhoneDialCode.md](../code_review_InputPhoneDialCode.md) *(статус: **98/100 A, Fast Track** — все пункты 1–5 исправлены)*
- **Дата повторного прогона:** 2026-12-23 (UTC+7)
- **Окружение:** Puppeteer headless `Chrome/160.0.8195.19` (Blink), macOS, `deviceScaleFactor: 1`, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), `1440×900` / `768×1024` / `375×812` / `320×568`.
- **Ограничения среды:** `xcrun simctl` недоступен — проверка в iOS Simulator не выполнялась. Автоматизированный прогон выполнен только в Chromium (Firefox/WebKit не запускались). `packages/d1/dist` не пересобирался (`npm run build` / `npm run library` не запускались) — стенд CSR использует алиас на `packages/constructor/src` и runtime-патч `selected` (с `default: void 0`) на `D1InputPhoneDialCode.vue.js`.
- **Сводка (`15` сценариев):**
  - ✅ Passed: **15** (`TC-VIS-001..003`, `TC-INT-001..007`, `TC-BND-001`, `TC-RSP-001..003`, `TC-A11Y-001`, `TC-LOG-001`)
  - ⚠️ Warning / Partial: **0**
  - ❌ Failed: **0**

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | `12` секций, `45` кнопок, **`brokenIcons: 0`** (ранее `3`), **`duplicateClassButtons: 0`**. Все варианты `icon-arrow-down` отработали (`+1`, `+84`, `+49`, `+44`, `+81` без стрелки). `selectedDirect` отображает **🇬🇧 +44**. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) |
| `TC-VIS-002` | Dark (`html.d1-dark`, `1440×900`) | ✅ | Контраст флагов, кодов, названий стран и кнопок читаемый; `selectedDirect: JP` отображает **🇯🇵 +81**. | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-1440x900-dark.png) |
| `TC-VIS-003` | RTL (`html[dir="rtl"]`, `1440×900`) | ✅ | Коды `+1`/`+84`/`+49`/`+44`/`+81` читаются слева направо (`direction: ltr`, `unicodeBidi: isolate`). Readonly `+84`: `paddingLeft: 8.192px`, `paddingRight: 12.8px`. | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-1440x900-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | `v-model:model-selected`, `v-model:selected`, `:value` | ✅ | `v-model:model-selected` работает (`Select US` → `US`, `Select FR` → `FR`, `Clear` → `US`). **`v-model:selected` подтверждён в регрессе:** `directBefore: "+44"` (`GB`) → после клика `"Direct JP"` → `directAfterJP: "+81"` (`JP`). | - |
| `TC-INT-002` | `label-type` (`none` / `code` / `name`) | ✅ | Переключения на `VN`: `null` (`none`), `"Vietnam"` (`name`), `"+84"` (`code`). | - |
| `TC-INT-003` | Динамические `disabled`, `readonly`, `isSkeleton` | ✅ | `before`: `hasArrow: true`; `disabled`: `disabled: true, hasArrow: false`; `readonly`: `readonly: true, hasArrow: false`; `skeletonActive: 1`. | - |
| `TC-INT-004` | Blocked & Guarded Actions | ✅ | `disabled`, `readonly`, `country-list="['RU']"` — все без стрелки, клик не открывает меню (`windowsOpen: 0`), `Blocked Trigger Count: 0`. Прямой `isBlocked()` гвард в `InputPhoneDialCodeEvent` также покрыт юнит-тестом (`3/3`). | - |
| `TC-INT-005` | `country-list` (`DO`, `RU`, `DO` single, `[]`) | ✅ | `['DO', 'VA', 'US', 'VN', 'DE']` и `['DO']` → `"+1-809"` (`readonly: false`, `hasArrow: true`); `['RU']` → `"+7"` (`readonly: true`, `hasArrow: false`); **`country-list="[]"` исправлен:** `"+1"`, `readonly: false`, `hasArrow: true`, флаг отображается, класс `d1-inputPhoneDialCode__button` не дублируется. | - |
| `TC-INT-006` | Search, `showSearch: false`, локализация | ✅ | Поиск `"Vie"` → `filteredCount: 1` (`Vietnam +84 / Việt Nam` с подсветкой). `showSearch: false` → `hasSearchWhenHidden: false`. Локализация: `ruLabel: "Вьетнам"`, `viLabel: "Việt Nam"`. | ![Search](./screenshots/TC-INT-006-chromium-menu-search.png) |
| `TC-INT-007` | События и выбор `DE` | ✅ | `deClicked: true`, `selectedEvents: DE`, `eventName: window`, `eventPayload: {"open":false}`, `windowOpen: false`, `ariaExpandedAfter: "false"`. | - |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | `""`, `"   "`, `"ZZ"`, `240px`, unmount/remount | ✅ | Все 3 граничных значения (`""`, `"   "`, `"ZZ"`) корректно делают fallback на `Geo.getCountry()` (`"+1keyboard_arrow_down"`, `hasIcon: true`, `width: 75.97px`); `BA` (`240px`) → `"Bosnia & Herzegovina"` (`199.31px`); unmount/remount → `0` / `1`. | - |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024` | ✅ | `docScrollWidth: 768`, `overflowsDoc: false`. | - |
| `TC-RSP-002` | Mobile `375×812` | ✅ | `docScrollWidth: 375`, `overflowsDoc: false`. На скриншоте `selectedDirect: JP` отображает **🇯🇵 +81**. | ![TC-RSP-002](./screenshots/TC-RSP-002-chromium-375x812.png) |
| `TC-RSP-003` | Narrow mobile `320×568` | ✅ | `docScrollWidth: 320`, `overflowsDoc: false`. | - |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | ARIA, target sizes, `Escape`, focus return | ✅ | `aria-label`, `aria-haspopup="listbox"`, `aria-expanded="false"`, размеры `75.97×32px` и `113.05×32px` (`>= 24×24px` WCAG 2.2 AA 2.5.8). `Escape` закрывает меню; при `disableFocusReturn: false` фокус возвращается на триггер (`focusReturned: true`). | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | `1664` запросов, `failedRequestsCount: 0`, `consoleErrorsCount: 0`, `consoleWarningsCount: 0`. | - |

---

## 3. Engineering and UX Audit

- Все 5 выявленных замечаний устранены на уровне первопричины (включая дополнительную находку при регрессии: Vue 3 приводил незаполненный `selected`/`modelSelected` с `Boolean` в составе `ListSelectedList` к `false`, что исправлено через `selected: undefined` в `defaultsInputPhoneDialCode`, фильтрацию `boolean` в `resolveSelected()` и `default: defaultsInputPhoneDialCode.*` в `RealInputPhoneDialCode`).
- В Chromium: `brokenIcons: 0`, `duplicateClassButtons: 0`, `0` ошибок/предупреждений консоли и сети (`1664` запросов), корректная работа LTR/RTL/Dark/Mobile (`320px`).
- **Ограничения среды:** `xcrun simctl` недоступен; Firefox/WebKit не прогонялись; CSR Vite-сервер `:3002`.

---

## 4. Active Failure and Regression Log

Активных сбоев нет.

- **[FAIL-001] `TC-INT-001` (`P1`, закрыт 2026-12-23):** исправлено добавлением `selected?: ListSelectedList` в `InputPhoneDialCode/props.ts` (`selected: undefined` в `defaultsInputPhoneDialCode`) и `resolveSelected()` в `InputPhoneDialCode.ts`. Подтверждено в Chromium (`"+44"` → `"+81"`) и Vitest.
- **[FAIL-002] `TC-INT-005` (`P1`, закрыт 2026-12-23):** исправлено изменением `length <= 1` → `length === 1` в `InputPhoneDialCodeStatus.ts` и нормализацией пустого `list: []` в `MenuCountryInclude.ts` / `MenuCountryList.ts`. Подтверждено в Chromium (`"+1"`, `readonly: false`, `hasArrow: true`) и Vitest.
