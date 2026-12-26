# Спецификация визуального и функционального тестирования `MenuChip` (`D1MenuChip`)

- **Компонент**: `D1MenuChip` (`packages/d1/src/components/Ui/MenuChip/`) ← `MenuChip` (`packages/constructor/src/constructors/MenuChip/`) ← `MenuTriggerAbstract` / `MenuTriggerDesignAbstract`
- **Демо-страница**: `packages/demo/src/pages/components/DemoMenuChipPage.vue`
- **URL**: `http://127.0.0.1:4175/component-menu-chip`
- **Артефакты**: `packages/constructor/ai-tests/MenuChip/`

---

## VIS — Визуальный рендеринг и соответствие дизайн-системе

### [TC-VIS-001] Рендеринг страницы в светлой теме (Chrome, 1440×900)
- Priority: P0
- Requirement: Базовая визуальная целостность всех секций `D1MenuChip`
- Environment: Google Chrome, Light, LTR, `1440×900`
- Preconditions: Страница загружена, `document.fonts.ready` завершён
- Steps: 1. Открыть демо-страницу. 2. Сделать full-page скриншот и проверить отсутствие обрезаний, наложений и сломанных иконок.
- Expected result: Все группы (`Basic Usage`, `Icons`, `Search/Multiple`, `Appearances/Sizes/Palettes`, `States/Form`, `Slots`, `Events`, `Expose/Boundaries`) отрендерены корректно, Material-иконки загружены.
- Evidence: `screenshots/TC-VIS-001-chrome-light-1440x900.png`

### [TC-VIS-002] Рендеринг страницы в тёмной теме (Chrome, 1440×900)
- Priority: P0
- Requirement: Контраст и токены `.d1-dark`
- Environment: Google Chrome, Dark, LTR, `1440×900`
- Steps: 1. Нажать кнопку `Theme: Light` для переключения в Dark. 2. Проверить визуальное отображение чипов, меток, разделителей, палитр и состояний.
- Expected result: Светлые/контрастные тексты и границы, отсутствие нечитаемых элементов.
- Evidence: `screenshots/TC-VIS-002-chrome-dark-1440x900.png`

### [TC-VIS-003] Рендеринг в режиме RTL (Chrome, 1440×900)
- Priority: P1
- Requirement: Логическое зеркалирование RTL (`marginRight` разделителя, порядок иконок/стрелок)
- Environment: Google Chrome, Light, RTL, `1440×900`
- Steps: 1. Переключить `Direction: LTR` → `RTL`. 2. Проверить `document.documentElement.dir === 'rtl'`, отступ разделителя `.d1-menuChip__separator` и позицию стрелки.
- Expected result: Чипы, разделители, иконки и выпадающее меню корректно зеркалированы.
- Evidence: `screenshots/TC-VIS-003-chrome-rtl-1440x900.png`

### [TC-VIS-004] Варианты внешнего вида, размеров и палитр (`chipAttrs`)
- Priority: P1
- Requirement: `input`, `assistive`, `selected`, `roundedFull`, `inverse`, размеры `xs`/`sm`/`md`/`lg`, палитры `blue`/`emerald`/`amber`/`rose`
- Environment: Google Chrome, Light & Dark, `1440×900`
- Steps: 1. Проверить наличие соответствующих BEM-модификаторов (`d1-chip--assistive`, `d1-chip--selected`, `d1-chip--roundedFull`, `d1-chip--inverse`, `d1-chip--size--*`, `d1-palette--*`). 2. Сделать крупный план секции.
- Expected result: Высота размеров монотонно растёт (`xs < sm < md < lg`), палитры применяют различимые цвета, скругление `roundedFull` отображается корректно.
- Evidence: `screenshots/TC-VIS-004-chrome-variants.png`

### [TC-VIS-005] Форматирование меток, разделителей, иконок и стрелки
- Priority: P1
- Requirement: `hideLabelValue`, `labelSeparator`, `icon`, `hideValueIcon`, `iconArrowDown`
- Environment: Google Chrome, Light, `1440×900`
- Steps: 1. Проверить отображение текста и разделителей для: скрытой метки (по умолчанию), видимой метки, кастомного разделителя ` → `, пустого разделителя `""`, иконки с `hideValueIcon=true/false`, кастомной стрелки `arrow_drop_down` и отсутствия стрелки.
- Expected result: Разделитель отсутствует при `labelSeparator=""`, значение скрыто при `icon` и `hideValueIcon=true`, иконка стрелки отсутствует при `iconArrowDown=""`.
- Evidence: DOM-проверки + `TC-VIS-001`

### [TC-VIS-006] Кросс-браузерный рендеринг Firefox и WebKit (Light, Dark, RTL)
- Priority: P0
- Requirement: Идентичность геометрии и стилей в Gecko и WebKit
- Environment: Firefox & WebKit, `1440×900`
- Steps: 1. Открыть демо-страницу в Firefox и WebKit. 2. Проверить Light, Dark, RTL и сделать скриншоты.
- Expected result: Отсутствуют смещения, обрезания и падения стилей.
- Evidence: `screenshots/TC-VIS-006-firefox-light-1440x900.png`, `screenshots/TC-VIS-006-firefox-dark-1440x900.png`, `screenshots/TC-VIS-006-webkit-light-1440x900.png`, `screenshots/TC-VIS-006-webkit-dark-1440x900.png`

### [TC-VIS-007] Открытое состояние выпадающего меню и слоты
- Priority: P1
- Requirement: Визуальное отображение меню со слотами `#default`, `#title`, `#contextTop`, `#contextBottom`, `#footer` и `hideList`
- Environment: Google Chrome, Light, `1440×900`
- Steps: 1. Открыть чип с кастомными слотами. 2. Проверить видимость всех слотов и отсутствие перекрытий.
- Expected result: Все 5 слотов видны и аккуратно вписаны в меню.
- Evidence: `screenshots/TC-VIS-007-chrome-open-slots.png`

---

## INT — Функциональное поведение и состояния взаимодействия

### [TC-INT-001] Открытие меню, выбор опции и синхронизация `v-model`
- Priority: P0
- Requirement: Контролируемое состояние `v-model` между связанными экземплярами
- Environment: Chrome, Firefox, WebKit
- Steps: 1. Кликнуть на первый `D1MenuChip` (`Language`). 2. Выбрать `TypeScript`. 3. Проверить `DemoValue` (`Language: TypeScript` / `ts`) и обновление текста на всех связанных чипах.
- Expected result: Выбранное значение синхронизируется во всех связанных `D1MenuChip`, меню автоматически закрывается в single-режиме.
- Evidence: `screenshots/TC-INT-001-chrome-open-menu.png`

### [TC-INT-002] Клавиатурная навигация (`Tab`, `Enter`, `Space`, `Escape`, стрелки)
- Priority: P0
- Requirement: Полная работа с клавиатуры
- Environment: Google Chrome
- Steps: 1. Сфокусировать чип. 2. Открыть меню клавишей `Enter`/`Space`. 3. Переместиться стрелкой `ArrowDown`. 4. Закрыть меню по `Escape`.
- Expected result: Меню открывается и закрывается, `aria-expanded` переключается `false -> true -> false`.
- Evidence: Измерения `aria-expanded` и `document.activeElement`

### [TC-INT-003] Поиск (`showSearch`), режим фильтрации (`filterMode`), очистка и повторный ввод
- Priority: P1
- Requirement: Реальный ввод в поиск меню, фильтрация опций, очистка и повторный ввод
- Environment: Google Chrome
- Steps: 1. Открыть чип `Filter Mode`. 2. Ввести `Py`. 3. Проверить видимость `Python` и скрытие несовпадающих опций. 4. Очистить поле и ввести `Go`. 5. Выбрать `Go`.
- Expected result: Список динамически фильтруется, после очистки и повторного ввода корректно отображается и выбирается `Go`.
- Evidence: `screenshots/TC-INT-003-chrome-search-filter.png`

### [TC-INT-004] Ввод IME (CDP `Input.imeSetComposition` / `Input.insertText`) в поиске
- Priority: P1
- Requirement: Корректная обработка IME-композиции в поле поиска
- Environment: Google Chrome (CDP)
- Steps: 1. Открыть чип `With Search` и сфокусировать `<input>`. 2. Вызвать `Input.imeSetComposition` (`"Ty"`) и завершить `Input.insertText` (`"Type"`). 3. Проверить значение ввода и фильтрацию.
- Expected result: Композиция фиксируется без дублирования символов, `TypeScript` доступен в списке.
- Evidence: Текстовые измерения CDP в отчёте

### [TC-INT-005] Множественный выбор (`multiple`, `max=3`, `selectionStyle="auto"`) и disabled-опция
- Priority: P0
- Requirement: Ограничение `max=3`, запрет выбора disabled-опции, меню не закрывается при клике
- Environment: Google Chrome
- Steps: 1. Открыть `Multiple (max=3)`. 2. Проверить, что уже выбрано 2 элемента (`option1`, `unicode`). 3. Попытаться выбрать `Disabled Option` (должен остаться заблокированным). 4. Выбрать `Zero Option (0)` (3-й элемент) — должно остаться открытым и добавить `0`. 5. Попытаться выбрать `False Option (false)` (4-й элемент).
- Expected result: Disabled-опция не выбирается; 3-й элемент добавляется; 4-й элемент блокируется ограничением `max=3`.
- Evidence: Readout `Multiple Value`

### [TC-INT-006] Блокировка состояний `disabled`, `readonly` и `loading`
- Priority: P0
- Requirement: Запрет открытия меню и изменения значения при `disabled`, `readonly` (проверка фикса `MenuInclude.ts`)
- Environment: Chrome, Firefox, WebKit
- Steps: 1. Кликнуть по `Disabled (No Icon)`. 2. Кликнуть по `Readonly`. 3. Проверить, что меню не открывается и `aria-expanded` не становится `true`.
- Expected result: Ни `disabled`, ни `readonly` не открывают выпадающее меню.
- Evidence: Измерения `aria-expanded` и открытых `.d1-window__body`

### [TC-INT-007] Интеграция с `D1Form` и сериализация `FormData`
- Priority: P1
- Requirement: Передача `name` и значения через скрытый `<input type="hidden">`, исключение `disabled` поля
- Environment: Google Chrome
- Steps: 1. Нажать `Submit Form`. 2. Проверить JSON `Submitted FormData`.
- Expected result: Присутствует `menuChipFormField`, отсутствует `disabledFormField`.
- Evidence: Readout `Submitted FormData`

### [TC-INT-008] События (`focus`, `blur`, `input`, `inputLite`, `change`, `changeLite`, `update:modelValue`)
- Priority: P1
- Requirement: Корректная эмиссия всех заявленных событий `MenuChipEmits`
- Environment: Google Chrome
- Steps: 1. Сфокусировать `Event Tracker`, открыть меню, выбрать опцию, перевести фокус наружу. 2. Проверить `Event Count`, `Last Event`, `Last Payload` и обновление `Event Tracker Value`.
- Expected result: Счётчик увеличивается, последнее значение и payload соответствуют выбранной опции.
- Evidence: Readout `Events`

### [TC-INT-009] Expose API (`toOpen`, `toClose`, `toFocus`, `setValue`, `clear`, `getValue`, `getOpen`)
- Priority: P1
- Requirement: Полная работоспособность публичных методов через `template ref`
- Environment: Google Chrome
- Steps: 1. Последовательно нажать `toOpen()`, `toClose()`, `toFocus()`, `setValue('option1')`, `clear()`, `Read Expose`.
- Expected result: `open` меняется `true -> false`, `setValue('option1')` обновляет значение и UI, `clear()` очищает значение.
- Evidence: Readout `Expose State`

### [TC-INT-010] Анимация открытия/поворота стрелки (`rAF`) и прерывание перехода
- Priority: P2
- Requirement: Непрерывность `transform` / `opacity` во время открытия, закрытия и быстрого прерывания
- Environment: Google Chrome
- Steps: 1. Запустить `requestAnimationFrame`-семплирование. 2. Открыть меню и закрыть его спустя 40 мс. 3. Собрать кадры и проверить финальное состояние.
- Expected result: Отсутствуют NaN/скачки/зависшие слои, после прерывания `aria-expanded="false"`.
- Evidence: Данные rAF трассы

---

## BND — Граничные значения, отказоустойчивость и безопасность

### [TC-BND-001] Falsy-границы: `label=0`, `value=0`, `value=false`, пустое значение (`undefined`)
- Priority: P1
- Requirement: Отсутствие потери нулевых и булевых значений
- Environment: Google Chrome
- Steps: 1. Проверить чип с `:label="0"` и `value=0`. 2. Проверить чип с `value=false`. 3. Проверить чип с `modelValue=undefined`.
- Expected result: Отображаются `0:Zero Option (0)`, `False Value:False Option (false)` и `Unselected` без сбоев.
- Evidence: DOM-текст и скриншот `TC-VIS-001`

### [TC-BND-002] Пустой список опций (`option=[]`) и `hideList` со слотом `#contextTop`
- Priority: P1
- Requirement: Корректное поведение без падений при пустом списке и скрытом списке
- Environment: Google Chrome
- Steps: 1. Кликнуть по `Empty Option List`. 2. Кликнуть по `Hide List + Slot`.
- Expected result: Пустое меню не открывает пустую оболочку с ошибкой; `Hide List + Slot` показывает только контент `#contextTop`.
- Evidence: DOM-проверка

### [TC-BND-003] Длинный текст и Unicode/emoji в узком контейнере (`260px`)
- Priority: P1
- Requirement: Безопасный перенос/обрезка без переполнения за пределы контейнера
- Environment: Google Chrome
- Steps: 1. Проверить геометрию чипов `Long Value` и `Multiple (max=3)` с `Tiếng Việt 🇻🇳 / Кириллица`.
- Expected result: Нет горизонтального выхода за пределы родительского `DemoBox` / viewport, кириллица, вьетнамский и эмодзи отображаются корректно.
- Evidence: Измерения `scrollWidth <= clientWidth`

### [TC-BND-004] Экранирование XSS-строки (`<img src=x onerror=alert(1)>`)
- Priority: P0
- Requirement: Безопасный рендеринг текстовых меток без инъекции HTML
- Environment: Google Chrome
- Steps: 1. Проверить DOM чипа `XSS Literal` и открыть его выпадающее меню. 2. Убедиться в отсутствии `<img>` элементов и вызовов `dialog`/ошибок.
- Expected result: Строка отображается как буквальный текст, `<img>` внутри `.d1-menuChip` и меню отсутствует.
- Evidence: DOM-проверка

### [TC-BND-005] Размонтирование и повторное монтирование (`v-if`)
- Priority: P1
- Requirement: Чистый unmount/remount без утечек и ошибок
- Environment: Google Chrome
- Steps: 1. Нажать `Unmount (v-if)`. 2. Проверить исчезновение чипа. 3. Нажать `Mount (v-if)`. 4. Проверить восстановление и работу `toOpen()`/`toClose()`.
- Expected result: Компонент чисто удаляется и восстанавливается с 0 ошибок консоли.
- Evidence: Счётчик узлов и `console` лог

---

## RSP — Адаптивность и отзывчивый макет

### [TC-RSP-001] Матрица разрешений в Chrome (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`)
- Priority: P0
- Requirement: WCAG 1.4.10 Reflow (отсутствие горизонтального скролла страницы) и целостность чипов
- Environment: Google Chrome
- Steps: 1. Пройти по всем 6 разрешениям. 2. Измерить `document.documentElement.scrollWidth <= innerWidth`. 3. Сохранить скриншоты для `375×812` и `320×568`.
- Expected result: На всех разрешениях горизонтальное переполнение отсутствует (`<= 1px` допуска).
- Evidence: `screenshots/TC-RSP-001-chrome-375x812.png`, `screenshots/TC-RSP-002-chrome-320x568.png`

### [TC-RSP-002] Адаптивность в Firefox и WebKit (`768×1024`, `375×812`, `320×568`)
- Priority: P1
- Requirement: Отсутствие горизонтального переполнения в альтернативных движках
- Environment: Firefox & WebKit
- Steps: 1. Измерить `scrollWidth` и `innerWidth` на 3 мобильных/планшетных разрешениях.
- Expected result: Отсутствие горизонтального скролла в обоих движках.
- Evidence: Скриншоты и числовые замеры

---

## A11Y — Доступность и инклюзивное взаимодействие

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light)
- Priority: P0
- Requirement: 0 нарушений WCAG 2.2 AA внутри `D1MenuChip` (обёртка `D1Group h4` внутри `D1Page h1` помечается как `⚠️` demo wrapper note)
- Environment: Google Chrome, Light, `1440×900`
- Steps: 1. Внедрить `axe-core` и выполнить `axe.run()`. 2. Разделить нарушения внутри `.d1-menuChip` / `.d1-chip` и внешние нарушения демо-оболочки.
- Expected result: 0 нарушений внутри `D1MenuChip`.
- Evidence: JSON-вывод `axe-core`

### [TC-A11Y-002] Автоматический аудит `axe-core` (Dark)
- Priority: P0
- Requirement: 0 нарушений WCAG 2.2 AA внутри `D1MenuChip` в тёмной теме
- Environment: Google Chrome, Dark, `1440×900`
- Steps: 1. Переключить тему в Dark. 2. Запустить `axe.run()`.
- Expected result: 0 нарушений внутри `D1MenuChip`.
- Evidence: JSON-вывод `axe-core`

### [TC-A11Y-003] Семантика ARIA, `:focus-visible`, размер целей (≥ 24×24px) и контраст (WCAG 1.4.3 / 2.5.8)
- Priority: P0
- Requirement: `role`, `aria-haspopup`, `aria-expanded`, видимый фокус, высота/ширина ≥ 24px, контраст текста
- Environment: Google Chrome
- Steps: 1. Проверить атрибуты на всех триггерах `.d1-menuChip__chip`. 2. Замерить `getBoundingClientRect()`. 3. Проверить `:focus-visible` через `keyboard.press('Tab')`. 4. Замерить контраст текста для обычного, выбранного и палитровых чипов.
- Expected result: Все интерактивные чипы ≥ 24×24px, имеют корректный `aria-haspopup="listbox"` / `aria-expanded`, видимый focus-индикатор и контраст ≥ 4.5:1.
- Evidence: Числовые измерения

### [TC-A11Y-004] `forced-colors: active` и `prefers-reduced-motion: reduce`
- Priority: P1
- Requirement: Совместимость с режимом высокой контрастности Windows и уменьшением анимаций
- Environment: Google Chrome (`emulateMedia`)
- Steps: 1. Включить `forcedColors: 'active'`, проверить видимость границ/текста и снять скриншот. 2. Включить `reducedMotion: 'reduce'`, проверить отключение/минимизацию transition-duration.
- Expected result: Элементы различимы в `forced-colors`, переходы уважают `prefers-reduced-motion`.
- Evidence: `screenshots/TC-A11Y-004-chrome-forced-colors.png`

### [TC-A11Y-005] WCAG 1.4.12 Text Spacing Override
- Priority: P2
- Requirement: Переопределение межстрочного интервала (`1.5`), трекинга (`0.12em`), интервала слов (`0.16em`) без потери читаемости
- Environment: Google Chrome
- Steps: 1. Применить CSS-стили WCAG 1.4.12. 2. Проверить переполнение и перекрытия внутри `.d1-menuChip__chip`.
- Expected result: Текст остаётся читаемым и не обрезается по вертикали.
- Evidence: Числовые замеры

---

## LOG — Консоль, ошибки времени выполнения и сеть

### [TC-LOG-001] Логи консоли, `pageerror` и сетевые запросы (Chrome)
- Priority: P0
- Requirement: 0 ошибок консоли, 0 uncaught exceptions, 0 failed network requests (HTTP ≥ 400)
- Environment: Google Chrome
- Steps: 1. Записывать `console`, `pageerror`, `response`/`requestfailed` на протяжении всего прогона.
- Expected result: 0 ошибок и 0 проваленных запросов.
- Evidence: Агрегированный лог

### [TC-LOG-002] Логи консоли, `pageerror` и сетевые запросы (Firefox)
- Priority: P0
- Requirement: 0 ошибок консоли/сети (предупреждение Quirks Mode из `packages/demo/index.html` фиксируется как `⚠️` demo wrapper note)
- Environment: Mozilla Firefox
- Steps: 1. Собрать все события `console`, `pageerror`, `requestfailed`.
- Expected result: 0 JS/Vue/сетевых ошибок.
- Evidence: Агрегированный лог

### [TC-LOG-003] Логи консоли, `pageerror` и сетевые запросы (WebKit)
- Priority: P0
- Requirement: 0 ошибок консоли, 0 uncaught exceptions, 0 failed network requests
- Environment: WebKit
- Steps: 1. Собрать все события `console`, `pageerror`, `requestfailed`.
- Expected result: 0 JS/Vue/сетевых ошибок.
- Evidence: Агрегированный лог
