# Спецификация визуального и функционального тестирования: `InputCountry` (`D1InputCountry`)

- **Целевой компонент**: `D1InputCountry` (`@dxtmisha/d1`) на базе конструктора `InputCountry` (`packages/constructor/src/constructors/InputCountry`)
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoInputCountryPage.vue` (маршрут `/component-input-country`)
- **Язык отчёта**: Русский (сохраняя ID кейсов, технические идентификаторы, пути и исходные сообщения среды)

## Матрица покрытия контракта

| Область контракта | Покрытые кейсы |
|---|---|
| Базовый рендер, флаги в `D1Field`, `D1MenuCountry`, `D1SelectValue`, пропорции `rect: true` / `rounded: 'sm'` и иконки `iconArrowDown` / `iconCancel` | `TC-VIS-001`, `TC-VIS-002`, `TC-VIS-003`, `TC-VIS-004` |
| Варианты оформления (`appearance`, `size`, `palette`, `block`), состояния (`disabled`, `readonly`, `focus`, `loading`, `error`, `warning`, `skeleton`) и RTL | `TC-VIS-005`, `TC-VIS-006` |
| Реальный выбор, поиск/фильтрация в меню, `editValue` (ввод с клавиатуры, замена, очистка и повторный ввод), `arrow` (`carousel`/`stepper`) | `TC-INT-001`, `TC-INT-002`, `TC-INT-003` |
| Режим `multiple`, лимит `max=3`, удаление чипов, реактивный `v-model`, `list`, `showPhoneCode` (включая мультикодовую группу `DO`), `iconShow`, `language` | `TC-INT-004`, `TC-INT-005`, `TC-INT-006`, `TC-INT-007` |
| Интеграция с `D1Form` (валидация `required`, отправка, сброс), слоты, `hideList`, события и `expose`-методы | `TC-INT-008`, `TC-INT-009`, `TC-INT-010` |
| Граничные значения (`''`, `undefined`, неизвестный код `ZZ`, узкий контейнер `220px`, `inDom`, `v-if` unmount/remount, XSS/спецввод в поиске) | `TC-BND-001`, `TC-BND-002`, `TC-BND-003` |
| Адаптивность (`1440×900`, `768×1024`, `375×812`, `320×568`) и позиционирование меню у краёв вьюпорта | `TC-RSP-001`, `TC-RSP-002`, `TC-RSP-003` |
| Доступность (WCAG 2.2 AA, клавиатурная навигация `Tab`/`Enter`/`ArrowDown`/`Escape`, ARIA-атрибуты, фокус и контраст) | `TC-A11Y-001`, `TC-A11Y-002` |
| Здоровье рантайма (консоль, необработанные ошибки, предупреждения Vue, сетевые/ассетные ошибки, стабильность переходов) | `TC-LOG-001`, `TC-LOG-002` |

---

## VIS — Визуальный рендеринг и соответствие дизайн-системе

### [TC-VIS-001] Базовый рендер поля, прямоугольный флаг в `D1Field` и круглая/неискажённая стрелка `iconArrowDown`

- Priority: P0
- Requirement: По умолчанию `iconShow=true`, выбранная страна отображает прямоугольный флаг (`rect: true`, `rounded: 'sm'`) в ведущей иконке, а правая стрелка `iconArrowDown` сохраняет `rect: false, rounded: 'full'` и не растягивается.
- Environment: Chromium, `1440×900`
- Preconditions: Открыта страница `/component-input-country`.
- Steps:
  1. Найти поле `Single Country` с выбранным значением `VN`.
  2. Проверить геометрию (`width`, `height`, `aspect-ratio`, `border-radius`) ведущей иконки флага и иконки стрелки справа.
  3. Снять скриншот секции.
- Expected result: Отображается флаг Вьетнама с соотношением сторон ~5:3 (`rect: true`, скругление `sm`), текст `Vietnam`, а иконка стрелки справа имеет соотношение ~1:1 (`rect: false`). Нет обрезания или смещения базовой линии.
- Evidence: Измеренные размеры DOM и скриншот.

### [TC-VIS-002] Стилизация выпадающего меню стран (`D1MenuCountry`) аналогично `InputPhone`

- Priority: P0
- Requirement: Пункты меню используют `D1MenuCountry` без `dense: true`, с прямоугольными флагами `rect: true, size: 'xl'`, аккуратными отступами и полем поиска.
- Environment: Chromium, `1440×900`
- Preconditions: Открыта страница `/component-input-country`.
- Steps:
  1. Кликнуть на поле `Default (Full List)` или `Single Country`, открыв выпадающее меню.
  2. Оценить визуально высоту строк, размер и пропорции флагов, читаемость локализованных названий и расположение строки поиска.
  3. Снять скриншот открытого меню.
- Expected result: Меню открывается без клиппинга, флаги имеют прямоугольную форму (`size: 'xl'`, `rect: true`), строки имеют стандартный вертикальный ритм `D1MenuCountry`, активный элемент визуально выделен.
- Evidence: Скриншот открытого меню и измерения DOM элементов меню.

### [TC-VIS-003] Стилизация чипов в режиме `multiple` (`D1SelectValue`) и кастомизация через `selectValueAttrs`

- Priority: P0
- Requirement: В режиме `multiple` флаги внутри чипов имеют `rect: true, rounded: 'sm', size: 'xs'` с корректными внутренними отступами (не упираются в рамку чипа), кнопка удаления `iconCancel` (`close_small`) сохраняет квадратную/круглую форму; `selectValueAttrs` переопределяет стиль флагов чипов (например, `circle: true, size: 'x'`).
- Environment: Chromium, `1440×900`
- Preconditions: Открыта страница `/component-input-country`.
- Steps:
  1. Осмотреть `Multiple Countries (max=3)` с чипами `Vietnam`, `United States`.
  2. Осмотреть `Custom Chip Flags (selectValueAttrs)` с круглыми флагами `circle: true`.
  3. Измерить геометрию флагов и кнопок `iconCancel` в чипах.
- Expected result: Флаги в стандартных чипах прямоугольные (`size: 'xs'`, ~5:3), визуально отцентрированы и не сливаются с границей чипа; иконки крестиков не растянуты (`~1:1`). В `Custom Chip Flags` флаги круглые (`circle: true`).
- Evidence: Измерения DOM и скриншот.

### [TC-VIS-004] Переключение `iconShow` и резервная иконка (`icon="public"`)

- Priority: P1
- Requirement: Согласно контракту `InputCountryPropsBasic` (`iconShow?: boolean`), `iconShow=false` скрывает флаг выбранного элемента внутри поля (`D1Field` и чипах `D1SelectValue`), при этом пункты выпадающего меню `MenuCountry` сохраняют флаги; если задан кастомный `icon` при `iconShow=false` или пустом значении, отображается резервная иконка.
- Environment: Chromium, `1440×900`
- Preconditions: Секция `Flag Icon Visibility (icon-show) & Fallback Icon` видима.
- Steps:
  1. Проверить начальное состояние (`iconShow: true`): флаги видны в `Toggleable Single Flag` и `Toggleable Chip Flags`, в `Disabled Flag + Custom Icon` отображается глобус `public`, в `Custom Icon Until Selected` при пустом значении отображается `public`.
  2. Нажать кнопку `iconShow: true` → переключить в `false`.
  3. Убедиться, что флаги скрыты в поле (`Toggleable Single Flag`) и чипах (`Toggleable Chip Flags`).
  4. Нажать `Select VN` для `Custom Icon Until Selected`, затем `Clear Fallback Field`.
- Expected result: При `iconShow=false` флаги исчезают внутри поля и чипов без артефактов вёрстки; при выборе страны в `Custom Icon Until Selected` глобус заменяется флагом `VN`, а после очистки возвращается `public`.
- Evidence: Скриншоты до/после переключения.

### [TC-VIS-005] Варианты оформления (`appearance`, `size`, `palette`, `block`) и состояния (`disabled`, `readonly`, `focus`, `loading`, `error`, `warning`, `skeleton`)

- Priority: P1
- Requirement: Все варианты и состояния дизайн-системы D1 корректно рендерятся без наложений, обрезания и сломанных токенов.
- Environment: Chromium, `1440×900`
- Preconditions: Страница `/component-input-country` загружена.
- Steps:
  1. Прокрутить к секциям `Appearances, Sizes, Palettes & Layout` и `States, Validation & D1Form Integration`.
  2. Проверить все 6 вариантов `appearance`, 4 размера `size`, 4 палитры `palette`, `block`, а также `disabled`, `readonly`, `focus`, `loading`, `validation-message`, `warning-message`, `D1Skeleton`.
- Expected result: Все варианты визуально различимы, пропорции флагов сохранены во всех размерах (`sm`, `md`, `lg`, `display`), ошибки/предупреждения читаемы, `skeleton` отображает заглушку без наложения текста.
- Evidence: Скриншоты секций.

### [TC-VIS-006] Локализация (`language`) и направление `RTL` (`dir="rtl"`)

- Priority: P1
- Requirement: Динамическая смена пропа `language` (`en`, `ru`, `vi`, `fr`, `de`, `ja`, `ar`) обновляет названия стран в поле, чипах и меню; в `dir="rtl"` элементы зеркалятся без наложения флага на текст и стрелку.
- Environment: Chromium, `1440×900`
- Preconditions: Секция `Localization (language) & RTL` видима.
- Steps:
  1. Последовательно переключить кнопки `ru`, `vi`, `ja`, `ar`, `en`.
  2. Проверить названия в `Localized Single`, чипах `Localized Multiple` и в открытом меню.
  3. Проверить блок `الدولة (RTL)` с `dir="rtl"` и открыть его меню.
- Expected result: Названия мгновенно локализуются (`Вьетнам`, `Việt Nam`, `ベトナム`, `فيتنام`), флаги остаются корректными, в RTL флаг находится у стартового (правого) края, а стрелка — у конечного (левого) без перекрытий.
- Evidence: Скриншоты и DOM-значения текстов.

---

## INT — Функциональное поведение и цепочки пользовательских состояний

### [TC-INT-001] Поиск, фильтрация (`showSearch` + `filterMode`), выбор, очистка и повторный выбор

- Priority: P0
- Requirement: Пользователь может открыть список, ввести поисковый запрос с клавиатуры, увидеть отфильтрованные результаты с подсветкой, выбрать страну, очистить значение и сразу выбрать другую страну.
- Environment: Chromium, `1440×900`
- Preconditions: Поле `Search & Filter (min 2)` пустое.
- Steps:
  1. Кликнуть на `Search & Filter (min 2)`, открыть меню.
  2. Ввести с клавиатуры `Viet` в поле поиска меню.
  3. Убедиться, что список отфильтрован до релевантных пунктов (включая `Vietnam`) и совпадение подсвечено.
  4. Кликнуть на `Vietnam` → убедиться, что меню закрылось, в поле отображаются флаг Вьетнама и текст `Vietnam`.
  5. Нажать кнопку очистки (`cancel`) → убедиться, что значение очищено и флаг исчез.
  6. Снова открыть меню, ввести `Japan`, выбрать `Japan`.
- Expected result: Полная цепочка `open -> search -> select -> clear -> reopen -> search -> select` работает без рассинхронизации UI и модели.
- Evidence: Наблюдаемое состояние DOM и скриншот отфильтрованного меню.

### [TC-INT-002] Редактируемый режим (`editValue`) — реальный ввод с клавиатуры, редактирование, очистка и повторный ввод

- Priority: P0
- Requirement: В режиме `editValue` поле `<input>` принимает реальный ввод текста, синхронизирует `editableCountry`, фильтрует список и позволяет заменить или очистить значение.
- Environment: Chromium, `1440×900`
- Preconditions: Поле `Editable Value (editValue)` имеет значение `US` (`United States`).
- Steps:
  1. Сфокусировать `<input>` поля `Editable Value (editValue)`.
  2. Выделить/стереть текст клавишей `Backspace` и ввести с клавиатуры `Fra`.
  3. Проверить фильтрацию меню и выбрать `France`.
  4. Проверить, что `editableCountry` обновился до `"FR"` и отображается флаг Франции.
  5. Стереть значение и ввести `Ger`, выбрать `Germany` (`"DE"`).
- Expected result: Клавиатурный ввод работает стабильно, модель `editableCountry` и флаг синхронизированы на каждом шаге.
- Evidence: Вывод `DemoValue` (`editableCountry`) и скриншот.

### [TC-INT-003] Режимы стрелок `arrow="carousel"` и `arrow="stepper"`

- Priority: P1
- Requirement: Кнопки вперёд/назад в режимах `arrow="carousel"` (`< >`) и `arrow="stepper"` (`- +`) переключают страны по списку через `Menu.previous()` / `Menu.next()` (наследуемое циклическое поведение `Select`/`Menu`).
- Environment: Chromium, `1440×900`
- Preconditions: `carouselCountry="VN"`, `stepperCountry="GB"` (список `['VN', 'US', 'GB', 'JP']`).
- Steps:
  1. В `Arrow Carousel` нажимать кнопки `Previous` / `Next` и проверять синхронность `carouselCountry`, флага и названия.
  2. В `Arrow Stepper` нажимать кнопки `Decrease` / `Increase` и проверять синхронность `stepperCountry`, флага и названия.
- Expected result: `carouselCountry` и `stepperCountry` обновляются синхронно с отображаемым флагом и названием при каждом нажатии.
- Evidence: Наблюдаемые значения `DemoValue`.

### [TC-INT-004] Множественный выбор (`multiple`), лимит `max=3`, удаление чипа и добавление нового

- Priority: P0
- Requirement: В режиме `multiple` можно выбирать несколько стран до `max=3`, при достижении лимита добавление 4-й страны блокируется, удаление одного чипа по кнопке `iconCancel` сохраняет остальные и вновь разрешает выбор.
- Environment: Chromium, `1440×900`
- Preconditions: `multipleCountries = ["VN", "US"]`, `max = 3`.
- Steps:
  1. Открыть меню `Multiple Countries (max=3)` и выбрать `Germany` (`DE`) → модель становится `["VN", "US", "DE"]` (3 чипа).
  2. Попытаться выбрать 4-ю страну (`Japan`) → проверить, что лимит `max=3` не превышен.
  3. Закрыть меню и нажать `iconCancel` на чипе `United States` → проверить, что `VN` и `DE` остались нетронутыми, а `US` удалён.
  4. Открыть меню и добавить `Japan` (`JP`) → проверить `["VN", "DE", "JP"]`.
- Expected result: Чипы, флаги и `multipleCountries` точно совпадают на каждом шаге; лимит `max=3` строго соблюдается.
- Evidence: Вывод `DemoValue` и скриншот.

### [TC-INT-005] Динамическая фильтрация `list` и телефонные коды `showPhoneCode` (включая мультикодовую группу `DO`)

- Priority: P1
- Requirement: Обновление пропа `list` меняет состав меню; при `showPhoneCode=true` отображаются телефонные коды, а страны с несколькими кодами (Доминиканская Республика `DO`: `+1 809`, `+1 829`, `+1 849`) корректно раскрываются и выбираются.
- Environment: Chromium, `1440×900`
- Preconditions: Секция `Filtered List (list) & Phone Dial Codes (show-phone-code)`.
- Steps:
  1. Нажать `North America` (`['US', 'CA', 'MX']`), открыть `Dynamic Filtered List` и проверить, что в списке ровно 3 страны.
  2. Нажать `All Countries ([])`, открыть меню и проверить восстановление полного списка стран.
  3. Открыть `Phone Dial Codes & Groups` (выбрано `DO`), проверить наличие телефонных кодов рядом со странами и мультикодовой подгруппы для `Dominican Republic` (`+1 809` / `+1 829` / `+1 849`).
  4. Выбрать другую страну (`Vietnam` / `+84`), затем снова выбрать код Доминиканской Республики.
- Expected result: `filteredCountry` и `phoneCodeCountry` обновляются корректно, флаг Доминиканской Республики и телефонные коды отображаются без ошибок как в одиночном поле, так и на чипе `+1-809` в `Multiple With Dial Codes`.
- Evidence: Скриншот меню с `showPhoneCode` и вывод `DemoValue`.

### [TC-INT-006] Блокировка интерактивности при `disabled` и `readonly` (динамическое переключение)

- Priority: P1
- Requirement: При `disabled=true` или `readonly=true` меню не открывается, ввод не принимается и значение не изменяется; после снятия флагов интерактивность полностью восстанавливается.
- Environment: Chromium, `1440×900`
- Preconditions: Поле `Dynamic Guarded Country` активно (`VN`).
- Steps:
  1. Нажать `Disable Dynamic`, кликнуть по `Dynamic Guarded Country` → меню не открывается.
  2. Нажать `Enable Dynamic`, затем `Set Readonly`, кликнуть по полю → меню не открывается.
  3. Нажать `Unset Readonly`, кликнуть по полю и выбрать `Japan` → значение меняется на `Japan`.
- Expected result: Состояния `disabled` и `readonly` надёжно блокируют изменения и чисто восстанавливаются.
- Evidence: Наблюдаемое состояние DOM.

### [TC-INT-007] Валидация и отправка `D1Form` (ошибка `required` -> исправление -> отправка -> `reset`)

- Priority: P0
- Requirement: Обязательное поле `Billing Country (Required)` блокирует отправку пустой формы и показывает ошибку валидации; после выбора страны форма проходит валидацию и отправляет корректные значения; `Reset D1Form` сбрасывает значения и состояние.
- Environment: Chromium, `1440×900`
- Preconditions: `formBillingCountry = ""`, `formShippingCountries = ["VN"]`.
- Steps:
  1. Нажать `Submit D1Form` при пустом `Billing Country`.
  2. Проверить, что `formStatus` стал `Form invalid (blocked)` и на поле появилась ошибка валидации.
  3. Выбрать `Germany` (`DE`) в `Billing Country (Required)`.
  4. Снова нажать `Submit D1Form` → проверить `formStatus` содержит `"billingCountry":"DE"` и `"shippingCountries":["VN"]`.
  5. Нажать `Reset D1Form` → проверить сброс `formBillingCountry` и `formStatus = "Form reset"`.
- Expected result: Полный жизненный цикл валидации, отправки и сброса в `D1Form` работает детерминированно.
- Evidence: Вывод `formStatus` и скриншот ошибки валидации.

### [TC-INT-008] Слоты (`#label`, `#prefix`, `#suffix`, `#caption`, `#leading`, `#trailing`, `#title`, `#contextTop`, `#contextBottom`, `#footer`) и `hideList`

- Priority: P2
- Requirement: Пользовательские слоты поля и меню корректно пробрасываются и рендерятся; при `hideList=true` список стран скрыт, а слот `#contextTop` отображается.
- Environment: Chromium, `1440×900`
- Preconditions: Секция `Slots (Field & Menu) & hide-list`.
- Steps:
  1. Проверить видимость `Custom #label Slot`, `[PRE]`, `[SUF]`, `ISO`, `★`, `▾`.
  2. Открыть меню этого поля и проверить отображение `Menu #title`, `Menu #contextTop`, `Menu #contextBottom`, `Menu #footer`.
  3. Открыть меню `Hidden List With Context Slot` и убедиться, что отображается `Custom panel when hideList=true`, а пункты списка стран скрыты.
- Expected result: Все слоты отображаются на своих позициях без поломки вёрстки.
- Evidence: Скриншот меню со слотами.

### [TC-INT-009] Отслеживание событий (`focus`, `input`, `change`, `update:modelValue`, `blur`)

- Priority: P1
- Requirement: Интерактивный выбор страны в `Event Tracker` вызывает ожидаемые события с корректным payload.
- Environment: Chromium, `1440×900`
- Preconditions: `eventCount = 0`.
- Steps:
  1. Кликнуть `Event Tracker`, открыть меню и выбрать `United States` (`US`).
  2. Кликнуть вне поля (снятие фокуса).
  3. Проверить `eventCount`, `eventName` и `eventPayload`.
- Expected result: `eventCount > 0`, зафиксированы события обновления значения с `"US"` и `blur`.
- Evidence: Наблюдаемые значения `DemoValue`.

### [TC-INT-010] Программное управление через `expose` (`toOpen`, `toClose`, `toggle`, `setValue`, `clear`, `previous`, `next`)

- Priority: P1
- Requirement: Все публичные `expose`-методы работают синхронно с UI и возвращают актуальные значения через `getValue()`, `getOpen()`, `getSelectedValues()`, `getSelectedNames()`.
- Environment: Chromium, `1440×900`
- Preconditions: Секция `Programmatic Control (Expose)`, `exposeCountry = "VN"`.
- Steps:
  1. Нажать `toOpen()` → проверить `open=true` и видимость меню.
  2. Нажать `toClose()` → проверить `open=false`.
  3. Нажать `setValue('US')` → проверить `value="US"`, `names=["United States"]` и флаг США.
  4. Нажать `next()` → проверить переход на `GB`; нажать `previous()` → возврат на `US`.
  5. Нажать `clear()` → проверить `value=""`, флаг исчез.
- Expected result: Все `expose`-методы обновляют UI и состояние без рассинхронизации.
- Evidence: Вывод `exposeOutput`.

---

## BND — Граничные значения, устойчивость и безопасность ввода

### [TC-BND-001] Пустые значения (`''`, `undefined`) и неизвестный код страны (`ZZ`)

- Priority: P1
- Requirement: Пустое значение, `undefined` и неизвестный ISO-код `ZZ` не вызывают падений и корректно отображаются без сломанного флага.
- Environment: Chromium, `1440×900`
- Preconditions: Секция `Boundary Cases & Lifecycle`.
- Steps:
  1. Проверить рендер `Empty String ''`, `Undefined Value` и `Unknown Code (ZZ)`.
  2. Открыть меню `Unknown Code (ZZ)` и выбрать `VN`, затем снова проверить отсутствие ошибок в консоли.
- Expected result: Компонент стабилен, пустые поля показывают placeholder, `ZZ` не ломает рендер и допускает переключение на валидную страну.
- Evidence: Наблюдения DOM и логов консоли.

### [TC-BND-002] Узкий контейнер (`220px`), `inDom` меню и цикл `v-if` unmount/remount

- Priority: P1
- Requirement: В узком контейнере `220px` длинное название страны обрезается с многоточием без горизонтального переполнения; `inDom: true` рендерит меню в DOM; многократный `Unmount (v-if)` / `Mount (v-if)` не вызывает утечек и ошибок.
- Environment: Chromium, `1440×900`
- Preconditions: Секция `Boundary Cases & Lifecycle`.
- Steps:
  1. Измерить `scrollWidth <= clientWidth` у `Narrow Container (220px)`.
  2. Проверить открытие `In-DOM Menu (menu-attrs)`.
  3. Дважды переключить `Unmount (v-if)` → `Mount (v-if)` и выбрать страну после повторного монтирования.
- Expected result: Нет горизонтального выхода за `220px`, меню после повторного монтирования полностью работоспособно, консоль чиста.
- Evidence: Геометрические измерения и лог консоли.

### [TC-BND-003] Устойчивость поиска к спецсимволам RegExp и HTML/XSS-полезной нагрузке

- Priority: P1
- Requirement: Ввод спецсимволов (`[a-z](.*)+`, `<img src=x onerror=alert(1)>`) в поле поиска не вызывает исключений RegExp/ReDoS и не исполняет HTML/JS.
- Environment: Chromium, `1440×900`
- Preconditions: Открыто меню `Search & Filter (min 2)`.
- Steps:
  1. Ввести в поиск `<img src=x onerror=alert(1)>` — убедиться в отсутствии alert/DOM-инъекции и ошибок консоли.
  2. Заменить ввод на `[a-z](.*)+` — убедиться в отсутствии `SyntaxError` и зависаний.
  3. Очистить поиск и убедиться, что полный список стран снова отображается.
- Expected result: Поиск безопасно экранирует ввод, JS не выполняется, список восстанавливается.
- Evidence: Логи консоли и проверка DOM.

---

## RSP — Адаптивная вёрстка и поведение на разных экранах

### [TC-RSP-001] Десктоп (`1440×900`) — базовая геометрия и отсутствие горизонтального скролла

- Priority: P1
- Requirement: На `1440×900` страница не имеет непреднамеренного горизонтального переполнения (`documentElement.scrollWidth <= window.innerWidth`).
- Environment: Chromium, `1440×900`
- Steps: Проверить геометрию страницы и ключевых секций на `1440×900`.
- Expected result: Нет горизонтального скролла, все контролы доступны.
- Evidence: Измерения `scrollWidth`/`innerWidth` и скриншот.

### [TC-RSP-002] Планшет (`768×1024`) — перестроение `DemoFlex` и позиционирование меню

- Priority: P1
- Requirement: На `768×1024` поля корректно переносятся, выпадающее меню не выходит за границы вьюпорта.
- Environment: Chromium, `768×1024`
- Steps: Изменить viewport до `768×1024`, открыть меню `Single Country`, проверить координаты меню (`left >= 0`, `right <= 768`).
- Expected result: Меню полностью внутри вьюпорта, элементы кликабельны.
- Evidence: Измерения координат и скриншот.

### [TC-RSP-003] Мобильный (`375×812`) — отсутствие обрезания чипов и корректный рендер меню

- Priority: P1
- Requirement: На `375×812` поля с `block` и обычные поля остаются кликабельными, чипы в `multiple` переносятся по строкам, меню умещается в ширину экрана.
- Environment: Chromium, `375×812`
- Steps: Изменить viewport до `375×812`, проверить `Multiple Countries (max=3)` и `Block Width`, открыть меню и выбрать страну.
- Expected result: Чипы не ломают вёрстку, меню помещается в ширину `375px` и позволяет выбрать страну.
- Evidence: Измерения и скриншот.

---

## A11Y — Доступность и клавиатурное взаимодействие

### [TC-A11Y-001] Клавиатурная навигация (`Tab`, `Enter`/`Space`, `ArrowDown`/`ArrowUp`, `Escape`) и возврат фокуса

- Priority: P0
- Requirement: Пользователь может открыть список, перемещаться по странам и закрыть меню исключительно с клавиатуры; после `Escape` фокус остаётся на поле.
- Environment: Chromium, `1440×900`, клавиатура
- Steps:
  1. Сфокусировать `Single Country` клавишей `Tab` или фокусом на контроле.
  2. Нажать `Enter` (или `ArrowDown`) для открытия меню.
  3. Переместиться стрелками `ArrowDown` / `ArrowUp` и нажать `Enter` для выбора.
  4. Снова открыть меню и нажать `Escape`.
- Expected result: Меню открывается, навигация стрелками перемещает активный пункт, `Enter` применяет выбор, `Escape` закрывает меню без потери фокуса.
- Evidence: Лог активного элемента (`document.activeElement`) и состояния меню.

### [TC-A11Y-002] Семантика, ARIA-атрибуты, доступные имена и размер целей нажатия (WCAG 2.2 AA)

- Priority: P1
- Requirement: Поля имеют доступные имена (`label`/`aria-label`), декоративные иконки/флаги имеют `aria-hidden="true"` или не дублируют имя, интерактивные контролы соответствуют минимальному размеру цели (`>= 24×24px` или исключению inline/chip).
- Environment: Chromium, `1440×900`
- Steps:
  1. Проверить DOM-атрибуты `role`, `aria-label`, `aria-expanded`, `aria-disabled`, `aria-invalid` у обычного, `disabled` и `Validation Error` полей.
  2. Измерить размеры интерактивных кнопок очистки/стрелки и поля.
- Expected result: Семантические и ARIA-атрибуты соответствуют фактическому состоянию; видимый индикатор фокуса присутствует.
- Evidence: Зафиксированные ARIA-атрибуты и измерения.

---

## LOG — Рантайм, консоль, сеть и стабильность

### [TC-LOG-001] Отсутствие ошибок консоли, Vue-предупреждений и необработанных исключений

- Priority: P0
- Requirement: На всём протяжении загрузки и всех интерактивных сценариев `console.error`, `pageerror` и Vue runtime warnings равны `0`.
- Environment: Chromium
- Steps: Собрать все сообщения консоли и ошибки страницы с момента открытия `/component-input-country` до завершения всех кейсов.
- Expected result: `0` ошибок консоли, `0` `pageerror`, `0` предупреждений Vue.
- Evidence: Сводка консольных логов.

### [TC-LOG-002] Отсутствие битых сетевых запросов и ассетов (флаги, шрифты, иконки)

- Priority: P0
- Requirement: Все запросы скриптов, стилей, шрифтов и ассетов завершаются статусом `2xx`/`304`, нет `404`/`500` и неразрешённых ресурсов.
- Environment: Chromium
- Steps: Проверить сетевые запросы и failed requests во время открытия страницы, прокрутки и открытия полного списка стран.
- Expected result: `0` неуспешных HTTP-запросов.
- Evidence: Сводка сетевых логов.
