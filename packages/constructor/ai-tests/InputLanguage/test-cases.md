# Спецификация визуального и функционального тестирования: `InputLanguage` (`D1InputLanguage`)

- **Целевой компонент**: `D1InputLanguage` (`@dxtmisha/d1`) на базе конструктора `InputLanguage` (`packages/constructor/src/constructors/InputLanguage`, наследует `InputCountry`)
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoInputLanguagePage.vue` (маршрут `/component-input-language`)
- **Язык отчёта**: Русский (сохраняя ID кейсов, технические идентификаторы, пути и исходные сообщения среды)

## Матрица покрытия контракта

| Область контракта | Покрытые кейсы |
|---|---|
| Базовый рендер, прямоугольные флаги языков в `D1Field`, `D1MenuLanguage` и чипах `D1SelectValue`, `selectValueAttrs`, `iconShow` и fallback-иконка `translate` | `TC-VIS-001`, `TC-VIS-002`, `TC-VIS-003`, `TC-VIS-004` |
| Варианты оформления (`appearance`, `size`, `palette`, `block`), состояния (`disabled`, `readonly`, `focus`, `loading`, `error`, `warning`, `skeleton`), локализация `language` и `RTL` | `TC-VIS-005`, `TC-VIS-006` |
| Поиск/фильтрация, `editValue` (ввод с клавиатуры), `arrow` (`carousel`/`stepper`), `multiple` + `max=3`, динамический `list` и `showPhoneCode` | `TC-INT-001`, `TC-INT-002`, `TC-INT-003`, `TC-INT-004`, `TC-INT-005` |
| Состояния `disabled`/`readonly`, `D1Form` (валидация `required`, отправка, сброс), слоты, `hideList`, события и `expose`-методы | `TC-INT-006`, `TC-INT-007`, `TC-INT-008`, `TC-INT-009`, `TC-INT-010` |
| Граничные значения (`''`, `undefined`, неизвестный код `zz`, узкий контейнер `220px`, `inDom`, `v-if` unmount/remount, XSS/RegExp-ввод в поиске) | `TC-BND-001`, `TC-BND-002`, `TC-BND-003` |
| Адаптивность (`1440×900`, `768×1024`, `375×812`) и позиционирование меню | `TC-RSP-001`, `TC-RSP-002`, `TC-RSP-003` |
| Доступность (WCAG 2.2 AA, клавиатурная навигация, ARIA-атрибуты, фокус и размеры целей) | `TC-A11Y-001`, `TC-A11Y-002` |
| Здоровье рантайма (консоль, необработанные ошибки, предупреждения Vue, сетевые запросы и ассеты) | `TC-LOG-001`, `TC-LOG-002` |

---

## VIS — Визуальный рендеринг и соответствие дизайн-системе

### [TC-VIS-001] Базовый рендер поля, прямоугольный флаг языка в `D1Field` и `iconArrowDown`

- Priority: P0
- Requirement: Выбранный язык (`vi` → `Vietnamese`) отображает прямоугольный флаг (`rect: true, rounded: 'sm'`) в ведущей иконке, а `iconArrowDown` справа сохраняет соотношение ~1:1 (`rect: false, rounded: 'full'`).
- Environment: Chromium, `1440×900`
- Preconditions: Открыта страница `/component-input-language`.
- Steps:
  1. Найти `Single Language` (`vi`).
  2. Измерить геометрию флага и правой стрелки.
  3. Снять скриншот.
- Expected result: Отображается флаг `VN` (для языка `vi`) с пропорциями ~5:3 и текст `Vietnamese`; правая стрелка не растянута.
- Evidence: Измерения DOM и скриншот.

### [TC-VIS-002] Стилизация выпадающего меню языков (`D1MenuLanguage`)

- Priority: P0
- Requirement: Меню использует `D1MenuLanguage` без `dense: true`, отображает прямоугольные флаги (`rect: true, size: 'xl'`), локализованные названия языков и строку поиска.
- Environment: Chromium, `1440×900`
- Preconditions: Открыта страница `/component-input-language`.
- Steps:
  1. Открыть меню `Default (Full List)` или `Single Language`.
  2. Проверить пропорции флагов, отступы пунктов, отображение нативных/локализованных названий и выделение выбранного языка.
  3. Снять скриншот открытого меню.
- Expected result: Меню рендерится чисто, флаги прямоугольные (`size: 'xl'`), текст не обрезается, выделение выбранного элемента заметно.
- Evidence: Скриншот открытого меню и измерения DOM.

### [TC-VIS-003] Стилизация чипов в `multiple` (`D1SelectValue`) и кастомизация через `selectValueAttrs`

- Priority: P0
- Requirement: Чипы в `Multiple Languages (max=3)` отображают флаги с `rect: true, rounded: 'sm', size: 'xs'` и квадратный/круглый крестик `iconCancel` (`close_small`); `Custom Chip Flags (selectValueAttrs)` применяет круглые флаги (`circle: true, size: 'x'`).
- Environment: Chromium, `1440×900`
- Preconditions: Открыта страница `/component-input-language`.
- Steps:
  1. Осмотреть `Multiple Languages (max=3)` (`en`, `vi`).
  2. Осмотреть `Custom Chip Flags (selectValueAttrs)` (`en`, `vi`, `ru`).
  3. Измерить размеры флагов и кнопок `iconCancel`.
- Expected result: В стандартных чипах флаги прямоугольные (~5:3) и имеют аккуратный отступ от краёв чипа, крестики ~1:1; в `Custom Chip Flags` флаги круглые.
- Evidence: Измерения DOM и скриншот.

### [TC-VIS-004] Переключение `iconShow` и резервная иконка (`icon="translate"`)

- Priority: P1
- Requirement: Согласно контракту `InputCountryPropsBasic` (`iconShow?: boolean`), `iconShow=false` скрывает флаг выбранного языка внутри поля (`D1Field` и чипах `D1SelectValue`), сохраняя флаги в выпадающем меню `MenuLanguage`; резервная иконка `translate` отображается при `iconShow=false` или когда значение не выбрано.
- Environment: Chromium, `1440×900`
- Preconditions: Секция `Flag Icon Visibility (icon-show) & Fallback Icon`.
- Steps:
  1. Проверить `Disabled Flag + Custom Icon` (иконка `translate`) и `Custom Icon Until Selected` (иконка `translate` при пустом значении).
  2. Переключить `iconShow: true` → `false`, проверить скрытие флагов в поле и чипах.
  3. Нажать `Select vi` для `Custom Icon Until Selected`, затем `Clear Fallback Field`.
- Expected result: Флаги корректно скрываются/показываются в поле и чипах; `translate` сменяется флагом `vi` при выборе и возвращается после очистки.
- Evidence: Скриншоты до/после.

### [TC-VIS-005] Варианты оформления (`appearance`, `size`, `palette`, `block`) и состояния (`disabled`, `readonly`, `focus`, `loading`, `error`, `warning`, `skeleton`)

- Priority: P1
- Requirement: Все варианты и состояния D1 корректно рендерятся для `D1InputLanguage`.
- Environment: Chromium, `1440×900`
- Steps: Осмотреть секции `Appearances, Sizes, Palettes & Layout` и `States, Validation & D1Form Integration`.
- Expected result: Все варианты визуально согласованы, флаги и текст выровнены, сообщения и `skeleton` отображаются без дефектов.
- Evidence: Скриншоты секций.

### [TC-VIS-006] Локализация названий языков (`language`) и `RTL` (`dir="rtl"`)

- Priority: P1
- Requirement: Смена `language` (`en`, `ru`, `vi`, `fr`, `de`, `ja`, `ar`) обновляет отображаемые названия языков в поле, чипах и меню; блок `اللغة (RTL)` корректно отображается справа налево.
- Environment: Chromium, `1440×900`
- Steps:
  1. Переключить кнопки `ru`, `vi`, `ja`, `ar`, `en` и проверить `Localized Single` / `Localized Multiple`.
  2. Проверить `اللغة (RTL)` с `dir="rtl"` и открыть его меню.
- Expected result: Названия локализуются (`вьетнамский`, `Tiếng Việt`, `ベトナム語`, `الفيتنامية`), в RTL нет наложений.
- Evidence: Скриншоты и DOM-значения текстов.

---

## INT — Функциональное поведение и цепочки пользовательских состояний

### [TC-INT-001] Поиск, фильтрация (`showSearch` + `filterMode`), выбор, очистка и повторный выбор

- Priority: P0
- Requirement: Реальный поиск языка с клавиатуры фильтрует меню, выбор устанавливает язык и флаг, очистка сбрасывает значение, повторный поиск и выбор работают корректно.
- Environment: Chromium, `1440×900`
- Steps:
  1. Открыть `Search & Filter (min 2)`, ввести `Viet` → выбрать `Vietnamese`.
  2. Очистить поле кнопкой отмены → убедиться, что поле пустое и флаг исчез.
  3. Снова открыть меню, ввести `French` → выбрать `French`.
- Expected result: Все шаги цепочки выполняются чисто без рассинхронизации UI и модели.
- Evidence: Скриншот и состояние DOM.

### [TC-INT-002] Редактируемый режим (`editValue`) — реальный ввод с клавиатуры и замена значения

- Priority: P0
- Requirement: Поле `Editable Value (editValue)` поддерживает ввод с клавиатуры, фильтрацию и выбор с синхронизацией `editableLanguage`.
- Environment: Chromium, `1440×900`
- Steps:
  1. Сфокусировать `Editable Value (editValue)` (`en`), стереть текст и ввести `Rus`.
  2. Выбрать `Russian` → проверить `editableLanguage = "ru"` и флаг РФ.
  3. Стереть и ввести `Jap`, выбрать `Japanese` → `editableLanguage = "ja"`.
- Expected result: Модель, текст и флаг синхронизированы после каждого шага.
- Evidence: Вывод `DemoValue` (`editableLanguage`).

### [TC-INT-003] Режимы стрелок `arrow="carousel"` и `arrow="stepper"`

- Priority: P1
- Requirement: Кнопки вперёд/назад в `arrow="carousel"` и `arrow="stepper"` переключают языки через `Menu.previous()` / `Menu.next()` (наследуемое поведение `Select`/`Menu`).
- Environment: Chromium, `1440×900`
- Steps: Нажимать стрелки previous/next в `Arrow Carousel` и `Arrow Stepper`, проверяя `carouselLanguage` и `stepperLanguage`.
- Expected result: Значения и флаги синхронно переключаются при каждом нажатии.
- Evidence: Вывод `DemoValue`.

### [TC-INT-004] Множественный выбор (`multiple`), лимит `max=3`, удаление чипа и добавление нового

- Priority: P0
- Requirement: Можно выбрать до 3 языков, 4-й блокируется, удаление чипа по `iconCancel` сохраняет остальные и открывает слот для выбора нового языка.
- Environment: Chromium, `1440×900`
- Steps:
  1. В `Multiple Languages (max=3)` (`["en", "vi"]`) открыть меню и выбрать `Russian` (`ru`) → 3 чипа.
  2. Попытаться выбрать `French` (`fr`) → убедиться, что лимит `max=3` не превышен.
  3. Удалить чип `Vietnamese` кнопкой `iconCancel` → остаются `en`, `ru`.
  4. Открыть меню и выбрать `French` (`fr`) → `["en", "ru", "fr"]`.
- Expected result: Чипы, флаги и `multipleLanguages` полностью синхронизированы.
- Evidence: Вывод `DemoValue` и скриншот.

### [TC-INT-005] Динамическая фильтрация `list` и опциональный `showPhoneCode`

- Priority: P1
- Requirement: Изменение пропа `list` обновляет пункты меню; `showPhoneCode` корректно отображает коды в `With show-phone-code`.
- Environment: Chromium, `1440×900`
- Steps:
  1. Переключить `Asian (4)` → открыть `Dynamic Filtered List` и проверить 4 пункта (`vi`, `ja`, `ko`, `zh`).
  2. Переключить `All Languages ([])` → проверить восстановление полного списка.
  3. Открыть `With show-phone-code` и выбрать другой язык.
- Expected result: Список динамически перестраивается, `filteredLanguage` и `phoneCodeLanguage` обновляются.
- Evidence: Вывод `DemoValue` и наблюдения DOM.

### [TC-INT-006] Блокировка при `disabled` и `readonly` (динамическое переключение)

- Priority: P1
- Requirement: При `disabled` и `readonly` меню не открывается; после снятия флагов выбор языка снова работает.
- Environment: Chromium, `1440×900`
- Steps: Проверить блокировку при `Disable Dynamic` и `Set Readonly`, затем снять ограничения и выбрать `French` (`fr`).
- Expected result: Ограничения работают и корректно снимаются.
- Evidence: Наблюдения DOM.

### [TC-INT-007] Валидация и отправка `D1Form` (`required` -> ошибка -> выбор -> отправка -> `reset`)

- Priority: P0
- Requirement: Пустое обязательное поле `Primary Language (Required)` блокирует отправку формы; после выбора языка форма отправляется, а `Reset D1Form` сбрасывает значения.
- Environment: Chromium, `1440×900`
- Steps:
  1. Нажать `Submit D1Form` → проверить `Form invalid (blocked)` и сообщение ошибки валидации.
  2. Выбрать `Vietnamese` (`vi`) в `Primary Language (Required)` и снова нажать `Submit D1Form`.
  3. Проверить `formStatus` содержит `"primaryLanguage":"vi"` и `"spokenLanguages":["en"]`.
  4. Нажать `Reset D1Form` → проверить сброс.
- Expected result: Валидация, отправка и сброс формы работают корректно.
- Evidence: Вывод `formStatus` и скриншот.

### [TC-INT-008] Слоты (`#label`, `#prefix`, `#suffix`, `#caption`, `#leading`, `#trailing`, `#title`, `#contextTop`, `#contextBottom`, `#footer`) и `hideList`

- Priority: P2
- Requirement: Все слоты поля и меню рендерятся на своих местах; `hideList=true` скрывает список и показывает `#contextTop`.
- Environment: Chromium, `1440×900`
- Steps: Проверить слоты в поле и в открытом меню, а также `Hidden List With Context Slot`.
- Expected result: Слоты отображаются корректно без визуальных конфликтов.
- Evidence: Скриншот.

### [TC-INT-009] Отслеживание событий (`focus`, `input`, `change`, `update:modelValue`, `blur`)

- Priority: P1
- Requirement: Выбор языка в `Event Tracker` порождает события с корректным значением кода языка.
- Environment: Chromium, `1440×900`
- Steps: Выбрать `Russian` (`ru`) в `Event Tracker`, снять фокус, проверить `eventCount`, `eventName`, `eventPayload`.
- Expected result: События зафиксированы с payload, содержащим `"ru"`.
- Evidence: Вывод `DemoValue`.

### [TC-INT-010] Программное управление через `expose` (`toOpen`, `toClose`, `toggle`, `setValue`, `clear`, `previous`, `next`)

- Priority: P1
- Requirement: Методы `expose` управляют меню и значением и возвращают корректные данные.
- Environment: Chromium, `1440×900`
- Steps: Последовательно нажать `toOpen()`, `toClose()`, `setValue('en')`, `next()`, `previous()`, `clear()` и проверить `exposeOutput`.
- Expected result: `exposeOutput` и UI точно отражают каждое действие.
- Evidence: Вывод `exposeOutput`.

---

## BND — Граничные значения, устойчивость и безопасность ввода

### [TC-BND-001] Пустые значения (`''`, `undefined`) и неизвестный код языка (`zz`)

- Priority: P1
- Requirement: Пустое значение, `undefined` и неизвестный код `zz` не ломают рендер и позволяют переключиться на валидный язык.
- Environment: Chromium, `1440×900`
- Steps: Проверить `Empty String ''`, `Undefined Value`, `Unknown Code (zz)`, затем выбрать `en` в `Unknown Code (zz)`.
- Expected result: Ошибок нет, переключение на валидный код работает.
- Evidence: Наблюдения DOM и консоли.

### [TC-BND-002] Узкий контейнер (`220px`), `inDom` меню и `v-if` unmount/remount

- Priority: P1
- Requirement: В ширине `220px` нет переполнения, `inDom: true` работает, размонтирование и повторное монтирование через `v-if` проходит чисто.
- Environment: Chromium, `1440×900`
- Steps: Проверить ширину `Narrow Container (220px)`, открыть `In-DOM Menu`, переключить `Unmount (v-if)` / `Mount (v-if)` и выбрать язык.
- Expected result: Без ошибок и визуальных поломок.
- Evidence: Измерения и лог консоли.

### [TC-BND-003] Устойчивость поиска к спецсимволам RegExp и HTML/XSS-вводу

- Priority: P1
- Requirement: Ввод `<img src=x onerror=alert(1)>` и `[a-z](.*)+` в поиск не вызывает XSS и ошибок RegExp.
- Environment: Chromium, `1440×900`
- Steps: Ввести обе строки в поиск меню `Search & Filter (min 2)`, затем очистить поиск.
- Expected result: Нет ошибок консоли, нет исполнения скрипта, список восстанавливается.
- Evidence: Лог консоли и DOM.

---

## RSP — Адаптивная вёрстка и поведение на разных экранах

### [TC-RSP-001] Десктоп (`1440×900`) — базовая геометрия и отсутствие горизонтального скролла

- Priority: P1
- Environment: Chromium, `1440×900`
- Steps: Проверить `documentElement.scrollWidth <= window.innerWidth` и рендер страницы.
- Expected result: Нет горизонтального скролла.
- Evidence: Измерения и скриншот.

### [TC-RSP-002] Планшет (`768×1024`) — перенос карточек и позиционирование меню

- Priority: P1
- Environment: Chromium, `768×1024`
- Steps: Изменить viewport до `768×1024`, открыть меню `Single Language` и проверить, что оно в пределах вьюпорта.
- Expected result: Меню не обрезается и доступно.
- Evidence: Измерения и скриншот.

### [TC-RSP-003] Мобильный (`375×812`) — перенос чипов и выбор из меню

- Priority: P1
- Environment: Chromium, `375×812`
- Steps: Изменить viewport до `375×812`, проверить `Multiple Languages (max=3)` и `Block Width`, открыть меню и выбрать язык.
- Expected result: Корректный перенос чипов, меню умещается в `375px`, выбор работает.
- Evidence: Измерения и скриншот.

---

## A11Y — Доступность и клавиатурное взаимодействие

### [TC-A11Y-001] Клавиатурная навигация (`Tab`, `Enter`, `ArrowDown`/`ArrowUp`, `Escape`) и возврат фокуса

- Priority: P0
- Environment: Chromium, `1440×900`, клавиатура
- Steps: Открыть `Single Language` с клавиатуры, переместиться стрелками, выбрать `Enter`, затем снова открыть и закрыть `Escape`.
- Expected result: Полная работа с клавиатуры, фокус возвращается на поле после `Escape`.
- Evidence: Наблюдения `document.activeElement`.

### [TC-A11Y-002] Семантика, ARIA-атрибуты и размеры интерактивных целей (WCAG 2.2 AA)

- Priority: P1
- Environment: Chromium, `1440×900`
- Steps: Проверить `label`/`aria-label`, `aria-expanded`, `aria-disabled`, `aria-invalid`, видимый фокус и размеры целей.
- Expected result: Атрибуты и размеры соответствуют контракту и WCAG 2.2 AA.
- Evidence: Измерения и атрибуты DOM.

---

## LOG — Рантайм, консоль, сеть и стабильность

### [TC-LOG-001] Отсутствие ошибок консоли, Vue-предупреждений и `pageerror`

- Priority: P0
- Environment: Chromium
- Steps: Проанализировать логи консоли и ошибки страницы после прохождения всех сценариев.
- Expected result: `0` ошибок консоли, `0` `pageerror`, `0` предупреждений Vue.
- Evidence: Сводка логов.

### [TC-LOG-002] Отсутствие неуспешных сетевых запросов и ассетов

- Priority: P0
- Environment: Chromium
- Steps: Проверить все HTTP-запросы страницы и ассетов (флаги, шрифты, иконки).
- Expected result: `0` неуспешных запросов.
- Evidence: Сводка сетевых логов.
