# Отчёт о визуальном и функциональном тестировании: `InputFileDropzone` (`D1InputFileDropzone`)

## 1. Executive Summary

- **Целевой компонент:** `D1InputFileDropzone` ([D1InputFileDropzone.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputFileDropzone/D1InputFileDropzone.vue)) ← `InputFileDropzone` ([InputFileDropzone.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileDropzone/InputFileDropzone.ts), [InputFileDropzoneDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileDropzone/InputFileDropzoneDesign.tsx), [InputFileDropzoneEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileDropzone/InputFileDropzoneEvent.ts), [InputFileDropzoneFiles.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileDropzone/InputFileDropzoneFiles.ts), [InputFileDropzoneInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileDropzone/InputFileDropzoneInclude.ts))
- **URL стенда:** `http://127.0.0.1:4175/component-input-file-dropzone` ([DemoInputFileDropzonePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoInputFileDropzonePage.vue) — расширен в рамках аудита с полным покрытием публичного контракта, проверен через Vite HMR и `eslint --fix` `0 errors / 0 warnings`)
- **Спецификация:** [test-cases.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputFileDropzone/test-cases.md)
- **Дата и время прогона:** `2026-12-26T03:13:08+07:00` (`macOS`, UTC+7; дополнительная верификация установившихся Dark/RTL состояний и точных DOM/ARIA/контрастных значений сразу после основного прогона)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome', headless: true }`, полная матрица + `axe-core` + контраст WCAG 1.4.3 + rAF + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright `headless: true`, Light/Dark/RTL, ключевые интеракции, адаптив `1920×1080`..`375×812`, логи)
  - WebKit `27.2` (Playwright `headless: true`, Light/Dark/RTL, ключевые интеракции, адаптив `1920×1080`..`375×812`, логи)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
- **Покрытие и итог:** **23 кейса выполнены** (**`22 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **В самом `D1InputFileDropzone`:** `0` дефектов P0–P3, `0` нарушений `axe-core` в Light и Dark, `0` ошибок консоли / `pageerror` / сети во всех 3 движках.
  - **Единственное предупреждение (`1 ⚠️`, `TC-A11Y-001`):** относится исключительно к предсуществующей оболочке демо-страницы (`heading-order` на `#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`; а также `document-title` на `html` из-за отсутствующего `<title>` в `packages/demo/index.html`). В Firefox предсуществующее уведомление Quirks Mode из `packages/demo/index.html` не эскалируется в ошибку/предупреждение рантайма.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 17 экземпляров `D1InputFileDropzone` отрендерены без переполнения (`scrollWidth=1440 === clientWidth=1440`, `overflowingItems: []`) во всех 3 движках. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | После завершения CSS-перехода (`700ms`): тёмная поверхность `rgb(30, 41, 59)`, `dzBg: rgba(30, 41, 59, 0.92)`, рамка `rgba(226, 232, 240, 0.16)`, тексты и иконки полностью читаемы, `overflow: false` во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Выравнивание лейблов, звёздочки `required`, сообщений и арабского блока `ifd-unicode-rtl` корректно зеркалируется (`scrollWidth=1440 === clientWidth=1440`, `overflow: false`) во всех 3 движках. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Варианты (`dropzoneIcon`, `dropzoneLabel`, `dropzoneDescription`, `required`, `textDropzone`, `dropzoneAttrs`, `noLabel`, Chrome) | ✅ | `ifd-rich`: иконка `cloud_upload`, `*`, `"Upload passport scan"`, `"Single file: PNG, JPEG or .txt"`. `ifd-text-dropzone`: `"Drop invoice PDF or click to browse"`. `ifd-dropzone-attrs`: `data-dropzone-custom="enabled"`, `"Forwarded Dropzone Label"`. `ifd-no-label`: `FieldLabel` не рендерится, `aria-labelledby=null`. | `![TC-VIS-004 Variants](./screenshots/TC-VIS-004-chrome-variants-closeup.png)` |
| `TC-VIS-005` | Слоты `#label` и `#default` (Chrome) | ✅ | `ifd-slots` отображает `"Custom Slot Label"` (`#label`) и `"Custom Dropzone Body Slot"` (`#default`) без дублирования `textDropzone`. | `![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-closeup.png)` |
| `TC-VIS-006` | Состояния (`validation`/`warning`, `disabled`, `readonly`, `forceShowMessage`, `skeleton`, Chrome / Firefox / WebKit) | ✅ | Сообщение ошибки `role="alert"` и предупреждение отображаются чисто; `disabled` приглушён и блокирует ввод; `readonly` блокирует ввод; `forceShowMessage` показывает сообщение при `disabled`; `skeleton` рендерит `.d1-skeleton__background`. | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Выбор файлов (`accept`, `multiple`, `maxFileSize: 512`), `@add`, `@reject`, очистка (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `small.txt (10 B)` → `@add`; `large.txt (600 B)` → `@reject`; пакет `[ok.txt (128 B), big.txt (700 B)]` → `@add` (`ok.txt`) и `@reject` (`big.txt`); `Clear Upload Log` сбрасывает значения и `Event Count: 0`. *(Примечание: в первичном Chrome-прогоне счётчик был на `+1` выше из-за предшествовавшего `drop` в `TC-INT-003` без сброса лога.)* | — |
| `TC-INT-002` | Фильтрация `accept` и одиночный режим `multiple: false` (`ifd-rich`, Chrome / Firefox / WebKit) | ✅ | `multiple` атрибут отсутствует (`null`); недопустимый `script.exe` отфильтрован (`Single Accepted:`); валидный `id.txt (32 B)` принят во всех 3 браузерах. | — |
| `TC-INT-003` | Drag-and-Drop (`dragenter`/`dragleave`/`drop`) и rAF-анимация (Chrome) | ✅ | `dragenter` добавляет `d1-dropzone--enter`, rAF фиксирует плавный переход `border-color` (`rgba(30, 41, 59, 0.16)` → `rgba(30, 64, 173, 0.863)` за 7 кадров / 116ms) и градиент; `dragleave` снимает класс; `drop` снимает класс и передаёт `dragged.txt (22 B)` в `Accepted`. | `![TC-INT-003 Dragenter](./screenshots/TC-INT-003-chrome-dragenter.png)` |
| `TC-INT-004` | Динамические переключатели (`validation`, `disabled`, `forceShowMessage`, Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: снятие валидации очищает `aria-invalid` и показывает `warning`; повторное включение возвращает ошибку и `aria-invalid="true"`; `disabled` включает `.d1-inputFileDropzone--disabled` и `input.disabled=true`; `forceShowMessage` управляет показом сообщения на `disabled`-поле. | — |
| `TC-INT-005` | Защищённые состояния (`disabled` и `readonly`, Chrome) | ✅ | На обоих контролах: `inputDisabled: true`, `pointerEvents: "none"`, `hasEnter: false` при `dragenter`, `Blocked Event Count: 0` после попытки `drop`. | — |
| `TC-INT-006` | Expose API `open()` (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: клик по `ifd-btn-open` выставляет `open() Called: true` и реально вызывает нативный `click()` на `<input type="file">` (`openClickCount: 1`). | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Границы `maxFileSize`: `0`, `512` (ровно) и `513` (+1) (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `empty.txt (0 B)` принят, `one.txt (1 B)` отклонён; `exact.txt (512 B)` принят, `over.txt (513 B)` отклонён. | — |
| `TC-BND-002` | Длинные неразрывные строки, `260px`, Unicode / emoji / RTL (Chrome / Firefox / WebKit) | ✅ | `ifd-long-text` (`scrollWidth=226 === clientWidth=226`), `.d1-fieldLabel`, `.d1-dropzone`, `.d1-fieldMessage`, `ifd-narrow` (`226/226`) и `ifd-unicode-rtl` (`1280/1280`) — все `overflow: false`. | `![TC-BND-002 Long/RTL](./screenshots/TC-BND-002-chrome-long-rtl.png)` |
| `TC-BND-003` | XSS-экранирование при дефолтном `hasHtmlCode=false` (Chrome) | ✅ | `xssInjectedCount === 0`; все теги (`<img src=x onerror=alert(1)>`, `<script>`, `<svg onload=...>`, `<b>`) отображены буквально как текст. | — |
| `TC-BND-004` | Жизненный цикл `v-if` (unmount / remount, Chrome) | ✅ | `countUnmounted: 0`, `countRemounted: 1`, `0` ошибок рантайма. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `rootOverflow: false` и `overflowingItems: []` для всех 17 экземпляров на всех разрешениях во всех 3 движках. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth=320 === clientWidth=320`, `rootOverflow: false`, `overflowingItems: []`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` в Light и Dark темах (Chrome) | ⚠️ | **`0` нарушений внутри `.d1-inputFileDropzone`** в Light и Dark. На уровне оболочки демо-страницы зафиксированы только предсуществующие `heading-order` (`#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`, moderate) и `document-title` (`html`, отсутствует `<title>` в `packages/demo/index.html`, serious). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 в Light и Dark (Chrome) | ✅ | **Light** (фон `rgb(255,255,255)`): `fieldLabel` `11.68:1`, `dzLabel` `6.29:1`, `dzDesc` `6.29:1`, `info` `6.29:1`, `error` `7.15:1`, `warning` (соло) `5.69:1`, `warning` (с ошибкой) `7.15:1`. **Dark** (фон `rgb(30,41,59)`): `fieldLabel` `9.46:1`, `dzLabel` `6.61:1`, `dzDesc` `6.61:1`, `info` `6.61:1`, `error` `8.78:1`, `warning` (соло) `10.85:1`, `warning` (с ошибкой) `8.78:1`. Все значения ≥ `4.5:1`. | `![TC-VIS-002 Dark Closeup](./screenshots/TC-VIS-002-chrome-dark-closeup.png)` |
| `TC-A11Y-003` | Семантика ARIA, связь `<label for>`, клавиатура `:focus-visible`, цели ≥ `24×24px` (Chrome) | ✅ | `ifd-basic`: `role="group"`, `aria-labelledby="ui-10013"` === `<label id="ui-10013" for="ui-10012">`, `<input id="ui-10012" aria-describedby="ui-10015">` → существует; `ifd-validation`: `aria-invalid="true"`, `aria-describedby="ui-10047 ui-10048"` (`warning` + `error` `role="alert"`); `ifd-rich`: `aria-describedby="ui-10026 ui-10031"` (объединение `FieldMessage` + `Dropzone` без дубликатов); `ifd-slots`: `label for` ↔ `input id` связаны; `ifd-no-label`: `aria-labelledby=null`, без висячих `for`. Клавиатурный `Tab`: `focusVisible: true`, `outline: 2px solid rgba(2, 6, 23, 0.64)`. Размер цели: `1280×256px` (≥ `24×24px`). | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `reducedMotion: "0s"`; `forced-colors: active` → чёткая `dashed` рамка `rgb(0, 0, 0)`; WCAG 1.4.12 (`640px`): `scrollWidth=640 === clientWidth=640`, `overflow: false`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, неудавшиеся сетевые запросы (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` page errors, `0` failed requests во всех 3 движках (Chrome `159`, Firefox `162`, WebKit `27.2`). | — |

---

## 3. Engineering & UX Audit

- **Сильные стороны компонента:** `D1InputFileDropzone` полностью соответствует контракту в Chrome 159, Firefox 162 и WebKit 27.2. Все исправления этапа 2 (`role="group"`, `aria-labelledby` через `labelId`, связь `<label for>` ↔ `<input id>`, объединение `aria-describedby`, `aria-invalid="true"`, защита `maxFileSize: 0` / `NaN` / `< 0`, проброс слота `#label` без утечки `#default`) подтверждены в реальных браузерах.
- **Плавность анимации и доступность:** переход `d1-dropzone--enter` корректно интерполируется в `requestAnimationFrame` и мгновенно отключается при `prefers-reduced-motion: reduce` (`0s`). В `forced-colors: active` сохраняется явный пунктирный контур. Контраст всех текстов превышает `4.5:1` в обеих темах.
- **Внешнее наблюдение (`shared_fixes_needed`, `P2`, вне скоупа `InputFileDropzone`):** [DropzoneInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInclude.ts) — `ComponentIncludeAbstract.toBinds()` выполняет неглубокий `mergeProps(extra, props.dropzoneAttrs)`. При передаче пользователем `dropzoneAttrs.inputAttrs` перезаписываются внутренние `extra.inputAttrs` (`id`, `aria-describedby`, `aria-invalid`) от родителя (`InputFileDropzone` / `InputImage`). Рекомендуется объединять `extra?.inputAttrs` и `props.dropzoneAttrs?.inputAttrs` через `mergeProps` в `DropzoneInclude.toBinds()`.
- **Улучшения демо-страницы (выполнено):** `DemoInputFileDropzonePage.vue` расширена фикстурами `ifd-rich`, `ifd-text-dropzone`, `ifd-disabled-validation`, `ifd-dropzone-attrs`, `ifd-no-label`, `ifd-zero-max`, `ifd-unicode-rtl`, `ifd-long-text`, `ifd-xss`, счётчиком заблокированных событий и очисткой лога; ESLint пройден без ошибок и предупреждений, изменения подхвачены Vite HMR.
- **Общие заметки оболочки демо-приложения:** `packages/demo/index.html` не задаёт `<title>` (`document-title` в `axe-core`) и вызывает Quirks Mode уведомление в Firefox; `D1Group` (`h4`) внутри `D1Page` (`h1`) вызывает `heading-order` (`#ui-10007`).

---

## 4. Active Failure & Regression Log

Активных сбоев компонента `D1InputFileDropzone` нет (`0 ❌`, `0` открытых дефектов P0–P3).

- **`[OBS-1]` `TC-A11Y-001` (`⚠️`, вне компонента):** `heading-order` (`#ui-10007`) и `document-title` (`html`) относятся к оболочке `packages/demo`. Внутри `.d1-inputFileDropzone` `0` нарушений `axe-core` в Light и Dark.
- **`[SHARED-1]` `P2` (передано в `shared_fixes_needed`):** неглубокое слияние `dropzoneAttrs.inputAttrs` в `packages/constructor/src/constructors/Dropzone/DropzoneInclude.ts` (файл общий, в рамках данного воркера не изменялся).
