# Test Report: `D1InputCode` (`InputCode`)

## 1. Executive Summary

- **Компонент:** `D1InputCode` (`packages/d1/src/components/Ui/InputCode`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/InputCode`)
- **URL стенда:** `http://localhost:3001/component-input-code?cb=4` (`packages/demo/src/pages/components/DemoInputCodePage.vue`)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Дата прогона:** 2026-12-22 (UTC+7; 22:26+07:00, полный регресс после удаления `maxLength: 1` и смены `paddingX` на `{sys.spacing.x}`)
- **Окружение:** Chromium (встроенный browser subagent), macOS, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), `1440×900` / `768×1024` / `375×812` / `320×568`.
- **Сводка (`12` сценариев):**
  - ✅ Passed: **12** (`TC-VIS-001`, `TC-VIS-002`, `TC-VIS-003`, `TC-INT-001`, `TC-INT-002`, `TC-INT-003`, `TC-BND-001`, `TC-RSP-001..003`, `TC-A11Y-001`, `TC-LOG-001`)
  - ⚠️ Warning / Partial: **0**
  - ❌ Failed: **0** (`FAIL-001` и `TC-BND-001` исправлены и подтверждены полным регрессом `?cb=4`)

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | `sm=32px`, `md=48px`, `lg=64px`, `display=72px`, `ic-success`, `ic-loading`, `ic-loading-only` (спиннер без текста label), `Validation`/`Warning`/`Disabled`, `Hide`/`Alpha`/`Skeleton`, `Slots`. | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) ![TC-VIS-001-states](./screenshots/TC-VIS-001-states.png) |
| `TC-VIS-002` | Dark (`html.d1-dark`, `1440×900`) | ✅ | После добавления `color: inherit;` в `InputCodeItem/style.scss` (`cb=2`): `1 2 3 4` (`Verified Code`), `A 1` (`Alphanumeric Coupon Code`) и точки `•` (`Hidden PIN`) чёткие и светлые на тёмном фоне; рамки, спиннеры и скелетон контрастны. | ![TC-VIS-002-success](./screenshots/TC-VIS-002-dark-fixed-success.png) ![TC-VIS-002-hide](./screenshots/TC-VIS-002-dark-fixed-alpha-hide.png) |
| `TC-VIS-003` | RTL (`html[dir="rtl"]`, `1440×900`) | ✅ | `Back →` справа, порядок ячеек зеркален (`Symbol 1..4` справа налево на `ic-basic` и `ic-rtl`). | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Basic 4-digit typing, `Backspace`, arrows, `insertText` | ✅ | `maxlength=null` на всех `96` `<input>`; `Set 4291` → `Model Emits: 0` (эхо); ввод `1,2,3,4` → `1234` (`Emits: 8`); `'a'` отклонён; `Backspace ×2` → `123 → 12`; `ArrowLeft`×2 + `Backspace` из середины `1234` → `134 → 14`. `insertText("5678")` → `Value: 5678`; `insertText("1a2b3")` → `123`; `Clear` + `'7'` → `7`; `ArrowLeft`×3 + `insertText("9012")` → `9012` (`Emits: 21`). | ![TC-INT-001](./screenshots/TC-INT-001-typing.png) |
| `TC-INT-002` | Dynamic `length`, validation/disabled, hide, alphanumeric | ✅ | `length` `6→4→6` сохраняет `123456`; `Validation`/`Disabled` переключают классы и ARIA; `ic-hide`: `'1','2'`, `Backspace`, `insertText("3456")` отображаются точками `•`; `ic-alpha`: `a,1,b,7` и `insertText("Z9Y8")` → `Z9Y8`. | ![TC-INT-002](./screenshots/TC-INT-002-hide-alpha.png) |
| `TC-INT-003` | Expose API, `FormData`, lifecycle | ✅ | `Set 9876`, `Get Value`, `Focus` (`Symbol 4`), `Reset`; `FormData`: 4 ячейки без `name`, 1 hidden `form-otp="4821"`; `Unmount`/`Mount` `1→0→1`. | - |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Narrow `260px`, i18n, RTL, XSS | ✅ | i18n, RTL и XSS (`img=0`, `0` alert) чисты. **Полный регресс (`cb=4`):** с `paddingX: {sys.spacing.x}` (`4px`) в `260px` (`6` ячеек по `31×48`, группа `226px`) и placeholder `'0'`, и введённое значение `'084692'` отображаются чисто и по центру без горизонтального клиппинга и переполнения. | ![TC-BND-001](./screenshots/TC-BND-001-boundary.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024` | ✅ | `htmlW=768`, `bodyW=768`, `mainW=736`, `maxRight=752`, `overflowEstimatePx=0`. | - |
| `TC-RSP-002` | Mobile `375×812` | ✅ | `htmlW=375`, `bodyW=375`, `mainW=351`, `maxRight=363`, `overflowEstimatePx=0`. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Narrow mobile `320×568` | ✅ | `htmlW=320`, `bodyW=320`, `mainW=296`, `maxRight=308`, `overflowEstimatePx=0`. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `role="group"`, ARIA IDs, roving `tabindex` | ✅ | `role="group"`, `aria-labelledby`/`aria-describedby` совпадают с DOM ID (`ic-slot-only`, `ic-slot-combined`, `ic-validation`); на `ic-loading-only` `aria-labelledby=null`; roving `tabindex` `[null, "-1", "-1", "-1"]` → `[null, null, "-1", "-1"]`. | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Console and network health | ✅ | `50` запросов, `0` `>= 400`, `0` ошибок в HUD. | - |

---

## 3. Engineering and UX Audit

1. **Критический визуальный дефект Dark Mode (`FAIL-001`, WCAG 2.2 AA 1.4.3):** заполненные символы `InputCodeItem` внутри `InputCode` в `html.d1-dark` нечитаемы (чёрный цвет на тёмном фоне).
2. **Исправлено (`TC-BND-001`):** `paddingX` в [D1InputCodeItem/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputCodeItem/properties.json) уменьшен с `{sys.spacing.sm}` (`12px`) до `{sys.spacing.x}` (`4px`) и перегенерирован через `npm run ui -w @dxtmisha/d1 -- --name InputCodeItem`. В `260px` (`6` ячеек по `31px`) `'0'` больше не поджимается, Dark Mode (`1 2 3 4`) и размеры `sm`/`md`/`lg`/`display` без регрессий.

---

## 4. Active Failure and Regression Log

### [FAIL-001] `TC-VIS-002` — Чёрный текст в заполненных ячейках `D1InputCode` / `D1InputCodeItem` в Dark Mode — **RESOLVED (2026-12-22)**

- **Исправление:** добавлен `color: inherit;` в `&__input` и удалён мёртвый `&:after { content: "@"; }` в [InputCodeItem/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCodeItem/style.scss).
- **Повторная проверка (`cb=2`, `2026-12-22 22:08`):** ✅ PASS (`1 2 3 4`, `A 1`, `Hidden PIN` светлые и контрастные; `0` ошибок в сети и консоли).
