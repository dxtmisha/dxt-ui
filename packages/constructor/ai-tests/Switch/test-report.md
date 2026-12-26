# Отчёт о визуальном и функциональном тестировании: `Switch` (`D1Switch`)

## 1. Executive Summary

- **Целевой компонент:** `D1Switch` ([D1Switch.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Switch/D1Switch.vue)) ← `Switch` ([Switch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/Switch.ts), [SwitchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/SwitchDesign.tsx), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/style.scss))
- **URL стенда:** `http://127.0.0.1:4175/component-switch` ([DemoSwitchPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoSwitchPage.vue))
- **Этап:** STAGE 4 Full Regression (после исправления `D1Switch/properties.json` + регенерации `styleToken.scss` + дедупликации `update:modelValue` в `FieldEventInclude.ts` + пересборки `constructor` и `d1`)
- **Дата и время прогона:** `2026-12-26T02:54:47+07:00` (`macOS`, UTC+7)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полная матрица + `axe-core` + контраст Light/Dark + rAF + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.10/1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
  - *Примечание по скрипту:* временный скрипт Playwright сохранён вне репозитория в директории артефактов текущей сессии (`82e3c537-600c-4f89-95af-755b361d517f/scratch/pw_Switch.mjs`).
- **Покрытие и итог:** **23 кейса выполнены** (**`21 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Unit / Integration / Design / SSR тесты (`vitest`):** `4/4` файлов, `43/43` тестов, `0` warnings (`Switch.ssr.test.ts`, `Switch.unit.test.ts`, `SwitchDesign.test.ts`, `Switch.test.ts`, включая проверку `emittedUpdates === [true, false, true]`).
  - **Закрыты обе предыдущие проблемы:**
    1. `FAIL-1` (`TC-VIS-005`, `P1`): контраст иконок во включённом `D1Switch` вырос с `1.00:1–1.14:1` до **`7.36:1`** в Light и **`12.88:1`** в Dark; для `disabled` иконки — **`6.51:1`** в Light и **`3.60:1`** в Dark (подтверждено во всех 3 движках и визуально на скриншотах).
    2. `TC-INT-006` (`FieldEventInclude.ts` двойной эмит `update:modelValue`): закрыт и подтверждён регрессионным тестом в `Switch.test.ts`.
  - **2 предупреждения (`⚠️`, оба вне кода `Switch` / `D1Switch`):**
    1. `TC-VIS-006` — на `<input role="switch">` при `loading: true` отсутствует `aria-busy="true"` (общий `ProgressInclude.ts` выставляет только `aria-disabled="true"` → вынесено в `shared_fixes_needed`).
    2. `TC-A11Y-001` — **`0` нарушений `axe-core` внутри `D1Switch`** в Light и Dark; вне компонента остаются только предсуществующие замечания оболочки демо-страницы (`heading-order` `#ui-10007` и `document-title` в `packages/demo/index.html`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все `89` `D1Switch` отрендерены без переполнения (`docOverflow: false`, `switchOverflows: 0`, `nonRoleSwitch: 0`, `missingTracks: 0`). LTR-геометрия во всех 3 движках: `unchecked` → `deltaItemCx: -10, deltaItemCy: 0, deltaIconCx: -10`; `checked` → `deltaItemCx: +10, deltaItemCy: 0, deltaIconCx: +10`. | `![TC-VIS-001 Light](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `docOverflow: false`, фон `rgb(30, 41, 59)`, поверхности, треки и тексты читаемы во всех 3 движках; LTR-геометрия идентична (`±10px`, `deltaItemCy: 0`). | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `--d-dir: -1`, `docOverflow: false` во всех 3 движках: `unchecked` → `deltaItemCx: +10, deltaIconCx: +10, matrix(1, 0, 0, 1, 10, -10)`; `checked` → `deltaItemCx: -10, deltaIconCx: -10, matrix(1, 0, 0, 1, -10, -10)`. Вылет ползунка за трек полностью отсутствует. | `![TC-VIS-003 RTL Closeup](./screenshots/TC-VIS-003-chrome-rtl-closeup.png)` |
| `TC-VIS-004` | Макетные режимы `block`, `itemCenter`, `adaptive` (6), `container` (5) (Chrome) | ✅ | `rightAlways`: `track.order === "4"`, `info.order === "2"`; `block`: `flexGrow: "1"` vs `"0"`; `itemCenter`: `"center"` vs `"flow-start"`; все 5 `container` и 6 `adaptive` отрендерены чисто. | `![TC-VIS-004 Layout](./screenshots/TC-VIS-004-chrome-layout-closeup.png)` |
| `TC-VIS-005` | Палитры (24), иконки (`string`, `object`, `indeterminate`, `null`) и слоты (`#default`, `#description`) (Chrome / Firefox / WebKit) | ✅ | **`FAIL-1` закрыт.** 24 палитры имеют `24` различных цвета трека (`palette="white"` на светлом фоне ожидаемо полупрозрачный `rgba(255, 255, 255, 0.32)`). Слоты `<strong>Custom Label Slot</strong>` и `<em>Custom Description Slot</em>` чисты. Контраст всех иконок во всех 3 движках: Light checked (`check`, `verified`, `remove`) **`7.36:1`** (`rgb(248, 250, 252)` на `rgb(42, 74, 179)`), Dark checked **`12.88:1`** (`rgb(2, 6, 23)` на `rgb(182, 209, 243)`); `disabledChecked` `6.51:1` (Light) и `3.60:1` (Dark). Все ≥ `3:1` (WCAG 1.4.11). | `![TC-VIS-005 Icons Light](./screenshots/TC-VIS-005-chrome-icons-closeup.png)` `![TC-VIS-005 Icons Dark](./screenshots/TC-VIS-005-chrome-icons-dark-closeup.png)` |
| `TC-VIS-006` | Состояния (`disabled`, `readonly`, `focus`, `loading`, `indeterminate`, `isSkeleton`) и сообщения (Chrome / Firefox / WebKit) | ⚠️ | Визуально все состояния чисты; `hasHtmlStrong: true`, `forcedHelperVisible: true`, `requiredAttr: true`, `loading` рендерит `<svg role="status" aria-label="Loading">`, `Indeterminate checked` НЕ выставляет `aria-checked="mixed"` и DOM `indeterminate: false`. Ограничение вне `Switch`: на `<input role="switch">` при `loading: true` отсутствует `aria-busy="true"` (общий `ProgressInclude.ts` выставляет только `aria-disabled="true"`). | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Базовый `v-model`, клик, `Space`, кнопки `Set True` / `Set False` / `Toggle` (Chrome / Firefox / WebKit) | ✅ | Полная синхронизация во всех 3 движках: `false` → клик `true` (`Default Value: true`) → `Space` `false` → `Set True` `true` → `Set False` `false` → `Toggle` `true`. | — |
| `TC-INT-002` | Группы `v-model:selected` и `v-model:modelSelected` (`valueVariant` / `valueVariantHide`) (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `alpha` → клик Beta (`beta`, Alpha снят) → повторный клик (`none`) → `Select Alpha` (`alpha`); `ModelSelected Second` → `second` → сброс в `0`. | — |
| `TC-INT-003` | Заблокированные состояния (`disabled`, `readonly`, `loading`) и динамические флаги (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `Blocked Trigger Count: 0`, состояния заблокированных переключателей не изменились; `Dynamic Target Switch` корректно снимает скелетон и переключает `disabled`, `aria-readonly="true"`, `aria-disabled="true"` (loading) и `checked`. | — |
| `TC-INT-004` | Интеграция с нативным `<form>` (`required`, submit, reset) (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: пустой submit заблокирован нативной валидацией, после включения → `Form submitted (valid)`, `Reset Form` → `Form reset` и `checked: false`. | — |
| `TC-INT-005` | Expose API (`setValue`, `clear`, `checkValidity`, `isChanged`, `getValidationMessage`) (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: пустой required → `valid: false`; `setValue(true)` → `value: true, valid: true`; `setValue(false)` → `value: false, valid: false`; `clear()` → `valid: false` (`message: ""` до взаимодействия пользователя — штатное поведение `FieldValidationInclude.ts`). | — |
| `TC-INT-006` | События (`focus`, `input`, `inputLite`, `change`, `changeLite`, `update:modelValue`, `update:value`, `blur`) (Chrome + Vitest) | ✅ | В Chrome зафиксированы `focus`, `changeLite` (`{"value":true,"detail":{"source":"demo-switch"},"status":true}`), `blur`. В `Switch.test.ts` подтверждено исправление `FieldEventInclude.ts`: `emittedUpdates === [true, false, true]` (без дублирования `update:modelValue`). | — |
| `TC-INT-007` | rAF-анимация переключения и прерывание/реверс (Chrome) | ✅ | `transitionDuration: "0.1s"`, `27` кадров, `5` уникальных промежуточных `transform`, `hasNaN: false`, `trackStable: true`, после реверса на `60ms` ползунок вернулся в точную исходную позицию (`matrix(1, 0, 0, 1, -10, -10)`). | — |

### BND — Граничные значения, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые, числовые (`0`, `-42`, `3.14`), `"A"`, Unicode/emoji, длинный текст и `220px` (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `0`, `-42`, `3.14`, `"A"`, `"Привет · Học tiếng Việt · 🚀"` отрендерены без потерь; узкий контейнер `218px`: `narrowOverflow: false`, `narrowTrackW: 40`. | `![TC-BND-001 Boundary](./screenshots/TC-BND-001-chrome-boundary-closeup.png)` |
| `TC-BND-002` | XSS-экранирование в `label` и `description` (Chrome) | ✅ | Литеральные строки `<img src=x onerror=alert(1)>` и `<script>alert('xss')</script>` сохранены, `injectedImg: 0`, `injectedScript: 0`, `dialogs: 0`. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount) (Chrome) | ✅ | `1` → unmount (`0`) → remount (`1`, `checked: true`), `0` ошибок консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех 5 разрешениях во всех 3 движках; `adaptive="rightMd"` переключает `track.order` с `"0"` (`>= 768px`) на `"4"` (`767px` и `375px`). | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth: 320 === clientWidth: 320`, `overflow: false`, `trackW: 40`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `D1Switch` в Light и Dark.** Вне компонента остаются только предсуществующие замечания оболочки демо-страницы: `heading-order` (`#ui-10007`: `h4` внутри `h1`) и `document-title` (`packages/demo/index.html` без `<title>`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (текст) и 1.4.11 (иконки) (Light & Dark, Chrome / Firefox / WebKit) | ✅ | Light текст: label `11.65:1`, description `6.27:1`, helper `6.27:1`, warning `5.70:1`, validation `7.17:1`. Dark текст: label `9.44:1`, description `6.64:1`, helper `6.64:1`, warning `10.84:1`, validation `8.78:1`. Все ≥ `4.5:1`. Иконки checked: Light **`7.36:1`**, Dark **`12.88:1`**; disabled: Light **`6.51:1`**, Dark **`3.60:1`**. Все ≥ `3:1`. | — |
| `TC-A11Y-003` | ARIA-семантика, клавиатурный `:focus-visible` и размер цели (WCAG 2.4.7 / 2.5.8, Chrome) | ✅ | `role="switch"`, `type="checkbox"`, `tabindex="0"`, `aria-labelledby` (`demo-switch-label-id`) и `aria-describedby` (`demo-switch-desc-id demo-switch-helper-id`) ведут на существующие ID, standalone `aria-label` проброшен, цель `40×40px` (`>= 24×24px`), `:focus-visible` даёт `outline: 2px solid rgba(30, 64, 175, 0.72)` на `.d1-switch__track`. | `![TC-A11Y-003 Focus](./screenshots/TC-A11Y-003-chrome-focus-visible.png)` |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (Chrome) | ✅ | `prefers-reduced-motion: reduce` → `trackTransition: "0s"`, `itemTransition: "0s"`; `forced-colors: active` → чёткие `2px solid` контуры на выключенном (`rgb(0, 0, 0)`), включённом (`rgba(5, 0, 73, 0.8)`) и disabled (`rgb(96, 0, 0)`) треках; WCAG 1.4.12 (`640px`): `overflow: false` (`640 === 640`). | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, `pageerror` и сетевые запросы (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests, `0` HTTP >= 400 во всех 3 браузерах (Google Chrome `159.0.8154.113`, Firefox `162.0.1`, WebKit `27.2`). | — |

---

## 3. Engineering & UX Audit

- **Подтверждение исправлений Stage 4:**
  - `D1Switch/properties.json` (`checked.#icon.color = {sys.palette.onPrimary}`, `disabled.#icon.color = {sys.palette.onSurface}`) и перегенерированный `styleToken.scss` полностью решили проблему невидимых иконок — контраст проверен во всех 3 движках и визуально на `TC-VIS-005-chrome-icons-closeup.png` / `TC-VIS-005-chrome-icons-dark-closeup.png`.
  - `FieldEventInclude.ts` (дедупликация `update:modelValue`) подтверждена тестом `Switch.test.ts` (`emittedUpdates === [true, false, true]`, `43/43` тестов прошли).
  - RTL-исправление в `style.scss` подтверждено во всех 3 движках: симметрия `±10px`, `deltaItemCy === 0`, `deltaIconCy === 0`.
- **Общие улучшения вне `Switch` (`shared_fixes_needed`):**
  1. `packages/constructor/src/constructors/Progress/ProgressInclude.ts` — при `is === true` добавлять `aria-busy="true"` (сейчас выставляется только `aria-disabled="true"`).
- **Улучшение / наблюдение по палитре `white`:** на светлой поверхности `palette="white"` имеет `rgba(255, 255, 255, 0.32)` (ожидаемо для белого токена; рекомендуется использовать на тёмных или цветных поверхностях).

---

## 4. Active Failure & Regression Log

Открытых дефектов (`P0`–`P3`) в `Switch` / `D1Switch` **нет** (`0 ❌`).

### `[FAIL-1]` — **RESOLVED** (`TC-VIS-005`, `P1`) Невидимые иконки во включённом `D1Switch`
- **Первичное обнаружение:** `2026-12-26T02:36:38+07:00` — контраст `1.00:1–1.14:1` в Light и Dark из-за отсутствия `"color"` в `checked.#icon` и `disabled.#icon` ([properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Switch/properties.json)).
- **Исправление и регресс-проверка:** `2026-12-26T02:54:47+07:00` — после добавления `"color": "{sys.palette.onPrimary}"` / `"{sys.palette.onSurface}"`, регенерации `styleToken.scss` и пересборки `d1` контраст во всех 3 браузерах составил: Light checked **`7.36:1`**, Dark checked **`12.88:1`**, Light disabled **`6.51:1`**, Dark disabled **`3.60:1`**. Скриншоты проверены визуально. Статус: **RESOLVED ✅**.

### `[SHARED-1]` — **RESOLVED** (`TC-INT-006`, `P2`) Двойной эмит `update:modelValue` в `FieldEventInclude.ts`
- **Исправление и регресс-проверка:** `2026-12-26T02:52:20+07:00` — `FieldEventInclude.ts` дедуплицирует повторный эмит из watcher после `emitModel()`. Тест `Switch.test.ts` подтверждает `emittedUpdates === [true, false, true]` (`43/43` passed, `0` warnings). Статус: **RESOLVED ✅**.
