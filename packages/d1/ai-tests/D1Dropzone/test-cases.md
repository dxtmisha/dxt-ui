# Спецификация тест-кейсов: D1Dropzone

- **Сущность:** `D1Dropzone`
- **Путь к исходному коду:** `packages/d1/src/components/Ui/Dropzone` (`packages/constructor/src/constructors/Dropzone`)
- **Целевой URL:** `http://localhost:3000/component-dropzone`
- **Справочные материалы:** `Нет`
- **Последняя проверка / обновление:** `2026-12-14`
- **Всего тест-кейсов:** `18`

---

## 1. Матрица покрытия

| Категория | Код | Кол-во | Распределение приоритетов | Область фокуса |
| :--- | :--- | :--- | :--- | :--- |
| **Визуальное соответствие и токены** | `VIS` | 4 | P0, P1 | Иконка/метка/описание, все свойства `IconPropsInclude` (`icon` строка/объект/`null`, `selected` + `iconActive`, `iconTurn`, `iconDir` в LTR и `dir="rtl"`, `iconPalette`, `iconAttrs`, `iconHide`), состояния `disabled`/`readonly`/`disabled+readonly`/`isSkeleton`, слоты `#default`/`#description`, `textDropzone`, тёмная тема (`d1-dark`) |
| **Интерактивность и функциональность** | `INT` | 6 | P0, P1 | Реальная загрузка файлов через `uploadFile` и реальный OS/HTML5 Drag-and-Drop (по краю и прямо по центральной иконке `.d1-icon`), фильтрация `accept` и срез `multiple`, `v-model:files` (`files`) и `v-model:model-files` (`modelFiles`), все 8 событий `emits`, программная установка `FileList` и `open()`/`clear()`, покадровый rAF-анализ переходов `--enter`, динамические переключатели всех пропов, блокировка `disabled`/`readonly`, реальная отправка `<form required>` с `FormData` после `Tab`/`focus`, `v-if` |
| **Границы и крайние случаи** | `BND` | 2 | P1, P2 | Хиты `elementFromPoint` (`INPUT.d1-dropzone__input` поверх иконок/меток/описаний), дефолтный текст `TextInclude`, `inputAttrs`, `""`/`"   "`/`0`/`-42`/`3.14`/`"A"`, длинный текст, неразрывная строка в `240px`, Кириллица / Tiếng Việt / Emoji, XSS |
| **Адаптивность и вьюпорты** | `RSP` | 2 | P1 | Все 6 разрешений (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) в Chrome и Firefox + реальный Mobile Safari в Apple Xcode Simulator (`iPhone 18 Pro`) |
| **Доступность (A11y)** | `A11Y` | 2 | P0, P1 | Семантика `<label>`, `aria-labelledby`/`aria-describedby` (`labelId`/`descriptionId`), `aria-disabled`/`aria-readonly`, навигация `Tab`/`focus`/`blur` без потери выбранных файлов |
| **Консоль и рантайм** | `LOG` | 2 | P0, P1 | Полнота payload всех 8 событий `emits`, отсутствие `console.error`, `pageerror`, `[Vue warn]` и сетевых сбоев в Chrome и Firefox |

---

## 2. Подробные тест-кейсы

### 2.1 Визуальное соответствие и дизайн-система (`VIS`)

#### [TC-VIS-001] Метка, описание и все свойства иконки (`icon`, `selected`, `iconTurn`, `iconDir`, `iconPalette`, `iconAttrs`, `iconHide`, `null`)
- **Приоритет:** `P0 (Critical)`
- **Категория:** `Визуальное соответствие`
- **Предусловия:** Открыть `http://localhost:3000/component-dropzone`, вьюпорт `1440×900`, светлая тема.
- **Шаги тестирования:**
  1. Проверить группу `Label, Description & Icon Configurations`.
  2. Сравнить отображение строковой `icon="upload"`, объектной `:icon="{ icon: 'cloud_upload', iconActive: 'cloud_done' }"` с `selected`, модификаторов `iconTurn`, `iconDir` (в LTR и контейнере `dir="rtl"` с `icon="send"`), `iconPalette`, `:icon-attrs="{ size: 'xl', high: true }"`, скрытой `iconHide` и `:icon="null"`.
- **Ожидаемый результат:** Иконки, заголовки и описания отцентрированы внутри пунктирной области; при `selected` отображается активная иконка `cloud_done`; в `dir="rtl"` с `iconDir` иконка зеркально отражена (`scaleX(-1)`); при `iconHide` применён `.d1-icon--hide` (`opacity: 0`), при `:icon="null"` DOM-элемент иконки отсутствует.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-VIS-001.png`, `./screenshots/TC-VIS-001-firefox.png`)

#### [TC-VIS-002] Состояния `disabled`, `readonly`, `disabled + readonly` и `is-skeleton`
- **Приоритет:** `P1 (High)`
- **Категория:** `Визуальное соответствие`
- **Предусловия:** Открыта группа `States & Dynamic Toggles`, светлая тема.
- **Шаги тестирования:**
  1. Проверить визуальное приглушение `disabled` и `disabled + readonly`, статичное отображение `readonly` (`pointer-events: none`) и состояние `is-skeleton` внутри `D1Skeleton`.
- **Ожидаемый результат:** Все состояния соответствуют дизайн-токенам, скелетон применяет `.d1-skeleton__background` без дублирования разметки и без смещения геометрии.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-VIS-002.png`)

#### [TC-VIS-003] Слоты (`#default`, `#description`) и фолбэк `textDropzone` (дефолт, строка, функция)
- **Приоритет:** `P1 (High)`
- **Категория:** `Визуальное соответствие`
- **Предусловия:** Открыты группы `Basic & Default Fallback Text` и `Slots (default & description)`.
- **Шаги тестирования:**
  1. Проверить дефолтный текст `Drop files here or click to upload`, строковый `textDropzone` и функциональный `:text-dropzone="dynamicTextFallback"`.
  2. Проверить рендеринг `#default` и `#description` как без `label`, так и совместно с `label`.
- **Ожидаемый результат:** Фолбэк `textDropzone` корректно отображается при отсутствии `label` и `#default`; слоты рендерятся без дублирования узлов.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-VIS-003.png`)

#### [TC-VIS-004] Адаптация к тёмной теме (`d1-dark`)
- **Приоритет:** `P1 (High)`
- **Категория:** `Визуальное соответствие`
- **Предусловия:** Переключить корневой контейнер в режим тёмной темы (`d1-dark`), вьюпорт `1440×900`.
- **Шаги тестирования:**
  1. Проверить контрастность фона, пунктирной рамки, текста метки/описания, иконки и состояния наведения `.d1-dropzone--enter` в тёмной теме.
- **Ожидаемый результат:** Цветовые токены поверхности и обводки корректно переключаются на тёмную палитру без потери читаемости.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-VIS-004.png`)

### 2.2 Интерактивность и функциональность (`INT`)

#### [TC-INT-001] Реальная загрузка файлов через системный выбор (`uploadFile`), `v-model:files`, `v-model:modelFiles`, `inputAttrs` и отсутствие утечки DOM-атрибутов
- **Приоритет:** `P0 (Critical)`
- **Категория:** `Интерактивность`
- **Предусловия:** Открыты группы `Single, Multiple & Two-Way Bindings` и `Events, inputAttrs & Exposed Controls`.
- **Шаги тестирования:**
  1. Загрузить реальные файлы с диска через `ElementHandle.uploadFile` в одиночный `v-model:files`, множественный `v-model:files`, `v-model:model-files` и управляемый `[data-testid="demo-dropzone-input"]`.
  2. Проверить отображение имён, MIME-типов и размеров файлов в `DemoValue`, срабатывание композиции `inputAttrs` (`inputAttrs Hook Count`) и отсутствие невалидного атрибута `files="[object FileList]"` на корневом `<label class="d1-dropzone">`.
- **Ожидаемый результат:** Реальные файлы загружаются во всех режимах, нативные `input.files` синхронизированы, внешние колбэки `inputAttrs` вызываются совместно с внутренними, атрибут `files` не протекает в DOM `<label>`.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-INT-001.png`)

#### [TC-INT-002] Реальный Drag-and-Drop (по краю и прямо по центральной иконке `.d1-icon`), фильтрация `accept`, срез `multiple=false` и повторный сброс того же файла
- **Приоритет:** `P0 (Critical)`
- **Категория:** `Интерактивность`
- **Предусловия:** Открыта группа `Single, Multiple & Two-Way Bindings`.
- **Шаги тестирования:**
  1. Выполнить реальное перетаскивание файла через C++ `Input.dispatchDragEvent` (`dragEnter` -> `dragOver` -> `drop`) **прямо в центр иконки `.d1-icon`** одиночной дропзоны (`accept=".txt,.pdf,.png"`, `multiple=false`).
  2. Проверить, что класс `.d1-dropzone--enter` остаётся активным (`true`) над центральной иконкой и файл успешно загружается при сбросе на иконку.
  3. Сбросить неподдерживаемый файл `.json` в зону с `accept=".txt,.pdf,.png"` и убедиться, что он отклоняется.
  4. Сбросить сразу 2 валидных файла (`.pdf` и `.txt`) в одиночную зону (`multiple=false`) и убедиться, что принимается ровно первый подходящий файл (`length === 1`), а во множественной зоне (`multiple=true`) — оба файла (`length === 2`).
  5. Очистить `Single Files` кнопкой `Clear Single` и повторно сбросить тот же самый файл — убедиться, что повторный сброс успешно срабатывает.
- **Ожидаемый результат:** Drag-and-drop безотказно работает по всей площади дропзоны (включая центр иконки), строго соблюдает `accept` и `multiple` и поддерживает повторный сброс того же файла.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-INT-002.png`)

#### [TC-INT-003] Программное управление моделью (`createFileList`, внешняя очистка) и методы `expose` (`open()`, `clear()`)
- **Приоритет:** `P0 (Critical)`
- **Категория:** `Интерактивность`
- **Предусловия:** Открыты группы `Single, Multiple & Two-Way Bindings` и `Events, inputAttrs & Exposed Controls`.
- **Шаги тестирования:**
  1. Нажать `Set Sample Single` и `Set Sample ModelFiles` — проверить синхронизацию как `DemoValue`, так и нативного `input.files`.
  2. Нажать `Clear Single` и `Clear ModelFiles` — проверить очистку нативного `input.files` (`length === 0`).
  3. Нажать `Open File Picker` (`expose:open`) и `Clear Files` (`expose:clear`) — проверить вызов `input.click()` и полный сброс `Controlled Files` и `input.value === ''`.
- **Ожидаемый результат:** Двусторонняя синхронизация `files`/`modelFiles` и методы `open()`/`clear()` полностью синхронизируют реактивную модель и нативный DOM-инпут.
- **Тип подтверждения:** `Console/Log`

#### [TC-INT-004] Покадровая плавность переходов `.d1-dropzone--enter` при обычном наведении и быстрых прерываниях (`requestAnimationFrame`)
- **Приоритет:** `P1 (High)`
- **Категория:** `Интерактивность`
- **Предусловия:** Открыта группа `Basic & Default Fallback Text`.
- **Шаги тестирования:**
  1. Запустить `requestAnimationFrame`-сэмплинг геометрии (`width`, `height`) и стилей (`borderColor`, `opacity`) при переходе в `.d1-dropzone--enter` и обратно, а также при серии быстрых переключений `dragenter`/`dragleave` с интервалом `30–60ms`.
- **Ожидаемый результат:** Нулевое схлопывание размеров (`width`/`height` стабильны с точностью `0px`), отсутствие зависшего класса `.d1-dropzone--enter` после завершения серии.
- **Тип подтверждения:** `Console/Log`

#### [TC-INT-005] Динамическое переключение всех реактивных пропов и цикл монтирования `v-if`
- **Приоритет:** `P1 (High)`
- **Категория:** `Интерактивность`
- **Предусловия:** Открыты группы `States & Dynamic Toggles` и `Lifecycle & Conditional Mount`.
- **Шаги тестирования:**
  1. Поочерёдно переключить все 9 флагов (`Toggle Disabled`, `Toggle Readonly`, `Toggle Skeleton`, `Toggle Multiple`, `Toggle Icon Turn`, `Toggle Icon Hide`, `Toggle Icon Dir`, `Toggle Icon Palette`, `Toggle Selected`) и проверить соответствующие классы и атрибуты в DOM.
  2. Дважды нажать `Toggle Mount` (`true -> false -> true`) и проверить чистое удаление и повторное монтирование `D1Dropzone`.
- **Ожидаемый результат:** Все 9 свойств реактивно обновляют DOM без ошибок; `v-if` чисто размонтирует и восстанавливает компонент.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-INT-005.png`)

#### [TC-INT-006] Блокировка `disabled`/`readonly` и реальная отправка `<form required>` с `FormData` после фокуса / `Tab`
- **Приоритет:** `P0 (Critical)`
- **Категория:** `Интерактивность`
- **Предусловия:** Открыты группы `Blocked & Guarded Actions` и `Form Integration`.
- **Шаги тестирования:**
  1. Нажать `Attempt Disabled open()` и `Attempt Readonly open()`, а также отправить `dragenter`, `dragover` и `drop` с файлом на заблокированные дропзоны — проверить `Blocked Trigger Count === 0` и отсутствие `.d1-dropzone--enter`.
  2. В `#demo-dropzone-form` (`required: true, name: 'attachment'`) проверить блокировку пустой отправки, затем загрузить реальный файл, **сфокусировать `<input type="file">` (имитация `Tab` по форме)**, проверить `input.files.length === 1` и `input.checkValidity() === true`, нажать `Submit Form` и проверить `Form Status` с реальным `FormData`, затем нажать `Reset Form`.
- **Ожидаемый результат:** Заблокированные зоны полностью игнорируют взаимодействия; фокусировка инпута после загрузки НЕ стирает `input.files`, форма проходит нативную валидацию `required` и передаёт реальный `File` в `FormData`.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-INT-006.png`)

### 2.3 Границы и крайние случаи (`BND`)

#### [TC-BND-001] Проверка хитов `elementFromPoint`, SSR `200 OK` и защита инвариантов `inputAttrs`
- **Приоритет:** `P1 (High)`
- **Категория:** `Граничные случаи`
- **Предусловия:** Страница загружена.
- **Шаги тестирования:**
  1. Проверить ненулевую геометрию всех интерактивных `D1Dropzone` и убедиться через `document.elementFromPoint`, что поверх иконки (включая `high: true`), метки и описания хитом является `INPUT.d1-dropzone__input`.
  2. Проверить HTTP SSR-ответ `/component-dropzone` (`200 OK`) и проброс `inputAttrs` (`data-testid`, `name`, `class`, `type="file"`).
- **Ожидаемый результат:** На всех интерактивных дропзонах `INPUT.d1-dropzone__input` перекрывает 100% площади клика и сброса файлов; SSR и `inputAttrs` работают корректно.
- **Тип подтверждения:** `Console/Log`

#### [TC-BND-002] Граничные значения (`""`, `"   "`, `0`, `-42`, `3.14`), узкий контейнер `240px`, Unicode и XSS
- **Приоритет:** `P1 (High)`
- **Категория:** `Граничные случаи`
- **Предусловия:** Открыта группа `Boundary & Edge Cases`.
- **Шаги тестирования:**
  1. Проверить рендеринг пустой и пробельной метки (фолбэк на `textDropzone`), числового `0` в `label` и `description`, `-42` / `3.14`, `"A"` / `"B"`, длинного текста, Кириллицы / Tiếng Việt / Emoji и XSS-строк `<img src=x onerror=alert(1)>` / `<script>`.
  2. Измерить `scrollWidth <= clientWidth` внутри `.demo-dropzone-page__narrow` (`max-width: 240px`) с неразрывными строками `AAAA...` / `BBBB...`.
- **Ожидаемый результат:** Числовой `0` виден как `"0"`, XSS экранирован как чистый текст без исполнения, неразрывные строки переносятся через `overflow-wrap: anywhere` без горизонтального переполнения.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-BND-002.png`)

### 2.4 Адаптивность и вьюпорты (`RSP`)

#### [TC-RSP-001] Адаптивность на 6 разрешениях (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) в Chrome и Firefox
- **Приоритет:** `P1 (High)`
- **Категория:** `Адаптивность`
- **Предусловия:** Страница загружена в Headless Chrome и Headless Firefox.
- **Шаги тестирования:**
  1. Последовательно проверить все 6 разрешений (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`): измерить `document.documentElement.scrollWidth <= window.innerWidth`, размеры карточек `.d1-dropzone` и тач-таргеты (`>= 44×44px`).
- **Ожидаемый результат:** Горизонтальный скролл отсутствует на всех 6 разрешениях как в Blink, так и в Gecko; все зоны сохраняют удобный размер нажатия.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-RSP-001.png`)

#### [TC-RSP-002] Реальный Mobile Safari (WebKit) в Apple Xcode Simulator (`iPhone 18 Pro`)
- **Приоритет:** `P1 (High)`
- **Категория:** `Адаптивность`
- **Предусловия:** Запущен Apple Xcode Simulator (`iPhone 18 Pro`, iOS WebKit).
- **Шаги тестирования:**
  1. Открыть `http://localhost:3000/component-dropzone` в Mobile Safari симулятора в светлом и тёмном системном режимах (`xcrun simctl ui booted appearance light` / `dark`).
  2. Снять реальные WebKit-скриншоты и визуально проверить вёрстку, пунктирные границы, иконки и перенос текста.
- **Ожидаемый результат:** Компонент безупречно отображается на реальном мобильном движке iOS WebKit в обеих темах без обрезаний и артефактов `backdrop-filter`.
- **Тип подтверждения:** `Screenshot` (`./screenshots/TC-RSP-002-ios-light.png`, `./screenshots/TC-RSP-002-ios-dark.png`)

### 2.5 Доступность (`A11Y`)

#### [TC-A11Y-001] Семантика `<label>`, валидность ARIA-связей (`labelId`, `descriptionId`) и состояний
- **Приоритет:** `P0 (Critical)`
- **Категория:** `Доступность`
- **Предусловия:** Открыта группа `Accessibility (ARIA & Keyboard)`.
- **Шаги тестирования:**
  1. Проверить корневой тег `LABEL`, `aria-labelledby="demo-dropzone-a11y-label"` и `aria-describedby="demo-dropzone-a11y-desc"`, совпадение ID целевых DOM-узлов, `aria-hidden="true"` на декоративных иконках, а также `aria-disabled="true"` / `aria-readonly="true"` только на соответствующих зонах.
- **Ожидаемый результат:** Все ARIA-ссылки указывают на существующие непустые элементы, декоративные иконки скрыты от скринридеров, атрибуты состояний точны.
- **Тип подтверждения:** `Console/Log`

#### [TC-A11Y-002] Клавиатурная навигация `Tab`, события `focus`/`blur` и сохранность файлов при фокусировке
- **Приоритет:** `P1 (High)`
- **Категория:** `Доступность`
- **Предусловия:** Открыты группы `Events, inputAttrs & Exposed Controls` и `Accessibility (ARIA & Keyboard)`.
- **Шаги тестирования:**
  1. Перевести клавиатурный фокус на `<input type="file">` и увести фокус (`Tab`), проверив срабатывание событий `focus` и `blur`, наличие `aria-label` и `tabindex="0"` из `inputAttrs`, а также сохранность ранее выбранных файлов в `input.files`.
- **Ожидаемый результат:** Инпут доступен с клавиатуры, генерирует `focus`/`blur` в активном состоянии, заблокирован (`disabled`) в `disabled`/`readonly` и не теряет загруженные файлы при фокусировке.
- **Тип подтверждения:** `Console/Log`

### 2.6 Консоль и рантайм (`LOG`)

#### [TC-LOG-001] Верификация всех 8 событий `emits` и их payload
- **Приоритет:** `P1 (High)`
- **Категория:** `Консоль и рантайм`
- **Предусловия:** Выполнен цикл фокуса, реальной загрузки файла, потери фокуса и очистки на `[data-testid="demo-dropzone-input"]`.
- **Шаги тестирования:**
  1. Проверить фиксацию всех 8 событий (`focus`, `input`, `change`, `inputLite`, `changeLite`, `update:files`, `update:modelFiles`, `blur`) и структуру `FieldValidationItem` (`isFull: true` при загрузке, `isFull: false` при `clear()`).
- **Ожидаемый результат:** Все 8 событий эмитируются с точными аргументами и корректным `isFull`.
- **Тип подтверждения:** `Console/Log`

#### [TC-LOG-002] Чистота консоли, отсутствие Vue-предупреждений и сетевых ошибок в Chrome и Firefox
- **Приоритет:** `P0 (Critical)`
- **Категория:** `Консоль и рантайм`
- **Предусловия:** Выполнены все тест-кейсы `VIS`, `INT`, `BND`, `RSP`, `A11Y` в Chrome и Firefox.
- **Шаги тестирования:**
  1. Проверить накопленные массивы `console.error`, `[Vue warn]`, `pageerror` и `requestfailed`.
- **Ожидаемый результат:** Во всех браузерных прогонах `0` ошибок консоли, `0` предупреждений Vue, `0` неперехваченных исключений и `0` неуспешных сетевых запросов.
- **Тип подтверждения:** `Console/Log`
