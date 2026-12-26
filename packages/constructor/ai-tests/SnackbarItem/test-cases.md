# Тест-кейсы для компонента `SnackbarItem` (`D1SnackbarItem`)

- **Целевой компонент:** `D1SnackbarItem` ([D1SnackbarItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/SnackbarItem/D1SnackbarItem.vue)) ← `SnackbarItem` ([SnackbarItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItem.ts), [SnackbarItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItemDesign.tsx))
- **Демо-страница:** `http://127.0.0.1:4175/component-snackbar-item` ([DemoSnackbarItemPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoSnackbarItemPage.vue))
- **Контракт:**
  - Props: `label`, `labelId`, `description`, `descriptionId`, `icon`, `iconAttrs`, `iconTurn`, `iconHide`, `iconDir`, `iconPalette`, `selected`, `iconTrailing`, `iconTrailingTurnOnly`, `iconTrailingDirOnly`, `iconTrailingPalette`, `button`, `actionsList`, `actionsSecondary`, `actionsHide`, `actionsAttrs`, `html`, `component`, `componentProps`, `area`, `value`, `closeButton`, `iconClose`, `textClose`, `role`, `ariaLive`, `success`, `error`, `palette` (24 значения)
  - Emits: `click`, `clickLite`, `actions`, `actionsLite`, `close`
  - Slots: `#default`, `#description`, `#body`
  - Expose: `ConstrExpose<HTMLDivElement, object>`

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Базовый рендеринг и семантические состояния (Light Theme, `1440×900`)
- **Приоритет:** P0
- **Требование:** Корректное отображение `default`, `success`, `error`, `label only`, `description only`, числовых `:label="0" :description="42"`.
- **Окружение:** Google Chrome, Mozilla Firefox, WebKit; `1440×900`, Light Theme.
- **Предусловия:** Открыта `/component-snackbar-item`, шрифты загружены (`document.fonts.ready`).
- **Шаги:**
  1. Проверить наличие всех `.d1-snackbarItem` в секции `Basic & Semantic States`.
  2. Проверить отсутствие переполнения и обрезки текста.
  3. Снять полностраничный скриншот и крупный план секции.
- **Ожидаемый результат:** Все 6 карточек отображаются без переполнения, `success` и `error` визуально различаются, числовые `0` и `42` видны.
- **Доказательства:** Скриншоты `TC-VIS-001-chrome-light-1440x900.png`, `TC-VIS-001-chrome-basic-closeup.png`, `TC-VIS-001-firefox-light-1440x900.png`, `TC-VIS-001-webkit-light-1440x900.png`.

### [TC-VIS-002] Рендеринг в тёмной теме (Dark Theme `.d1-dark`, `1440×900`)
- **Приоритет:** P0
- **Требование:** Корректное отображение всех состояний, иконок, кнопок и палитр в `.d1-dark`.
- **Окружение:** Google Chrome, Mozilla Firefox, WebKit; `1440×900`, Dark Theme.
- **Шаги:**
  1. Добавить класс `.d1-dark` на `<html>`.
  2. Проверить видимость и контрастность текстов, иконок, кнопок и фонов.
- **Ожидаемый результат:** Тексты и элементы управления остаются различимыми и контрастными, отсутствуют невидимые элементы или сломанные фоны.
- **Доказательства:** Скриншот `TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] Направление справа налево (RTL `dir="rtl"`, `1440×900`)
- **Приоритет:** P1
- **Требование:** Корректное зеркалирование порядка иконки, контекста, кнопки действия, кнопки закрытия и иконок с `icon-dir` / `icon-trailing-dir-only`.
- **Окружение:** Google Chrome, Mozilla Firefox, WebKit; `1440×900`, `dir="rtl"`.
- **Шаги:**
  1. Установить `dir="rtl"` на `<html>`.
  2. Проверить относительные координаты иконок и кнопки закрытия (кнопка закрытия слева, ведущая иконка справа).
- **Ожидаемый результат:** Элементы зеркально выровнены без наложений и переполнения.
- **Доказательства:** Скриншоты `TC-VIS-003-chrome-rtl-1440x900.png`, `TC-VIS-003-chrome-rtl-icons-closeup.png`.

### [TC-VIS-004] Все 24 палитры (`palette`) в Light и Dark
- **Приоритет:** P1
- **Требование:** Отображение и читаемость всех 24 значений `palette` (`red`..`white`).
- **Окружение:** Google Chrome; `1440×900`, Light и Dark.
- **Шаги:**
  1. Проверить наличие всех 24 элементов в группе `Palettes (All 24)`.
  2. Измерить `backgroundColor`, `color` и контрастность текста каждой палитры в Light и Dark.
- **Ожидаемый результат:** Все 24 палитры применяют соответствующий класс `d1-palette--*`, текст имеет контраст ≥ `4.5:1` в Light и Dark.
- **Доказательства:** Скриншоты `TC-VIS-004-chrome-palettes-light.png`, `TC-VIS-004-chrome-palettes-dark.png`.

### [TC-VIS-005] Иконки, встроенная кнопка действия, кнопка закрытия и список действий
- **Приоритет:** P1
- **Требование:** Поддержка `icon`, `iconTrailing`, `iconTurn`, `iconTrailingTurnOnly`, `iconDir`, `iconTrailingDirOnly`, `iconPalette`, `iconTrailingPalette`, `iconAttrs`, `iconHide`, `icon: null`, `button` (строка, `0`, объект), `closeButton: false`, `iconClose` (строка, объект, `null`), `textClose` (строка, функция), `actionsList`, `actionsSecondary`, `actionsAttrs`, `actionsHide`.
- **Окружение:** Google Chrome; `1440×900`.
- **Шаги:**
  1. Проверить DOM-структуру и видимость каждого варианта в группах `Icons & Trailing Icons`, `Action Button & Close Button`, `Actions List`.
- **Ожидаемый результат:** Скрытые и `null`-элементы отсутствуют в DOM; числовой `button: 0` виден; функция `textClose` формирует `aria-label`; `actionsAttrs.align = 'right'` выравнивает действия по правому краю.
- **Доказательства:** Скриншоты `TC-VIS-005-chrome-icons-closeup.png`, `TC-VIS-005-chrome-buttons-closeup.png`, `TC-VIS-005-chrome-actions-closeup.png`.

### [TC-VIS-006] Богатый контент (`html`, `component`, `componentProps`, `area`) и слоты (`#default`, `#description`, `#body`)
- **Приоритет:** P1
- **Требование:** Корректный рендер HTML, кастомного Vue-компонента с пропсами, контекста `area` и всех трёх слотов.
- **Окружение:** Google Chrome; `1440×900`.
- **Шаги:**
  1. Проверить наличие `<strong>v2.4.0</strong>`, `<em>1.8s</em>`, текста `Custom component body: Synced (12 items)` и содержимого слотов `#default`, `#description`, `#body`.
- **Ожидаемый результат:** Все элементы отрендерены в зоне `.d1-snackbarItem__context` / `.d1-snackbarItem__body` без лишних пустых обёрток.
- **Доказательства:** Скриншот `TC-VIS-006-chrome-rich-and-slots-closeup.png`.

---

## INT — Функциональное поведение и состояния взаимодействия

### [TC-INT-001] Динамические переключатели состояний и приоритет `error > success`
- **Приоритет:** P1
- **Требование:** Реактивное переключение пропсов `success`, `error`, `closeButton`, `actionsHide`, `iconTurn`, `iconHide`, `selected`.
- **Окружение:** Google Chrome, Mozilla Firefox, WebKit.
- **Шаги:**
  1. Последовательно нажать кнопки `Toggle Success`, `Toggle Error`, `Toggle Close`, `Toggle Actions Hide`, `Toggle Icon Turn`, `Toggle Icon Hide`, `Toggle Selected`.
  2. Проверить классы `.d1-snackbarItem--success`, `.d1-snackbarItem--error`, `role`/`aria-live`, наличие кнопки закрытия, панели действий и иконки.
  3. Вернуть переключатели в исходное состояние.
- **Ожидаемый результат:** Каждый переключатель мгновенно обновляет DOM и ARIA; при одновременных `success` и `error` приоритет имеет `error` (`role="alert"`, `aria-live="assertive"`).
- **Доказательства:** Программные замеры состояний DOM и ARIA.

### [TC-INT-002] События `click`, `clickLite`, `actions`, `actionsLite`, `close`
- **Приоритет:** P0
- **Требование:** Корректная генерация событий с ожидаемыми payload.
- **Окружение:** Google Chrome, Mozilla Firefox, WebKit.
- **Шаги:**
  1. В группе `Events` нажать `Undo` (inline `button`), `Apply` (`actionsList`), `Dismiss` (`actionsSecondary`), кнопку закрытия.
  2. Зафиксировать `Last Event` и `Event Payload` после каждого клика.
- **Ожидаемый результат:** `Undo` → `undo-action`, `Apply` → `apply-action`, `Dismiss` → `dismiss-action`, закрытие → событие `close` с `{"value":"snackbar-item-event-1"}`.
- **Доказательства:** Зафиксированные значения `Last Event` / `Event Payload` во всех 3 браузерах.

### [TC-INT-003] Клавиатурная активация и видимый фокус (`Tab`, `Shift+Tab`, `Enter`, `Space`)
- **Приоритет:** P1
- **Требование:** WCAG 2.1.1 / 2.4.7 — доступность всех кнопок с клавиатуры и видимый индикатор `:focus-visible`.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Сфокусировать встроенную кнопку `Undo`, кнопку действия `Apply` и кнопку закрытия через `Tab`.
  2. Проверить `matches(':focus-visible')` и стиль `outline`/`box-shadow`.
  3. Активировать `Undo` клавишей `Enter` и кнопку закрытия клавишей `Space`.
- **Ожидаемый результат:** Фокус видим на каждом интерактивном элементе, клавиши `Enter`/`Space` корректно вызывают события `click`/`close`.
- **Доказательства:** Замеры `:focus-visible` и payload событий.

---

## BND — Граничные значения, отказоустойчивость и безопасность

### [TC-BND-001] Граничные значения и узкий контейнер (`240px`)
- **Приоритет:** P1
- **Требование:** Корректная обработка пустых строк `""`, пробелов `"   "`, `0`, отрицательных и дробных чисел (`-42`, `3.14`), одного символа, мультиязычного текста/Unicode/emoji, длинных строк и неразрывного текста в контейнере `240px`.
- **Окружение:** Google Chrome, Mozilla Firefox, WebKit.
- **Шаги:**
  1. Проверить рендер всех карточек в `Boundary Values & Narrow Container`.
  2. Измерить `scrollWidth <= clientWidth` у узкого контейнера и элемента с неразрывными `AAAA...`/`BBBB...`.
- **Ожидаемый результат:** Число `0` отображается в `label`, `description` и `button`; Unicode и emoji корректны; неразрывный текст переносится без горизонтального переполнения.
- **Доказательства:** Скриншот `TC-BND-001-chrome-boundaries-closeup.png`.

### [TC-BND-002] Защита от XSS в `label` и `description`
- **Приоритет:** P0
- **Требование:** Буквальное экранирование недоверенных строк `<img src=x onerror=alert(1)>` и `<script>alert('xss')</script>`.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Проверить текстовое содержимое элемента XSS-теста.
  2. Убедиться, что внутри элемента нет тегов `<img>` или `<script>`, и браузерный `dialog` не срабатывал.
- **Ожидаемый результат:** Строки отображаются как текст, `0` внедрённых тегов, `0` alert-диалогов.
- **Доказательства:** DOM-проверка и флаг `dialogCount === 0`.

### [TC-BND-003] Жизненный цикл `v-if` (unmount / remount)
- **Приоритет:** P1
- **Требование:** Безопасное размонтирование и повторное монтирование компонента без утечек и ошибок.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Нажать `Toggle Mount` (размонтировать).
  2. Убедиться, что `Mounted` = `false` и элемент исчез из DOM.
  3. Нажать `Toggle Mount` повторно и проверить возврат элемента.
- **Ожидаемый результат:** Элемент корректно удаляется и восстанавливается, `0` ошибок консоли.
- **Доказательства:** Лог состояний и консоли.

---

## RSP — Адаптивность и рефлоу

### [TC-RSP-001] Адаптивная матрица (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`)
- **Приоритет:** P1
- **Требование:** Проверка ширин на брейкпоинтах D1 (`sm: 640px`, `md: 768px`, `lg: 1024px`) и отсутствие горизонтального скролла.
- **Окружение:** Google Chrome, Mozilla Firefox, WebKit.
- **Шаги:**
  1. Изменять viewport по списку разрешений.
  2. Проверять `document.documentElement.scrollWidth <= window.innerWidth` и ширину базового `D1SnackbarItem`.
- **Ожидаемый результат:** `0` горизонтального переполнения на всех разрешениях во всех 3 движках.
- **Доказательства:** Скриншоты `TC-RSP-001-chrome-375x812.png`, `TC-RSP-001-webkit-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- **Приоритет:** P1
- **Требование:** Отсутствие горизонтального скролла страницы и компонентов на ширине `320px`.
- **Окружение:** Google Chrome, Mozilla Firefox, WebKit.
- **Шаги:**
  1. Установить viewport `320×568`.
  2. Проверить `scrollWidth <= 320` и отсутствие обрезки элементов `.d1-snackbarItem`.
- **Ожидаемый результат:** `scrollWidth === 320`, все элементы помещаются в `320px`.
- **Доказательства:** Скриншот `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light и Dark)
- **Приоритет:** P0
- **Требование:** `0` нарушений `axe-core` внутри `D1SnackbarItem` в Light и Dark темах.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Запустить `axe.run()` по всей странице и отдельно для элементов `.d1-snackbarItem` в Light и Dark.
- **Ожидаемый результат:** Внутри `D1SnackbarItem` `0` нарушений; предсуществующий `heading-order` обёртки демо (`D1Group` `h4` внутри `D1Page` `h1`) фиксируется отдельно как `⚠️`.
- **Доказательства:** Детальный JSON-отчёт `axe-core`.

### [TC-A11Y-002] Контрастность текста WCAG 1.4.3 (Light и Dark)
- **Приоритет:** P0
- **Требование:** Контрастность обычного текста ≥ `4.5:1` (`>= 3:1` для крупного текста/UI) для `default`, `success`, `error`, всех 24 палитр и кнопок в Light и Dark.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Вычислить фактический цвет фона (с учётом `alpha`-композиции поверх фона страницы) и цвет текста для `label`, `description`, `button`, `actions`, `close`.
- **Ожидаемый результат:** Все текстовые элементы соответствуют порогу WCAG 1.4.3 (`≥ 4.5:1`).
- **Доказательства:** Таблица измеренных контрастов.

### [TC-A11Y-003] Семантика ARIA Live Regions и размеры целей касания (WCAG 2.5.8)
- **Приоритет:** P1
- **Требование:** Автоматические `role`/`aria-live`/`aria-atomic`, явные переопределения `role`, `aria-live`, `label-id`, `description-id`, `aria-label` на кнопках закрытия, размер интерактивных целей ≥ `24×24px`.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Проверить атрибуты на всех элементах группы `Accessibility`.
  2. Измерить `width` и `height` всех кнопок внутри `.d1-snackbarItem`.
- **Ожидаемый результат:** Все роли/live-атрибуты соответствуют контракту, все кнопки имеют доступное имя и размер ≥ `24×24px`.
- **Доказательства:** Массив замеров ARIA и геометрии.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (text spacing)
- **Приоритет:** P1
- **Требование:** Поддержка режимов пониженной анимации, высокой контрастности (`forcedColorsSurface`) и увеличенных межстрочных/межбуквенных интервалов без обрезки.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Открыть контекст с `reducedMotion: 'reduce'` и проверить `transitionDuration`.
  2. Открыть контекст с `forcedColors: 'active'` и снять скриншот.
  3. Применить стили WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) и проверить отсутствие переполнения/клиппинга.
- **Ожидаемый результат:** Поверхность компонента имеет различимую границу в `forced-colors`, переходы не затянуты при `reduced-motion`, текст не обрезается при WCAG 1.4.12.
- **Доказательства:** Скриншот `TC-A11Y-004-chrome-forced-colors.png` и замеры стилей.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы
- **Приоритет:** P0
- **Требование:** `0` ошибок консоли, `0` неперехваченных исключений и `0` упавших сетевых запросов во всех 3 движках.
- **Окружение:** Google Chrome, Mozilla Firefox, WebKit.
- **Шаги:**
  1. Собрать все `console.error`, `console.warn`, `pageerror` и `response.status >= 400` / `requestfailed` на протяжении всего прогона.
- **Ожидаемый результат:** `0` ошибок и упавших запросов (допускается только предсуществующее уведомление Quirks Mode в Firefox из `packages/demo/index.html`).
- **Доказательства:** Логи по каждому браузеру.
