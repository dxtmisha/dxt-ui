# Отчёт о визуальном и функциональном тестировании: D1Dropzone

## 1. Сводка тестирования

- **Компонент:** `D1Dropzone` (`@dxtmisha/d1`, конструктор `@dxtmisha/constructor`)
- **Исходный код:** [`D1Dropzone`](../../src/components/Ui/Dropzone), [`Dropzone`](../../../../packages/constructor/src/constructors/Dropzone), [`DemoDropzonePage`](../../../demo/src/pages/components/DemoDropzonePage.vue)
- **Демо / целевой URL:** `http://localhost:3000/component-dropzone`
- **Материалы:** `Нет`
- **Дата тестирования (UTC):** `2026-12-14T16:12:05Z`
- **Окружение:** `Headless Chrome (CDP/Puppeteer, 1920x1080, 1440x900, 1024x768, 768x1024, 375x812, 320x568), Firefox Headless (Gecko 1440x900 / 320x568), Mobile Safari (WebKit, Apple Xcode Simulator iPhone 18 Pro iOS 27.2)`
- **Покрытие тест-кейсов:** 18 / 18 (`100%`)
- **Сводка:** **18 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` провалено) — все доступные свойства `D1Dropzone` (`icon` строка/объект/`null`, `selected`, `iconTurn`, `iconDir` в LTR и `dir="rtl"`, `iconPalette`, `iconAttrs`, `iconHide`, `label`/`labelId`, `description`/`descriptionId`, `textDropzone` строка/функция, `accept`, `multiple`, `disabled`, `readonly`, `isSkeleton`, `files`/`modelFiles`, `inputAttrs`, слоты `#default`/`#description`, все 8 событий `emits`, `open()`/`clear()`), реальная загрузка через системный выбор и реальный OS/HTML5 Drag-and-Drop (включая сброс прямо на центральную иконку и отправку `<form required>` с `FormData` после `Tab`/`focus`) успешно верифицированы без единой ошибки и без предупреждений Vue.

---

## 2. Базовая матрица

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Метка, описание и все свойства иконки (`icon`, `selected` + `iconActive`, `iconTurn`, `iconDir` в LTR и `dir="rtl"`, `iconPalette`, `iconAttrs: { size: 'xl', high: true }`, `iconHide`, `:icon="null"`) | ✅ | Все 6 конфигураций отцентрированы внутри пунктирной рамки в Chrome и Firefox; при `selected` активна `cloud_done`, в `dir="rtl"` с `iconDir` применён `matrix(-1, 0, 0, 1, 0, 0)`, при `iconHide` применён `.d1-icon--hide`, при `:icon="null"` узел иконки не создаётся; у всех иконок `pointer-events: none`. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Состояния `disabled`, `readonly`, `disabled + readonly` и `is-skeleton` | ✅ | У `disabled`, `readonly` и их комбинации `pointer-events: none` и `input.disabled === true`; `is-skeleton` внутри `D1Skeleton` применяет `.d1-skeleton__background` без дублирования DOM и без смещения геометрии. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Слоты (`#default`, `#description`) и фолбэк `textDropzone` (дефолт, строка, функция) | ✅ | Отрендерены все 3 варианта фолбэка (`Drop files here or click to upload`, строковый и функциональный `textDropzone`); слоты `#default` (автономно и совместно с `label`) и `#description` выводятся без дублирования. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Тёмная тема (`d1-dark`) | ✅ | В режиме `d1-dark` токены корректно переключаются (`backgroundColor: rgba(30, 41, 59, 0.92)`, `borderColor: rgba(226, 232, 240, 0.12)`, `color: rgba(248, 250, 252, 0.64)`), обеспечивая чёткий контраст. | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Реальная загрузка файлов через `uploadFile`, `v-model:files`, `v-model:model-files`, композиция `inputAttrs` и отсутствие утечки DOM-атрибутов | ✅ | Реальные файлы с диска (`.txt`, `.pdf`, `.png`) загружены во все 4 режима в Chrome и Firefox с отображением имён, MIME и байтовых размеров; внешние колбэки `inputAttrs` сработали (`inputAttrs Hook Count: 2`), утечка `files="[object FileList]"` на `<label>` отсутствует (`anyLabelFilesLeak: false`). | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Реальный OS/HTML5 Drag-and-Drop по центру иконки `.d1-icon`, фильтрация `accept`, срез `multiple=false` и повторный сброс того же файла | ✅ | При реальном C++ `Input.dispatchDragEvent` прямо на центральную иконку `.d1-dropzone--enter === true`; `.json` отклонён (`No files selected`), из смешанного набора `[.json, .pdf, .txt]` при `multiple=false` принят ровно 1 файл (`dxt-real-upload-doc.pdf`, `nativeCount: 1`), при `multiple=true` — все 3 валидных файла (`nativeCount: 3`), повторный сброс того же `.pdf` после `Clear Single` успешно обработан (также подтверждено в Firefox Gecko). | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Программная установка `FileList` (`createFileList`), внешняя очистка модели и методы `expose` (`open()`, `clear()`) | ✅ | `Set Sample Single` и `Set Sample ModelFiles` синхронизируют и `DemoValue`, и нативный `input.files` (`1` и `2` файла); `Clear Single` / `Clear ModelFiles` обнуляют `input.files` (`0`); `open()` вызывает `input.click()` (`1`), `clear()` очищает модель и инпут (`0`). | — |
| `TC-INT-004` | Покадровая плавность переходов `.d1-dropzone--enter` и быстрые прерывания (`requestAnimationFrame`) | ✅ | За 36 rAF-кадров обычного перехода и 6 быстрых переключений `dragenter`/`dragleave` (интервал `35ms`) дрейф размеров составил `widthDrift: 0px`, `heightDrift: 0px`, зависший класс отсутствует (`finalEnterClass: false`). | — |
| `TC-INT-005` | Динамическое переключение всех 9 пропов и жизненный цикл `v-if` | ✅ | Реактивно проверены все 9 переключателей (`disabled`, `readonly`, `isSkeleton`, `multiple`, `iconTurn`, `iconHide`, `iconDir`, `iconPalette`, `selected`); цикл `v-if` чисто размонтирует и восстанавливает компонент (`34 -> 33 -> 34`). | ![TC-INT-005](./screenshots/TC-INT-005.png) |
| `TC-INT-006` | Блокировка `disabled`/`readonly` и реальная отправка `<form required>` с `FormData` после фокуса и `Tab` | ✅ | Заблокированные зоны игнорируют `open()`, `dragenter`, `dragover` и `drop` (`Blocked Trigger Count: 0`, `anyGuardedEnter: false`); после загрузки файла, фокуса на `<input>` и нажатия `Tab` нативный файл сохранён (`filesPreservedAfterFocusAndTab: 1`, `checkValidity() === true`), форма отправлена с реальным `FormData: dxt-real-upload-note.txt (44 B)` в Chrome и Firefox и чисто сбрасывается по `Reset Form`. | ![TC-INT-006](./screenshots/TC-INT-006.png) |

### 2.3 Граничные случаи и крайние сценарии (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Хиты `elementFromPoint` поверх иконок/меток/описаний, SSR `200 OK` и защита инвариантов `inputAttrs` | ✅ | SSR вернул `200 OK`; во всех `28` интерактивных дропзонах (из `34` на странице, включая `iconAttrs: { high: true }`) `document.elementFromPoint` поверх иконки, метки и описания попадает строго в `INPUT.d1-dropzone__input` (`hitFailures: []`); `inputAttrs` сохраняет `type="file"` и оба класса (`d1-dropzone__input` + `demo-custom-file-input`). | — |
| `TC-BND-002` | Граничные значения (`""`, `"   "`, `0`, `-42`, `3.14`), узкий контейнер `240px`, Unicode и XSS | ✅ | Пустая и пробельная строки падают на фолбэк, числовой `0` рендерится как `"0"`, мультиязычный текст (`Tiếng Việt / Кириллица / 🚀 & <>`) корректен, XSS-строки экранированы (`badImgs: 0`), в узком контейнере `240px` переполнение отсутствует (`scrollWidth: 232 === clientWidth: 232`). | ![TC-BND-002](./screenshots/TC-BND-002.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивность на 6 разрешениях (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) в Chrome и Firefox | ✅ | На всех 6 вьюпортах `overflowX: false` (на `320×568`: `scrollWidth: 305 <= innerWidth: 320`, карточка `281×160px`, `touchTargetOk: true`), в Firefox Gecko на `320×568` `gecko320Overflow: false`. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |
| `TC-RSP-002` | Реальный Mobile Safari (WebKit) в Apple Xcode Simulator (`iPhone 18 Pro`, iOS 27.2) | ✅ | На реальном iOS WebKit пунктирные карточки, иконки, `backdrop-filter` и типографика рендерятся чисто без горизонтального скролла и артефактов. | ![TC-RSP-002](./screenshots/TC-RSP-002-ios-light.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Семантика `<label>`, валидность связей `aria-labelledby` / `aria-describedby` (`labelId`, `descriptionId`) и состояний | ✅ | Все `34` экземпляра имеют корневой тег `LABEL` и `0` битых ARIA-ссылок (`brokenAriaLinks: 0`); кастомные `demo-dropzone-a11y-label` и `demo-dropzone-a11y-desc` связаны корректно, все иконки имеют `aria-hidden="true"`. | — |
| `TC-A11Y-002` | Клавиатурная навигация `Tab`, события `focus`/`blur` и сохранность файлов при фокусировке | ✅ | Нативный `<input type="file">` получает `aria-label` и `tabindex="0"`, генерирует `focus` и `blur`, недоступен при `disabled`/`readonly` и сохраняет загруженный `FileList` при клавиатурном проходе `Tab`. | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Полнота всех 8 событий `emits` и их payload | ✅ | Зафиксирована полная цепочка `["focus", "input", "change", "inputLite", "changeLite", "update:files", "update:modelFiles", "blur"]` с корректным `FieldValidationItem` (`isFull: true` при выборе, `isFull: false` при очистке). | — |
| `TC-LOG-002` | Чистота консоли, отсутствие Vue-предупреждений и сетевых ошибок в Chrome и Firefox | ✅ | В Chrome Blink и Firefox Gecko: `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Надёжность реального Drag-and-Drop и наложения слоёв:** Установка `z-index: 18` на `.d1-dropzone__input`, `pointer-events: none` на `&__label` / `&__description` и `noPointerEvents: true` на `IconInclude` обеспечила 100% попадание хита в `<input type="file">` по всей поверхности дропзоны (включая центральную иконку и `high: true`), а обработка `onDragover`/`onDrop` через `createFileList` и `setElementValue` гарантирует единое соблюдение `accept` и `multiple` во всех браузерах.
2. **Форменная совместимость и реактивная синхронизация `v-model`:** Отказ от очистки инпута в `onFocus` устранил потерю загруженных файлов при клавиатурной навигации `Tab` в `<form required>`, а добавление `'files'?: Value` и поддержки массива слушателей `onUpdate:files` / `onUpdate:modelFiles` в `ModelPropsFiles` полностью исключило утечку атрибутов в DOM и предупреждения Vue при совместном использовании `v-model:files` и `@update:files`.
3. **Производительность и отсутствие сдвигов макета (CLS = 0):** Переходы `.d1-dropzone--enter` анимируют только `background-color` и `border-color` без пересчёта геометрии (`widthDrift: 0px`, `heightDrift: 0px` за 36 rAF-кадров), а все опциональные помощники (`icon`, `description`, `skeleton`, `text`, `files`, `model`) сохраняют строгую ленивую инициализацию.
