# Тест-кейсы: `Mask` (`D1Mask`)

- **Целевой компонент:** `D1Mask` (`packages/d1/src/components/Ui/Mask/D1Mask.vue`) → `MaskDesign` / `Mask` (`packages/constructor/src/constructors/Mask/`)
- **Стенд:** `http://localhost:3001/component-mask` (`packages/demo/src/pages/components/DemoMaskPage.vue`)
- **Спецификация и правила:** `packages/functional/ai-resources/test-browser-visual-and-functional-testing.md`, `packages/constructor/ai-resources/constructor-component-visual-testing.md`
- **Примечание:** Обязателен реальный пользовательский ввод (клик, набор с клавиатуры, выделение, замена, `Backspace`/`Delete`, очистка и повторный ввод, смена локали) с проверкой видимого значения, положения курсора, живого `DemoValue`, событий и валидации после каждого шага.

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Рендеринг стандартных, числовых, валютных и датовых масок (Light, Desktop 1440×900)
- Priority: P0
- Requirement: Базовая вёрстка, видимость плейсхолдера, оверлей символов и выравнивание
- Environment: Chromium, 1440×900, Light, LTR
- Preconditions: Свежая загрузка `/component-mask`
- Steps:
  1. Проверить верхний блок `Standard & Multi-Pattern Masks`, `Visibility, Alignment & Direction`, `Date & Time Masks`, `Number & Currency Masks`.
  2. Измерить `boundingBox` и вычисленные стили `.d1-mask`, `.d1-mask__input`, `.d1-mask__character`.
- Expected result: Все группы отображаются без наложений, обрезаний и сдвига; плейсхолдеры видны при `visible: true`, скрыты при `visible: false`, частично видны при `visiblePartly: true`; `align` (`left`/`center`/`right`) и `dir` (`ltr`/`rtl`) соответствуют классам; `number-format` и `currency` выровнены по концу (`--end`).
- Evidence: Скриншот `TC-VIS-001-chromium-1440x900-light.png` + измерения геометрии и стилей.

### [TC-VIS-002] Переключение на тёмную тему (Dark, Desktop 1440×900)
- Priority: P1
- Requirement: Контрастность текста, плейсхолдера и каретки в тёмной теме
- Environment: Chromium, 1440×900, Dark, LTR
- Preconditions: Страница `/component-mask` открыта
- Steps:
  1. Переключить тему в Dark mode (через переключатель темы на странице / корневой класс `.d1-dark`).
  2. Проверить отображение заполненных, пустых, ошибочных (`.d1-mask__character__item--error`), `disabled` и `readonly` масок.
- Expected result: Высокая читаемость значений и плейсхолдеров, нет невидимого текста или нечитаемого контраста.
- Evidence: Скриншот `TC-VIS-002-chromium-1440x900-dark.png`.

### [TC-VIS-003] RTL-направление (`dir="rtl"`)
- Priority: P1
- Requirement: Корректное выравнивание и отображение масок в RTL
- Environment: Chromium, 1440×900, Light, RTL (`dir="rtl"` на карточке и/или документе)
- Preconditions: Страница `/component-mask` открыта
- Steps:
  1. Осмотреть карточку `RTL mask` в `Visibility, Alignment & Direction`.
  2. Проверить computed `text-align` и `justify-content` контейнера `.d1-mask__character`.
- Expected result: Класс `d1-mask--end` и `d1-mask--dir--rtl` применены, выравнивание логически соответствует `end`/`dirRight()`.
- Evidence: Скриншот `TC-VIS-003-chromium-1440x900-rtl.png` + computed styles.

## INT — Функциональное поведение и цепочки состояний

### [TC-INT-001] Реальный ввод, замена, Backspace, Delete и частичное удаление (телефон и `groupSave`)
- Priority: P0
- Requirement: Целостность маски, сохранение нетронутых групп, работа `Backspace`/`Delete` через разделители
- Environment: Chromium, 1440×900
- Preconditions: `Empty phone mask`, `Group save enabled` (`groupSave: true`), `Group save disabled` (`groupSave: false`)
- Steps:
  1. Ввести `9991234567` в `Empty phone mask` с клавиатуры. Проверить `+7 (999) 123-45-67`.
  2. Установить курсор перед `-` (после `123`) и нажать `Delete`. Проверить удаление `4` без удаления `-` и смещения последующих цифр.
  3. Установить курсор перед префиксом `+7` (позиция `0`) и нажать `Delete`. Проверить, что `+7 (` не повреждён.
  4. В `Group save enabled` (`123-456`) выделить и удалить цифру в первой группе (`Backspace`). Проверить, что вторая группа `456` сохраняется (появляется плейсхолдер).
  5. В `Group save disabled` (`123-456`) удалить цифру в первой группе. Проверить сдвиг символов без сохранения границы группы.
- Expected result: Живой `DemoValue`, DOM `input.value` и оверлей `.d1-mask__character` синхронны на каждом шаге.
- Evidence: Значения DOM и `DemoValue` после каждого шага.

### [TC-INT-002] `number-format` и `currency`: ввод с клавиатуры, отрицательный знак `-`, очистка и повторный ввод
- Priority: P0
- Requirement: Регрессия ввода/удаления `number-format`, знак `-`/`−`, частичное выделение с минусом, отсутствие рекурсивного сброса
- Environment: Chromium, 1440×900
- Preconditions: `Interactive formatted number mask`, `Interactive currency mask`, `Interactive negative number mask`
- Steps:
  1. В `Interactive formatted number mask` (`123456`, `en-US`) выделить всё, нажать `Backspace`, проверить пустой плейсхолдер.
  2. Набрать `-`, затем `.`, `2`, `3` (ведущая точка на пустом поле). Убедиться, что автоматически подставляется `'0'`, минус и дробная часть не стираются эхом `value`, итог `-0.23` и `numberValue: -0.23`. Повторить с положительным `.`, `5`, `6` → `0.56` и на `ru-RU` с `,`, `2`, `3` → `0,23` / `-`, `,`, `4`, `5` → `-0,45`.
  3. Набрать `5` (целая часть), проверить `-5.23` и `numberValue`.
  4. Выделить `-5` (частичное выделение с минусом, НЕ всё поле!), нажать `Backspace` или заменить цифрой `7`. Проверить, что знак `-` сбросился и получилось `0.23` (или `7.23`) — регрессионный тест фикса `MaskData.pop`!
  5. Нажать `Number ru-RU` и проверить формат с запятой/пробелом, затем снова ввести `-`.
  6. В `Interactive negative number mask` (`-42`) набрать `Backspace` сразу после `-`, убедиться что значение стало `42`, затем снова ввести `-` в начале → `-42`, проверить `negativeNumberValue`.
  7. В `Interactive currency mask` переключить `EUR` → `USD` → `Hide Currency`, проверить отображение и `currencyValue`.
- Expected result: Никакой потери `-`, `.23` или залипания знака минус при частичном выделении; дисплей и `DemoValue` полностью совпадают.
- Evidence: Скриншот `TC-INT-002-chromium-number-negative.png` + точные значения DOM/`DemoValue` на каждом шаге.

### [TC-INT-003] Смена `language` на ПУСТОМ `number-format` (регрессия `Mask.ts` watcher)
- Priority: P0
- Requirement: Смена локали не должна материализовать фиктивный `'0'` в пустом числовом поле
- Environment: Chromium, 1440×900
- Preconditions: `Interactive empty formatted number mask` (`value=""`, `en-US`)
- Steps:
  1. Проверить начальный DOM (`0.00`), отсутствие класса `d1-mask--value`, `emptyNumberValue` пустой.
  2. Нажать `Empty Number ru-RU`. Проверить `0,00` и что класс `d1-mask--value` ВСЁ ЕЩЁ отсутствует!
  3. Кликнуть в поле и набрать `5`. Проверить, что получилось `5,00` (а НЕ `05,00` и НЕ `50,00`!).
  4. Нажать `Reset Empty Number`, ввести `-` (одиночный минус), нажать `Empty Number en-US`. Проверить `-0.00` без `d1-mask--value`.
- Expected result: Пустое состояние и одиночный `-` сохраняются при смене локали; первый ввод цифры формирует `5,00`.
- Evidence: Классы `.d1-mask`, `input.value`, `emptyNumberValue`.

### [TC-INT-004] Динамическая смена маски и multi-pattern маски
- Priority: P1
- Requirement: Принудительный пересчёт при смене шаблона, выбор короткой/длинной маски
- Environment: Chromium, 1440×900
- Preconditions: `Dynamic mask template` (`123456`), `Multi-pattern mask`
- Steps:
  1. В `Dynamic mask template` нажать `Mask **-**-**` → проверить `12-34-56`, затем `Mask ***-***` → проверить `123-456`.
  2. В `Multi-pattern mask` допечатать `78` к `123456` → проверить переключение шаблона на `****-****` (`1234-5678`).
- Expected result: Шаблон переключается без потери цифр и без рассинхронизации `DemoValue`.
- Evidence: Значения DOM и `DemoValue`.

### [TC-INT-005] `date` и `time`: валидация календаря и смена локали
- Priority: P0
- Requirement: Отклонение невалидных дат (`02/30/2023`, `02/29/2023`), приём високосной `02/29/2024`, смена `en-US` ↔ `ru-RU`
- Environment: Chromium, 1440×900
- Preconditions: `Interactive date mask` (`2005-02-12`, `en-US`)
- Steps:
  1. Нажать `Date ru-RU` → проверить `12.02.2005` и `dateValue = 2005-02-12`.
  2. Нажать `Date en-US` → выделить всё, ввести `02302023` → проверить класс `--error` и пустой `dateValue`.
  3. Ввести `02292024` → проверить отсутствие `--error` и `dateValue = 2024-02-29`.
- Expected result: Ошибочные даты подсвечиваются `--error` и не отправляют невалидную дату в модель.
- Evidence: Количество `.d1-mask__character__item--error`, `input.value`, `dateValue`.

### [TC-INT-006] `rubber`, `match`, `pattern`, `check`, `fullOnly`
- Priority: P1
- Requirement: Работа динамических групп, фильтрации, валидации и режима `fullOnly`
- Environment: Chromium, 1440×900
- Preconditions: Соответствующие карточки на `/component-mask`
- Steps:
  1. `Rubber mask`: ввести `123.45` → проверить `123-45` и `rubberValue`.
  2. `RegExp hex match` / `String letter match`: попробовать ввести недопустимый символ (`z` в hex, `1` в letters) — должен быть проигнорирован.
  3. `Pattern validation error state` (`[6-9]{3}`, `123`) и `Global check pattern` (`^1234$`, `1299`): проверить наличие `--error`; после ввода `1234` в `Global check pattern` ошибки снимаются (`0` `--error`).
  4. `Function check pattern mask`: ввести `9999` → `checkStatus = Invalid`; заменить на `1234` → `checkStatus = Valid`.
  5. `Full only mask`: ввести `12` → `DemoValue` пустой; допечатать `34` → `DemoValue = 1234`.
- Expected result: Все правила валидации, фильтрации и `fullOnly` работают строго по контракту.
- Evidence: Состояния DOM и `DemoValue`.

### [TC-INT-007] Блокированные состояния (`disabled` и `readonly`), `Form`, `Exposed API` (`toFocus`), `Events`, `Lifecycle`
- Priority: P0
- Requirement: Блокировка мутаций, отправка скрытого `<input name>`, `toFocus()`, `setValue()`, `clear()`, события и mount/unmount
- Environment: Chromium, 1440×900
- Preconditions: Карточки `Blocked States`, `Form Integration & Validation`, `Exposed API Controls`, `Events`, `Lifecycle`
- Steps:
  1. В `Readonly mask input` попробовать набрать `9` и `Backspace` — значение должно остаться `654-321`. Проверить `disabled` атрибут у `Disabled mask input`.
  2. В `Form Integration & Validation` ввести `123456`, нажать `Submit Form` → проверить `formStatus = Submitted (valid)` и `formData` содержит `account-code`. Нажать `Reset Form` → проверить сброс.
  3. В `Exposed API Controls` нажать `Read Values`, `Set 987654`, `Set Empty`, `Clear`, `Focus Mask` (`toFocus() -> focused=true`, `document.activeElement` — `input` этой маски).
  4. В `Events` сфокусироваться, ввести цифру, нажать `Set Sample Value`, нажать `Trigger Reset` → проверить обновление `event` и `payload`.
  5. В `Lifecycle` нажать `Unmount Mask` → маска исчезает без ошибок в консоли; нажать `Mount Mask` → восстанавливается со значением `456-789`.
- Expected result: Все API, события, форма и переключение жизненного цикла отрабатывают чисто.
- Evidence: Скриншот `TC-INT-007-chromium-exposed-events.png` + `lastActionResult`, `formData`, `event`/`payload`.

## BND — Границы, устойчивость и безопасность

### [TC-BND-001] Пустые значения, Unicode/emoji и экранирование XSS
- Priority: P1
- Requirement: Корректная обработка `""`, `"   "`, `undefined`, суррогатных пар и XSS-строк
- Environment: Chromium, 1440×900
- Preconditions: `Boundary & Edge Cases`
- Steps:
  1. Проверить пустые маски (`value=""`, `"   "`, `undefined`).
  2. Проверить `Unicode mask`: `Học tiếng Việt / Привет 🚀🔥✨` без `\uFFFD`, затем удалить `✨` клавишей `Backspace` и убедиться, что пара не разорвана.
  3. Проверить `XSS escaped mask`: текст `<img src=x onerror=alert(1)>` отображается как текст, в DOM нет созданного `<img>` и не было alert.
  4. Проверить `Overflow clipped long mask` (`max-width: 240px`) — нет горизонтального скролла всей страницы.
- Expected result: Безопасное отображение без инъекций, искажённых символов и поломки раскладки.
- Evidence: Скриншот `TC-BND-001-chromium-boundaries.png` + DOM-проверки.

## RSP — Адаптивность

### [TC-RSP-001] Адаптивная вёрстка на `768×1024`, `375×812` и `320×568`
- Priority: P1
- Requirement: Отсутствие непреднамеренного горизонтального переполнения страницы и клиппинга полей
- Environment: Chromium, viewport `768×1024`, `375×812`, `320×568`
- Preconditions: Страница `/component-mask` открыта
- Steps:
  1. Для каждого viewport измерить `document.documentElement.scrollWidth <= window.innerWidth`.
  2. Проверить, что интерактивные поля доступны для клика и ввода.
- Expected result: Нет горизонтального скролла документа на `768px`, `375px` и `320px`.
- Evidence: Скриншоты `TC-RSP-001-chromium-375x812.png` (и замеры для `768`/`375`/`320`).

## A11Y — Доступность

### [TC-A11Y-001] Семантика, `aria-hidden`, фокус и `aria-describedby`
- Priority: P1
- Requirement: Скрытие декоративного оверлея от скринридеров, видимый фокус, `aria-label` и `aria-describedby`
- Environment: Chromium, 1440×900
- Preconditions: Секция `Accessibility (A11y)`
- Steps:
  1. Проверить `aria-hidden="true"` у всех `.d1-mask__character`.
  2. Проверить `aria-label="Accessible security code"`, `aria-describedby="demo-mask-a11y-hint"`, существование `#demo-mask-a11y-hint`, `inputmode="numeric"`.
  3. Проверить переход фокуса через `Tab` и `Shift+Tab`, а также отсутствие дубликатов `id`.
- Expected result: Все атрибуты A11Y валидны, нативный `<input>` доступен с клавиатуры.
- Evidence: Результат DOM-проверки атрибутов и фокуса.

## LOG — Консоль, сеть и рантайм

### [TC-LOG-001] Отсутствие ошибок консоли, предупреждений Vue и сломанных запросов
- Priority: P0
- Requirement: Чистый рантайм от загрузки до завершения всех сценариев
- Environment: Chromium, 1440×900
- Preconditions: Открытая консоль/сборщик логов с начала сессии
- Steps:
  1. Зафиксировать все `console.error`, `console.warn`, `pageerror` и неуспешные сетевые запросы (4xx/5xx) за всю сессию.
- Expected result: `0` ошибок рантайма, `0` предупреждений Vue, `0` ошибок сети (кроме ожидаемых dev-индикаций, если есть).
- Evidence: Полный лог консоли и сети в отчёте.
