# Отчёт о визуальном и функциональном тестировании: `Select` (`D1Select`)

## 1. Executive Summary

- **Целевой компонент:** `D1Select` ([D1Select.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Select/D1Select.vue)) ← `Select` ([Select.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Select/Select.ts), [SelectAbstract.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Select/SelectAbstract.ts), [SelectDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Select/SelectDesign.tsx), [SelectInput.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Select/SelectInput.ts))
- **URL стенда:** `http://127.0.0.1:4175/component-select` ([DemoSelectPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoSelectPage.vue))
- **Дата и время прогона:** `2026-12-26T04:35:29+07:00` (`macOS`, `2026-12-25T21:35:29.578Z`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, + CDP IME + rAF motion + `axe-core`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
- **Vitest (Stage 4 full regression):** `npx vitest run src/constructors/Select` — **`20/20` файлов, `146/146` тестов пройдено, `0` предупреждений/ошибок** (добавлены регрессионные тесты для `getSpaceValue()` и проброса `aria-label`/`aria-labelledby` в `Menu`).
- **Покрытие и итог:** **26 кейсов выполнено** (**`24 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Все ранее открытые дефекты (`TC-VIS-005` и `TC-A11Y-001`) подтверждены исправленными в собранном бандле `d1`:**
    1. `TC-VIS-005` (`Select.ts` `getSpaceValue()` + `FieldSpace.ts` `spaceValue`): `scoreboardValue: "First Option"` (`88.7px` Chrome/WebKit, `88.67px` Firefox), `#caption` (`"lang"`) расположен вплотную к `SelectValue` без перекрытия (динамический пересчёт проверен для `"Zero Option (0)"` `114.86px` и `"Tiếng Việt 🇻🇳 / Кириллица"` `205.5px`, а также в RTL).
    2. `TC-A11Y-001` (`SelectDesign.tsx` `renderMenu()` -> `MenuDesign.tsx`): открытое меню `Custom #label Slot` получает `aria-label="Select field 1"` на `<div role="listbox">`, **`0` нарушений `axe-core` внутри `D1Select`** в Light (закрыто + открытые меню `Standard`, `Multiple`, `Custom #label Slot`) и Dark (закрыто + открытое `Custom #label Slot`).
    3. `TC-INT-003` (`Select.ts` `editValue + filterMode`): фильтрует `8 -> 1` (`["Python"]`), сбрасывает при выборе и повторном открытии (`8`) во всех 3 движках.
    4. Утечка `ariamultiselectable="false"` на `<div>` (`SelectAbstract.ts`): `badAriaMultiselectCount: 0` во всех 3 движках.
  - **Предсуществующие замечания обёртки демо-страницы** (не считаются ошибками `D1Select`): `document-title` в `packages/demo/index.html`, `heading-order` (`D1Group` `h4` внутри `D1Page` `h1`) и `region` на портальном контейнере `#teleports` вне `<main>`.
  - **Компонент `Select` (`D1Select`) прошёл полный регрессионный прогон: `0 ❌`, Grade A.**

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все `52` поля `D1Select` отрендерены без переполнения (`overflows: []`), `52` `role="combobox"` строго на `<input>` (`nonInputComboboxes: 0`, `selectValueComboboxCount: 0`), `badAriaMultiselectCount: 0` во всех 3 движках. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-light-1440x900.png)` `![TC-VIS-001 WebKit](./screenshots/TC-VIS-001-webkit-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Все поверхности, границы, иконки и тексты читаемы во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Стрелки, `Arrow Carousel`, `Arrow Stepper`, `Cancel Always`, лейблы, `#caption` (`langFirst Option [PRE] ★`, `0.2px` Chrome / `0.21px` WebKit / `0px` Firefox) зеркально выровнены без перекрытий во всех 3 движках. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Внешние виды, размеры, палитры, `width="260px"`, `block` (Chrome) | ✅ | `Classic`, `Filled`, `Outlined`, `Tonal`, `Boxed`, `Basic`, `sm`/`md`/`lg`/`display`, `Palette Blue`/`Emerald`/`Red`, `260px` и `Block Width` отображаются корректно без клиппинга. | `![TC-VIS-004 Appearances](./screenshots/TC-VIS-004-chrome-appearances-closeup.png)` |
| `TC-VIS-005` | Слоты (`#label`, `#prefix`, `#suffix`, `#caption`, `#leading`, `#trailing`, `#title`, `#contextTop`, `#contextBottom`, `#footer`) и `hideList` (Chrome / Firefox / WebKit) | ✅ | **Фикс `FAIL-1` подтверждён:** `#caption` (`"lang"`) расположен вплотную к `SelectValue` (`"First Option"`) без перекрытия (по правилу `ai-memory.md` #29 — без CSS `gap` для суффиксов единиц). Измерения: `scoreboardValue="First Option"`, `scoreboardWidth=88.7px` (FF `88.67px`), субпиксельный кернинг `0.22px` Chrome / `0.21px` WebKit / `0px` Firefox; динамический пересчёт проверен для `"Zero Option (0)"` (`114.86px`) и `"Tiếng Việt 🇻🇳 / Кириллица"` (`205.5px`). Все слоты меню и `hideList` отображаются корректно. | `![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-closeup.png)` `![TC-VIS-005 Open Menu](./screenshots/TC-VIS-005-chrome-open-menu-slots.png)` |
| `TC-VIS-006` | Состояния (`disabled`, `readonly`, `focus`, `loading`, `Validation Error`, `skeleton`) и стили выбора (Chrome / Firefox / WebKit) | ✅ | Все состояния визуально различимы и чисты. | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Открытие меню, выбор опции, `v-model`, `Set 0`, очистка и повторный выбор (Chrome / Firefox / WebKit) | ✅ | `singleOpenListboxCount: 1`, `aria-expanded`: `"true"` → `"false"`, `aria-multiselectable="false"`, `Single Value`: `option1` → `0` → `""` → `option2` синхронно во всех 3 браузерах. | — |
| `TC-INT-002` | Множественный выбор (`multiple`, `max=3`), лимит и `cancel` (Chrome / Firefox / WebKit) | ✅ | `aria-multiselectable="true"`; 4-я опция получает `aria-disabled="true"` и не добавляется (`[ "option1", "unicode", 0 ]`); клик по `.d1-field__cancel` сбрасывает выбор (`Multiple Value:`) во всех 3 браузерах. | — |
| `TC-INT-003` | `editValue + filterMode` и `showSearch + filterMode` (Chrome / Firefox / WebKit) | ✅ | `showSearch + filterMode` фильтрует (`searchFilteredCount: 1`); `editValue + filterMode` при вводе `"py"` открывает список (`editOpenListboxCount: 1`), фильтрует до **`1` опции `["Python"]`** с подсветкой `"Py"`, выбор обновляет `Editable: py`, повторное открытие сбрасывает фильтр (`editReopenCount: 8`) во всех 3 движках. | `![TC-INT-003 Filter](./screenshots/TC-INT-003-chrome-editvalue-filter.png)` |
| `TC-INT-004` | Навигация стрелками (`arrow="carousel"` / `arrow="stepper"`) (Chrome / Firefox / WebKit) | ✅ | `Carousel`: `js` → `ts`; `Stepper`: `py` → `java` во всех 3 браузерах. | — |
| `TC-INT-005` | Дублирующиеся лейблы и отключённая опция внутри списка (Chrome / Firefox / WebKit) | ✅ | Клик по первому `"Duplicate Label"` сохраняет `dup-1`; принудительный клик по `Disabled Option` (`aria-disabled="true"`) не меняет `Single Value: option2` во всех 3 браузерах. | — |
| `TC-INT-006` | Защищённые состояния (`disabled + editValue`, `readonly + editValue`, динамические переключатели) (Chrome / Firefox / WebKit) | ✅ | `disabledEditDisabled: true`, `readonlyEditAttr: true`, меню не открывается (`disEditOpenedMenu: 0`, `roEditOpenedMenu: 0`); `dynamicDisabledState: true`, `dynamicReadonlyState: true` во всех 3 браузерах. | — |
| `TC-INT-007` | Интеграция `<D1Form>` (invalid / valid submit / reset) (Chrome / Firefox / WebKit) | ✅ | Пустой submit → `Form invalid (blocked)`, после выбора `TypeScript` → `Submitted: {"primaryLanguage":"ts"}`, `Reset D1Form` → `Form reset` во всех 3 браузерах. | — |
| `TC-INT-008` | Expose API (`toOpen`, `toClose`, `setValue`, `clear`, `toFocus`) и события (Chrome / Firefox / WebKit) | ⚠️ | `toOpen()` → `open=true`, `setValue('option1')` → `value="option1", open=false`, `clear()` → `value=undefined`, `toFocus()` → фокус на `Exposed Select`, события фиксируются (`Last Event: focus` после возврата фокуса) во всех 3 движках. **Наблюдение по таймингу `toClose()` (`WindowOpen`):** сразу после `await toClose()` вызов `getOpen()` возвращает `open=true`, а через `400ms` DOM меню закрыт (`exposeOpenCountAfterClose: 0`) и `Read Expose` показывает `open=false`. | — |
| `TC-INT-009` | Нативная CDP IME-композиция (`editValue`, Chrome) | ✅ | После `imeSetComposition('Tiếng')` → `imeSetComposition('Tiếng Việt')` → `insertText('Tiếng Việt')` → `insertText(' 日本語')` значение `<input>` и модели `Editable` полностью синхронизированы: `"Tiếng Việt 日本語"` без дублирования. | — |
| `TC-INT-010` | Покадровая rAF-анимация открытия/закрытия и прерывание (Chrome) | ✅ | `frameCount: 49`, `invalidHeights: 0`, `maxHeight: 320px`, `finalOpenCount: 0` после серии прерываний `click` / `Escape`. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `0`, `[]`, фабрики `() => []` / `() => list`, `hideList`, длинный текст, Unicode (Chrome / Firefox / WebKit) | ✅ | `Zero Value (0)` имеет `d1-field--isValue` и текст `"Zero Option (0)"`; `emptyOpened: 0`, `emptyFactoryOpened: 0`, `populatedFactoryOpened: 1`; `hideList` отображает баннер без опций (`hideListOptionsCount: 0`); переполнений в `240px` нет во всех 3 браузерах. | — |
| `TC-BND-002` | XSS-экранирование (`<img src=x onerror=alert(1)>`) (Chrome / Firefox / WebKit) | ✅ | Выведено буквально как текст (`text: "<img src=x onerror=alert(1)>"`), `xssImgCount: 0` во всех 3 браузерах. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount при открытом меню / remount) (Chrome) | ✅ | При клике на `Unmount (v-if)` при открытом меню: `openBefore: 1` → `totalUnmounted: 51`, `openAfterUnmount: 0`; после `Mount (v-if)`: `totalRemounted: 52`, `dynRemounted: 1`, `0` ошибок консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` (`scrollWidth === clientWidth`) на всех 5 разрешениях во всех 3 движках. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth: 320 === clientWidth: 320`, `overflow: false`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light (закрыто + открытые меню `Standard`, `Multiple`, `Custom #label Slot`) & Dark (закрыто + открытое `Custom #label Slot`) (Chrome) | ✅ | **Фикс `FAIL-3` подтверждён:** **`0` нарушений `axe-core` внутри `D1Select`** во всех проверенных состояниях! На открытом меню `Custom #label Slot` `<div role="listbox" aria-label="Select field 1" aria-multiselectable="false">` имеет корректное доступное имя. Вне компонента — только предсуществующие замечания обёртки демо (`document-title`, `heading-order` `#ui-10007`, `region` на портале `#teleports`). | `![TC-VIS-005 Open Menu](./screenshots/TC-VIS-005-chrome-open-menu-slots.png)` |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, с учётом alpha-композитинга, Chrome) | ✅ | Light: `label` `20.17:1`, `value` `20.17:1`, `helper` `6.27:1`, `validation` `7.17:1`; Dark: `label` `13.98:1`, `value` `13.98:1`, `helper` `6.64:1`, `validation` `8.78:1` (все ≥ `4.5:1`). | — |
| `TC-A11Y-003` | ARIA, клавиатурный `:focus-visible`, `ArrowDown`/`Enter`/`Escape`, цели `>= 24×24px` (Chrome) | ✅ | `52` `role="combobox"` строго на `<input>`, `aria-invalid="true"`, `aria-describedby="ui-10193"` (`describedElExists: true`), `isFocusVisible: true`, `outline: "1px auto rgb(0, 95, 204)"`, `kbdOpenCount: 1`, `kbdClosedCount: 0`, `kbdFocusRestored: true`, `ArrowDown`+`ArrowDown`+`Enter` выбрал `"TypeScript"`, `input`: `266×48px`, `cancel`: `24×24px`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ⚠️ | `reducedMotionTransition: "0s"`; WCAG 1.4.12 (`640px`): `overflow: false`; `forced-colors: active` контрастен по всем границам и текстам, **однако** у `Arrow Stepper` иконка уменьшения `−` (`.d1-field__previous`) имеет пустой текстовый узел и визуально не отображается в `forced-colors: active` (при видимой `+`, общий `D1Field`/`D1Icon`). | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` Quirks Mode notices, `0` page errors, `0` failed requests во всех 3 движках. | — |

---

## 3. Engineering & UX Audit

- **Все исправления подтверждены в собранном бандле `d1` (Stage 4 Full Regression):**
  1. [Select.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Select/Select.ts): `getSpaceValue()` корректно передаёт отображаемую метку выбранной опции в `FieldSpace.ts` (`spaceValue`), полностью устранив визуальное наложение `#caption` (`"lang"`) на `SelectValue` как при инициализации, так и при динамической смене значений (`First Option` → `Zero Option (0)` → `Tiếng Việt 🇻🇳 / Кириллица`) и в RTL.
  2. [SelectDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Select/SelectDesign.tsx): `renderMenu()` пробрасывает `aria-label`/`aria-labelledby` с хоста в `Menu`, полностью устранив нарушение `aria-input-field-name` на `role="listbox"` при использовании слота `#label`.
  3. `Select.ts` (`editValue + filterMode`) и `SelectAbstract.ts` (`ariaMultiselectable` → `listAttrs`) стабильно работают во всех 3 движках; CDP IME-композиция и rAF-анимация прерывания работают без ошибок.
  4. Визуальный осмотр всех ключевых скриншотов (`TC-VIS-001`..`006`, `TC-INT-003`, `TC-RSP-001`..`002`, `TC-A11Y-004`) подтвердил отсутствие клиппинга, наложений, сломанных иконок (кроме отмеченного `forced-colors` минуса в общем `D1Field`) и невидимого текста.
- **Некритичные наблюдения вне конструктора `Select` (вынесены в `shared_fixes_needed`):**
  1. `TC-INT-008` (`WindowOpen.toClose()`): сразу после `await toClose()` `getOpen()` ещё возвращает `true`, переходя в `false` после завершения анимации закрытия (`~350–400ms`).
  2. `TC-A11Y-004` (`D1Field` / `FieldIcons.ts` / `D1Icon`): в `forced-colors: active` у `Arrow Stepper` иконка уменьшения `−` (`.d1-field__previous`) теряет видимость (пустой текстовый узел `text: ""`, в отличие от шрифтовой иконки `add`).
  3. Внешние обёртки демо (`packages/demo/index.html` `document-title`, `D1Group` `h4` внутри `D1Page` `h1` `heading-order`, портал `#teleports` `region`) не относятся к `D1Select`.

---

## 4. Active Failure & Regression Log

- **Активных сбоев `Select` (`D1Select`): `0`.**
- **`[FAIL-1]` `TC-VIS-005` (`P1`, ✅ закрыт в Stage 4):**
  - Исправлено через `Field/props.ts` + `Field/FieldSpace.ts` (`spaceValue`) + `Select.ts` (`getSpaceValue()`). Подтверждено в Chrome (`0.22px` субпиксельный кернинг, `scoreboardWidth=88.7px`, динамически `114.86px` / `205.5px`), Firefox (`0px`) и WebKit (`0.21px`), LTR и RTL.
- **`[FAIL-2]` `TC-INT-003` (`P1`, ✅ закрыт в Stage 4):**
  - Подтверждено во всех 3 движках (`editOpenListboxCount: 1`, `editFilteredCount: 1`, `["Python"]`, `editReopenCount: 8`).
- **`[FAIL-3]` `TC-A11Y-001` (`P1`, ✅ закрыт в Stage 4):**
  - Подтверждено `badAriaMultiselectCount: 0` во всех 3 движках, `aria-label="Select field 1"` на открытом `role="listbox"` в `Custom #label Slot`, и `0` нарушений `axe-core` внутри `D1Select` в Light и Dark темах.
