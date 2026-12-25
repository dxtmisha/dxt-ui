# Отчёт о визуальном и функциональном тестировании: `Radio` (`D1Radio`)

## 1. Executive Summary

- **Целевой компонент:** `D1Radio` ([D1Radio.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Radio/D1Radio.vue)) ← `Radio` ([Radio.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Radio/Radio.ts), [RadioDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Radio/RadioDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4173/component-radio` ([DemoRadioPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoRadioPage.vue))
- **Дата и время регресс-прогона:** `2026-12-26T00:19:52+07:00` (`macOS`; первичный прогон: `2026-12-26T00:02:19+07:00`, пост-фикс прогон: `2026-12-26T00:14:06+07:00`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - Встроенный интерактивный браузер (живая верификация всех исправлений на `http://127.0.0.1:4173/component-radio`)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Покрытие и итог регресса:** **23 кейса выполнены** (**`22 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**; ранее `16 ✅ / 1 ⚠️ / 6 ❌`).
  - **Все 5 ранее открытых `P1`-дефектов (`FAIL-1`..`FAIL-5`) и `P3` (`indeterminate`-иконка) полностью исправлены и подтверждены во всех 3 движках (Chrome 159, Firefox 162, WebKit 27.2) и во встроенном браузере.**
  - **Единственное предупреждение (`1 ⚠️`, by-design):** `TC-VIS-005` — палитра `palette="white"` намеренно спроектирована для тёмных поверхностей (`--sys-palette: white-500`, `--d1-sys-palette-onPrimary: slate-950` в [d1-palette.scss:L4-L18](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/styles/Ui/classes/d1-palette.scss#L4-L18)); в Dark-теме она полностью контрастна, а на белом фоне Light-демо светлая заливка кружка сливается с фоном.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit / встроенный) | ✅ | Все 94 `D1Radio` без переполнения (`overflow: false`). Невыбранные радиокнопки (`Default standalone`, `Standard Delivery`, `Ocean Exploration`) рендерятся как чистые пустые кольца (`iconBg: rgba(30, 64, 175, 0)`, `iconBorder: rgba(30, 64, 175, 0.92)`, `hiddenCount: 0`) даже при нативном `matchesIndeterminate: true`; отмеченные (`Checked by default`, `Boolean valueVariant (true)`, `Space Exploration`) — заполненные круги с внутренней точкой. Идентично в Chrome 159, Firefox 162, WebKit 27.2. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-light-1440x900.png)` `![TC-VIS-001 WebKit](./screenshots/TC-VIS-001-webkit-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Контрастные пустые кольца у невыбранных, заполненные круги у выбранных, подписи и все 24 палитры (включая `white` и `black`) чётко различимы во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Индикатор переносится на правую сторону, `adaptive="rightAlways"` корректно отражается на левый край, тексты и описания выровнены чисто. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Компоновка `item-center` / `block`, `Icons`, `Slots` | ✅ | `Default standalone` — пустое кольцо, `Checked by default` / `Controlled via value prop` / `Boolean valueVariant (true)` — отмеченные круги; `Item Center`/`Item Top`, кастомные иконки и слоты `#default`/`#description` корректны. | `![TC-VIS-004 Basic](./screenshots/TC-VIS-004-chrome-basic-closeup.png)` |
| `TC-VIS-005` | Все 24 палитры (Light и Dark, Chrome) | ⚠️ | В Dark читаемы все 24 палитры; в Light 23 из 24 отличные, а `palette="white"` (специальная палитра для тёмных фонов по `d1-palette.scss:4-18`) на белом фоне страницы показывает только тёмное внутреннее кольцо. | `![TC-VIS-005 Light](./screenshots/TC-VIS-005-chrome-palettes-light.png)` `![TC-VIS-007 Dark](./screenshots/TC-VIS-007-chrome-palettes-dark.png)` |
| `TC-VIS-006` | Состояния `Disabled`, `Readonly`, `Focus`, `Indeterminate`, `Loading`, `Skeleton` | ✅ | `Disabled`, `Readonly`, `Focus`, `Loading (boolean)` — чистые пустые кольца (у `Focus` — чёткий `2px` outline и ореол); `Disabled Selected`, `Readonly Selected`, `Loading (object)` — заполненные круги; `Indeterminate` рендерит стандартную иконку radio (`radio_button_unchecked`) без `-`; `Skeleton` стабилен. | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Группа `v-model:selected` (клик, `ArrowDown`, пресет) (Chrome / Firefox / WebKit) | ✅ | Клик `Ocean` → `ocean`; `ArrowDown` → `forest`; кнопка `Select Space` → `space` идентично в Chrome 159, Firefox 162, WebKit 27.2. | — |
| `TC-INT-002` | `v-model:modelSelected` и `Boolean valueVariant (true)` (Chrome / Firefox / WebKit) | ✅ | `v-model:modelSelected` работает; `Boolean valueVariant (true)` при `selected="true"` имеет `checkedProp: true` и корректный заполненный индикатор во всех 3 движках и встроенном браузере. | — |
| `TC-INT-003` | Защищённые действия (`disabled`, `readonly`, `loading`) (Chrome + встроенный) | ✅ | Клики (в т.ч. `force: true`) не меняют состояние; `Blocked Trigger Count: 0`. | — |
| `TC-INT-004` | Expose API (`setValue`, `clear`, `checkValidity`, `toFocus`) (Chrome / Firefox / WebKit) | ✅ | Все методы работают; `toFocus()` фокусирует `<input type="radio" name="exposed-radio">` (`focusedRadio: true`) во всех 3 движках. | — |
| `TC-INT-005` | Нативный `<form>` (`FormData`) (Chrome / Firefox / WebKit / встроенный) | ✅ | При выборе `Standard Delivery` получено чистое `FormData (delivery-tier): {"get":"standard","getAll":["standard"]}` (`hiddenCount: 0`) во всех 3 браузерах и встроенном браузере. | — |
| `TC-INT-006` | `<D1Form>` с `required`-группой `D1Radio` (Chrome / Firefox / WebKit / встроенный) | ✅ | `D1Form Courier` → `D1Form valid: {"d1Delivery":"courier"}` → переключение на `D1Form Pickup` → `D1Form valid: {"d1Delivery":"pickup"}` → `Reset D1Form` → `D1Form reset` во всех 3 движках и встроенном браузере. | — |
| `TC-INT-007` | События (`focus`, `input`, `change`, `update:*`, `blur`) (Chrome) | ✅ | Зафиксированы `update:modelSelected` (`{"value":"tracked"}`) и остальные события с корректным payload. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `0`, `-42`, `3.14`, пустые лейблы, Unicode/Emoji, `240px` | ✅ | Все граничные значения рендерятся корректно; в `240px` длинные неразрывные строки переносятся без переполнения (`narrowRadioOverflow: false`). | — |
| `TC-BND-002` | XSS-безопасность (`<img src=x onerror=alert(1)>`) | ✅ | Текст отрендерен буквально (`xssLiteralRendered: true`), `xssInjectedImgCount === 0`. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount) | ✅ | `countUnmounted: 0`, `countRemounted: 1`, 0 ошибок в консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`..`375×812` + `adaptive`/`container` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех разрешениях; на `375px` `rightSm`/`rightMd`/`rightLg` переносят индикатор вправо. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth=320 === clientWidth=320`, `overflow: false`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ✅ | **`0` нарушений в `D1Radio`** в Light и Dark (`aria-allowed-attr` полностью устранён). Единственное оставшееся `moderate heading-order` (`#ui-10007`) относится к предсуществующей иерархии заголовков обёртки демо-страницы (`D1Page` / `D1Group`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: label `11.68:1`, description/helper `6.29:1`, validation `7.15:1`, warning `5.69:1`; Dark: label `9.46:1`, description/helper `6.61:1`, validation `8.78:1`, warning `10.85:1` (все ≥ `4.5:1`). | — |
| `TC-A11Y-003` | ARIA, клавиатурный `:focus-visible` и размер цели (WCAG 2.5.8, Chrome) | ✅ | `id`, `aria-labelledby`, `aria-describedby`, `aria-label` корректны; `aria-checked="mixed"` и `aria-readonly` отсутствуют; цель `.d1-radio__item` = `40×40px` (≥ `24×24px`); при клавиатурном фокусе (`Tab`/`Shift+Tab`) `focusVisible: true`, `iconOutline: "2px solid rgba(30, 64, 175, 0.72)"`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `prefers-reduced-motion: reduce` → `iconTransition: "0s"` ✅; `forced-colors: active` рендерит контрастные кольца ✅; WCAG 1.4.12 (`640px`): `overflow: false` ✅. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit / встроенный) | ✅ | `0` console errors, `0` page errors, `0` failed requests во всех браузерах (в Firefox только предсуществующее предупреждение Quirks Mode из `packages/demo/index.html`). | — |

---

## 3. Engineering & UX Audit

- **Итог регресса:** После разделения специфичных для `checkbox` и `radio` механик (`[type="checkbox"]:indeterminate`, `aria-readonly`, `renderInputHidden`, `CheckboxIcon`, группового `required` и `{ isBooleanString: true }` в `CheckboxSelected`) компонент `D1Radio` визуально и функционально безупречен в Chrome 159, Firefox 162 и WebKit 27.2.
- **Проверка регрессии соседей:** Правки в базовом `Checkbox` верифицированы через Vitest (`33/33` файлов, `321/321` тестов по `Radio` / `Checkbox` / `Switch` / `Form`) и Storybook (`25/25`: `D1Radio` 8/8, `D1Checkbox` 8/8, `D1Switch` 9/9) — `0` регрессий.

---

## 4. Failure & Regression History

Все активные сбои закрыты (`0` открытых).

- **`[FAIL-1]` `TC-VIS-001` / `TC-VIS-006` (`P1`) — ✅ Закрыт `2026-12-26T00:14:06+07:00`:** Сужен селектор до `&__input[type="checkbox"]:indeterminate ~ *` в [Checkbox/properties.json:L56](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/properties.json#L56) и [Checkbox/style.scss:L124](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/style.scss#L124), перегенерирован [D1Radio/styleToken.scss:L271](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Radio/styleToken.scss#L271), а в [CheckboxIcon.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/CheckboxIcon.ts) убрана иконка `indeterminate` для `radio`. Верифицировано в Chrome 159, Firefox 162, WebKit 27.2 и встроенном браузере.
- **`[FAIL-2]` `TC-A11Y-001` (`P1`) — ✅ Закрыт `2026-12-26T00:14:06+07:00`:** В [CheckboxDesign.tsx:L196-L202](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/CheckboxDesign.tsx#L196-L202) `aria-readonly` ограничен `type === 'checkbox'`. `axe-core` Light/Dark: `0` нарушений в `D1Radio`.
- **`[FAIL-3]` `TC-INT-005` (`P1`) — ✅ Закрыт `2026-12-26T00:14:06+07:00`:** В [RadioDesign.tsx:L55-L64](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Radio/RadioDesign.tsx#L55-L64) отключён `renderInputHidden`. `FormData (delivery-tier)` = `{"get":"standard","getAll":["standard"]}` в 3 браузерах.
- **`[FAIL-4]` `TC-INT-006` (`P1`) — ✅ Закрыт `2026-12-26T00:14:06+07:00`:** В [Checkbox.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/Checkbox.ts) и [Radio.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Radio/Radio.ts) реализован групповой `required` через `getAttributesProps()` + `isGroupSelected()`. `<D1Form>` валидируется и переключается (`courier` → `pickup` → `reset`) в 3 браузерах.
- **`[FAIL-5]` `TC-INT-002` (`P1`) — ✅ Закрыт `2026-12-26T00:14:06+07:00`:** В [CheckboxSelected.ts:L107,L125,L134](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/CheckboxSelected.ts#L107) добавлен `{ isBooleanString: true }`. `Boolean valueVariant (true)` отмечен (`checkedProp: true`) в 3 браузерах.
