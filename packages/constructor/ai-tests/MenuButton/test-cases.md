# Тест-кейсы для `MenuButton` (`D1MenuButton`)

- **Целевой компонент:** `D1MenuButton` (`packages/d1/src/components/Ui/MenuButton/D1MenuButton.vue`) ← `MenuButton` / `MenuButtonDesign` / `MenuTriggerAbstract` / `MenuTriggerDesignAbstract` (`packages/constructor/src/constructors/MenuButton/`)
- **URL демо-стенда:** `http://127.0.0.1:4175/component-menu-button` (`packages/demo/src/pages/components/DemoMenuButtonPage.vue`)
- **Браузерная матрица:** Google Chrome (`channel: 'chrome'`), Mozilla Firefox, WebKit (Playwright headless); примечание: `xcrun simctl` / iOS Simulator недоступны.

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Светлая тема (Light Theme, `1440×900`)
- Priority: P0
- Requirement: Корректный рендеринг всех секций `D1MenuButton` без переполнения и обрезки
- Environment: Chrome, Firefox, WebKit (`1440×900`, Light)
- Steps:
  1. Открыть `http://127.0.0.1:4175/component-menu-button`, дождаться `networkidle` и `document.fonts.ready`.
  2. Проверить наличие триггеров `.d1-menuButton`, отсутствие горизонтального переполнения, корректное отображение иконок и текста.
- Expected result: Все `D1MenuButton` отрендерены чисто, без наложений, обрезанных иконок и невидимого текста.
- Evidence: `screenshots/TC-VIS-001-chrome-light-1440x900.png`.

### [TC-VIS-002] Тёмная тема (Dark Theme, `.d1-dark`, `1440×900`)
- Priority: P0
- Requirement: Читаемость и контрастность поверхностей, границ, иконок и меток в тёмной теме
- Environment: Chrome, Firefox, WebKit (`1440×900`, Dark)
- Steps:
  1. Переключить `.d1-dark` на корневой элемент.
  2. Проверить открытое меню и все группы кнопок.
- Expected result: Все элементы, `__label`, `__separator`, `__selected`, выпадающее меню и слоты читаемы.
- Evidence: `screenshots/TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] RTL-направление (`dir="rtl"`, `1440×900`)
- Priority: P1
- Requirement: Зеркалирование отступа `__separator` (`margin-inline-end`), иконок, стрелки и текста
- Environment: Chrome, Firefox, WebKit (`1440×900`, RTL)
- Steps:
  1. Установить `document.documentElement.setAttribute('dir', 'rtl')`.
  2. Открыть `Show Label` / `Custom Separator`, проверить геометрию `__label`, `__separator`, `__selected` и выпадающего меню.
- Expected result: Разделитель имеет логический отступ со стороны конца строки (слева в RTL), текст и стрелка не перекрываются.
- Evidence: `screenshots/TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Варианты внешнего вида, размеры, палитры и `label` / `icon` / `iconArrowDown`
- Priority: P1
- Requirement: `hideLabelValue`, `labelSeparator`, `hideValueIcon`, `icon`, `iconArrowDown`, `buttonAttrs` (`primary`, `secondary`, `outline`, `text`, `size: xs/md/lg`, `palette: blue/emerald/red`)
- Environment: Chrome (`1440×900`)
- Steps:
  1. Проверить кнопки форматирования метки (`Hide Label`, `Show Label`, `Custom Separator`, `Empty Separator`).
  2. Проверить иконки (`Icon + Hide Value`, `Icon + Show Value`, `Empty Icon Object`, `Custom Arrow`, `No Arrow`).
  3. Проверить внешний вид, размеры и палитры.
- Expected result: При `hideLabelValue=false` отображаются `__label`, `__separator`, `__selected`; при `labelSeparator=""` элемент `__separator` отсутствует; при `icon={}` выбранное значение не скрывается; при `iconArrowDown=undefined` стрелка отсутствует.
- Evidence: `screenshots/TC-VIS-004-chrome-variants-closeup.png`.

### [TC-VIS-005] Слоты (`#default`, `#title`, `#contextTop`, `#contextBottom`, `#footer`) и открытое меню
- Priority: P1
- Requirement: Проекция всех 5 публичных слотов в триггер и выпадающее меню
- Environment: Chrome (`1440×900`)
- Steps:
  1. Проверить рендеринг `#default` с `selectedNames` на кнопке-триггере.
  2. Открыть кнопку со слотами и проверить наличие `Custom #title`, `Custom #contextTop`, `Custom #contextBottom`, `Custom #footer`.
- Expected result: Все 5 слотов видны, не перекрываются и корректно позиционированы в панели меню.
- Evidence: `screenshots/TC-VIS-005-chrome-slots-open-closeup.png`.

### [TC-VIS-006] Состояния (`disabled`, `readonly`, `loading`, `skeleton`, `empty`)
- Priority: P1
- Requirement: Визуальная индикация неинтерактивных и загрузочных состояний
- Environment: Chrome, Firefox, WebKit (`1440×900`)
- Steps:
  1. Проверить `Disabled (No Icon)`, `Disabled (With Icon)`, `Readonly`, `Loading`, `Skeleton`, `Empty Options`.
  2. Убедиться, что у `disabled` кнопок скрыта стрелка раскрытия (`iconTrailing === undefined`) и установлен атрибут `disabled` на `<button>` и `<input type="hidden">`.
- Expected result: Все состояния визуально различимы и согласованы с DOM-атрибутами.
- Evidence: `screenshots/TC-VIS-006-chrome-states-closeup.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Открытие меню, одиночный выбор и синхронизация `v-model`
- Priority: P0
- Requirement: Клик по триггеру, выбор опции, автозакрытие, синхронность `DemoValue` и скрытого `<input>`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Открыть `Language`, выбрать `Python`.
  2. Проверить закрытие меню, обновление текста кнопки и `Language: py`.
  3. Нажать внешние кнопки `Set Option 1` / `Clear Single` / `Reset Language` и проверить обратную синхронизацию.
- Expected result: Одиночный выбор обновляет модель, закрывает меню и синхронизируется со всеми связанными контролами.
- Evidence: DOM-замеры, текст `DemoValue`.

### [TC-INT-002] Поиск (`showSearch`) и режим фильтрации (`filterMode`) + отключённая опция
- Priority: P1
- Requirement: Ввод текста в поле поиска внутри открытого меню, фильтрация опций, блокировка выбора `disabled: true` (`C++`)
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Открыть `With Search` и `Filter Mode`.
  2. Ввести `Py` в поле поиска, убедиться что `Python` виден и выбираем; проверить, что `C++` отмечен как отключённый.
  3. Очистить поиск, повторно ввести `Go` и выбрать `Go`.
- Expected result: Реальный ввод фильтрует список, повторный ввод работает корректно, выбор обновляет `v-model`, отключённая опция не выбирается.
- Evidence: DOM-замеры, скриншот открытого меню с поиском `screenshots/TC-INT-002-chrome-search-open.png`.

### [TC-INT-003] Множественный выбор (`multiple`, `max=3`), снятие и `selectionStyle` + `hideList`
- Priority: P1
- Requirement: Удержание меню открытым при множественном выборе, лимит `max=3`, стили `radio`/`checkbox`/`none`, режим `hideList`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Открыть `Multiple (max=3)` (начальное значение `['option1', 'unicode']`).
  2. Выбрать `Second Option` (итого 3 элемента — меню остаётся открытым).
  3. Попытаться выбрать 4-ю опцию `Zero Option (0)` — убедиться, что лимит `max=3` удерживается.
  4. Снять `First Option`, закрыть меню по `Escape`.
  5. Открыть `Hide List` и проверить, что список опций скрыт, а `#contextTop` виден.
- Expected result: `max=3` соблюдается, снятие/добавление синхронны с `Multiple Value`, `hideList` скрывает список, сохраняя слот панели.
- Evidence: DOM-замеры, значение модели.

### [TC-INT-004] Защищённые состояния (`disabled`, `readonly`, `emptyOptions`) и динамическое переключение
- Priority: P1
- Requirement: Блокировка открытия меню в `disabled`, `readonly` и при пустом списке без слотов
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Кликнуть по `Disabled (No Icon)`, `Readonly`, `Empty Options` — убедиться, что меню не открывается.
  2. Протестировать динамические переключатели (`Disable Dynamic`, `Set Readonly`, `Set Loading`, `Show Skeleton`) и возврат к интерактивному состоянию.
- Expected result: Меню не открывается в защищённых состояниях; после снятия флагов контрол снова открывается.
- Evidence: `aria-expanded` / наличие `.d1-window__body`.

### [TC-INT-005] Интеграция с `<D1Form>` (required, disabled hidden input, submit, reset)
- Priority: P0
- Requirement: Валидация обязательного поля, исключение `disabled` `<input type="hidden">` из `FormData` / `getValues()`, сброс формы
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Нажать `Submit D1Form` при пустом `Required Field` — проверить блокировку сабмита.
  2. Выбрать значение в `Required Field` и снова нажать `Submit D1Form`.
  3. Проверить, что `menuButtonDisabledField` имеет атрибут `disabled` на скрытом `<input type="hidden">` и отсутствует в `FormData`.
  4. Нажать `Reset D1Form` и проверить статус сброса.
- Expected result: Пустое `required` поле блокирует отправку, заполненное — отправляется, `disabled` поле не попадает в нативный `FormData`.
- Evidence: Текст `D1Form Status` и проверка `new FormData(form)`.

### [TC-INT-006] Expose API (`toOpen`, `toClose`, `toggle`, `toFocus`, `setValue`, `clear`, `checkValidity`)
- Priority: P1
- Requirement: Программное управление через `ref`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Нажать `toOpen()`, `toClose()`, `toggle()`, `setValue('option1')`, `clear()`, `toFocus()`.
  2. Сверить `Expose State` и `document.activeElement`.
- Expected result: Все экспонируемые методы выполняют заявленное действие и возвращают актуальное состояние.
- Evidence: Текст `Expose State`.

### [TC-INT-007] Последовательность событий (`focus`, `input`, `inputLite`, `change`, `changeLite`, `update:modelValue`, `blur`)
- Priority: P1
- Requirement: Корректный порядок и payload всех событий `MenuButtonEmits`
- Environment: Chrome
- Steps:
  1. Нажать `Clear Events`.
  2. Сфокусировать `Event Tracker`, открыть меню, выбрать `Ruby`, перевести фокус наружу.
- Expected result: В `Event History` присутствуют `focus`, `input`/`inputLite`, `change`/`changeLite`, `update:modelValue`, `blur` с корректным `value: "rb"`.
- Evidence: Текст `Event History`.

### [TC-INT-008] CDP IME-композиция в поле поиска меню (`showSearch`)
- Priority: P2
- Requirement: Корректная обработка нативного IME-ввода (вьетнамский / японский) в `showSearch`
- Environment: Chrome (CDP `Input.imeSetComposition` / `Input.insertText`)
- Steps:
  1. Открыть `With Search`, сфокусировать `<input>` поиска.
  2. Выполнить CDP `imeSetComposition` + `insertText` (`"Tiếng Việt 日本語"`).
- Expected result: Поле поиска принимает композиционный Unicode-текст без ошибок и рассинхронизации.
- Evidence: Значение `<input>` поиска.

### [TC-INT-009] Покадровая проверка анимации открытия/закрытия меню (`requestAnimationFrame`)
- Priority: P2
- Requirement: Плавное открытие/закрытие выпадающего окна, отсутствие застрявших стилей и прерывание при повторном клике
- Environment: Chrome (`1440×900`)
- Steps:
  1. Запустить сбор `requestAnimationFrame` (геометрия, `opacity`, `transform`).
  2. Открыть меню кликом, через ~40ms прервать повторным кликом, дождаться стабилизации, затем снова открыть и закрыть.
- Expected result: Анимация не вызывает NaN/схлопывания до 0px/зависшего оверлея; финальное состояние детерминированно закрыто/открыто.
- Evidence: Количество rAF-кадров, диапазон `opacity` / `transform`, финальное состояние.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Граничные значения (`0`, `false`, `undefined`, `label: 0`, `labelSeparator: ""`, `icon: {}`, длинный неразрывный текст)
- Priority: P1
- Requirement: Безопасное отображение falsy-значений, пустых опций и переполнение узкого контейнера (`260px`)
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Проверить кнопки с `:label="0"` + `value=0`, `value=false`, `value=undefined`, `labelSeparator=""`, `icon={}`, `unbroken` (`Superlongunbrokenoptionlabel...`).
  2. Измерить `scrollWidth` и `clientWidth` узких контейнеров.
- Expected result: `0` и `false` корректно отображаются; пустой `labelSeparator` не рендерит `__separator`; пустой `icon={}` не скрывает выбранное значение; длинный текст не ломает раскладку страницы.
- Evidence: DOM-проверки и `overflow`.

### [TC-BND-002] XSS-безопасность литералов (`<img src=x onerror=alert(1)>`)
- Priority: P0
- Requirement: Экранирование HTML в `label` и `option[].label`
- Environment: Chrome
- Steps:
  1. Проверить кнопку с `label="<img src=x onerror=alert(1)>"` и выбранной XSS-опцией.
  2. Открыть меню и проверить отсутствие `<img>` элементов и срабатывания `alert`.
- Expected result: Строка отображается как обычный текст, `injectedImgCount === 0`, `dialogTriggered === false`.
- Evidence: DOM-подсчёт и флаг диалога.

### [TC-BND-003] Жизненный цикл `v-if` (unmount при открытом меню / remount)
- Priority: P1
- Requirement: Чистое размонтирование телепортированного меню без утечек и ошибок консоли
- Environment: Chrome
- Steps:
  1. Открыть `Exposed Button` (`toOpen()`).
  2. Нажать `Unmount (v-if)` — проверить исчезновение кнопки и открытой панели меню.
  3. Нажать `Mount (v-if)` — проверить повторное монтирование и работоспособность `toOpen()`.
- Expected result: `0` висячих оверлеев, `0` ошибок консоли, повторный монтаж полностью работает.
- Evidence: DOM-подсчёты и логи консоли.

---

## RSP — Адаптивность и мобильные разрешения

### [TC-RSP-001] Матрица разрешений `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`
- Priority: P1
- Requirement: Отсутствие горизонтального скролла страницы и обрезки кнопок во всех ключевых ширинах
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Пройти по всем 5 разрешениям, проверить `document.documentElement.scrollWidth <= window.innerWidth`.
- Expected result: `overflow: false` на всех разрешениях во всех 3 движках.
- Evidence: `screenshots/TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10) и позиционирование меню у края экрана
- Priority: P1
- Requirement: Корректный рефлоу на 320px без горизонтального скролла и удержание открытого меню внутри viewport
- Environment: Chrome (`320×568`)
- Steps:
  1. Изменить viewport на `320×568`, проверить отсутствие горизонтального скролла.
  2. Открыть `Language` и проверить координаты выпадающей панели относительно границ `0..320`.
- Expected result: `scrollWidth <= 320`, открытая панель не уходит за экран.
- Evidence: `screenshots/TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark, закрытое и открытое меню)
- Priority: P0
- Requirement: `0` нарушений `axe-core` внутри `D1MenuButton` и его открытой панели меню
- Environment: Chrome (`1440×900`, Light & Dark)
- Steps:
  1. Запустить `axe.run()` в Light и Dark темах, а также с открытым меню.
  2. Отделить возможные предсуществующие замечания обёртки демо-страницы (`heading-order`) от нарушений внутри `D1MenuButton`.
- Expected result: `0` нарушений внутри `D1MenuButton` в обоих режимах.
- Evidence: JSON-отчёт `axe-core`.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark, включая `__label` и `__selected`)
- Priority: P0
- Requirement: Контраст обычного текста ≥ `4.5:1` (крупного ≥ `3:1`) в обеих темах
- Environment: Chrome (`1440×900`, Light & Dark)
- Steps:
  1. Вычислить фактический эффективный цвет (с учётом `opacity` и композиции с фоном) для `__label`, `__selected`, кнопок разных `appearance` и пунктов открытого меню.
- Expected result: Все текстовые элементы внутри `D1MenuButton` имеют контраст ≥ `4.5:1`.
- Evidence: Измеренные значения `contrastRatio`.

### [TC-A11Y-003] ARIA-семантика, клавиатурная навигация (`Tab`, `Enter`, `Space`, `ArrowDown`, `Escape`) и размер целей (`24×24px`)
- Priority: P0
- Requirement: WCAG 2.1.1, 2.4.7, 2.5.8, WAI-ARIA Menu Button
- Environment: Chrome (`1440×900`)
- Steps:
  1. Проверить `aria-haspopup`, `aria-expanded`, `aria-label` (на кнопке с `icon` + `hideValueIcon=true`), размеры кнопок (≥ `24×24px`).
  2. Сфокусировать триггер через `Tab` и проверить `:focus-visible`.
  3. Открыть по `Enter` / `Space`, пройти стрелками `ArrowDown` / `ArrowUp`, закрыть по `Escape` и проверить возврат фокуса.
- Expected result: Все атрибуты и клавиатурные сценарии работают, фокус виден и возвращается на кнопку-триггер после `Escape`.
- Evidence: Измерения ARIA, bounding boxes, `activeElement`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (text spacing)
- Priority: P1
- Requirement: Поддержка системных предпочтений доступности и переопределения интервалов текста
- Environment: Chrome (`1440×900` и `640×900`)
- Steps:
  1. Проверить `forcedColors: 'active'` и сохранить скриншот.
  2. Проверить `reducedMotion: 'reduce'` (длительность переходов кнопки/окна).
  3. Применить WCAG 1.4.12 text spacing overrides и проверить отсутствие обрезки и переполнения.
- Expected result: В `forced-colors` кнопки и границы остаются видимыми; при `reduced-motion` переходы минимизированы/отключены; при расширенных интервалах текста нет обрезки и горизонтального скролла.
- Evidence: `screenshots/TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма, консоль и сеть

### [TC-LOG-001] Отсутствие ошибок консоли, `pageerror` и сбоев сети во всех 3 движках
- Priority: P0
- Requirement: `0` console errors, `0` uncaught exceptions, `0` failed HTTP requests
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Собрать все события `console`, `pageerror`, `requestfailed`, HTTP ≥ `400` на протяжении всего прогона.
- Expected result: `0` ошибок во всех 3 браузерах (предсуществующее замечание Firefox Quirks Mode из `packages/demo/index.html` учитывается отдельно как `⚠️` обёртки демо).
- Evidence: Сводка логов всех 3 движков.
