# Спецификация тестирования: `SliderField` (`D1SliderField`)

- **Целевой компонент:** `D1SliderField` (`packages/d1/src/components/Ui/SliderField/D1SliderField.vue`) ← `SliderField` (`packages/constructor/src/constructors/SliderField/`)
- **URL стенда:** `http://127.0.0.1:4175/component-slider-field` (`packages/demo/src/pages/components/DemoSliderFieldPage.vue`)
- **Матрица браузеров:** Google Chrome (Blink, полный набор + `axe-core` + contrast + CDP IME + rAF + `prefers-reduced-motion` + `forced-colors` + `320×568`), Mozilla Firefox (Gecko), WebKit.
- **Связанные требования:** WCAG 2.2 AA, EU EAA / US ADA, RTL/LTR, SSR-безопасность, единый контракт `SliderFieldPropsBasic` / `SliderFieldSlots` / `SliderFieldEmits` / `SliderFieldExpose`.

---

## VIS — Визуальный рендеринг

### [TC-VIS-001] Базовый рендеринг в светлой теме (Light, `1440×900`)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`, Light)
- **Шаги:** Открыть стенд, дождаться `networkidle`, `document.fonts.ready` и монтирования Vue.
- **Ожидаемый результат:** Все экземпляры `D1SliderField` отрисованы с `role="group"`, без горизонтального переполнения, видны метки, `helper-message`, бейджи значений, иконки, поля ввода и встроенный `D1Slider`.
- **Доказательства:** Скриншот `TC-VIS-001-chrome-light-1440x900.png` и DOM-измерения геометрии.

### [TC-VIS-002] Рендеринг в тёмной теме (Dark, `.d1-dark`, `1440×900`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`, `.d1-dark`)
- **Шаги:** Включить тёмную тему (`.d1-dark` на корневом элементе / переключателе темы стенда).
- **Ожидаемый результат:** Поверхности, границы, ползунки, числовые поля ввода, бейджи значений, иконки и сообщения читаемы без потери контраста.
- **Доказательства:** Скриншот `TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] RTL-направление (`dir="rtl"`, `1440×900`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`, `dir="rtl"`)
- **Шаги:** Проверить блок `[data-testid="rtl-slider-field"]` и общую страницу при `dir="rtl"`.
- **Ожидаемый результат:** Трек, ползунок, числовое поле ввода и метки зеркально выровнены без наложений и обрезки; логические отступы (`margin-inline-start`) соблюдены.
- **Доказательства:** Скриншоты `TC-VIS-003-chrome-rtl-1440x900.png`, `TC-VIS-003-chrome-rtl-closeup.png`.

### [TC-VIS-004] Варианты: `showValue=false`, `showThumbLabel`, дробный `step`, `multiple`, `marks` + `magnet`, `vertical`
- **Приоритет:** P1
- **Окружение:** Chrome (`1440×900`)
- **Шаги:** Осмотреть группы `Basic`, `Multiple Range`, `Marks, Magnet & Vertical Orientation`.
- **Ожидаемый результат:** При `showValue=false` бейдж значения скрыт; при `showValueInLabel` значение отображается в заголовке с `labelSeparator`; в `multiple` 2 ползунка и 2 input; `marks` отрисованы; в `vertical` `d1-sliderField--vertical` и корректная высота/ширина контейнера.
- **Доказательства:** Скриншоты `TC-VIS-004-chrome-variants-closeup.png`, `TC-VIS-004-chrome-vertical-closeup.png`.

### [TC-VIS-005] Слоты (`#label`, `#leading`, `#trailing`, `#minLabel`, `#maxLabel`, `#mark`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`, LTR и RTL)
- **Шаги:** Осмотреть группу `Slots` и измерить вертикальное выравнивание (`#leading`, бейдж значения, `#trailing` относительно центра рельса) и нижние отступы меток `#mark`.
- **Ожидаемый результат:** Отображаются `[data-testid="standalone-label-slot"]`, `0%`/`100%`, `pt`-метки, `From 25` / `To 75` без наложений и обрезки; `#leading`, бейдж `35` и `#trailing` выровнены строго по центру рельса (`delta = 0px`).
- **Доказательства:** Скриншоты `TC-VIS-005-chrome-slots-closeup.png`, `TC-VIS-005-firefox-slots-closeup.png`, `TC-VIS-005-webkit-slots-closeup.png`, `TC-VIS-003-chrome-rtl-slots-closeup.png`.

### [TC-VIS-006] Состояния (`disabled`, `readonly`, `required`, `warning`, `validation`, `isSkeleton`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`)
- **Шаги:** Осмотреть группу `States` и переключить кнопку `Toggle Skeleton`.
- **Ожидаемый результат:** Все состояния визуально различимы (не только цветом); сообщения warning/error видны; переключение `Toggle Skeleton` включает/выключает скелетон и обновляет `Skeleton Active`.
- **Доказательства:** Скриншот `TC-VIS-006-chrome-states-closeup.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Контролируемый `v-model` и внешние пресеты (`Set 0` / `Set 50` / `Set 100`)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Нажать `Set 0`, `Set 100`, `Set 50` в группе `Basic Single Value & v-model`.
- **Ожидаемый результат:** `Basic Value`, `aria-valuenow` у `[role="slider"]` и статичный бейдж `.d1-sliderField__value` синхронно равны `0` → `100` → `50`.

### [TC-INT-002] Клавиатурное управление ползунком (`ArrowRight`/`Left`/`Up`/`Down`/`Home`/`End`)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Сфокусировать `[role="slider"]` у `Volume`, нажать `ArrowRight`, `ArrowLeft`, `Home`, `End`.
- **Ожидаемый результат:** Значение увеличивается/уменьшается на `step`, `Home` устанавливает `min` (`0`), `End` — `max` (`100`), модель синхронизирована.

### [TC-INT-003] Реальный ввод в числовой `<input type="number">` (`Brightness`) и clamping
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Сфокусировать `[data-testid="brightness-input"]` (проверить, что `value === "55"`), ввести `80`, вызвать `change` и `blur` (проверить очистку `value === ""` после `blur` и `Input Value === "80"`). Повторить с `500` (clamp → `100`) и `-20` (clamp → `0`).
- **Ожидаемый результат:** Ввод, нормализация границ и очистка DOM `input.value` на `blur` работают идентично во всех 3 движках.

### [TC-INT-004] Range `multiple` + `showInput` + `minimumDistance=10` (`Price Range`)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** На `Price Range` (`[20, 80]`) сфокусировать min-input, ввести `95` и закоммитить (`change`/`blur`); затем сфокусировать max-input, ввести `10` и закоммитить; затем ввести валидный min `30`.
- **Ожидаемый результат:** При `min=95` нормализуется до `[70, 80]`, при `max=10` нормализуется до `[70, 80]`, при `min=30` становится `[30, 80]`.

### [TC-INT-005] Последовательные переходы (отрицательный диапазон, clear, повторный ввод)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** На `Controlled Gain` (`-50..50`) ввести `-25`, нажать `Read Expose`, нажать `Clear (expose)`, ввести `15` и проверить `getValue`/`isChanged`/`checkValidity`.
- **Ожидаемый результат:** Отрицательные значения принимаются, `clear()` сбрасывает значение, повторный ввод `15` работает без потери состояния.

### [TC-INT-006] Защищённые состояния (`disabled` и `readonly`)
- **Приоритет:** P1
- **Окружение:** Chrome
- **Шаги:** Проверить атрибуты `disabled` и `readonly` на числовых полях, попытаться изменить значение через ввод и клавиши.
- **Ожидаемый результат:** `disabled` input недоступен; `readonly` input фокусируем, но значение не меняется (`45` и `60` сохраняются).

### [TC-INT-007] Отслеживание событий (`Event Tracker`)
- **Приоритет:** P1
- **Окружение:** Chrome
- **Шаги:** Сфокусировать input в `Event Tracker`, ввести `70`, подтвердить (`change`), снять фокус (`blur`).
- **Ожидаемый результат:** `Event History` содержит `focus`, `input`, `input-lite`, `update:model-value`, `change`, `change-lite`, `blur`; `Event Value` = `70`.

### [TC-INT-008] Интеграция с `<form>` (`FormData`, `Submit Form`, `Reset Form`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Нажать `Submit Form` (исходное значение), изменить `Form Volume`, снова нажать `Submit Form`, затем `Reset Form`.
- **Ожидаемый результат:** `FormData Snapshot` содержит корректные `volume` и `budget` (2 значения), `Reset Form` возвращает `[45, [20, 70]]` и статус `Reset`.

### [TC-INT-009] Pointer drag + `requestAnimationFrame` проверка движения и `pointercancel`
- **Приоритет:** P1
- **Окружение:** Chrome
- **Шаги:** Выполнить `mouse.move` → `down` → серию `move` (с сэмплированием `requestAnimationFrame` позиций `[role="slider"]`) → `up`, а также диспатч `pointercancel` в середине жеста.
- **Ожидаемый результат:** Координата ползунка изменяется плавно без скачков/NaN; после `pointercancel` состояние перетаскивания не залипает.

### [TC-INT-010] Нативная CDP IME-композиция на числовом `<input>`
- **Приоритет:** P2
- **Окружение:** Chrome (CDP `Input.imeSetComposition` / `Input.insertText`)
- **Шаги:** Сфокусировать `Brightness` input, отправить IME-композицию с текстом и снять фокус.
- **Ожидаемый результат:** Компонент не выбрасывает ошибок рантайма, значение безопасно нормализуется.

### [TC-INT-011] Методы `expose` (`setValue`, `clear`, `getValue`, `isChanged`, `checkValidity`, `getValidationMessage`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Нажать `Set 35 (expose)`, `Set 0 (expose)`, `Clear (expose)`, `Read Expose`.
- **Ожидаемый результат:** `Expose Value` и `Expose Snapshot` отражают актуальные значения и валидность (`isValid: true`).

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Граничные значения (`label=0`, пустой ввод, Unicode/emoji, узкий контейнер `260px`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Проверить рендер `:label="0"`, `helper-message="Привет · Học tiếng Việt · 🚀"`, ширину `.demo-slider-field-page__narrow` (`<= 260px`) и ввод пустой строки `""` в `Brightness`.
- **Ожидаемый результат:** Метка `"0"` не теряется (проверка `isFilledOrNumber`), Unicode/emoji читаемы, в узком контейнере нет переполнения, пустой ввод безопасно откатывается к `0`/`min`.

### [TC-BND-002] XSS-безопасность (`<img src=x onerror=alert(1)>`)
- **Приоритет:** P0
- **Окружение:** Chrome
- **Шаги:** Проверить DOM экземпляра с `label="<img src=x onerror=alert(1)>"`.
- **Ожидаемый результат:** Строка отображается как обычный текст, `0` инжектированных `<img>`, `0` вызовов `alert`.

### [TC-BND-003] Жизненный цикл `v-if` (unmount / remount)
- **Приоритет:** P1
- **Окружение:** Chrome
- **Шаги:** Дважды нажать `Toggle Mount` (размонтировать и смонтировать `D1SliderField`).
- **Ожидаемый результат:** Компонент корректно исчезает и возвращается с `Mounted: true`, `0` ошибок консоли и утечек.

---

## RSP — Адаптивность

### [TC-RSP-001] Адаптивная матрица `1920×1080` .. `375×812`
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`)
- **Шаги:** Изменять viewport и проверять `document.documentElement.scrollWidth <= window.innerWidth` и отсутствие обрезки у `D1SliderField`.
- **Ожидаемый результат:** `overflow: false` на всех разрешениях во всех 3 движках.
- **Доказательства:** Скриншот `TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- **Приоритет:** P1
- **Окружение:** Chrome (`320×568`)
- **Шаги:** Установить viewport `320×568`, проверить горизонтальный скролл и видимость контролов.
- **Ожидаемый результат:** `scrollWidth <= 320`, ползунки и числовые поля не выходят за экран.
- **Доказательства:** Скриншот `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark)
- **Приоритет:** P0
- **Окружение:** Chrome (Light и Dark)
- **Шаги:** Запустить `axe-core` на странице, разделить нарушения внутри `.d1-sliderField` и на обёртке демо-страницы.
- **Ожидаемый результат:** **`0` нарушений `axe-core` внутри `.d1-sliderField`** в Light и Dark.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark)
- **Приоритет:** P1
- **Окружение:** Chrome (Light и Dark)
- **Шаги:** Измерить фактический контраст меток, `helper-message`, `warning-message`, `validation-message`, `.d1-sliderField__value`, `.d1-sliderField__labelSlider` относительно эффективного фона.
- **Ожидаемый результат:** Все текстовые элементы имеют контраст `>= 4.5:1` (или `>= 3:1` для крупного текста).

### [TC-A11Y-003] ARIA-семантика, уникальность `inputAttrs.id`, `:focus-visible`, цели `>= 24×24px`
- **Приоритет:** P0
- **Окружение:** Chrome
- **Шаги:** Проверить `role="group"`, `aria-labelledby`, `aria-describedby`, `role="slider"`, `aria-valuemin`/`max`/`now`, `aria-invalid`, уникальность `#demo-hidden-slider-input` (`type="hidden"`) и `#demo-brightness-input` (`type="number"`), `aria-label` на min/max input, видимость `:focus-visible` outline на input и slider thumb, размеры интерактивных целей.
- **Ожидаемый результат:** Все связи валидны, ID уникальны, `:focus-visible` outline видим, ползунок и поля ввода `>= 24×24px`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 text spacing
- **Приоритет:** P1
- **Окружение:** Chrome
- **Шаги:** Включить `prefers-reduced-motion: reduce`, затем `forced-colors: active` (сохранить скриншот), затем применить переопределение межстрочного/межбуквенного интервала WCAG 1.4.12 на `640px`.
- **Ожидаемый результат:** Длительность переходов сведена к `0s` / минимуму, в `forced-colors` фокус и границы читаемы, при text spacing нет горизонтального переполнения.
- **Доказательства:** Скриншот `TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Собрать все `console.error`, `pageerror` и failed network requests (`status >= 400` / `requestfailed`) за всё время прогона.
- **Ожидаемый результат:** `0` ошибок консоли, `0` pageerror, `0` failed requests во всех 3 движках (предсуществующее предупреждение Quirks Mode в Firefox из `packages/demo/index.html` фиксируется как `⚠️` заметка обёртки).
