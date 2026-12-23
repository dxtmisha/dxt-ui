# Test Report: `D1CollageItem` (`CollageItem`)

## 1. Executive Summary

- **Компонент:** `D1CollageItem` (`packages/d1/src/components/Ui/CollageItem`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/CollageItem`)
- **URL стендов:**
  - `http://127.0.0.1:5175/component-collage-item` (`packages/demo/src/pages/components/DemoCollageItemPage.vue`)
  - `http://127.0.0.1:5175/component-collage` (`packages/demo/src/pages/components/DemoCollagePage.vue`, интеграция в `D1Collage`)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Связанное код-ревью:** [code_review_CollageItem.md](../code_review_CollageItem.md) *(статус: **`70/100 C, Frozen`** — применены 2 безопасных `P2`-фикса, 4 поведенческих `P1` ожидают подтверждения)*
- **Дата прогона:** `2026-12-23` (`UTC+7`, `+07:00`, **полная регрессия на свежей пересборке `@dxtmisha/constructor` и `@dxtmisha/d1`**)
- **Окружение и инструменты:**
  1. **Встроенный видимый браузер** (Chromium preview, открыт пользователю для наблюдения): все 11 проверок первичного прогона на `/component-collage-item` и `/component-collage`.
  2. **Puppeteer headless `Chrome/160.0.8195.19`** (Blink, macOS, `deviceScaleFactor: 1`): полный регрессионный прогон после пересборки `dist/`, свежие скриншоты в `./screenshots/`, `img.naturalWidth`, `getComputedStyle`, Dark/RTL, `prefers-reduced-motion`, `requestAnimationFrame`, реальный `Tab` + `Enter` / `Space`.
- **Ограничения среды:** `xcrun simctl` без загруженных симуляторов — **iOS Simulator** не проверялся. **Firefox / WebKit** не запускались.
- **Сводка (`14` сценариев):**
  - ✅ Passed: **12** (`TC-VIS-001`, `TC-VIS-002`, `TC-VIS-003`, `TC-VIS-004`, `TC-INT-001`, `TC-INT-002`, `TC-INT-003`, `TC-INT-004`, `TC-INT-005`, `TC-BND-001`, `TC-A11Y-001`, `TC-LOG-001`)
  - ⚠️ Warning / Partial: **2** (`TC-RSP-001`, `TC-RSP-002` — 3-колоночная сетка демо-стенда `DemoCollageItemPage.vue` на мобильных)
  - ❌ Failed: **0**

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Bento spans, bar positions, display modes, states & slots (Light / LTR, `1440×900`) | ✅ | Все 6 spans (`1×1` `256×160` .. `3×2` `792×332` / `1280×332`), `static`/`top`/`bottom` бары, `auto`/`contain`/`cover`/`image object`/`coordinator` (`166.67%` scale)/`offset` (`25% -10%`), `selected`/`focus`/`compact` (`80%` = `176px`)/`iconCheck: null` (0 иконок), `#barTrailing` (`HD`) и `#barBody` рендерятся чисто. (Мелкое замечание по демо-SVG: центрированный текст `Rose 600x400` на `banner` частично за баром.) | ![Spans](./screenshots/TC-VIS-001-chromium-spans.png) ![Display](./screenshots/TC-VIS-001-chromium-display.png) ![States](./screenshots/TC-VIS-001-chromium-states.png) ![Slots](./screenshots/TC-VIS-001-chromium-slots.png) |
| `TC-VIS-002` | Dark mode (`html.d1-dark`, `1440×900`) | ✅ | На пересобранном `dist/`: `~selected` использует фиксированный тёмный scrim `--d1-ref-palette-slate-950` — белые иконки (`✓`, `☆`, `verified`) и подписи имеют высокий контраст на всех карточках (включая `Warm 600x400`). | ![Dark Full](./screenshots/TC-VIS-002-chromium-1440x900-dark.png) ![Dark States](./screenshots/TC-VIS-002-chromium-states-dark.png) |
| `TC-VIS-003` | RTL (`html[dir="rtl"]`, `1440×900`) | ✅ | `.d1-collageItem__icon` зеркалируется через `inset-inline-end: 8px` (LTR `left: 214px / right: 8px` → RTL `left: 8px / right: 214px`); текст выравнивается справа, `overflow: false`. | ![RTL States](./screenshots/TC-VIS-003-chromium-states-rtl.png) |
| `TC-VIS-004` | `D1CollageItem` внутри `D1Collage` (`woven`, `masonryHorizontal`, `masonryVertical`) | ✅ | `woven` применяет `d1-collageItem--compact` (`344.88px` vs `275.91px` = `80%`); `masonryHorizontal`/`masonryVertical` корректно читают `data-width`/`data-height` и `--d1-collageItem-sys-*`. | ![Woven](./screenshots/TC-VIS-004-chromium-collage-woven.png) |

### INT — Функциональное поведение и переходы

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Переключение `selected`, `focus`, `compact` и прямой клик по карточке | ✅ | `Toggle Selected` (дважды), `Toggle Focus`, `Toggle Compact` (`176px` ↔ `220px`) и прямой клик по `demo-collage-item-selected` синхронно обновляют классы, иконку и `States`. | - |
| `TC-INT-002` | Motion `rAF` (mid-transition reversal `60ms`) и `prefers-reduced-motion: reduce` | ✅ | Реверс анимации плавный (`minOpacity: 0.305` → `finalOpacity: 1`). При `prefers-reduced-motion: reduce` обе длительности — `.d1-collageItem__icon` = **`0s`** и `.d1-collageItem__image` = **`0s`**. | - |
| `TC-INT-003` | `Events` (`click`, `clickLite`, `load`), `Expose` и клик по бару | ✅ | `Inspect Expose`: `loads=1 (type=image, size=600x400) \| value=collage-item-42, detail={"category":"bento","priority":1}, w=15, h=6, tag=figure`; `index` fallback = `"item-index-7"`. Клик по неинтерактивной зоне `.d1-collageBar` и по `.d1-collageItem__body` оба эмитят `clickLite` (`collage-item-42`); интерактивные кнопки/ссылки внутри бара не перехватываются (подтверждено unit/integration тестом). | - |
| `TC-INT-004` | Lifecycle (Unmount / Mount) | ✅ | Unmount (`1 → 0`, `Mounted: false`) → Mount (`0 → 1`, `Mounted: true`, изображение `320×220`), `0` ошибок. | - |
| `TC-INT-005` | Клавиатура в `D1Collage` (`demo-collage-control`) | ✅ | На пересобранном `dist/`: `role="listbox"`, `aria-multiselectable="true"`, `itemIds=["v-7-0-std-1".."v-7-3-std-4"]`, `role="option"`, внутренний `.d1-collageItem__body` без `role`/`tabindex`. `Tab` + `ArrowRight` → `aria-activedescendant="v-7-1-std-2"`. `Enter` → `[true, true, true, false]` (`aria-selected="true"`), `Space` → `[true, false, true, false]` (`aria-selected="false"`). | ![Control](./screenshots/TC-INT-005-chromium-collage-control.png) |

### BND — Граничные случаи и безопасность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | `empty`, `whitespace`, `0`, `-5`/`12.5`, `Unicode`, XSS, `unbroken` | ✅ | `empty`/`whitespace`: **`0` `<img>`**, **`0` `<figcaption>`**, **`0` пустых `.d1-collageItem__image` `<span>`** (`ImageInclude.is` использует `isFilled`); `0`/`0`, `-5`/`12.5`, `Tiếng Việt / Кириллица / 🚀` видны; `<img src=x onerror=alert(1)>` экранирован (`imgCount: 1`); `unbroken` обрезается/переносится внутри `240px`. | ![Boundaries](./screenshots/TC-BND-001-chromium-boundaries.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | `1440×900`, `768×1024`, `375×812` | ⚠️ | `scrollWidth === innerWidth` (`overflow: false` везде). В демо-сетке `.demo-collage-item-page__grid` (фиксированные 3 колонки) на `375px` `standardWidth: 109px`, а `standardLabelWidth` сжимается до **`21px`** (`Sta / tic / c...`). Дефект раскладки демо-страницы. | ![375x812](./screenshots/TC-RSP-001-chromium-375x812.png) |
| `TC-RSP-002` | `320×568` | ⚠️ | `scrollWidth === 320` (`overflow: false`), но в 3-колоночной демо-сетке `standardWidth: 91px`, `standardLabelWidth`: **`3px`**. Дефект раскладки демо-страницы. | ![320x568](./screenshots/TC-RSP-002-chromium-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Семантика, фокусировка, `:focus-visible`, `aria-hidden`, target size | ✅ | На пересобранном `dist/`: `demo-collage-item-event` (`<a>` без `href`) и `demo-collage-item-compact` (`<div>`) имеют `role="button"`, `tabindex="0"`, `aria-label`; `demo-collage-item-focus` имеет `aria-label="Focused Link Card"`; `demo-collage-item-a11y` сохраняет `alt="Scenic mountain lake view"`; `.d1-collageItem__icon` — `aria-hidden="true"`. Реальный `Tab` с `Inspect Expose` попадает на `demo-collage-item-event`, `Enter` эмитит `clickLite` (`collage-item-42`). Видимый внешний `:focus-visible` (`4px solid rgba(30, 64, 175, 0.72)`, `outline-offset: 2px`), `CollageBar` не перекрывается. | ![Focus A11y](./screenshots/TC-A11Y-001-chromium-focus.png) ![Focus Event](./screenshots/TC-A11Y-001-chromium-event-focus.png) |

### LOG — Рантайм, консоль и сеть

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, `pageerror`, сеть, `img.complete`/`naturalWidth` | ✅ | Puppeteer: `2744` запросов, `consoleErrors: 0`, `consoleWarnings: 0`, `pageErrors: 0`, `failedRequests: 0`, `29/29` изображений `complete: true && naturalWidth > 0`. Видимый браузер: HTTP `200`, `0` ошибок консоли и сети на обеих страницах. | - |

---

## 3. Engineering and UX Audit

- **Подтверждённые сильные стороны:** нулевой шум в консоли и сети, 100% загрузка изображений, плавная реверсируемая анимация `selected`, безупречный RTL через `inset-inline-end`, полная защита от XSS, чистое поведение `mount/unmount` и `Expose API`, рабочие `woven`/`masonryHorizontal`/`masonryVertical`.
- **Дефекты компонента:** активных `P0`/`P1`/`P2` дефектов не осталось (все 4 `P1` и все 4 запрошенных `P2` исправлены, пересобраны и подтверждены в `Chrome/160`).
- **Дефект демо-стенда (не компонента):** фиксированные 3 колонки `.demo-collage-item-page__grid` в `DemoCollageItemPage.vue` на `375px`/`320px`.
- **Ограничения среды:** `iOS Simulator`, `Firefox` и `WebKit` не запускались.

---

## 4. Active Failure and Regression Log

Активных сбоев `P0`/`P1` нет.

### `[RESOLVED] [FAIL-001]` (`P1`, `TC-INT-005`, закрыт `2026-12-23`) — `Enter`/`Space` не переключает выбор и `aria-activedescendant: null` в `D1Collage` (`control` mode)
- **Уточнение:** `isEnter(event)` в [FocusDirectionInclude.ts:215](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/FocusDirection/FocusDirectionInclude.ts#L215) уже ловит и `Enter`, и `Space` — сбой возникал из-за того, что `figure.click()` не доходил до `.d1-collageItem__body`.
- **Исправление и перепроверка:** добавлено делегирование `event.target === event.currentTarget` на `<figure>` в `CollageItemDesign.tsx`; в `Collage.ts` и `CollageDesign.tsx` добавлены `useId()`/`getItemId()`, `role="listbox"`, `aria-multiselectable="true"`, `role="option"` и `aria-selected`. Пересобраны `@dxtmisha/constructor` и `@dxtmisha/d1`; `vitest`: `160/160` passed; в Chrome/160 подтверждено `aria-activedescendant="v-7-1-std-2"`, `Enter` → `selected: true`, `Space` → `selected: false`.

### `[RESOLVED] [FAIL-002]` (`P1`, `TC-A11Y-001`, закрыт `2026-12-23`) — Нефокусируемый `body` без `href`/`to` и невидимый `:focus-visible`
- **Исправление и перепроверка:** в `CollageItemDesign.tsx` добавлены `role="button"`, `tabindex="0"` (кроме `control`-режима и нативных ссылок/кнопок) и fallback `aria-labelledby`/`aria-label`. В `CollageItem/style.scss` и `D1CollageItem/styleToken.scss` на первой итерации `outline-offset: -4px` скрывался содержимым карточки, а добавление `z-index: 5` перекрывало `.d1-collageBar` (`z-index: 4`) — обе проблемы пойманы при осмотре скриншотов и исправлены на `outline-offset: 2px` без `z-index`. После финальной пересборки подтверждено в Chrome/160 (реальный `Tab` + `Enter` + визуально читаемый синий `4px` фокус-контур с видимой панелью `CollageBar`).
