# Test Report: `D1MenuCountry` (`MenuCountry`)

## 1. Executive Summary

- **Компонент:** `D1MenuCountry` (`packages/d1/src/components/Ui/MenuCountry`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/MenuCountry`)
- **URL стенда:** `http://localhost:3002/component-menu-country` (`packages/demo/src/pages/components/DemoMenuCountryPage.vue`, чистый `packages/d1/dist` без CSR-патчей)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Связанное код-ревью:** [code_review_MenuCountry.md](../code_review_MenuCountry.md) *(статус: **`99/100 A, Fast Track`** — `FAIL-001` исправлен, поведение `DO`/`VA` задокументировано)*
- **Дата прогона:** `2026-12-23` (`UTC+7`, полная регрессия на реально пересобранных `@dxtmisha/constructor` и `@dxtmisha/d1` без патчей и CSS-инъекций)
- **Окружение:** Puppeteer headless `Chrome/160.0.8195.19` (Blink), macOS, `deviceScaleFactor: 1`, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), `1440×900` / `768×1024` / `375×812` / `320×568`.
- **Ограничения среды:** `xcrun simctl` недоступен — **iOS Simulator** не проверялся. **Firefox / WebKit** не запускались.
- **Сводка (`16` сценариев):**
  - ✅ Passed: **16** (`TC-VIS-001..003`, `TC-INT-001..009`, `TC-BND-001`, `TC-RSP-001`, `TC-A11Y-001`, `TC-LOG-001`)
  - ⚠️ Warning / Partial: **0**
  - ❌ Failed: **0**

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | `14` секций. `Basic Usage`: `259` стран, поиск есть, `brokenIcons: 0`, флаги `21×21px` (`d1-icon--square d1-icon--rounded--full`). `Phone Dial Codes`: чистая сетка флагов и кодов `+33`, `+49`, `+81`, `+7`, `+44`, `+1`, `+84`. | ![Basic Open](./screenshots/TC-VIS-001-chromium-basic-open.png) ![Embedded](./screenshots/TC-VIS-001-chromium-embedded.png) |
| `TC-VIS-002` | Dark (`html.d1-dark`, `1440×900`) | ✅ | Контраст меню, поиска, флагов и кнопок читаемый. | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-1440x900-dark.png) |
| `TC-VIS-003` | RTL (`html[dir="rtl"]`, `1440×900`) | ✅ | `overflowsDoc: false`, флаги справа. На чистом `packages/d1/dist` (без CSS-инъекций): `.d1-listItem__caption` и `.d1-listGroup__list .d1-listItem__label` имеют `direction: ltr; unicode-bidi: isolate` — отображаются **`+86`, `+33`, `+49`, `+81`, `+7`, `+44`, `+1`, `+84`** и вложенный **`+1-829`**, а заголовок `Dominican Republic` остаётся `direction: rtl`. | ![TC-VIS-003 Fixed](./screenshots/TC-VIS-003-chromium-1440x900-rtl-fixed.png) ![DO Subcode Fixed](./screenshots/TC-VIS-003-chromium-do-subcode-rtl-fixed.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | `Filtered List` (`8` → `3` → `[]`) | ✅ | В popup: `8` стран → `3` (`Canada`, `Mexico`, `United States`) → `Empty List` возвращает полный список (`259`). | - |
| `TC-INT-002` | `Phone Dial Codes & Alternative Code Groups` | ✅ | Группы `DO` и `VA` отображаются со стрелкой раскрытия; поиск `'1-829'` и выбор `+1-829` устанавливает `selectedSearchMode: DO-1-829`. Поведение `selectedNames.value[0]` (`'+1-809'` / `'+1-829'`, название страны в `detail.label`) задокументировано в `MenuCountryList.ts` и `menuCountry.{en,ru}.mdx`. | ![TC-INT-002](./screenshots/TC-INT-002-chromium-phone-codes.png) |
| `TC-INT-003` | `Language Localization` (`en`/`ru`/`vi`/`fr`) | ✅ | `en`: `Vietnam`, `ru`: `Вьетнам`, `vi`: `Việt Nam`, `fr`: `Viêt Nam`; `selected: VN` сохраняется. | - |
| `TC-INT-004` | `Selection Modes` (`byValue`, `byKey`, `Array`, `modelSelected`) | ✅ | `selectedByValue: US`, `selectedByKey: GB`, `selectedMultiple: ["US","VN"]`, клик `Vietnam` в `v-model:model-selected` → `selectedModelSelected: VN`. | - |
| `TC-INT-005` | `Programmatic v-model Mutation` | ✅ | `Set JP` → `selectedMutation: JP`; `Clear Selection` → `selectedMutation: ''`. | - |
| `TC-INT-006` | `Search Options & Focus Control` | ✅ | В popup `Filter Search (min 2)`: `'1-829'` и `'1829'` оба находят `["Dominican Republic...", "+1-829"]`. `No Search`: `noSearchHasInput: false`. Возврат фокуса после `Escape`: `focusReturnedOnFilter: true`; при `disable-focus-return`: `focusReturnedWhenDisabled: false`. | - |
| `TC-INT-007` | `Disabled State`, `Embedded & Search` и 5 слотов | ✅ | `disabledAttr: true`, `disabledOpenedPopup: false`. Все 5 слотов (`control`, `title`, `contextTop`, `contextBottom`, `footer` с `Done`) отрендерены корректно. | - |
| `TC-INT-008` | `Events & Expose API` | ✅ | `toOpen()` → `open=true`, `values=["US"]`, `names=["United States"]`, `windowOpen: true`; `toClose()` → `open=false`, `windowOpen: false`, `updateValue: "US"`. | - |
| `TC-INT-009` | `SSR & DOM Lifecycle` (`in-dom`, unmount/mount) | ✅ | Unmount (`2` кнопки в секции) → Mount (`3` кнопки); ошибок при пересоздании нет. | - |

### BND — Границы и безопасность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | `''`, `'   '`, `undefined`, `ZZ`/`XX`, `Unicode`, XSS, `240px` | ✅ | `Empty '': Fallback`, `Spaces ' ': Fallback`, `Undefined: Fallback`, `Unknown Codes (ZZ/XX): None`; XSS экранирован (`imgCount: 0`, `textHasRawTag: true`); `narrowW: 240`, `narrowScrollW: 238`. | - |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024`, Mobile `375×812`, `320×568` | ✅ | `docScrollWidth: 768`, `375`, `320` — везде `overflowsDoc: false`. | ![375x812](./screenshots/TC-RSP-002-chromium-375x812.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-label`, `aria-haspopup`, `role="listbox"`/`option`, target size | ✅ | `ariaLabel="Accessible country selector"`, `ariaHaspopup="listbox"`, `ariaExpanded="false"`, `235×48px`; в открытом меню `hasListbox: true`, `optionsCount: 9`. | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | `1354` запросов, `failedRequestsCount: 0`, `consoleErrorsCount: 0`, `consoleWarningsCount: 0`. | - |

---

## 3. Engineering and UX Audit

- **Сильные стороны:** чистая загрузка `259` флагов без битых иконок (`brokenIcons: 0`), мгновенная локализация (`en`/`ru`/`vi`/`fr`), поиск как по `'1-829'`, так и по `'1829'`, работа всех 5 слотов, `Expose API`, `disableFocusReturn`, экранирование XSS, `0` ошибок консоли и сети (`1354` запросов).
- **Ограничения среды:** `xcrun simctl` недоступен; Firefox/WebKit не прогонялись.

---

## 4. Active Failure and Regression Log

Активных сбоев нет.

- **[RESOLVED] [FAIL-001] `TC-VIS-003` (`P1`, открыт и закрыт 2026-12-23):** в `MenuCountry/style.scss:3-9` добавлено `direction: ltr; unicode-bidi: isolate;` для `#{ui.c('?listItem__caption')}` и `#{ui.c('?listGroup__list')} #{ui.c('?listItem__label')}`. Пересобрано в `packages/d1/dist/components/Ui/MenuCountry/styleToken.css` и подтверждено в Chromium RTL без инъекций для `+86`, `+33`, `+49`, `+81`, `+7`, `+44`, `+1`, `+84` и вложенного `+1-829`.
