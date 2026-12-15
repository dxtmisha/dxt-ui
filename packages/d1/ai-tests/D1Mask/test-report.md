# Отчёт о визуальном и функциональном тестировании: `D1Mask`

## 1. Сводка тестирования

- **Компонент:** `D1Mask` (`@dxtmisha/d1`)
- **Исходный код:** [`D1Mask`](../../src/components/Ui/Mask) ([`Mask`](../../../constructor/src/constructors/Mask), [`DemoMaskPage.vue`](../../../demo/src/pages/components/DemoMaskPage.vue))
- **Демо / Целевой URL:** `http://localhost:3000/component-mask`
- **Материалы:** `None`
- **Дата тестирования (UTC):** `2026-12-15T12:33:38Z`
- **Окружение:** `Headless Chrome (CDP, Desktop 1920x1080 / 1440x900 / 1024x768, Tablet 768x1024, Mobile 375x812 / 320x568), Firefox Headless (Gecko), Mobile Safari (iPhone 18 Pro Simulator)`
- **Покрытие тест-кейсов:** 19 / 19 (`100%`)
- **Итог:** **19 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — `D1Mask` успешно проходит полный набор проверок: SSR (`200`), рендеринг, резиновые маски (`rubber`, `transitionChar`, `maxLength`, `defaultValue`), мульти-шаблоны и динамическая смена `mask`, `special` / `groupSave` / `match` (`RegExp` и `string`), все числовые и валютные режимы (`number`, `number-format`, `currency`, `fraction`, `currencyHide`, `language`), все 13 типов дат/времени с високосной валидацией, `pattern` (строка/объект/функция) и `check`, `fullOnly`, `disabled`/`readonly`, `<form>`, `expose`, `v-if` (`61 -> 60 -> 61`), `paste`, граничные случаи и адаптивность (`320px`–`1440px`) при `0` ошибках в консоли и `0` предупреждениях Vue.

---

## 2. Базовая матрица

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг стандартной и мульти-шаблонной масок | ✅ | Пустая маска (`14` элементов `--placeholder`, `--value: false`) и заполненная маска (`+7 (900) 123-45-67`, `10` `--special`, `8` `--standard`, `--value: true`) рендерятся с совпадающей геометрией без наложений. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Видимость (`visible`, `visiblePartly`), выравнивание (`align`) и направление (`dir` `ltr`/`rtl`) | ✅ | `visible=true` (`opacity: 1`), `visible=false` (`charOpacity: 0`, `placeholderOpacity: 0`), `visiblePartly=true` (`charOpacity: 1`, `placeholderOpacity: 0`); `align` (`left`/`center`/`right`) и `dir` (`ltr` -> `left`, `rtl` -> `right` + `.d1-mask--end`) применяются корректно. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Спецсимволы, типы дат/времени и числовые/валютные маски | ✅ | Кастомный `view="0"` (`00.00.0000`), все `13` типов дат/времени и числовые/валютные маски отображаются корректно; `USD` (`usdHasEnd: true`) и `number-format` (`numFormatHasEnd: true`) имеют `.d1-mask--end`, при `currencyHide=true` модификатор `--end` снят (`usdHideHasEnd: false`). | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Ввод с клавиатуры, кнопки управления значением и `Backspace` | ✅ | Ввод `900123` даёт `+7 (900) 123-`, `Backspace` даёт `+7 (900) 12`; кнопки `Set Sample Phone` (`+7 (911) 222-33-44`) и `Clear Phone` (`+7 (`) синхронно обновляют маску и `DemoValue`. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Валидация (`pattern` строка и функция, `check`) и режим `fullOnly` | ✅ | Невалидное значение `123` при `pattern="[6-9]{3}"` даёт `3` элемента `.d1-mask__character__item--error`, валидный `dynamicPattern` — `0` ошибок; `fullOnly=true` при вводе `12` оставляет `Value:` пустым, а при `1234` выводит `Value: 1234`. | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Блокированные состояния (`disabled` и `readonly`) | ✅ | Поле `disabled` не принимает фокус и ввод (`disabledFocused: false`, `123-456`); поле `readonly` сохраняет значение `654-321` без изменений после ввода `999` и `Backspace` (`readonlyBefore: "654-321"`, `readonlyAfter: "654-321"`). | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Интеграция с `<form>` (`required`, `submit`, `reset`, `FormData`) | ✅ | Пустая форма возвращает `checkValidity() === false`; после ввода `123456` (`formErrorCount: 0`) и `Submit Form` получены `formValue: 123-456`, `formStatus: Submitted (valid)`, `formData: {"account-code":"123-456"}`; после `Reset Form` — `formValue:` пусто, `formStatus: Reset`, `formData: None`. | ![TC-INT-004](./screenshots/TC-INT-004.png) |
| `TC-INT-005` | Программный `expose` API и жизненный цикл `v-if` | ✅ | `Read Values` (`123-`), `Set 987654` (`987-654`, `true`), `Set Empty` (`""`, `true`), `Clear` (`000-`, `true`); `v-if` чисто размонтирует и возвращает компонент (`61 -> 60 -> 61`) без ошибок. | ![TC-INT-005](./screenshots/TC-INT-005.png) |
| `TC-INT-006` | Резиновые маски (`rubber`), `transitionChar`, `maxLength`, `defaultValue` и сжатие по `Backspace` | ✅ | Ввод `123` расширяет группу `*` (`value: "123-"`, скрытый `input[name="rubber-field"]`: `"123-00"`, `rubberValue: 123-00`); ввод `.45` (`transitionChar`) переводит в `#` (`"123-45"`); `Backspace` до пустоты сжимает маску (`""`, `charText: "_-__"`, `--value: false`); ввод `1234567` при `maxLength: 5` автоматически переходит в `#` (`"12345-67"`). | ![TC-INT-006](./screenshots/TC-INT-006.png) |
| `TC-INT-007` | Мульти-маски (`mask: string[]`) и динамическая смена шаблона `mask` | ✅ | Мульти-маска `['***-***', '****-****']` переключается `123-456` -> `1234-5678` при вводе `78` и откатывается обратно к `123-456` по `Backspace`; реактивная смена `mask` переформатирует значение `123-456` -> `12-34-56` -> `123-456`. | — |
| `TC-INT-008` | Специальные группы (`special`), `groupSave` (`true` vs `false`) и фильтрация `match` (`RegExp` / `string`) | ✅ | В `n-n-a-a` ввод `a9x8!bC` даёт `9-8-b-C`; при `groupSave=true` `Backspace` после `2` сохраняет границы (`1_3-456`), при `groupSave=false` сдвигает вторую группу (`134-56`, `charText: "134-56_"`); `match` `RegExp` (`/[A-F0-9]/`) даёт `9F1-`, `match` `string` (`"[A-Za-z]"`) даёт `aBc-`. | ![TC-INT-008](./screenshots/TC-INT-008.png) |
| `TC-INT-009` | Числовые и валютные маски (`number`, `number-format`, `currency`, `fraction`, `currencyHide`, `language`) | ✅ | `type="number" :fraction="2"` форматирует `42.5`; `number-format :fraction="true"` даёт `12,345.678` (`en-US`) <-> `12 345,678` (`ru-RU`) с `numberValue: 12345.678`; валюта переключается `€123,456.70` <-> `$123,456.70` (`hasEnd: true`), при `currencyHide=true` скрывает знак (`123,456.7`, `hasEnd: false`). | ![TC-INT-009](./screenshots/TC-INT-009.png) |
| `TC-INT-010` | Маски даты и времени (13 типов, календарная валидация, високосные годы и смена `language`) | ✅ | Невалидные `02/30/2023` и `02/29/2023` дают `2` ошибки `--error` и пустой `dateValue`; високосная `02/29/2024` валидна (`0` ошибок, `dateValue: 2024-02-29`), при `ru-RU` переформатируется в `29.02.2024` (`0` ошибок); `hour-minute` отклоняет `25:99` (`2` `--error`) и принимает `14:35` (`0` ошибок); `year-month` принимает `12/2026` (`0` ошибок). | ![TC-INT-010](./screenshots/TC-INT-010.png) |
| `TC-INT-011` | Объектный `pattern`, функциональный `check`, вставка `paste` и ввод при `align="right"` | ✅ | Объектный `pattern` (`min: '10', max: '50'`): `99` -> `2` `--error`, `35` -> `0`; функциональный `check`: `9999` -> `4` `--error` (`Invalid`), `1234` -> `0` (`Valid`); `paste` `'ab12-34cd56'` очищает до `1234-56` (`event: paste`); ввод в `align="right"` даёт `1234`. | — |

### 2.3 Граничные случаи и крайние сценарии (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Числовой `0`, пустые значения, Unicode и XSS | ✅ | `value=0` отображает `"0"` с классом `--value`; пустые/`"   "`/`undefined` значения, вьетнамские диакритики, кириллица и 4-байтовые эмодзи (`"Học tiếng Việt / Привет 🚀🔥✨"`, `unicodeHasRocket: true`, `unicodeHasFire: true`, `unicodeHasSparkles: true`, `unicodeHasReplacementChar: false`) рендерятся без `\uFFFD`; XSS-строка `"<img src=x onerror=alert(1)>"` экранирована как текст (`badImgs: 0`, `dialogs: []`). | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Обрезка визуального оверлея (`240px`) и синхронизация прокрутки (`MaskScroll`) | ✅ | В контейнере `.demo-mask-page__narrow` (`240px`) ширина `.d1-mask__character` составляет `220px` (`overflow: hidden`, `white-space: nowrap`, `max-width: 100%`), переполнения за границы контейнера нет, `scrollSynced: true`. | ![TC-BND-002](./screenshots/TC-BND-002.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптация `D1Mask` на десктопе, планшете и мобильных устройствах | ✅ | На всех 4 разрешениях `overflowX: false` и `misaligned: 0` среди всех `61` масок: `1440×900` (`scrollWidth: 1440`), `768×1024` (`scrollWidth: 768`), `375×812` (`scrollWidth: 375`), `320×568` (`scrollWidth: 320`). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Семантика, ARIA-атрибуты и навигация с клавиатуры | ✅ | `.d1-mask__character` имеет `aria-hidden="true"` и `pointer-events: none`; на `<input>` проброшены `aria-label="Accessible security code"`, `aria-describedby="demo-mask-a11y-hint"`, `inputmode="numeric"`, фокус работает (`isFocused: true`). | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Все 11 событий маски и отсутствие ошибок в консоли | ✅ | SSR возвращает `200`; ввод, `paste`, `blur` и `reset` генерируют события с корректным payload (`inputLite`, `paste`, `blur`, `reset`); `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Закрытые дефекты конструктора `Mask` (выявлены и устранены в ходе тестирования):**
   - `MaskValueBasic.chars`, `MaskValueBasic.getSelectionOffset`, `MaskView`, `MaskValue`, `MaskItem`, `MaskData`, `MaskEvent`, `MaskDate`, `MaskFormat`: переведены на посимвольную обработку кодовых точек Unicode (`Array.from`) и пересчёт смещений UTF-16 для `selectionStart`/`selectionEnd` — 4-байтовые эмодзи (`🚀`, `🔥`) больше не разбиваются на суррогатные пары (`\uFFFD`) при рендеринге, вводе, вставке и удалении по `Backspace` (`TC-BND-001.png`).
   - `MaskEvent.isBlocked()`: добавлена защита `disabled`/`readOnly` для всех мутирующих обработчиков (`TC-INT-003`).
   - `MaskControl.reset()` и `MaskValue.valueFinal`: устранена рекурсивная перезапись контролируемой резиновой маски с `defaultValue` при каждом нажатии клавиши и возврат `'00'` вместо `''` для пустой маски (`TC-INT-006`).
   - `MaskEvent.checkAutofill()`: сравнение `target.value !== this.control().basic.value` предотвратило ложное срабатывание автозаполнения на отформатированном плейсхолдере при фокусе на `number-format` с `fraction: true` (`TC-INT-009`).
   - В `DemoMaskPage.vue` шаблон валидации `Form Integration & Validation` исправлен на `pattern="[0-9]{6}"` (`formErrorCount: 0` на `TC-INT-004.png`).
2. **Перспективное улучшение (кластеры графем):** Текущая реализация на базе `Array.from()` корректно обрабатывает все одиночные кодовые точки Unicode (включая 4-байтовые эмодзи `🚀`, `🔥`), а при необходимости поддержки составных ZWJ-эмодзи (`👨‍👩‍👧`) или флагов (`🇻🇳`) в рамках одного слота маски можно рассмотреть сегментацию через `Intl.Segmenter(..., { granularity: 'grapheme' })`.
3. **Адаптивность, SSR и чистота консоли:** На всех разрешениях (`320px`–`1440px`) `overflowX: false`, все `61` масок выровнены без расхождений (`misaligned: 0`), SSR отвечает `200`, Storybook-тесты (`D1Mask.stories.ts`) проходят `13 / 13`, а `consoleErrors`, `vueWarnings`, `pageErrors`, `networkErrors` и `dialogs` пусты (`0`).
