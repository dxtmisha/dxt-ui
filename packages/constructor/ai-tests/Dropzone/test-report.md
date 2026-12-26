# Отчёт о визуальном и функциональном тестировании: `Dropzone` (`D1Dropzone`)

## 1. Executive Summary

- **Целевой компонент:** `D1Dropzone` ([D1Dropzone.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Dropzone/D1Dropzone.vue)) ← `Dropzone` ([Dropzone.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/Dropzone.ts), [DropzoneDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneDesign.tsx), [DropzoneEvents.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneEvents.ts), [DropzoneFiles.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneFiles.ts), [DropzoneInput.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInput.ts))
- **URL стенда:** `http://127.0.0.1:4175/component-dropzone` ([DemoDropzonePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoDropzonePage.vue))
- **Дата и время прогона:** `2026-12-26T02:17:27+07:00` (`macOS`, Stage 4 полный регресс-прогон после пересборки `constructor` и `d1` с исправлением `FAIL-1`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, `deviceScaleFactor: 2`, + `axe-core` + rAF-замеры + контраст + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright, `deviceScaleFactor: 2`)
  - WebKit `27.2` (Playwright, `deviceScaleFactor: 2`)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
  - *Примечание по временному скрипту Playwright:* из-за ограничения песочницы записи артефактов скрипт запускался из `/Users/tung/.gemini/antigravity/brain/a1f9f403-cb12-450f-af10-b2502b734627/scratch/pw_Dropzone.mjs` (вне репозитория).
- **Покрытие и итог:** **23 кейса выполнены** (**`22 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Vitest (`packages/constructor/src/constructors/Dropzone`):** `8/8` файлов, `70/70` тестов пройдено (`0` warnings / `0` errors).
  - **Регресс `FAIL-1` (`TC-A11Y-001`) ЗАКРЫТ:** **`0` нарушений `axe-core` внутри `.d1-dropzone`** в Light и Dark темах; на всех 3 элементах `.d1-dropzone--readonly` в Chrome, Firefox и WebKit `aria-readonly === null` и `input.disabled === true`.
  - **Единственное `⚠️` (не является дефектом `D1Dropzone`):** на обёртке демо-страницы вне компонента зафиксированы предсуществующие замечания `axe-core`: `heading-order` (`#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`) и `document-title` (`<html>` в `packages/demo/index.html`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 34 `D1Dropzone` и 34 `<input type="file">` без горизонтального переполнения (`docScrollWidth=1440 === docClientWidth=1440`, `overflowingDropzones: []`), `compatMode: "CSS1Compat"`, корректный fallback-текст во всех 3 движках. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 34 экземпляра читаемы, пунктирные границы и иконки адаптируются под тёмную палитру, `overflow: false` во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Встроенная направленная иконка (`icon="send" icon-dir`) визуально зеркалируется влево (подтверждено скриншотом), раскладка зеркалируется корректно, `overflow: false` во всех 3 движках. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Конфигурации `label`, `description`, `textDropzone` и иконок (Chrome) | ✅ | `Drop files here or click to upload`, строка `Custom fallback dropzone string`, функция `Dynamic dropzone fallback from function`, `iconActive + selected`, `iconTurn + iconDir + iconPalette + high`, `iconHide` (`d1-icon--hide`), `icon={null}` (`nullIconHasIcon: false`) отрендерены чисто. | `![TC-VIS-004 Icons](./screenshots/TC-VIS-004-chrome-icons-closeup.png)` |
| `TC-VIS-005` | Слоты `#default` и `#description` (Chrome) | ✅ | `Custom Default Slot Title` + `Custom description slot content` (`<span>` внутри `<label>`) без подстановки fallback; `Label + Default Slot — appended slot content` без дублирования. | `![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-closeup.png)` |
| `TC-VIS-006` | Состояния (`disabled`, `readonly`, `disabled+readonly`, `skeleton`, `--enter`) (Chrome / Firefox / WebKit) | ✅ | Все состояния различимы; `disabledCount: 3`, `readonlyCount: 3`, `skeletonCount: 1`; при `dragenter` с `Files` применяется `.d1-dropzone--enter` (`borderColor: rgba(30, 64, 175, 0.92)`, `linear-gradient(0deg, rgba(30, 64, 175, 0.08), rgba(30, 64, 175, 0.08))`). | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` `![TC-VIS-006 Dragenter](./screenshots/TC-VIS-006-chrome-dragenter.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Выбор файлов (`v-model:files`, `v-model:modelFiles`), пресеты и очистка (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `hello.txt (text/plain, 11 B)`, `doc.pdf (application/pdf, 8 B), pic.png (image/png, 3 B)`, `model.txt (text/plain, 10 B)`; программные пресеты `programmatic-sample.txt (text/plain, 27 B)`, `model-doc-1.pdf (application/pdf, 16 B), model-doc-2.txt (text/plain, 17 B)` и сброс в `No files selected` полностью синхронны. | — |
| `TC-INT-002` | Drag-and-drop (`dragenter`/`dragover`/`dragleave`/`drop`), rAF-переход и фильтрация `accept` (Chrome / Firefox / WebKit) | ✅ | `text/plain` игнорируется (`nonFilePrevented: false, enterAfterNonFile: false`); `Files` включает `--enter` (`fileEnterPrevented: true`); rAF зафиксировал `20` кадров (`t=14ms..331ms`, `rgba(30, 45, 78, 0.184)` → `rgba(30, 64, 175, 0.92)`); смешанный drop `bad.exe + good.txt` → `good.txt (text/plain, 2 B)`; отклонённый `virus.exe` → `No files selected`; `dragleave`/`drop` снимают `--enter` во всех 3 движках. | `![TC-VIS-006 Dragenter](./screenshots/TC-VIS-006-chrome-dragenter.png)` |
| `TC-INT-003` | Динамические переключатели состояний и пропов иконки (Chrome) | ✅ | `disabledClass: true, inputDisabled: true, iconTurn: true`, затем `readonlyClass: true, skeletonClass: true, multipleAttr: null, hasIcon: true, ariaReadonly: null` — все флаги обновляются реактивно. | — |
| `TC-INT-004` | Защищённые состояния (`disabled`, `readonly`) (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `disabledHasEnter: false`, `readonlyHasEnter: false`, `disabledInputDisabled: true`, `readonlyInputDisabled: true`, `disabledAriaDisabled: "true"`, `readonlyAriaReadonly: null`, `blockedCount: "0"`. | — |
| `TC-INT-005` | События, `inputAttrs` и `expose` (`open`, `clear`) (Chrome / Firefox / WebKit) | ✅ | `hasCustomClass: true`, зафиксированы `focus`, `blur`, `input`, `change`, `inputLite`, `changeLite`, `update:files`, `update:modelFiles`, `expose:clear`; `inputAttrs Hook Count: 2`; `Clear Files` очищает модель и `input.files.length === 0`; `Open File Picker` открывает `filechooser` (`true`) во всех 3 движках. | — |
| `TC-INT-006` | Повторный выбор того же файла и отмена выбора (Chrome) | ✅ | Повторный выбор `same.txt` вновь генерирует `input`, `change`, `inputLite`, `changeLite`, `update:files`, `update:modelFiles`; при отмене (`setFiles([])`) модель и `input.files.length` синхронно сбрасываются (`No files selected`, `0`). | — |
| `TC-INT-007` | Интеграция с `<form>` (`required`, `FormData`, `reset`) (Chrome / Firefox / WebKit) | ✅ | До выбора `checkValidity() === false`; после выбора `contract.pdf` → `Form submitted with FormData: contract.pdf (13 B)`; `Reset Form` → `Form reset` и `No files selected` во всех 3 движках. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения `label`/`description` (`""`, `"   "`, `0`, `-42`, `3.14`, `"A"`, длинный текст, узкий `240px`) (Chrome / Firefox / WebKit) | ✅ | `""` и `"   "` дают fallback `Drop files here or click to upload`; `0`, `-42`, `3.14`, `A`/`B` отображаются буквально; узкий контейнер `240px` (`scrollWidth: 232 === clientWidth: 232, overflow: false`) во всех 3 движках. | `![TC-BND-001 Boundary](./screenshots/TC-BND-001-chrome-boundary-closeup.png)` |
| `TC-BND-002` | Unicode, эмодзи и XSS-экранирование (Chrome / Firefox / WebKit) | ✅ | `Tiếng Việt / Кириллица / 🚀 & <>` отображаются чисто; `<img src=x onerror=alert(1)>` и `<script>alert('xss')</script>` выведены буквально, `xssInjectedTags: 0` во всех 3 движках. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount) (Chrome) | ✅ | `countUnmounted: 0`, `countRemounted: 1`, `0` ошибок консоли. | — |

### RSP — Адаптивность и поведение на разных ширинах

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `pageOverflow: false` и `overflowingDropzones: []` на всех разрешениях во всех 3 движках. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `docScrollWidth: 320 === docClientWidth: 320`, `pageOverflow: false`, `overflowingDropzones: []`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **Внутри `D1Dropzone`: `0` нарушений в Light и Dark** (`inDropzone: []`), регресс `FAIL-1` (`aria-allowed-attr` / `aria-readonly`) полностью закрыт. Вне компонента на предсуществующей обёртке демо-страницы зафиксированы 2 замечания: `heading-order` (`#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`) и `document-title` (`<html>` в `packages/demo/index.html`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `label` и `description` **`6.29:1`** (`rgba(2, 6, 23, 0.64)` на `rgba(255, 255, 255, 1.00)`); Dark: `label` и `description` **`6.61:1`** (`rgba(248, 250, 252, 0.64)` на `rgba(30, 41, 59, 1.00)`) — все ≥ `4.5:1`. (Disabled text: Light `2.45:1`, Dark `3.11:1` — исключение WCAG 1.4.3 для неактивных контролов.) | — |
| `TC-A11Y-003` | ARIA-связи, клавиатурный `Tab`, `:focus-visible`, размер цели (WCAG 2.4.7 / 2.5.8, Chrome) | ✅ | `aria-labelledby="demo-dropzone-a11y-label"`, `aria-describedby="demo-dropzone-a11y-desc"` (на root и на `<input>`), при `Tab` `isActive: true`, `matchesFocusVisible: true`, `outline: 2px solid rgba(2, 6, 23, 0.64)` (`outline-offset: -2px`), размер цели `294×154px` (≥ `24×24px`). | `![TC-A11Y-003 Focus](./screenshots/TC-A11Y-003-chrome-focus-visible.png)` |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (`640px`, Chrome) | ✅ | `reducedMotionTransitionDuration: "0s"` ✅; `forced-colors: active` проверен (примечание: headless Chrome на macOS не подменяет системные цвета на скриншоте, но стили `border`/`outline` и `--enter` остаются явными и читаемыми) ✅; WCAG 1.4.12 (`640px`): `docScrollWidth: 640 === docClientWidth: 640, overflow: false` ✅. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Консоль, ошибки рантайма и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror` и сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests, `0` quirks notices во всех 3 движках (`compatMode: "CSS1Compat"` в Chrome `159`, Firefox `162`, WebKit `27.2`). | — |

---

## 3. Engineering & UX Audit

- **Подтверждение исправления `FAIL-1` (`Dropzone.ts`):** После пересборки `constructor` и `d1` на стенде `http://127.0.0.1:4175/component-dropzone` атрибут `aria-readonly` отсутствует на всех элементах `<label class="d1-dropzone--readonly">` во всех 3 браузерах, а нативный `<input type="file">` остаётся `disabled: true`. `axe-core` возвращает `0` нарушений внутри `.d1-dropzone` в Light и Dark темах.
- **Визуальная инспекция скриншотов:** Проверены все 12 сохранённых PNG-артефактов (`Light`, `Dark`, `RTL`, `Icons closeup`, `Slots closeup`, `States closeup`, `Dragenter`, `Boundary closeup`, `Focus visible`, `Forced colors`, `375×812`, `320×568`). Наложений, обрезки, невидимого текста или сломанных иконок в `D1Dropzone` нет.
- **Наблюдение по фиксированной высоте контейнеров в демо (`TC-BND-001`):** В узком блоке `240px` с `min-height: 160px` очень длинный текст (`40×A` / `40×B`) и многострочная фраза скроллятся вертикально внутри границ без горизонтального переполнения (`justify-content: safe center; overflow-y: auto`).
- **Наблюдение по `iconHide` (`TC-VIS-004`):** `d1-icon--hide` скрывает иконку с сохранением вертикального места (в отличие от `icon={null}`), исключая скачки макета при динамическом переключении.
- **Наблюдение по отмене диалога файлов (`TC-INT-006`):** `DropzoneInput.onClick` очищает нативный `input.files` перед открытием диалога для повторного срабатывания `change` на том же файле; при отмене системного диалога в браузерах, не генерирующих `change`, нативный `input.files` может временно разойтись с `v-model:files`.
- **Качество контраста и адаптивности:** Контрастность обычного текста отличная (`6.29:1` Light, `6.61:1` Dark), `0` горизонтальных переполнений от `1920px` до `320px`, `0s` переход при `prefers-reduced-motion: reduce`, `0` ошибок рантайма во всех 3 движках.

---

## 4. Active Failure & Regression Log

- **Активных дефектов компонента (`❌`) нет (`0` open P0–P3).**
- **`[FAIL-1]` `TC-A11Y-001` (`P0`, `axe-core: aria-allowed-attr`, `critical`) — ЗАКРЫТ (2026-12-26)**
  - **История:** На первичном прогоне (`http://127.0.0.1:4173`) 3 узла `<label aria-readonly="true" class="d1-dropzone d1-dropzone--readonly">` вызывали `aria-allowed-attr`.
  - **Исправление:** Удалён `...AriaStaticInclude.readonly(Boolean(this.props.readonly))` из `Dropzone.aria` в [Dropzone.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/Dropzone.ts#L163-L166); обновлены тесты `Dropzone.test.ts`, `Dropzone.unit.test.ts`, `Dropzone.ssr.test.ts` (`70/70` passed).
  - **Верификация (Stage 4 Regression, `http://127.0.0.1:4175`):** `axe-core` Light & Dark — `inDropzone: []` (`0` нарушений); Chrome / Firefox / WebKit — на всех `.d1-dropzone--readonly` `aria-readonly === null` и `input.disabled === true`.
- **Предсуществующие замечания обёртки демо-страницы (`⚠️`, вне `D1Dropzone`):**
  - `axe-core` `heading-order` (`#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`) — не относится к `D1Dropzone`.
  - `axe-core` `document-title` (`<html>` в `packages/demo/index.html`) — не относится к `D1Dropzone`.
