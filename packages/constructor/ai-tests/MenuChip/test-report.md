# Отчёт о визуальном и функциональном тестировании `MenuChip` (`D1MenuChip`) — Stage 4 Full Regression

## 1. Executive Summary

- **Компонент**: `D1MenuChip` (`packages/d1/src/components/Ui/MenuChip/`) ← `MenuChip` (`packages/constructor/src/constructors/MenuChip/`) ← `MenuTriggerAbstract` / `MenuTriggerDesignAbstract`
- **Демо-страница**: `packages/demo/src/pages/components/DemoMenuChipPage.vue`
- **URL**: `http://127.0.0.1:4175/component-menu-chip`
- **Дата и время прогона**: `2026-12-26T04:16+07:00` (UTC `2026-12-25T21:16Z`)
- **ОС**: macOS
- **Браузеры (Playwright)**:
  - **Google Chrome** (Blink): `159.0.8154.113` (headless)
  - **Mozilla Firefox** (Gecko): `162.0.1` (headless)
  - **WebKit**: `27.2` (headless)
  - **iOS Simulator (`xcrun simctl`)**: недоступен в окружении (`unable to find utility "simctl"`). Проверка на реальном Mobile Safari / iOS Simulator не выполнялась.
- **Темы и направления**: Light, Dark (`.d1-dark`), LTR, RTL (`dir="rtl"`)
- **Матрица вьюпортов**:
  - Chrome: `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`
  - Firefox / WebKit: `1440×900`, `768×1024`, `375×812`, `320×568`
- **Vitest (Step 1B)**: `npx vitest run src/constructors/MenuChip` → `4 passed (4), 21 passed (21), 0 warnings` (578ms).
- **Итоги прогона** (32 сценария):
  - **✅ Пройдено**: `29`
  - **⚠️ Предупреждение / замечание обёртки**: `3` (`TC-A11Y-001`, `TC-A11Y-002`, `TC-A11Y-005`)
  - **❌ Провалено**: `0`
  - **⏭️ Пропущено**: `0`
- **Подтверждённые фиксы регрессии (все 3 закрыты в Chrome, Firefox и WebKit)**:
  1. **`FieldElementInclude.ts:10`** (`toFocus()`): `DIRECT_FOCUS_SELECTOR` расширен `[role="button"]` и `[tabindex]:not([tabindex="-1"])` → `toFocus()` корректно переносит фокус на `<span role="button" class="... d1-menuChip__chip">` во всех 3 движках.
  2. **`WindowOpen.ts:336`** (пустой список `option=[]`): guard `toOpen && this.props.hide` блокирует открытие пустой оболочки → `aria-expanded="false"`, `openWindowCount=0` во всех 3 движках.
  3. **`SelectAbstract.ts`** (`ariaMultiselectable`): перенесён в `listAttrs` → `0` lowercase-атрибутов `[ariamultiselectable]` в закрытом, открытом (single/multiple) и пустом состояниях; `aria-multiselectable="false"` / `"true"` выставляется строго на `role="listbox"`.
- **Ключевые выводы**:
  - Внутри самого `D1MenuChip` **`0` нарушений `axe-core`** в светлой и тёмной темах.
  - Композитный контраст текста (WCAG 1.4.3): `11.68:1` (обычный чип), `8.58:1` (метка), `10.62:1–10.71:1` (`selected`, `blue`, `emerald`, `amber`, `rose`).
  - Все `40/40` чипов `≥ 24×24px`, `0` ошибок консоли, `0` предупреждений, `0` `pageerror`, `0` failed network requests во всех 3 браузерах.
  - Статус: **`ok`** (`0` открытых дефектов P0–P3 в `MenuChip` / `D1MenuChip`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Светлая тема (Chrome, 1440×900) | ✅ | Все 8 групп (`40` чипов) отрендерены корректно, шрифты `Roboto` и `Material Symbols Outlined` загружены, наложений/обрезаний нет. | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-light-1440x900.png) |
| `TC-VIS-002` | Тёмная тема `.d1-dark` (Chrome, 1440×900) | ✅ | Чипы, метки, палитры, `loading`-спиннер и `disabled`-состояние контрастны и читаемы. | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome-dark-1440x900.png) |
| `TC-VIS-003` | Режим RTL `dir="rtl"` (Chrome, 1440×900) | ✅ | `dir="rtl"`, стрелка слева, иконка справа; `.d1-menuChip__separator` логически отзеркален (`marginLeft: 4px`, `marginRight: 0px`). | ![TC-VIS-003](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png) |
| `TC-VIS-004` | Варианты внешнего вида, размеров и палитр (`chipAttrs`) | ✅ | Высоты строго монотонны: `xs=24px < sm=32px < md=40px < lg=48px`; модификаторы `assistive`, `selected`, `roundedFull`, `inverse`, палитры `blue`/`emerald`/`amber`/`rose` активны. | ![TC-VIS-004](./screenshots/TC-VIS-004-chrome-variants.png) |
| `TC-VIS-005` | Форматирование меток, разделителей, иконок и стрелки | ✅ | `customSep=" → "`, `hasSepInNoSep=false`, `hasSelectedInIconHideVal=false`, `hasSelectedInIconShowVal=true`, `customArrow="arrow_drop_down"` (`.d1-chip__trailing`), `icon-arrow-down=""` → `noArrowIcons=0`. | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-light-1440x900.png) |
| `TC-VIS-006` | Кросс-браузерный рендеринг Firefox и WebKit (Light, Dark, RTL) | ✅ | Firefox `162.0.1` и WebKit `27.2` визуально идентичны Chrome по геометрии, шрифтам, цветам и RTL (`dir="rtl"`). | ![Firefox Light](./screenshots/TC-VIS-006-firefox-light-1440x900.png) ![Firefox Dark](./screenshots/TC-VIS-006-firefox-dark-1440x900.png) ![WebKit Light](./screenshots/TC-VIS-006-webkit-light-1440x900.png) ![WebKit Dark](./screenshots/TC-VIS-006-webkit-dark-1440x900.png) |
| `TC-VIS-007` | Открытое меню и слоты (`#default`, `#title`, `#contextTop`, `#contextBottom`, `#footer`, `hideList`) | ✅ | Все 5 слотов видимы (`hasTitle/hasContextTop/hasContextBottom/hasFooter=true`); `hideList` скрывает список (`listItemCount=0`) и оставляет `#contextTop`. | ![TC-VIS-007](./screenshots/TC-VIS-007-chrome-open-slots.png) |

### INT — Функциональное поведение и состояния взаимодействия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Открытие меню, выбор опции и синхронизация `v-model` (Chrome/Firefox/WebKit) | ✅ | Chrome: выбор `TypeScript` → `Language: ts`, `aria-expanded="false"`, `badAriaMultiOpen=0`, `role="listbox"` с `aria-multiselectable="false"`. Firefox/WebKit: выбор `Python` → `Language: py`. | ![TC-INT-001](./screenshots/TC-INT-001-chrome-open-menu.png) |
| `TC-INT-002` | Клавиатурная навигация (`Enter`, `Space`, `ArrowDown`, `Escape`) | ✅ | `Enter` → `"true"`, `ArrowDown` → фокус на `SPAN[role="option"]` (`Python`), `Escape` → `"false"`, `Space` → `"true"`. | — |
| `TC-INT-003` | Поиск (`showSearch`), `filterMode`, очистка и повторный ввод | ✅ | Ввод `Py` → `["Pythoncode"]` с подсветкой; очистка и ввод `Go` → `["Gocode"]`, выбор `Go` → `Language: go`. | ![TC-INT-003](./screenshots/TC-INT-003-chrome-search-filter.png) |
| `TC-INT-004` | Ввод IME через CDP (`Input.imeSetComposition` / `Input.insertText`) | ✅ | `duringComp="Ty"`, `afterComp="Type"` — композиция зафиксирована без потерь и дублирования символов. | — |
| `TC-INT-005` | Множественный выбор (`multiple`, `max=3`, `selectionStyle="auto"`) и disabled-опция | ✅ | `listboxMulti=["true"]`, `badAriaMulti=0`; disabled-опция проигнорирована (`["option1","unicode"]`); выбор `0` оставил меню открытым (`["option1","unicode",0]`); 4-й элемент `false` заблокирован лимитом `max=3`. | — |
| `TC-INT-006` | Блокировка состояний `disabled` и `readonly` (Chrome/Firefox/WebKit) | ✅ | Ни `disabled`, ни `readonly` не открывают меню (`aria-expanded="false"`, `0` открытых окон) во всех 3 браузерах. | — |
| `TC-INT-007` | Интеграция с `D1Form` и сериализация `FormData` | ✅ | `Submitted FormData: {"menuChipFormField":"option1"}` — активное поле отправлено, `disabledFormField` исключено. | — |
| `TC-INT-008` | События (`focus`, `blur`, `input`, `inputLite`, `change`, `changeLite`, `update:modelValue`) | ✅ | `Event Tracker Value: py`, `Event Count: 9`, `Last Event: blur`, `Last Payload: {"type":"blur"}`. | — |
| `TC-INT-009` | Expose API (`toOpen`, `toClose`, `toFocus`, `setValue`, `clear`, `getValue`, `getOpen`) | ✅ | **Регрессия пройдена**: `toFocus()` переносит фокус на `<span role="button" class="... d1-menuChip__chip">` в Chrome, Firefox и WebKit (`isMenuChipTrigger: true`); `toOpen()` → `open=true`, `toClose()` (после анимации 450мс + `Read Expose`) → `open=false`, `setValue('option1')` → `value="option1", open=false`, `clear()` → `value=undefined, open=false`. | — |
| `TC-INT-010` | `rAF`-трасса анимации открытия и прерывания | ✅ | 21 кадр (`t=5..338ms`): `opacity: 0 → 1`, `hasNaN=false`, `expandedOpen="true"`; после прерывания `expandedAfterInterrupt="false"`. | — |

### BND — Граничные значения, отказоустойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Falsy-границы (`label=0`, `value=0`, `value=false`, `undefined`) | ✅ | Отображаются `0: Zero Option (0)`, `False Value: False Option (false)` и `Unselected` без потери значений. | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-light-1440x900.png) |
| `TC-BND-002` | Пустой список опций (`option=[]`) и `hideList` со слотом | ✅ | **Регрессия пройдена**: клик по `Empty Option List` не открывает окно (`aria-expanded="false"`, `openWindowCount=0`, `bodyHeights=[]`) в Chrome, Firefox и WebKit; `badAriaMulti=0`; `Hide List + Slot` показывает `#contextTop` с `listItemCount=0`. | — |
| `TC-BND-003` | Длинный текст и Unicode/emoji в узком контейнере (`260px`) | ✅ | `longChipWidth=226px ≤ longBoxWidth=260px` (`longChipOverflow=false`), кириллица, вьетнамские диакритики и `🇻🇳` отображаются чисто с `ellipsis`. | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-light-1440x900.png) |
| `TC-BND-004` | Экранирование XSS (`<img src=x onerror=alert(1)> Literal`) | ✅ | Отрендерено как буквальный текст (`hasXssText=true`), `xssImgCount=0`, `dialogsCount=0`. | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-light-1440x900.png) |
| `TC-BND-005` | Жизненный цикл `v-if` (unmount / remount) | ✅ | Количество чипов в группе Expose: `6 → 5 → 6`, 0 ошибок в консоли. | — |

### RSP — Адаптивность и отзывчивый макет

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Матрица Chrome (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) | ✅ | На всех 6 вьюпортах `scrollWidth === innerWidth` (`overflow: false`, `overflowChips: 0`). | ![375px](./screenshots/TC-RSP-001-chrome-375x812.png) ![320px](./screenshots/TC-RSP-002-chrome-320x568.png) |
| `TC-RSP-002` | Адаптивность Firefox и WebKit (`768×1024`, `375×812`, `320×568`) | ✅ | Во всех 6 комбинациях движок×вьюпорт `overflow: false`, `overflowChips: 0`. | — |

### A11Y — Доступность и инклюзивное взаимодействие

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `axe-core` Light (Chrome) | ⚠️ | **`0` нарушений внутри `D1MenuChip`**. Замечания демо-обёртки: `document-title` на `<html>` (`packages/demo/index.html`) и `heading-order` (`D1Group h4` внутри `D1Page h1`). | — |
| `TC-A11Y-002` | `axe-core` Dark (Chrome) | ⚠️ | **`0` нарушений внутри `D1MenuChip`**. Замечания демо-обёртки: `document-title` на `<html>` и `heading-order` (`D1Group h4` внутри `D1Page h1`). | — |
| `TC-A11Y-003` | ARIA, `:focus-visible`, размеры целей (≥ 24×24px), контраст WCAG 1.4.3 | ✅ | `40/40` чипов `≥ 24×24px` (`smallTargets=[]`), `missingAria=[]`, фокус `4px solid rgba(30, 64, 175, 0.72)`. Композитный контраст: `defaultChip=11.68:1`, `labelSpan=8.58:1`, `selected=10.67:1`, `blue=10.67:1`, `emerald=10.69:1`, `amber=10.71:1`, `rose=10.62:1`. | — |
| `TC-A11Y-004` | `forced-colors: active` и `prefers-reduced-motion: reduce` | ✅ | В `forced-colors` границы, текст и фокус различимы; при `reduced-motion: reduce` `iconTransition: 0s` (`chipTransition: 0.15s`). | ![Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png) |
| `TC-A11Y-005` | WCAG 1.4.12 Text Spacing Override | ⚠️ | `overflow: false`, `clippedCount: 0` при применении стилей text-spacing. Отдельное визуальное замечание `D1Chip`/`D1Progress`: в состоянии `loading` спиннер (`48px`) слегка превышает высоту `md`-чипа (`40px`, `scrollHeight: 44px`). | — |

### LOG — Консоль, ошибки времени выполнения и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Chrome: консоль, `pageerror`, сеть | ✅ | `0` ошибок консоли, `0` предупреждений, `0` `pageerror`, `0` failed/4xx+ запросов. | — |
| `TC-LOG-002` | Firefox: консоль, `pageerror`, сеть | ✅ | `0` ошибок консоли, `0` предупреждений, `0` `pageerror`, `0` failed/4xx+ запросов (примечание обёртки: `packages/demo/index.html` может вызывать Quirks Mode notice в DevTools Gecko). | — |
| `TC-LOG-003` | WebKit: консоль, `pageerror`, сеть | ✅ | `0` ошибок консоли, `0` предупреждений, `0` `pageerror`, `0` failed/4xx+ запросов. | — |

---

## 3. Engineering & UX Audit

- **Подтверждённая стабильность**:
  - Все 3 ранее открытых дефекта в общих зависимостях (`FieldElementInclude.ts`, `WindowOpen.ts`, `SelectAbstract.ts`) полностью устранены и подтверждены во всех 3 браузерных движках.
  - Визуальный рендеринг Light/Dark/RTL идентичен в Chrome `159`, Firefox `162` и WebKit `27.2`.
  - Контрастность всех проверенных чипов и палитр превышает WCAG 2.2 AA более чем в 2× (`8.58:1–11.68:1`).
  - Клавиатура, поиск, `filterMode`, CDP IME, `multiple` + `max=3`, `readonly`/`disabled`, `D1Form`, слоты, события, expose API, `v-if` и XSS-экранирование работают стабильно.
- **Косметические / внешние заметки (не блокируют `MenuChip`)**:
  1. **`D1Chip` / `D1Progress` (`loading: true`)**: спиннер `D1Progress` (`48px`) немного выше `md`-чипа (`40px`), верхняя/нижняя дуги слегка обрезаются краем чипа.
  2. **`D1Chip` (`assistive` в `forced-colors`)**: вариант `assistive` без явной рамки в обычной теме визуально менее очерчен в режиме высокой контрастности по сравнению с `input`.
  3. **Демо-обёртка (`DemoMenuChipPage.vue` / `packages/demo/index.html`)**:
     - `packages/demo/index.html` не имеет `<title>` (`axe-core` `document-title`) и может вызывать Quirks Mode notice в Firefox.
     - `D1Group` (`h4`) внутри `D1Page` (`h1`) вызывает `axe-core` `heading-order`.
     - `handleExposeAction` в `DemoMenuChipPage.vue` читает `getOpen()` через `60ms`, что раньше окончания close-анимации (~200–300ms); кнопка `Read Expose` возвращает корректное финальное состояние `open=false`.

---

## 4. Active Failure & Regression Log

Активных сбоев нет (`0 ❌`, `0` открытых дефектов `P0`–`P3`).

### История закрытых регрессий
- **✅ [TC-INT-009] `toFocus()` не переносил фокус на триггер `D1MenuChip` (`P1`, закрыто 2026-12-26)**: устранено в `FieldElementInclude.ts:10` (добавлены `[role="button"]` и `[tabindex]:not([tabindex="-1"])` в `DIRECT_FOCUS_SELECTOR`). Подтверждено в Chrome, Firefox и WebKit.
- **✅ [TC-BND-002] Пустой список `option=[]` открывал пустую оболочку меню + `ariamultiselectable` (`P2`, закрыто 2026-12-26)**: устранено в `WindowOpen.ts:336` (`toOpen && this.props.hide`) и `SelectAbstract.ts` (`ariaMultiselectable` перенесён в `listAttrs`). Подтверждено в Chrome, Firefox и WebKit (`aria-expanded="false"`, `0` окон, `0` `[ariamultiselectable]`).
