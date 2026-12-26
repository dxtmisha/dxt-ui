# Тест-кейсы для визуального и функционального тестирования `ImageCrop` (`D1ImageCrop`)

- **Компонент:** `D1ImageCrop` ← `ImageCrop`
- **Демо-страница:** `http://127.0.0.1:4175/component-image-crop` ([DemoImageCropPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoImageCropPage.vue))
- **Директория конструктора:** `packages/constructor/src/constructors/ImageCrop/`
- **Директория D1:** `packages/d1/src/components/Ui/ImageCrop/`
- **Браузерная матрица:** Google Chrome (полная матрица + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12 + респонсив `1920×1080`..`320×568`), Mozilla Firefox (Light/Dark/RTL, ключевые интеракции, респонсив, логи), WebKit (Light/Dark/RTL, ключевые интеракции, респонсив, логи).

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Рендеринг в светлой теме (Light Theme, `1440×900`)
- Priority: P0
- Environment: Chrome, Firefox, WebKit (`1440×900`)
- Steps: Открыть страницу, дождаться `networkidle`, `document.fonts.ready` и загрузки изображений; проверить наличие всех экземпляров `D1ImageCrop`, отсутствие переполнения, загрузку `<img>` (`complete && naturalWidth > 0`) и снятие `aria-busy`.
- Expected result: Все `D1ImageCrop` отображаются корректно без клиппинга/наложений, у загруженных изображений рассчитан `aspect-ratio` (`--d1-imageCrop-sys-aspect-ratio`).
- Evidence: Скриншот `TC-VIS-001-chrome-light-1440x900.png` + измерения DOM.

### [TC-VIS-002] Рендеринг в тёмной теме (Dark Theme, `.d1-dark`, `1440×900`)
- Priority: P0
- Environment: Chrome, Firefox, WebKit (`1440×900`)
- Steps: Переключить кнопку `Theme: Light` → `Theme: Dark` и проверить наличие `.d1-dark`, видимость рамки кадрирования, ручек, бейджей и контролов.
- Expected result: Палитра и рамка области кадрирования контрастны и читаемы в тёмной теме.
- Evidence: Скриншот `TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] Направление RTL (`dir="rtl"`, `1440×900`)
- Priority: P1
- Environment: Chrome, Firefox, WebKit (`1440×900`)
- Steps: Переключить `Direction: LTR` → `Direction: RTL` и проверить отображение области кадрирования, `inset-inline-start` бейджа в слоте `#default` и отсутствие горизонтального переполнения.
- Expected result: Макет зеркалируется без наложений; `CropArea` сохраняет внутренний `direction: ltr` для согласованной геометрии координат `[top, right, bottom, left]`, а слот-бейдж зеркалируется по inline-оси.
- Evidence: Скриншот `TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Различные пропорции (Landscape, Portrait, Square)
- Priority: P1
- Environment: Chrome (`1440×900`)
- Steps: Проверить вычисленный `aspect-ratio` и геометрию `ic-landscape` (800×400 = 2:1), `ic-portrait` (400×600 = 2:3), `ic-basic` (600×400 = 3:2) и `ic-value` (480×480 = 1:1).
- Expected result: Контейнер `.d1-imageCrop__body` принимает пропорции загруженного изображения без искажений и переполнения.
- Evidence: Скриншот `TC-VIS-004-chrome-ratios-closeup.png`.

### [TC-VIS-005] Атрибуты (`image-attrs`, `crop-area-attrs`) и слот по умолчанию (`#default`)
- Priority: P1
- Environment: Chrome (`1440×900`)
- Steps: Проверить `ic-slot`: наличие кастомного класса `demo-image-crop-page__custom-img` на обёртке `.d1-image`, модификатора `d1-cropArea--disabledLeft` и видимого оверлея `Slot Overlay`.
- Expected result: Все переданные атрибуты и слот-элемент отрендерены внутри `.d1-imageCrop__body`.
- Evidence: Скриншот `TC-VIS-005-chrome-slot-closeup.png`.

### [TC-VIS-006] Состояния `disabled` и `readonly`
- Priority: P1
- Environment: Chrome, Firefox, WebKit (`1440×900`)
- Steps: Проверить визуальное состояние `ic-state-toggle` по умолчанию, после клика `Disable` (`d1-imageCrop--disabled`, `aria-disabled="true"`, скрыта рамка) и после клика `Readonly` (`d1-imageCrop--readonly`, `.d1-cropArea` удалён из DOM).
- Expected result: Состояния чётко различимы визуально и семантически.
- Evidence: Скриншот `TC-VIS-006-chrome-states-closeup.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Интерактивный `v-model` и пресеты (`ic-basic`)
- Priority: P0
- Environment: Chrome, Firefox, WebKit
- Steps: Нажать `Center 50%` (`[25, 25, 25, 25]`), `Wide Banner` (`[30, 5, 30, 5]`), `Reset` (`[0, 0, 0, 0]`) и сверить CSS-переменные `CropArea` и вывод `DemoValue`.
- Expected result: Отображаемые координаты и CSS-переменные синхронно обновляются при каждом пресете.
- Evidence: Значения `DemoValue` и CSS custom properties.

### [TC-INT-002] Двусторонняя привязка `v-model:value` (`ic-value`)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Нажать `Set [20, 15, 20, 15]` и перетащить рамку в `ic-value`.
- Expected result: Значение `v-model:value` обновляется и при внешнем обновлении, и при пользовательском перетаскивании.
- Evidence: Значение `DemoValue` для `v-model:value`.

### [TC-INT-003] Реальное перетаскивание мышью (края, углы, центр)
- Priority: P0
- Environment: Chrome, Firefox, WebKit
- Steps: На `ic-basic` после `Center 50%` выполнить реальный drag мышью за центральную область (`data-value="center"`), правый край (`data-value="right"`), верхне-левый угол (`data-value="left-top"`) и отпустить кнопку мыши (`mouseup`).
- Expected result: Координаты `[top, right, bottom, left]` изменяются пропорционально смещению, `v-model` обновляется, выделение текста не остаётся заблокированным (`d1-cropArea__blockSelection` снят).
- Evidence: Скриншот/значения координат до и после перетаскивания.

### [TC-INT-004] Клавиатурная навигация (`Arrow*`, `Shift+Arrow*`, `Ctrl+Arrow*`, `Alt+Arrow*`) и `min`/`max`/`step`
- Priority: P0
- Environment: Chrome, Firefox, WebKit
- Steps: Сфокусировать `ic-keyboard` (`tabindex="0"`, `step=5`, `min=20`, `max=80`). Нажать `ArrowRight` (сдвиг центра на +5%), `Shift+ArrowLeft` (сужение правого края), `Ctrl+ArrowDown` (сдвиг верхнего края), `Alt+ArrowRight` (ускоренный шаг ×10 с ограничением границ).
- Expected result: Все комбинации клавиш работают предсказуемо и соблюдают ограничения `min=20`, `max=80` и границы `[0, 100]`.
- Evidence: Значения `DemoValue` после каждого нажатия клавиши.

### [TC-INT-005] Защищённые состояния (`disabled`, `readonly`, `disabledTop/Right/Bottom/Left`)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: В `ic-state-toggle` при `disabled` попытаться перетащить область и нажать `ArrowRight` — координаты не меняются; при `readonly` `.d1-cropArea` отсутствует в DOM. В `ic-edges` включить `disabledTop` и `disabledLeft`, проверить блокировку соответствующих ручек при сохранённой работе `right`/`bottom`.
- Expected result: Отключённые направления и состояния надёжно блокируют взаимодействие; остальные направления продолжают работать.
- Evidence: Значения координат и классы `d1-cropArea--disabled*`.

### [TC-INT-006] Цепочка событий (`load`, `resize`, `update:modelValue`, `update:value`)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Проверить начальный статус события `load` на `ic-events` (включая payload и счётчик), затем выполнить перетаскивание и проверить события `resize` и `update:*`.
- Expected result: Фиксируются события `load`, `resize` и обновления модели с корректными payload и ростом счётчика.
- Evidence: Текст `DemoValue` (`Last Event`, `Event Count`, `Event Payload`).

### [TC-INT-007] Адаптивные источники изображений (`picture`, `srcset`, `File`, очистка)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: На `ic-responsive` проверить начальный источник `picture` (`800 × 400` на `1440px`), переключить `Srcset`, `File (SVG)`, затем `Clear image`.
- Expected result: Загружается соответствующий источник, `Loaded size` обновляется; при `Clear image` `<img>` и индикатор загрузки снимаются, отображается `"No image"`.
- Evidence: Значение `Loaded size` и наличие `<picture>`/`<img>`/`.d1-progress`.

### [TC-INT-008] Прерывание перетаскивания (`blur` / отпускание кнопки мыши)
- Priority: P2
- Environment: Chrome
- Steps: Начать `mousedown` на центре `ic-basic`, сдвинуть курсор, отправить `pointercancel` / `mouseup` и убедиться, что последующее движение мыши не меняет координаты.
- Expected result: Активные слушатели сняты, состояние `blockSelection` очищено.
- Evidence: Значения координат и проверка классов.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Пустое изображение (`image = undefined`)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Проверить `ic-empty`: отсутствие `<img>`, отсутствие зависшего `aria-busy="true"` / `aria-disabled="true"` / спиннера `.d1-progress`.
- Expected result: Компонент корректно рендерится без вечного состояния загрузки и ошибок.
- Evidence: DOM-атрибуты `ic-empty`.

### [TC-BND-002] Граничные и некорректные координаты (`[0,0,0,0]`, `[100,0,0,0]`, `[-10,120,0,0]`)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: На `ic-boundary-coords` поочерёдно нажать кнопки пресетов граничных и отрицательных/превышающих значений.
- Expected result: На `<img>` выставляется `role="group"` у `.d1-cropArea` по умолчанию, отрицательные и превышающие `100` значения ограничиваются диапазоном `[0, 100]`, верстка не ломается, переполнение отсутствует.
- Evidence: Значения CSS-переменных и `overflow: false`.

### [TC-BND-003] Узкий контейнер (`260px`) с `[40, 40, 40, 40]`
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Проверить `ic-narrow` внутри `DemoBox` `max-width: 260px`.
- Expected result: Компонент не выходит за ширину контейнера (`scrollWidth <= clientWidth + 1`).
- Evidence: Измерения `getBoundingClientRect()`.

### [TC-BND-004] Длинный неразрывный текст, Unicode, emoji, RTL и XSS-экранирование
- Priority: P1
- Environment: Chrome
- Steps: Проверить `ic-unicode-xss`, содержащий в слоте и `alt` вьетнамский/арабский текст, emoji, длинный токен и `<img src=x onerror=alert(1)>`.
- Expected result: Строка отображается как обычный текст, количество внедрённых `<img>` равно `0`, `alert` не выполняется, переполнение страницы отсутствует.
- Evidence: Текстовое содержимое, подсчёт `img` и `overflow`.

### [TC-BND-005] Битое изображение (`data:image/png;base64,invalid`)
- Priority: P2
- Environment: Chrome, Firefox, WebKit
- Steps: Нажать кнопку `Broken image` в секции адаптивных источников (как после `Picture`, так и после `Clear image`), проверить поведение DOM, снятие состояния загрузки и восстановление кликом `Picture`.
- Expected result: Приложение остаётся стабильным, `aria-busy`/`aria-disabled`/спиннер снимаются после ошибки загрузки, пользователь может восстановиться кликом `Picture`.
- Evidence: Состояние DOM и отсутствие `pageerror`.

### [TC-BND-006] Жизненный цикл `v-if` (unmount / remount)
- Priority: P1
- Environment: Chrome, Firefox, WebKit
- Steps: Нажать `Unmount`, проверить отсутствие `ic-lifecycle` в DOM; нажать `Mount`, проверить восстановление компонента, загрузку изображения и `0` ошибок консоли.
- Expected result: Корректная очистка и повторное монтирование без утечек и ошибок.
- Evidence: Количество узлов `[data-testid="ic-lifecycle"]` и состояние загрузки.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица разрешений `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`
- Priority: P0
- Environment: Chrome, Firefox, WebKit
- Steps: Пройти все 5 разрешений и измерить `document.documentElement.scrollWidth <= window.innerWidth + 1` и отсутствие выхода `.d1-imageCrop` за границы контейнера.
- Expected result: Горизонтального переполнения нет на всех разрешениях во всех 3 движках.
- Evidence: Скриншот `TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Priority: P0
- Environment: Chrome
- Steps: Установить вьюпорт `320×568`, проверить `scrollWidth === clientWidth` и доступность всех элементов `D1ImageCrop`.
- Expected result: Нет горизонтального скролла страницы, контент читаем и перетекает без обрезки.
- Evidence: Скриншот `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark)
- Priority: P0
- Environment: Chrome
- Steps: Запустить `axe-core` в темах Light и Dark; разделить нарушения внутри `D1ImageCrop` и нарушения предсуществующей обёртки демо-страницы (`heading-order` `h4` внутри `h1`).
- Expected result: `0` нарушений `axe-core` внутри `D1ImageCrop` в Light и Dark.
- Evidence: Сводка нарушений `axe-core` по `impact`, `id` и селекторам.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark)
- Priority: P1
- Environment: Chrome
- Steps: Измерить контрастность подписей, кнопок управления, значений `DemoValue` и оверлея слота в Light и Dark.
- Expected result: Обычный текст имеет контрастность `>= 4.5:1`.
- Evidence: Измеренные коэффициенты контраста.

### [TC-A11Y-003] Семантика ARIA, `:focus-visible` и размер целей (WCAG 2.4.7 / 2.5.8)
- Priority: P1
- Environment: Chrome
- Steps: Проверить `alt` на `<img>`, `aria-disabled`/`aria-busy` на `D1ImageCrop`, `tabindex="0"` на интерактивном `CropArea`, снятие `tabindex` при `disabled`/`readonly`, видимую обводку `:focus-visible` при фокусе с клавиатуры (`Tab`), а также вычисленный размер ручки `--d1-cropArea-handleSize`.
- Expected result: Семантика и `:focus-visible` корректны, размер ручек в D1 `>= 24×24px`.
- Evidence: Вычисленные `outline`, `handleSize`, `tabindex`, `aria-*`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 Text Spacing
- Priority: P1
- Environment: Chrome
- Steps: Проверить страницу с `reducedMotion: 'reduce'`, `forcedColors: 'active'` и пользовательскими интервалами текста WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`, `paragraph-spacing: 2em`).
- Expected result: Страница и `D1ImageCrop` сохраняют читаемость, рамки/ручки видны в `forced-colors`, переполнение отсутствует.
- Evidence: Скриншот `TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы
- Priority: P0
- Environment: Chrome, Firefox, WebKit
- Steps: Собирать все `console.error`, `pageerror` и неудачные HTTP-запросы (`status >= 400` / `requestfailed`) на протяжении всего прогона (кроме намеренного кейса `TC-BND-005`).
- Expected result: `0` ошибок консоли, `0` неперехваченных исключений, `0` сбоев сети во всех 3 движках (в Firefox допускается только предсуществующее уведомление Quirks Mode из `packages/demo/index.html`).
- Evidence: Агрегированные журналы по всем 3 браузерам.
