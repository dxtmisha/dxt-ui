# Тест-кейсы визуального и функционального тестирования `Checkbox` (`D1Checkbox`)

- **Целевой компонент:** `Checkbox` ([`packages/constructor/src/constructors/Checkbox`](../../src/constructors/Checkbox)) / [`D1Checkbox`](../../../d1/src/components/Ui/Checkbox/D1Checkbox.vue)
- **Демо-стенд:** `http://127.0.0.1:4173/component-checkbox` ([`DemoCheckboxPage.vue`](../../../demo/src/pages/components/DemoCheckboxPage.vue))
- **Браузерная матрица:** Chromium (Chrome), Firefox (Gecko), WebKit (Desktop & mobile viewports, Light & Dark, LTR & RTL, `forced-colors`, `prefers-reduced-motion`, `axe-core`)

---

## VIS — Визуальное соответствие и дизайн

### [TC-VIS-001] Базовый рендеринг вариантов, иконок и слотов (Chromium / Firefox / WebKit)
- **Приоритет:** P1
- **Требование:** Корректная отрисовка unchecked/checked/indeterminate боксов, текстовых меток, кастомных иконок и слотов без обрезания
- **Окружение:** Chromium, Firefox, WebKit — `1440×900`, Light
- **Шаги:**
  1. Открыть `/component-checkbox`, дождаться `document.fonts.ready`.
  2. Проверить секции `Basic & v-model Controls`, `Selected & Value Variant`, `Indeterminate`, `Icons`, `Slots`.
- **Ожидаемый результат:** Контуры чекбокса, галочки, тире, кастомные иконки (`home`, `verified`, `close`, `null`) и слоты `#default` / `#description` выровнены ровно без наложений и сдвигов.

### [TC-VIS-002] Варианты сообщений, описаний и `required` индикатора
- **Приоритет:** P1
- **Требование:** Отрисовка `required`, `description`, `helperMessage`, `hasHtmlCode`, `warningMessage`, `validationMessage`, `disabled + forceShowMessage`, `fieldMessageAttrs`, standalone сообщения
- **Окружение:** Chromium `1440×900`, Light
- **Шаги:** Прокрутить к секции `Appearances & Messages` и зафиксировать стили и контраст сообщений.
- **Ожидаемый результат:** Звёздочка `*`, описание и все виды сообщений читаемы и корректно выровнены (с учётом проверки контраста warning-токена `4.5:1`).

### [TC-VIS-003] Визуальное отображение состояний `disabled`, `readonly`, `focus`, `loading` и `skeleton`
- **Приоритет:** P1
- **Требование:** Каждое состояние визуально отличимо, `loading` не имеет курсора `pointer`, проп `focus` отображает состояние фокуса
- **Окружение:** Chromium `1440×900`, Light
- **Шаги:** Осмотреть `States & Interactive Toggles` и `Skeleton`, измерить фон/курсор у `Focus` и `Loading (boolean)`.
- **Ожидаемый результат:** `Disabled` приглушён, `Loading` показывает спиннер и `cursor: default`, `Focus` визуально отличается от `Default`, `Skeleton` рисует заглушки без иконок.

### [TC-VIS-004] Все 24 палитры в светлой и тёмной теме
- **Приоритет:** P1
- **Требование:** Читаемость границы бокса и контрастной галочки на всех 24 палитрах (`red`..`black`, `white`) в Light и Dark темах
- **Окружение:** Chromium `1440×900`, Light и Dark (`Theme: Dark`)
- **Шаги:** Зафиксировать палитры в Light, переключить `Theme: Dark`, повторно осмотреть палитры и измерить `backgroundColor` и `color`.
- **Ожидаемый результат:** На всех 24 палитрах иконка отметки и границы бокса чётко видны относительно фона бокса и страницы.

### [TC-VIS-005] Направление RTL (`Direction: RTL`)
- **Приоритет:** P1
- **Требование:** Логическое зеркалирование индикатора чекбокса, текста, кнопок без горизонтального скролла
- **Окружение:** Chromium `1440×900`, `dir="rtl"`
- **Шаги:** Нажать `Direction: RTL`, измерить `item.getBoundingClientRect()` относительно `info` и `scrollWidth`.
- **Ожидаемый результат:** `__item` расположен справа от `__info`, `scrollWidth === clientWidth`.

### [TC-VIS-006] Анимация переключения (`clip-path`/`opacity`) и клавиатурный фокус-ореол
- **Приоритет:** P2
- **Требование:** Плавный `150ms` переход отметки без артефактов и видимый фокус-индикатор после `Tab`
- **Окружение:** Chromium `1440×900`, Light
- **Шаги:** Сэмплировать `requestAnimationFrame` на протяжении `240ms` при клике по `Default`; затем перевести фокус через `Tab` и подождать `250ms`.
- **Ожидаемый результат:** `clipPath` переходит `inset(0 100% 0 0) -> inset(0px)`, при фокусе вокруг `__item` появляется выраженный ореол.

---

## INT — Функциональность и переходы состояний

### [TC-INT-001] Переключение `v-model` мышью, клавишей `Space` и внешними кнопками (Chromium / Firefox / WebKit)
- **Приоритет:** P0
- **Требование:** Двусторонняя синхронизация DOM `checked` и `v-model`
- **Окружение:** Chromium, Firefox, WebKit
- **Шаги:** Кликнуть `Default`, нажать `Space`, затем нажать кнопки `Set True`, `Set False`, `Toggle`.
- **Ожидаемый результат:** Состояние `checked` и индикатор `Default Value` совпадают на каждом шаге.

### [TC-INT-002] Синхронизация `v-model:selected`, `valueVariant` и снятие отметки (Chromium / Firefox / WebKit)
- **Приоритет:** P0
- **Требование:** Переключение вариантов и корректное обновление `selected` при пользовательском снятии галочки
- **Окружение:** Chromium, Firefox, WebKit
- **Шаги:**
  1. Кликнуть `Option Beta` (`selected` -> `'beta'`, `Alpha` снят).
  2. Кликнуть `Option Alpha` (`selected` -> `'alpha'`, `Beta` снят).
  3. Кликнуть `Option Alpha` повторно, чтобы снять отметку.
  4. Нажать кнопку `Select Alpha`.
- **Ожидаемый результат:** На шаге 3 `v-model:selected` обновляется до `'none'` (`valueVariantHide`) или `undefined`, а на шаге 4 кнопка `Select Alpha` снова отмечает `Option Alpha`.

### [TC-INT-003] Защитные состояния (`Disabled`, `Readonly`, `Loading`, `Skeleton`) и динамические переключатели
- **Приоритет:** P1
- **Требование:** Запрет переключения в состояниях `disabled`, `readonly`, `loading` как мышью, так и клавишей `Space`
- **Окружение:** Chromium, Firefox, WebKit
- **Шаги:** Выключить `Toggle Skeleton`, протестировать клик и затем поочерёдно включить `Disabled`, `Readonly`, `Loading`; нажать на `Blocked Disabled`, `Blocked Readonly`, `Blocked Loading`.
- **Ожидаемый результат:** Ни клик, ни `Space` не меняют `checked`, `Blocked Trigger Count` остаётся `0`.

### [TC-INT-004] Публичный Expose API (`setValue`, `clear`, `checkValidity`, `toFocus`) и события ввода
- **Приоритет:** P1
- **Требование:** Все методы `CheckboxExpose` и события `focus`, `input`, `inputLite`, `change`, `changeLite`, `update:modelValue`, `blur` работают по контракту
- **Окружение:** Chromium
- **Шаги:** Нажать `Check Validity`, `Set True`, `Set False`, `Clear`, `toFocus()`; в секции `Events` сфокусировать, нажать `Space` и увести фокус с `Event Tracker`.
- **Ожидаемый результат:** `Expose Output` отражает точные значения, `toFocus()` переводит `document.activeElement` на `<input>`, события фиксируются в `Event Name` и `Event Payload`.

### [TC-INT-005] Интеграция с нативной `<form>` и `<D1Form>`
- **Приоритет:** P1
- **Требование:** Блокировка невалидной отправки, успешная отправка/сброс, авторегистрация `name` в `<D1Form>`
- **Окружение:** Chromium
- **Шаги:**
  1. Нажать `Submit Form` при пустом `required` чекбоксе, отметить его, снова `Submit Form`, затем `Reset Form`.
  2. Нажать `Check D1Form`, отметить `D1Form Newsletter Consent`, снова `Check D1Form`, затем `Reset D1Form`.
- **Ожидаемый результат:** Валидация блокирует пустую форму, `D1Form` переключается `Invalid -> Valid -> Reset`, значения синхронизируются.

### [TC-INT-006] Условное монтирование и размонтирование (`Lifecycle`)
- **Приоритет:** P2
- **Требование:** Отсутствие ошибок и сохранение начального `:model-value="true"` после повторного монтирования
- **Окружение:** Chromium
- **Шаги:** Дважды нажать `Toggle Mount`.
- **Ожидаемый результат:** Элемент исчезает (0 в DOM), затем монтируется отмеченным без консольных ошибок.

---

## BND — Граничные значения и устойчивость

### [TC-BND-001] Пустые, пробельные, числовые (`0`, `-42`, `3.14`) и односимвольные метки
- **Приоритет:** P1
- **Требование:** Значение `0` рендерится как текст `"0"`, а не скрывается ложно-отрицательной проверкой
- **Окружение:** Chromium
- **Шаги:** Проверить DOM-текст `0`, `-42`, `3.14`, `A`, пустого и пробельного лейблов.
- **Ожидаемый результат:** Отрисовываются `'0'` в label и description, `'-42'`, `'3.14'`, `'A'`.

### [TC-BND-002] Многоязычный текст, XSS-экранирование и перенос длинных неразрывных строк
- **Приоритет:** P1
- **Требование:** Отсутствие XSS-выполнения и переполнения контейнера `220px`
- **Окружение:** Chromium
- **Шаги:** Осмотреть `Tiếng Việt / Кириллица / 🚀 & <>`, `<img src=x onerror=alert(1)>` и `AAAA.../BBBB...`.
- **Ожидаемый результат:** HTML-теги выведены как текст (`0` тегов `<img>`/`<script>`), `narrowBox.scrollWidth <= clientWidth`.

### [TC-BND-003] Быстрые последовательные клики (5 нажатий подряд)
- **Приоритет:** P2
- **Требование:** Устойчивость модели и CSS-анимации при серии быстрых переключений
- **Окружение:** Chromium
- **Шаги:** 5 раз быстро кликнуть `Default`.
- **Ожидаемый результат:** Нечётное число нажатий даёт `checked: true` и `Default Value: true` без рассинхрона.

---

## RSP — Адаптивность

### [TC-RSP-001] Десктопные брейкпоинты (`1920×1080`, `1440×900`, `1024×768`) и `Adaptive` / `Container`
- **Приоритет:** P1
- **Требование:** Отсутствие горизонтального скролла и перестановка чекбокса по брейкпоинтам
- **Окружение:** Chromium
- **Шаги:** Проверить ширины `1920×1080`, `1440×900`, `1024×768`.
- **Ожидаемый результат:** `scrollWidth === clientWidth`, адаптивные варианты реагируют на ширину вьюпорта/контейнера.

### [TC-RSP-002] Кросс-движковая вёрстка в Firefox и WebKit (`1440×900` и `375×812`)
- **Приоритет:** P1
- **Требование:** Согласованная вёрстка без переполнения на Gecko и WebKit
- **Окружение:** Firefox, WebKit
- **Шаги:** Загрузить стенд на `1440×900` и уменьшить до `375×812`.
- **Ожидаемый результат:** `scrollWidth === clientWidth`, элементы выровнены корректно.

### [TC-RSP-003] Планшет и мобильный рефлоу (`768×1024`, `375×812`, `320×568`)
- **Приоритет:** P1
- **Требование:** Отсутствие горизонтального скролла до `320px` (WCAG 1.4.10) и срабатывание `adaptive="rightSm"`
- **Окружение:** Chromium
- **Шаги:** Установить `768×1024`, `375×812`, `320×568`, измерить `scrollWidth` и `order` у `Adaptive (rightSm)`.
- **Ожидаемый результат:** `scrollWidth === clientWidth`, при `< 640px` `item.order === '4'`.

### [TC-RSP-004] Масштабирование `200%` и интервалы текста WCAG 1.4.12
- **Приоритет:** P1
- **Требование:** Читаемость при увеличении базового шрифта до `32px` и расширенном межстрочном/межбуквенном интервале
- **Окружение:** Chromium `1280×720`
- **Шаги:** Установить `fontSize: 32px`, `line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`.
- **Ожидаемый результат:** Текст не обрезается, `scrollWidth === 1280`.

---

## A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

### [TC-A11Y-001] Автоматический аудит `axe-core` и размер цели нажатия (WCAG 2.5.8)
- **Приоритет:** P1
- **Требование:** Отсутствие нарушений `axe-core` и цель `>= 24×24px`
- **Окружение:** Chromium, Light и Dark
- **Шаги:** Запустить `axe.run` (`wcag2a/aa`, `wcag21a/aa`, `wcag22aa`, `best-practice`), измерить `getBoundingClientRect()` `.d1-checkbox__item`.
- **Ожидаемый результат:** Размер цели `>= 24×24px`, `0` критичных нарушений у `D1Checkbox`.

### [TC-A11Y-002] Привязка `id`, `aria-labelledby`, `aria-describedby` и `FieldMessage` на `<input>`
- **Приоритет:** P0
- **Требование:** Передаваемый `id` присутствует в DOM; `aria-labelledby` и `aria-describedby` (включая описание и сообщения валидации/подсказки) связаны непосредственно с `<input>` (WCAG 1.3.1, 4.1.2)
- **Окружение:** Chromium
- **Шаги:** Проверить DOM и `ariaSnapshot` у `#demo-checkbox-a11y`, `With Description`, `With Validation Message`.
- **Ожидаемый результат:** `#demo-checkbox-a11y` найден в DOM; `ariaSnapshot` содержит доступное описание для `<input>`.

### [TC-A11Y-003] Семантика `indeterminate` (`aria-checked="mixed"` и `.indeterminate`)
- **Приоритет:** P1
- **Требование:** Неопределённый чекбокс объявляется скринридером как `[mixed]` (WCAG 4.1.2)
- **Окружение:** Chromium
- **Шаги:** Проверить `input.indeterminate`, `aria-checked` и `ariaSnapshot` на `Indeterminate checked` и `Indeterminate state`.
- **Ожидаемый результат:** `aria-checked="mixed"` и `[mixed]` в Accessibility Tree.

### [TC-A11Y-004] Видимость и контраст `:focus-visible`, `forced-colors: active` и `prefers-reduced-motion`
- **Приоритет:** P1
- **Требование:** Контраст индикатора фокуса `>= 3:1` (WCAG 1.4.11) и сохранение фокусного контура при высокой контрастности Windows
- **Окружение:** Chromium
- **Шаги:** Сфокусировать чекбокс клавишей `Tab`, затем включить `emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })`.
- **Ожидаемый результат:** Фокусный индикатор имеет контраст `>= 3:1` в обычной теме и явный `outline` в `forced-colors: active`.

---

## LOG — Консоль, события и сеть

### [TC-LOG-001] Мониторинг консоли, ошибок JS и сетевых запросов (Chromium / Firefox / WebKit)
- **Приоритет:** P1
- **Требование:** Отсутствие uncaught `pageerror`, ошибок/предупреждений Vue и проваленных HTTP-запросов
- **Окружение:** Chromium, Firefox, WebKit
- **Шаги:** Собирать `console`, `pageerror` и `requestfailed` на протяжении всего сценария.
- **Ожидаемый результат:** `0` ошибок компонента, `0` failed requests.
