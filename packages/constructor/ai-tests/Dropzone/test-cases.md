# Тест-кейсы для `Dropzone` (`D1Dropzone`)

- **Компонент:** `D1Dropzone` (`packages/d1/src/components/Ui/Dropzone/D1Dropzone.vue`) ← `Dropzone` (`packages/constructor/src/constructors/Dropzone/`)
- **Стенд:** `http://127.0.0.1:4175/component-dropzone` (`packages/demo/src/pages/components/DemoDropzonePage.vue`)
- **Браузерная матрица:** Google Chrome (Blink, полный набор + `axe-core` + rAF-анимация + контраст), Mozilla Firefox (Gecko), WebKit.
- **Примечание:** `xcrun simctl` / iOS Simulator недоступны в текущем окружении.

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Рендеринг в светлой теме (`1440×900`, Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Базовый визуальный рендеринг всех экземпляров `D1Dropzone` на стенде.
- Preconditions: Открыта страница `/component-dropzone`, загружены шрифты, активна светлая тема.
- Steps:
  1. Дождаться `networkidle`, `document.fonts.ready` и монтирования Vue.
  2. Проверить наличие всех экземпляров `.d1-dropzone`, отсутствие горизонтального переполнения (`scrollWidth <= clientWidth`), корректность иконок, границ `dashed`, позиционирования `<input type="file">`.
  3. Снять полный и обзорный скриншоты.
- Expected result: Все экземпляры `D1Dropzone` рендерятся ровно, без клиппинга, наложений и сбоев вёрстки; текст по умолчанию (`Drop files here or click to select`) отображается при отсутствии `label` и `#default`.
- Evidence: `screenshots/TC-VIS-001-chrome-light-1440x900.png`.

### [TC-VIS-002] Рендеринг в тёмной теме (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Поддержка тёмной темы `.d1-dark`.
- Steps:
  1. Добавить класс `.d1-dark` на корневой элемент документа (или переключить тему стенда).
  2. Дождаться перерисовки и проверить видимость поверхностей, границ, иконок и текстов.
- Expected result: Все элементы `D1Dropzone` читаемы, фоны и пунктирные границы адаптируются под тёмную палитру.
- Evidence: `screenshots/TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] RTL-режим (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Корректное зеркалирование в RTL, включая `iconDir`.
- Steps:
  1. Установить `dir="rtl"` на `document.documentElement` (а также проверить встроенный RTL-блок на стенде с `icon="send" icon-dir`).
  2. Проверить геометрию и направление иконки, выравнивание текста и отсутствие переполнения.
- Expected result: В RTL-режиме направление текста и направленная иконка зеркалируются корректно без наложений и выхода за границы.
- Evidence: `screenshots/TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Конфигурации `label`, `description`, `textDropzone` и иконок (Chrome)
- Priority: P1
- Requirement: Все варианты текстов по умолчанию (строка, функция), иконок (`string`, `{ icon, iconActive } + selected`, `iconTurn`, `iconDir`, `iconPalette`, `iconAttrs`, `iconHide`, `null`).
- Steps:
  1. Проверить DOM-содержимое групп `Basic & Default Fallback Text` и `Label, Description & Icon Configurations`.
  2. Снять крупный план секции.
- Expected result: `textDropzone` (строка и функция) отображаются корректно; `iconHide` и `icon={null}` не рендерят иконку; `selected` переключает `iconActive`.
- Evidence: `screenshots/TC-VIS-004-chrome-icons-closeup.png`.

### [TC-VIS-005] Слоты `#default` и `#description` (Chrome)
- Priority: P1
- Requirement: Проекция именованных и дефолтных слотов, комбинация `label` + `#default`.
- Steps:
  1. Проверить рендер группы `Slots (default & description)`.
  2. Убедиться, что при наличии `#default` без `label` резервный текст `textDropzone` не подставляется; при `label` + `#default` отображаются оба.
- Expected result: Содержимое слотов `#default` и `#description` корректно проецируется в DOM.
- Evidence: `screenshots/TC-VIS-005-chrome-slots-closeup.png`.

### [TC-VIS-006] Визуальные состояния (`disabled`, `readonly`, `disabled+readonly`, `skeleton`, `--enter`) (Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Корректная визуализация неинтерактивных, загрузочных состояний и состояния перетаскивания `.d1-dropzone--enter`.
- Steps:
  1. Проверить визуальное отличие `disabled`, `readonly`, `is-skeleton` внутри `D1Skeleton`.
  2. Инициировать `dragenter` с `Files` на активном `D1Dropzone` и проверить применение `.d1-dropzone--enter` (градиент и `palette-border`).
- Expected result: Состояния чётко различимы; при `dragenter` отображается подсветка сброса файлов.
- Evidence: `screenshots/TC-VIS-006-chrome-states-closeup.png`, `screenshots/TC-VIS-006-chrome-dragenter.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Выбор одиночного и нескольких файлов (`v-model:files`, `v-model:modelFiles`) и очистка (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Реальный выбор файлов через `<input type="file">`, синхронизация `v-model:files` и `v-model:modelFiles`, программная установка и очистка.
- Steps:
  1. Загрузить файл `hello.txt` через `setInputFiles` в одиночный `D1Dropzone` (`accept=".txt,.pdf,.png"`).
  2. Попытаться загрузить 2 файла в одиночный `D1Dropzone` — проверить, что принимается только первый подходящий.
  3. Загрузить 2 файла в множественный `D1Dropzone` (`multiple`, `accept="image/*,.pdf,.txt"`).
  4. Загрузить файл в `D1Dropzone` с `v-model:modelFiles`.
  5. Проверить кнопки `Set Sample Single`, `Clear Single`, `Set Sample ModelFiles`, `Clear ModelFiles`.
- Expected result: Все live-индикаторы (`Single Files`, `Multiple Files`, `Model Files`) синхронны с выбором и программными обновлениями.
- Evidence: DOM-значения и проверка во всех 3 движках.

### [TC-INT-002] Цепочка drag-and-drop (`dragenter` → `dragover` → `dragleave` → `drop`) и фильтрация `accept` (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Обработка событий перетаскивания, переключение `.d1-dropzone--enter`, фильтрация несовместимых файлов по `accept`, rAF-проверка перехода.
- Steps:
  1. Отправить `dragenter` с `DataTransfer` (содержащим `text/plain` и `Files`) — убедиться, что не-файловый drag игнорируется (`text/plain`), а файловый включает `.d1-dropzone--enter`.
  2. Измерить `requestAnimationFrame` сэмплы `borderColor` / `backgroundImage` во время перехода `dragenter` → `dragleave`.
  3. Отправить `drop` со смешанными файлами (`.exe` + `.txt`) в `accept=".txt,.pdf,.png"` и проверить фильтрацию.
  4. Отправить `drop` только с неподходящим файлом (`.exe`) и убедиться, что модель не загрязняется и `.d1-dropzone--enter` снимается.
- Expected result: Не-файловый drag игнорируется; `Files` включают `--enter`; неподходящие файлы отфильтровываются; `dragleave`/`drop` снимают `--enter`.
- Evidence: rAF-замеры, DOM-состояние и скриншот `screenshots/TC-VIS-006-chrome-dragenter.png`.

### [TC-INT-003] Динамические переключатели состояний и пропов иконки (Chrome)
- Priority: P1
- Requirement: Реактивное обновление `disabled`, `readonly`, `isSkeleton`, `multiple`, `iconTurn`, `iconHide`, `iconDir`, `iconPalette`, `selected`.
- Steps:
  1. Последовательно нажать кнопки переключения в группе `States & Dynamic Toggles`.
  2. Проверить обновление классов, атрибутов `<input disabled>`, `multiple`, иконки и `Dynamic Flags`.
- Expected result: Все флаги применяются и снимаются без артефактов и рассинхронизации.
- Evidence: DOM-проверки.

### [TC-INT-004] Защищённые состояния (`disabled` и `readonly`) (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Блокировка кликов, `dragenter`, `drop`, `focus` и вызова `expose.open()`.
- Steps:
  1. Попытаться отправить `dragenter`, `drop` и нажать `Attempt Disabled open()` / `Attempt Readonly open()`.
  2. Проверить, что `<input>` имеет атрибут `disabled`, класс `--enter` не появляется, а `Blocked Trigger Count` остаётся `0`.
- Expected result: Все интерактивные действия заблокированы в обоих состояниях.
- Evidence: DOM-проверки и `Blocked Trigger Count === 0`.

### [TC-INT-005] События, `inputAttrs` и `expose` (`open`, `clear`) (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Проверка всех публичных событий (`update:files`, `input`, `inputLite`, `change`, `changeLite`, `focus`, `blur`), слияния `inputAttrs` (атрибуты и обработчики `onFocus`, `onChange`, `onDrop`) и `expose.clear()`.
- Steps:
  1. Сфокусировать контролируемый `input[data-testid="demo-dropzone-input"]` и снять фокус.
  2. Загрузить файл и проверить `Controlled Files`, `Event Name`, `Event Payload`, `Event History`, `inputAttrs Hook Count`.
  3. Нажать `Clear Files` и проверить сброс `Controlled Files` и нативного `input.files.length === 0`.
  4. Проверить вызов `Open File Picker` (`expose:open`).
- Expected result: Все события и хуки `inputAttrs` срабатывают без перезаписи; `clear()` полностью очищает модель и DOM-инпут.
- Evidence: Массивы `eventHistory`, счётчик `inputAttrsHookCount` и `input.files.length`.

### [TC-INT-006] Повторный выбор того же файла после клика / сброса (Chrome)
- Priority: P2
- Requirement: Сброс нативного значения в `onClick` для срабатывания `change` при повторном выборе.
- Steps:
  1. Выбрать `same.txt` через `setInputFiles`.
  2. Кликнуть (с перехватом `filechooser` без открытия OS-диалога) или вызвать `clear()`, затем повторно выбрать `same.txt`.
- Expected result: `change` и `update:files` срабатывают повторно; отдельно отметить риск потери синхронизации при отмене системного диалога в `Engineering & UX Audit`.
- Evidence: История событий и поведение `input.files`.

### [TC-INT-007] Интеграция с нативной формой (`<form>`, `required`, `FormData`, `reset`) (Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Нативная отправка `FormData` с `name="attachment"` и сброс формы.
- Steps:
  1. Нажать `Submit Form` без файла — проверить блокировку валидацией браузера (`Form blocked` или `:invalid`).
  2. Загрузить `contract.pdf` в `D1Dropzone` внутри `#demo-dropzone-form`.
  3. Нажать `Submit Form` и проверить `Form Status` (`Form submitted with FormData: contract.pdf ...`).
  4. Нажать `Reset Form` и проверить сброс `Form Files` и `Form Status`.
- Expected result: Валидный файл попадает в `FormData`, reset очищает состояние.
- Evidence: `Form Status` и `Form Files`.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Граничные значения `label`/`description`: `""`, `"   "`, `0`, `-42`, `3.14`, `"A"`, длинный текст, узкий контейнер `240px` (Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Корректная обработка пустых, числовых (включая `0`) и длинных неразрывных строк без переполнения.
- Steps:
  1. Проверить fallback для `label=""` и `label="   "` (`textDropzone`).
  2. Проверить отображение `0`, `-42`, `3.14`, `A`/`B`.
  3. Проверить отсутствие горизонтального переполнения у `40×A` / `40×B` в `.demo-dropzone-page__narrow` (`max-width: 240px`).
- Expected result: `0` отображается буквально (не падает в fallback); пустые и пробельные строки дают fallback; длинный неразрывный текст переносится (`overflow-wrap: anywhere`) без горизонтального скролла.
- Evidence: DOM-тексты и измерения геометрии.

### [TC-BND-002] Unicode, эмодзи и XSS-экранирование (Chrome)
- Priority: P0
- Requirement: Безопасное отображение спецсимволов, кириллицы, вьетнамского, эмодзи и потенциальных XSS-строк.
- Steps:
  1. Проверить рендер `Tiếng Việt / Кириллица / 🚀 & <>`.
  2. Проверить `<img src=x onerror=alert(1)>` и `<script>alert('xss')</script>` — убедиться, что в DOM нет внедрённых тегов `<img>`/`<script>` внутри компонента и текст отображается буквально.
- Expected result: Все строки отрендерены как безопасный текст, `0` внедрённых элементов и `0` выполненных скриптов.
- Evidence: Подсчёт узлов DOM и буквальный `textContent`.

### [TC-BND-003] Жизненный цикл `v-if` (unmount / remount) (Chrome)
- Priority: P1
- Requirement: Чистое размонтирование и повторное монтирование `D1Dropzone` без утечек и ошибок.
- Steps:
  1. Нажать `Toggle Mount` (размонтировать `Mounted Dropzone`), проверить отсутствие элемента и `Mounted: false`.
  2. Нажать `Toggle Mount` повторно, проверить возврат элемента и `Mounted: true`.
- Expected result: Компонент чисто монтируется и размонтируется без ошибок консоли.
- Evidence: Количество узлов DOM и лог консоли.

---

## RSP — Адаптивность и поведение на разных ширинах

### [TC-RSP-001] Адаптивная матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Отсутствие горизонтального переполнения и поломки раскладки на всех стандартных ширинах.
- Steps:
  1. Изменить размер окна по каждому разрешению матрицы во всех 3 браузерах.
  2. Проверить `document.documentElement.scrollWidth <= document.documentElement.clientWidth` и отсутствие горизонтального переполнения у `.d1-dropzone`.
- Expected result: `0` горизонтальных переполнений на всех ширинах во всех 3 движках.
- Evidence: `screenshots/TC-RSP-001-chrome-375x812.png` и матрица замеров.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome)
- Priority: P1
- Requirement: Соответствие WCAG 1.4.10 (reflow при ширине `320px`).
- Steps:
  1. Установить viewport `320×568`.
  2. Проверить `scrollWidth <= clientWidth` и доступность элементов `D1Dropzone`.
- Expected result: Нет горизонтального скролла страницы, содержимое остаётся читаемым и интерактивным.
- Evidence: `screenshots/TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` в Light и Dark темах (Chrome)
- Priority: P0
- Requirement: `0` нарушений `axe-core` внутри `D1Dropzone` в обеих темах.
- Steps:
  1. Загрузить `axe-core` и запустить `axe.run()` на странице в Light и Dark темах.
  2. Разделить нарушения внутри `.d1-dropzone` и предсуществующие нарушения обёртки демо-страницы (`heading-order`).
- Expected result: Внутри `.d1-dropzone` — `0` нарушений в Light и Dark.
- Evidence: Полный список правил/узлов из `axe-core`.

### [TC-A11Y-002] Контрастность текста WCAG 1.4.3 (Light & Dark, Chrome)
- Priority: P0
- Requirement: Контрастность обычного текста ≥ `4.5:1`, крупного текста и границ/фокуса ≥ `3:1`.
- Steps:
  1. Вычислить реальный композитный цвет текста (`label`, `description`) с учётом `colorOpacity` и фонового слоя (включая `backgroundOpacity`) в Light и Dark темах.
  2. Рассчитать коэффициент контрастности WCAG.
- Expected result: `label` и `description` соответствуют порогу ≥ `4.5:1` (обычный текст) в обеих темах.
- Evidence: Числовые значения RGB и коэффициентов контрастности.

### [TC-A11Y-003] ARIA-семантика, клавиатурная навигация (`Tab` / `:focus-visible`) и размер целей (WCAG 2.4.7 / 2.5.8, Chrome)
- Priority: P0
- Requirement: Валидные `aria-labelledby`, `aria-describedby`, отсутствие запрещённых ARIA-атрибутов, видимый индикатор `:focus-visible`, размер области ≥ `24×24px`.
- Steps:
  1. Проверить атрибуты на `<label class="d1-dropzone">` и `<input type="file">` (включая объединение внешнего и внутреннего `aria-describedby` и явные `labelId`/`descriptionId`).
  2. Переместить фокус клавишей `Tab` и проверить `:focus-visible` + `outline` на родительском `<label>` через `:has(> .d1-dropzone__input:focus-visible)`.
  3. Измерить габариты интерактивного `<input>` (bounding box).
- Expected result: Корректные ARIA-связи, видимая рамка фокуса ≥ `2px`, цель значительно больше `24×24px`.
- Evidence: Вычисленные `outlineStyle`, `outlineWidth`, `outlineColor`, размеры и ARIA-карта.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 text spacing (Chrome)
- Priority: P1
- Requirement: Отключение анимации при `reduce`, читаемый режим High Contrast / `forced-colors`, отсутствие клиппинга при увеличенном межстрочном/межбуквенном интервале.
- Steps:
  1. Включить `reducedMotion: 'reduce'` и проверить `transitionDuration` (`0s`).
  2. Включить `forcedColors: 'active'` и снять скриншот (включая фокус и `dragenter`).
  3. Применить переопределения WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) и проверить отсутствие переполнения.
- Expected result: `transitionDuration === '0s'`, границы и текст читаемы в `forced-colors`, нет клиппинга при WCAG 1.4.12.
- Evidence: `screenshots/TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Консоль, ошибки рантайма и сеть

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: `0` ошибок консоли, `0` неперехваченных исключений `pageerror`, `0` упавших сетевых запросов (≥ 400).
- Steps:
  1. Собирать `console`, `pageerror` и `response`/`requestfailed` на протяжении всего прогона в Chrome, Firefox и WebKit.
  2. Отдельно зафиксировать предсуществующее уведомление Quirks Mode в Firefox из `packages/demo/index.html`.
- Expected result: `0` ошибок приложения во всех 3 браузерах.
- Evidence: Сводные логи по всем 3 движкам.
