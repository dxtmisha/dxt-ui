# Отчёт о визуальном и функциональном тестировании: `SelectValue` (`D1SelectValue`)

## 1. Executive Summary

- **Целевой компонент:** `D1SelectValue` ([D1SelectValue.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/SelectValue/D1SelectValue.vue)) ← `SelectValue` ([SelectValue.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectValue/SelectValue.ts), [SelectValueDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectValue/SelectValueDesign.tsx), [SelectValueInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectValue/SelectValueInclude.ts))
- **URL стенда:** `http://127.0.0.1:4175/component-select-value` ([DemoSelectValuePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoSelectValuePage.vue))
- **Дата и время прогона:** `2026-12-26T02:16:50+07:00` (`macOS`, `Playwright`, `axe-core`, Stage 4 Full Regression после пересборки `constructor` и `d1`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Локальные проверки кода (Step 1B):**
  - `npx vitest run src/constructors/SelectValue` → **`5/5` файлов, `18/18` тестов, `0` предупреждений** ✅.
  - Ревью [SelectValueDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectValue/SelectValueDesign.tsx), [SelectValue.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectValue/SelectValue.ts), [SelectValueInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectValue/SelectValueInclude.ts) и [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/SelectValue/styleToken.scss) — **Grade A, `0` открытых P0–P3** ([code_review_SelectValue_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectValue/code_review_SelectValue_entity.md)).
- **Покрытие и итог:** **24 кейса выполнены** (**`22 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Все 3 ранее открытых дефекта подтверждены исправленными во всех 3 движках:**
    - `FAIL-1` (`Button.ts` / `D1Chip` nested-interactive, `aria-disabled="true"`, двойные таб-стопы) — ✅ `chipRole: null`, `chipTabIndex: null`, `chipAriaDisabled: null`; **`0` нарушений `axe-core` внутри `D1SelectValue`** в Light и Dark; стандартный `locator.click()` (без `force`) проходит в Chrome, Firefox и WebKit; **`3` таб-стопа на `3` чипа**.
    - `FAIL-2` (`SelectValueDesign.tsx` `label: '' → item.value`) — ✅ `sv-empty-label-fallback` рендерит `"fallback-val"` во всех 3 движках.
    - `FAIL-3` (`D1SelectValue/styleToken.scss` размер цели WCAG 2.5.8) — ✅ все 4 типа `.d1-selectValue__trailing` имеют **`24×24px`** во всех 3 движках.
  - **Примечания по предсуществующей обёртке демо (`⚠️`, не дефекты `D1SelectValue`):**
    - `D1Group` (`h4`) внутри `D1Page` (`h1`) вызывает `heading-order` (`#ui-10007`) в `axe-core` на оболочке страницы.
    - `packages/demo/index.html` имеет пустой `<title>` (`document-title` на `html`).
    - Quirks Mode-уведомление в текущем прогоне Firefox не зафиксировано (`0` предупреждений).
  - **Примечания `⚠️` (не блокирующие):**
    - `TC-VIS-004`: `disabled` single визуально идентичен активному (делегируется родителю `D1Field`; у `SelectValue` нет модификатора `~disabled` в `properties.json`).
    - `TC-A11Y-003`: из-за отрицательного `margin-inline-start: -7.68px` в общем файле `packages/constructor/src/constructors/Button/style.scss` (`__label ~ &__trailing`) левая граница `2px` `:focus-visible`-контура `.d1-selectValue__trailing` касается последнего символа метки чипа (`"Design"`, `"Selected Blue"`, `gapToLabel: -7.67px` / `-7.68px`). Добавлено в `shared_fixes_needed` как `P3`-рекомендация.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все экземпляры `D1SelectValue` отрендерены чисто и консистентно во всех 3 движках без наложений, сломанных иконок и горизонтального переполнения. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-light-1440x900.png)` `![TC-VIS-001 WebKit](./screenshots/TC-VIS-001-webkit-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Тексты, чипы, границы и иконки отлично читаются на тёмных поверхностях во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `trailingLeftOfLead: true` во всех 3 движках: иконки отмены перенесены в `inline-end` (слева), ведущие иконки — справа, арабские метки и `ellipsis` (`...g Việt and Кириллица`) зеркалированы корректно. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Базовые режимы (`placeholder`, single, `0`, `'false'`, `label: ''`, `[]`, `NaN`, `disabled` single, Chrome) | ⚠️ | Все значения, включая `fallback-val` для `label: ''`, отображаются корректно. `disabled` single визуально идентичен активному (`rgba(2, 6, 23, 0.8)` — стилизация `disabled` делегируется родителю `D1Field`). | `![TC-VIS-004 Basic](./screenshots/TC-VIS-004-chrome-basic-closeup.png)` |
| `TC-VIS-005` | Интерактивная группа (`multiple`, `iconShow`, readouts, Chrome) | ✅ | 3 чипа с ведущими и `24×24px` завершающими иконками отображаются в одну строку с ровным отступом; readouts вынесены отдельно. | `![TC-VIS-005 Interactive](./screenshots/TC-VIS-005-chrome-interactive-closeup.png)` |
| `TC-VIS-006` | Кастомизация (`chipAttrs`, `iconAttrs`, `iconCancel`, `textCancel`, без `index`, `multiple+disabled`, Chrome) | ✅ | Синие `selected`-чипы с `delete`, `sm` rounded chips (`star`/`bolt`), `iconCancel=""`, объектный `iconCancel`, `iconShow=false`, чипы без `index` и `disabled`-чипы отображаются чисто. | `![TC-VIS-006 Custom](./screenshots/TC-VIS-006-chrome-custom-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Удаление чипа кликом мыши по иконке отмены (Chrome / Firefox / WebKit) | ✅ | Стандартный `locator.click()` (без `force`) проходит успешно во всех 3 движках (`locatorClickPassed: true`, `chipsAfterFirstClick: 2`, `Click count: 1`, `clickLite count: 1`, payload `{"type":"icon-trailing","value":"design"}`). | — |
| `TC-INT-002` | Удаление чипа клавишами `Enter` / `Space` и возврат к `placeholder` (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: после `Enter` остался `1` чип, после `Space` — `0` чипов, текст `"All chips removed"`, класс `d1-selectValue--placeholder: true`. | — |
| `TC-INT-003` | `Add Chip`, `Reset Chips` и синхронизация `click`/`clickLite` (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `Reset Chips` → `3`, `Add Chip` → `4`, повторный `Reset Chips` → `3`. | — |
| `TC-INT-004` | Переключатели `iconShow` и `multiple` (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `Icons: On → Off → On`: `0 → 3` ведущих иконок; `Mode: Multiple → Single → Multiple`: `"Design"` (`0` чипов) → `3` чипа. | — |
| `TC-INT-005` | Защищённое состояние `disabled` и клик по метке чипа (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: в `disabled` скрыты иконки отмены (`disabledTrailingCount: 0`), клик заблокирован (`disabledClickBlocked: true`); клик по метке активного чипа не удаляет элемент (`labelClickDelta: 0`). | — |
| `TC-INT-006` | `textCancel`, объектный `iconCancel` и слияние `iconAttrs` (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `customCancelAriaLabel: "Remove item"` (`delete`), `objCancelAriaLabel: "Custom object cancel"` (`cancel`), `noCancelTrailingCount: 0`, `customSmHasCustomClassOnLead: true`, `customSmHasCustomClassOnTrailing: true`, `iconHiddenLeadCount: 0`, `noIndexValues: ["a","b"]`, `multiDisabledTrailingCount: 0`. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Граничные значения (`0`, `'false'`, `label: ''`, `[]`, `NaN`, Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `placeholder: "Choose an option"`, `single: "Single Option"`, `zeroLabel: "0"`, `zeroFallback: "0"`, `falseString: "false"`, **`emptyLabelFallback: "fallback-val"`**, `emptyPlaceholder: "Empty list fallback"`, `emptyPlain: ""`, `nan: ""`, `singleDisabled: "Disabled single"`. | `![TC-VIS-004 Basic](./screenshots/TC-VIS-004-chrome-basic-closeup.png)` |
| `TC-BND-002` | Длинный Unicode, неразрывная строка, перенос чипов и XSS (Chrome / Firefox / WebKit) | ✅ | Одиночные строки обрезаны с `ellipsis` (`height: 24`, `parentOverflow: false`), 4 чипа в `240px` перенесены в 2 строки (`height: 56`, `parentOverflow: false`), локальный RTL зеркалирован (`rtlLocalTrailingLeft: true`), XSS показан буквально (`xssImgCount: 0`, `xssFlag: false`). | `![TC-VIS-007 Boundary](./screenshots/TC-VIS-007-chrome-boundary-closeup.png)` |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount, Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `unmountedCount: 0`, `remountedCount: 1`, `0` ошибок консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Матрица `1920×1080`–`375×812` (Chrome / Firefox / WebKit) | ✅ | `docOverflow: false`, `multiOverflows: 0`, `singleLeakOverflows: 0` на всех 5 разрешениях во всех 3 движках. | `![TC-RSP-001 375px](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome / Firefox / WebKit) | ✅ | `docScrollW === 320 === docClientW`, `docOverflow: false`, `multiOverflows: 0`, `singleLeakOverflows: 0` во всех 3 движках. | `![TC-RSP-002 320px](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `axe-core` в Light и Dark темах (Chrome) | ✅ | **`0` нарушений внутри `D1SelectValue`** в Light и Dark (`nested-interactive` полностью устранён: `chipRole: null`, `chipTabIndex: null`, `chipAriaDisabled: null`). *Примечания обёртки демо:* `heading-order` (`#ui-10007`, moderate) и `document-title` (`html`, serious). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 / 1.4.11 (Chrome, Light & Dark) | ✅ | Light / Dark: `placeholder` `6.29:1` / `6.61:1`, `single` `11.68:1` / `9.46:1`, `default-chip-label` `11.68:1` / `9.46:1`, `default-trailing` `6.29:1` / `6.61:1`, `custom-blue-label` `10.67:1` / `8.42:1`, `custom-blue-trailing` `5.98:1` / `6.00:1`, `custom-sm-label` `6.39:1` / `7.41:1`, `custom-sm-trailing` `3.35:1` / `4.47:1` (`>= 3:1` WCAG 1.4.11 для иконки). | — |
| `TC-A11Y-003` | Навигация `Tab` и `:focus-visible` (Chrome / Firefox / WebKit) | ⚠️ | Во всех 3 движках ровно **`3` таб-стопа на `3` чипа** (только `.d1-selectValue__trailing`), `:focus-visible: true`, чёткий `outline: 2px solid rgba(30, 64, 175, 0.72)`. *Примечание P3 (общий файл `Button/style.scss`):* из-за `margin-inline-start: -7.68px` на `__label ~ &__trailing` левая граница контура касается последнего символа метки (`gapToLabel: -7.67px` Chrome/WebKit, `-7.68px` Firefox). | `![TC-A11Y-003 Focus](./screenshots/TC-A11Y-003-chrome-focus-visible.png)` |
| `TC-A11Y-004` | Размер кликабельных целей WCAG 2.5.8 (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках все 4 варианта (`interactive-xs-trailing`, `custom-cancel-xs-trailing`, `custom-sm-trailing`, `object-cancel-xs-trailing`) имеют точный размер **`24×24px`** (`--d1-icon-width: 1.5rem`, `passes24x24: true`). | — |
| `TC-A11Y-005` | `prefers-reduced-motion: reduce` и `forced-colors: active` (Chrome) | ✅ | При `prefers-reduced-motion: reduce` (`matches: true`) `trailingTransition: "0s"`, `chipTransition: "0.15s"`. В `forced-colors: active` все чипы, метки и кнопки отмены остаются полностью читаемыми. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors-closeup.png)` |
| `TC-A11Y-006` | Интервал текста WCAG 1.4.12 (Chrome) | ✅ | `docOverflow: false`, `clippedMulti: 0`, `clippedChips: 0`. | — |

### LOG — Консоль, ошибки и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, `pageerror` и сеть (Chrome / Firefox / WebKit) | ✅ | `consoleErrors: 0`, `consoleWarnings: 0`, `pageErrors: 0`, `failedRequests: 0` во всех 3 движках. | — |

---

## 3. Engineering & UX Audit

- **Семантика DOM и доступность (`FAIL-1` закрыт):** `D1Chip` внутри `D1SelectValue` больше не навешивает `role="button"`, `tabindex="0"` и `aria-disabled="true"` при `readonly` с динамической иконкой отмены. Итоговая семантика чистая: один интерактивный элемент `span[role="button"][tabindex="0"][aria-label="Cancel"]` на чип, `0` нарушений `axe-core` внутри `D1SelectValue`, `3` таб-стопа вместо `6`, стандартный `locator.click()` работает нативно в Blink, Gecko и WebKit.
- **Эргономика и размеры целей (`FAIL-3` закрыт):** `--d1-icon-width: var(--d1-ref-spacing-6)` в [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/SelectValue/styleToken.scss) обеспечивает честные `24×24px` на всех вариантах (`xs` и `sm`).
- **Наблюдение по `:focus-visible` (`P3`, общий файл `Button/style.scss`):**
  - `packages/constructor/src/constructors/Button/style.scss` (`__label ~ &__trailing`) применяет `margin-inline-start: calc(var(--margin) - var(--padding))` (`-7.68px` на `xs`), ставя левую границу `24×24px` блока иконки вплотную к концу текста (`gapToLabel: -7.67px`). В результате `2px` внешний `:focus-visible`-контур касается правой части буквы `"n"` в `"Design"` и `"e"` в `"Selected Blue"` (хорошо видно на `TC-A11Y-003-chrome-focus-visible.png` и `TC-RSP-001-chrome-375x812.png`).
  - *Важно:* вариант `outline-offset: calc(var(--d1-ref-spacing-1) * -1)` (`-2px`) был визуально проверен через Playwright-превью и **отклонён**, так как для полноразмерных Material-иконок (`delete`, `cancel`) внутренняя рамка пересекает сам глиф иконки. Правильное системное решение — небольшой зазор на уровне `Button/style.scss` при `dynamic`-завершающей иконке (зафиксировано в `shared_fixes_needed`).
- **Контрастность, адаптивность и безопасность:** все контрастные пары проходят WCAG 1.4.3 / 1.4.11 в Light и Dark; перенос, `ellipsis`, RTL-зеркалирование, `320px` reflow (WCAG 1.4.10), text spacing (WCAG 1.4.12), `forced-colors`, `prefers-reduced-motion` и XSS-экранирование отработали безупречно во всех 3 движках.
- **Консистенция `disabled` single (`⚠️`):** в одиночном режиме `disabled: true` визуально не отличается от активного (`rgba(2, 6, 23, 0.8)`), так как компонент рассчитан на использование внутри `D1Select`/`D1Field`, где визуальное отключение применяет родительский контейнер.

---

## 4. Active Failure & Regression Log

Открытых дефектов (`❌`) нет. История исправлений и верификации:

- **✅ RESOLVED — `FAIL-1` (`P1`, Shared: `Button.ts`) — Вложенные интерактивные элементы и `aria-disabled="true"` на родителе кнопки отмены**
  - **Кейсы:** `TC-INT-001`, `TC-A11Y-001`, `TC-A11Y-003`
  - **Верификация (Stage 4 Regression, `2026-12-26`):** `chipRole: null`, `chipTabIndex: null`, `chipAriaDisabled: null`; `axe-core` внутри `D1SelectValue`: `0` нарушений (Light & Dark); `locator.click()` без `force`: `true` (Chrome `159`, Firefox `162`, WebKit `27.2`); `tabStops`: ровно `3` на `3` чипа во всех 3 движках.
- **✅ RESOLVED — `FAIL-2` (`P1`, `SelectValueDesign.tsx`) — `label: ''` не откатывался к `item.value`**
  - **Кейсы:** `TC-BND-001`
  - **Верификация (Stage 4 Regression, `2026-12-26`):** `sv-empty-label-fallback` рендерит `"fallback-val"` (Chrome `159`, Firefox `162`, WebKit `27.2`); Vitest `5/5` файлов, `18/18` тестов, `0` предупреждений.
- **✅ RESOLVED — `FAIL-3` (`P2`, `D1SelectValue/styleToken.scss`) — Размер `.d1-selectValue__trailing` был `21×21px` < `24×24px`**
  - **Кейсы:** `TC-A11Y-004`
  - **Верификация (Stage 4 Regression, `2026-12-26`):** все 4 варианта имеют точный размер **`24×24px`** (`--d1-icon-width: 1.5rem`) в Chrome `159`, Firefox `162`, WebKit `27.2`.
- **ℹ️ Non-blocking `P3` (`shared_fixes_needed`, `packages/constructor/src/constructors/Button/style.scss`) — Отрицательный `margin-inline-start` у `__label ~ &__trailing` при фокусе на `dynamic`-иконке**
  - **Кейсы:** `TC-A11Y-003`
  - **Суть:** `margin-inline-start: calc(var(--margin) - var(--padding))` (`-7.68px` на `xs`) располагает внешний `2px` `:focus-visible`-контур вплотную к последнему символу метки чипа.
  - **Рекомендация:** для динамической фокусируемой завершающей иконки в `Button/style.scss` предусмотреть небольшой зазор между `__label` и `__trailing`, не используя отрицательный `outline-offset` (чтобы не задевать глифы `delete`/`cancel`).
