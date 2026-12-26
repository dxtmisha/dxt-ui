# Отчёт о визуальном и функциональном тестировании: `SnackbarItem` (`D1SnackbarItem`)

## 1. Executive Summary

- **Целевой компонент:** `D1SnackbarItem` ([D1SnackbarItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/SnackbarItem/D1SnackbarItem.vue)) ← `SnackbarItem` ([SnackbarItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItem.ts), [SnackbarItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItemDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4175/component-snackbar-item` ([DemoSnackbarItemPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoSnackbarItemPage.vue))
- **Дата и время прогона:** `2026-12-26T02:39:11+07:00` (`macOS`, финальный прогон после исправлений контрастности в `DemoSnackbarItemPage.vue`; первичный прогон: `2026-12-26T02:35:28+07:00`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полная матрица + `axe-core` + замер контрастности + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
- **Скрипт Playwright (вне репозитория):** `/Users/tung/.gemini/antigravity/brain/796ddda8-4d43-4258-859f-e064a0aa6356/scratch/pw_SnackbarItem.mjs` *(записан в каталог артефактов текущей сессии из-за ограничений изоляции `write_file`; в репозитории скриптов нет)*
- **Покрытие и итог:** **19 кейсов выполнены** (**`18 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**; `71` экземпляр `D1SnackbarItem` на стенде после HMR).
  - **В самом `D1SnackbarItem`:** `0` нарушений `axe-core` в Light и Dark, `0` переполнений на `1920×1080`..`320×568`, `0` ошибок консоли / `pageerror` / упавших сетевых запросов во всех 3 движках.
  - **Исправлено в `DemoSnackbarItemPage.vue` и перепроверено через HMR:** контрастность `Object Action Button` (`Retry`: `1.04:1` / `1.81:1` → **`5.80:1` / `5.65:1`**), `Primary Actions List` (`Release Notes`: **`5.80:1` / `5.65:1`**), `Palette Icons (asPalette + inverse)` (контрастные стрелки в круглых бейджах), а также добавлен отдельный пример `Leading Icon Direction (iconDir)` без `iconTrailing`.
  - **Единственное предупреждение (`1 ⚠️`, `TC-A11Y-001`):** относится к предсуществующей обёртке демо-страницы (`heading-order` `#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`, и `document-title` на `<html>` в `packages/demo/index.html`). Внутри `.d1-snackbarItem` — `0` нарушений.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Базовый рендеринг и семантические состояния (Light `1440×900`, Chrome / Firefox / WebKit) | ✅ | `71` `D1SnackbarItem` во всех 3 движках, `docOverflow: false`, `overflowingItems: 0`; `default`, `success`, `error`, `label only`, `description only`, числовые `0` / `42` читаемы и не обрезаны. | `![TC-VIS-001 Basic](./screenshots/TC-VIS-001-chrome-basic-closeup.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 71 компонент читаемы; `Default` (`6.50:1`), `Success` (`12.71:1`), `Error` (`10.85:1`), `Retry` (`5.65:1`), `Release Notes` (`5.65:1`), `Accept` (`11.94:1`), `Later` (`6.50:1`). | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `mirrored: true` во всех 3 движках (`iconLeft: 1320`, `closeLeft: 928`), `docOverflow: false`; `Leading Icon Direction (iconDir)` и `Direction Flags` (trailing) корректно зеркалят стрелки. | `![TC-VIS-003 RTL Icons](./screenshots/TC-VIS-003-chrome-rtl-icons-closeup.png)` |
| `TC-VIS-004` | Все 24 палитры (`palette`, Light и Dark, Chrome) | ✅ | Все 24 палитры (`red`..`white`) корректно стилизованы: Light текст `5.98:1`–`17.29:1` (кнопка закрытия `≥ 4.98:1`), Dark текст `5.62:1`–`16.51:1` (кнопка закрытия `≥ 4.91:1`). | `![TC-VIS-004 Palettes Dark](./screenshots/TC-VIS-004-chrome-palettes-dark.png)` |
| `TC-VIS-005` | Иконки, встроенная кнопка действия, кнопка закрытия и список действий (Chrome) | ✅ | `iconNullHasIcon: false`, `iconHide` визуально скрыт через `.d1-icon--hide`, `buttonZeroText: "0"`, `noCloseHasClose: false`, `nullCloseHasClose: false`, `funcCloseAriaLabel: "Close notification (function)"`, `actionsHideHasActions: false`, `actionsAttrs` (`align: 'right'`) применён; `Retry`, `Release Notes` и `Palette Icons (asPalette + inverse)` чёткие и контрастные. | `![TC-VIS-005 Buttons](./screenshots/TC-VIS-005-chrome-buttons-closeup.png)` |
| `TC-VIS-006` | Богатый контент (`html`, `component`, `componentProps`, `area`) и слоты (`#default`, `#description`, `#body`) (Chrome) | ✅ | Отрендерены `<strong>v2.4.0</strong>`, `<em>1.8s</em>`, `Custom component body: Synced (12 items)` и все три слота без лишних пустых обёрток. | `![TC-VIS-006 Slots](./screenshots/TC-VIS-006-chrome-slots-closeup.png)` |

### INT — Функциональное поведение и состояния взаимодействия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Динамические переключатели состояний и приоритет `error > success` (Chrome / Firefox / WebKit) | ✅ | Все 7 переключателей реактивно обновляют DOM/классы/ARIA: `Toggle Success` → `role="status", aria-live="polite"`; `Toggle Error` (в т.ч. при включённом `success`) → `role="alert", aria-live="assertive"`; `Toggle Close`, `Toggle Actions Hide`, `Toggle Icon Turn`, `Toggle Icon Hide`, `Toggle Selected` отработали во всех 3 движках. | — |
| `TC-INT-002` | События `click`, `clickLite`, `actions`, `actionsLite`, `close` (Chrome / Firefox / WebKit) | ✅ | `Undo` → `clickLite {"type":"click","value":"undo-action"}`; `Apply` → `actionsLite {"type":"click","value":"apply-action"}`; `Dismiss` → `actionsLite {"type":"click","value":"dismiss-action"}`; close → `close {"value":"snackbar-item-event-1"}` во всех 3 движках. | — |
| `TC-INT-003` | Клавиатурная активация и видимый `:focus-visible` (`Tab`, `Shift+Tab`, `Enter`, `Space`, Chrome) | ✅ | `Undo`: `focusVisible: true`, `outline: "4px solid rgba(30, 64, 175, 0.72)"`, `Enter` вызывает `clickLite`; кнопка закрытия: `focusVisible: true`, `outline: "4px solid rgba(30, 64, 175, 0.72)"`, `Space` вызывает `close`. | — |

### BND — Граничные значения, отказоустойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения и узкий контейнер `240px` (Chrome) | ✅ | Пустой/пробельный элементы сохраняют стабильную геометрию `448×48px`; `0` отображается в `label`, `description` и `button`; `-42` / `3.14`, `A` / `B`, `Привет · Học tiếng Việt · 🚀` и длинный текст отображаются чисто; неразрывный текст в `240px` переносится без переполнения (`narrowBoxOverflow: false`, `narrowItemOverflow: false`, `206 === 206`). | `![TC-BND-001 Boundaries](./screenshots/TC-BND-001-chrome-boundaries-closeup.png)` |
| `TC-BND-002` | Защита от XSS в `label` и `description` (Chrome) | ✅ | `<img src=x onerror=alert(1)>` и `<script>alert('xss')</script>` отображены буквально (`xssLiteralPreserved: true`, `xssInjectedNodes: 0`, `dialogCount: 0`). | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount, Chrome) | ✅ | `initial: 1` → `unmounted: 0` → `remounted: 1`, `0` ошибок консоли. | — |

### RSP — Адаптивность и рефлоу

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Адаптивная матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` и `overflowItems: 0` на всех разрешениях во всех 3 движках; ширины `448px` (`≥1024`), `384px` (`768`), `351px` (`375`). | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome / Firefox / WebKit) | ✅ | `scrollWidth: 320 === innerWidth: 320`, `overflow: false`, `firstItemWidth: 296px`, `overflowItems: 0` во всех 3 движках. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `.d1-snackbarItem`** в Light и Dark. На уровне обёртки демо-страницы зафиксированы предсуществующие нарушения: `document-title` (`serious`, `html` в `packages/demo/index.html`) и `heading-order` (`moderate`, `#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 / 1.4.11 (Light & Dark, Chrome) | ✅ | Текст на всех состояниях и 24 палитрах ≥ `5.06:1` (Light) и ≥ `5.62:1` (Dark); кнопки действий `Undo`/`Accept`/`Install Now`/`Retry`/`Release Notes`/`Later` ≥ `5.65:1`; иконка закрытия `Success` Light = `4.33:1` (проходит WCAG 1.4.11 для UI-иконок ≥ `3:1`). | — |
| `TC-A11Y-003` | ARIA Live Regions, доступные имена и цели касания WCAG 2.5.8 (Chrome) | ✅ | `error` → `role="alert" aria-live="assertive" aria-atomic="true"`; `success` → `role="status" aria-live="polite" aria-atomic="true"`; явные переопределения `log`/`polite`, `region`/`off`, `labelId`/`descriptionId` работают; `smallTargets: []` (все `81` кнопка ≥ `24×24px`), `unnamedCloseButtons: 0`, `duplicateIds: []`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `prefers-reduced-motion: reduce` → `itemTransition: "0s"` (`btnTransition: "0.15s"` у вложенного `D1Button`); `forced-colors: active` → видимая рамка `outline: "2px solid rgb(0, 0, 0)"` (`forcedColorsSurface`); WCAG 1.4.12 (`640px`) → `docOverflow: false`, `clippedItems: 0`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests во всех 3 движках. | — |

---

## 3. Engineering & UX Audit

- **Подтверждённые и исправленные проблемы контрастности в демо-стенде (`DemoSnackbarItemPage.vue`):**
  1. На первичном прогоне кнопка `Retry` (`secondary: true` без `inverse: true`) была практически невидима: **`1.04:1` в Light** и **`1.81:1` в Dark** (синий текст поверх тёмно-синего фона `primaryVariant`). `axe-core` не поймал это нарушение из-за полупрозрачного фона с `backdrop-filter: blur(...)`, поэтому визуальный осмотр и ручной расчёт контраста оказались критичны.
  2. Кнопка `Release Notes` (`outline: true` без `inverse: true`) также имела тёмно-синий текст и рамку (`rgba(30, 64, 175, 0.16)`) поверх тёмно-синего фона.
  3. Иконки `icon-palette` + `icon-trailing-palette` на цветном фоне по умолчанию (и даже на `palette="white"`) окрашивались в цвет `--d1-sys-palette-primary`, совпадающий с фоном карточки, и становились невидимыми. Перевод на `:icon-attrs="{ inverse: true, rounded: 'full' }"` решил задачу в Light и Dark.
- **Архитектурные наблюдения (общие файлы вне изолированной области → `shared_fixes_needed`):**
  - В `packages/constructor/src/constructors/Button/style.scss` модификатор `&--inverse` сбрасывает `--sys-color`, `--sys-background` и `--sys-gradient`, но **не сбрасывает `--sys-border`**, поэтому кнопка `outline: true, inverse: true` на цветной поверхности сохраняет низкоконтрастную рамку.
  - В `packages/d1/src/components/Ui/Button/properties.json` сочетание `primary + inverse` оставляет `color: onPrimary` на светлом/инверсном фоне, из-за чего `D1SnackbarItem` не может безопасно пробрасывать `inverse: true` в `compMod.button` / `compMod.actions.buttonAttrs` по умолчанию.
  - При `prefers-reduced-motion: reduce` сам `D1SnackbarItem` имеет `transition-duration: 0s`, а вложенный `D1Button` кнопки закрытия сохраняет `0.15s`.
  - `IconTrailingInclude.ts` намеренно маршрутизирует `iconDir` только на завершающую иконку при наличии `iconTrailing` — это штатное поведение; добавлен отдельный пример `Leading Icon Direction (iconDir)` для наглядной проверки отражения ведущей иконки.
  - В `packages/demo/index.html` отсутствует непустой `<title>` (предсуществующее замечание `axe-core` `document-title` на обёртке демо-страницы).
  - *Ограничение проверки:* визуальная и функциональная проверка в iOS Simulator не проводилась (`xcrun simctl` недоступен).

---

## 4. Active Failure & Regression Log

Открытых сбоев нет (`0` нерешённых `P0`–`P3` в компоненте `SnackbarItem` / `D1SnackbarItem` и демо-стенде).

- **`[DEMO-1]` `TC-VIS-005` / `TC-A11Y-002` (`P1`, `DemoSnackbarItemPage.vue`) — ✅ Закрыт `2026-12-26T02:39:31+07:00`:**
  - **Симптом:** Нечитаемые кнопки `Retry` (`secondary: true`, контраст `1.04:1` Light / `1.81:1` Dark), `Release Notes` (`outline: true`, тёмно-синий текст и рамка на `primaryVariant`) и стрелки `icon-palette` / `icon-trailing-palette` на совпадающем по тону фоне.
  - **Исправление:** В [DemoSnackbarItemPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoSnackbarItemPage.vue) добавлен `inverse: true` на `Retry` и `Release Notes` (`secondary: true, inverse: true` — в соответствии с `compMod` в `D1SnackbarItem.vue`), `Palette Icons (asPalette + inverse)` переведён на `:icon-attrs="{ inverse: true, rounded: 'full' }"`, добавлен отдельный пример `Leading Icon Direction (iconDir)`.
  - **Верификация:** `npx eslint --fix` (`0` ошибок), повторный прогон Playwright (Chrome 159 / Firefox 162 / WebKit 27.2) подтвердил HMR (`totalItems: 71`), контраст `Retry` и `Release Notes` **`5.80:1` Light / `5.65:1` Dark**, визуальный осмотр обновлённых PNG подтвердил читаемость в Light, Dark и RTL.
- **Связанные общие задачи (не блокируют `SnackbarItem`, переданы в `shared_fixes_needed`):**
  1. `packages/constructor/src/constructors/Button/style.scss`: добавить инверсию `--sys-border` в `&--inverse` для `outline`-кнопок.
  2. `packages/d1/src/components/Ui/Button/properties.json`: использовать контрастный цвет текста для `~primary.~inverse`.
  3. `packages/constructor/src/constructors/Button/ButtonInclude.ts`: проверять `isFilledOrNumber(label) || isFilled(icon) || isFilled(iconTrailing)` в `get is()`.
  4. `packages/constructor/src/constructors/Snackbar/Snackbar.ts`: расширить `onClose(value?: string)` с ранним выходом при `!value`.
  5. `packages/demo/index.html`: добавить непустой `<title>` для устранения `axe-core` `document-title` на оболочке демо-приложения.
