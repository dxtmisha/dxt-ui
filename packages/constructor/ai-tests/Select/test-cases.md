# Тест-кейсы: `Select` (`D1Select`)

Спецификация визуального, функционального, граничного, адаптивного, доступного (WCAG 2.2 AA) и кросс-браузерного тестирования компонента `D1Select` на стенде `http://127.0.0.1:4175/component-select`.

## Матрица покрытия

- **VIS**: Светлая тема, тёмная тема, RTL, внешние виды (`classic`, `filled`, `outlined`, `tonal`, `boxed`, `basic`), размеры (`sm`, `md`, `lg`, `display`), палитры (`blue`, `emerald`, `red`), `width="260px"`, `block`, слоты (`#label`, `#prefix`, `#suffix`, `#caption`, `#leading`, `#trailing`, `#title`, `#contextTop`, `#contextBottom`, `#footer`), состояния (`disabled`, `readonly`, `focus`, `loading`, `skeleton`), стили выбора (`auto`, `checkbox`, `radio`, `checkmark`), `hideList`.
- **INT**: Открытие/закрытие выпадающего списка мышью и клавиатурой, выбор опции, множественный выбор с `max=3`, `cancel` + повторный выбор, `showSearch` + `filterMode`, `editValue` (прямой ввод + фильтрация + CDP IME + `autocomplete`), `arrow="carousel"` / `arrow="stepper"`, дублирующиеся лейблы с разными `value`, отключённая опция внутри списка, защищённые состояния (`disabled`, `readonly`, `disabled + editValue`, `readonly + editValue`, динамические переключатели), `D1Form` (валидный/невалидный submit + reset), события (`focus`, `blur`, `input`, `inputLite`, `change`, `changeLite`, `update:modelValue`), методы `expose` (`toOpen`, `toClose`, `toFocus`, `setValue`, `clear`, `getValue`, `getOpen`, `checkValidity`, `isChanged`, `getValidationMessage`), покадровая rAF-проверка анимации раскрытия/закрытия и прерывания.
- **BND**: Числовой `0`, пустой массив `[]`, фабрика опций `() => []` и `() => list`, длинный неразрывный текст в узком контейнере `240px`, Unicode/эмодзи (`Tiếng Việt 🇻🇳 / Кириллица`), XSS-экранирование (`<img src=x onerror=alert(1)>`), жизненный цикл `v-if` (unmount при открытом меню / remount).
- **RSP**: `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` (WCAG 1.4.10 reflow).
- **A11Y**: `axe-core` в Light и Dark (отдельно для `D1Select` и с учётом предсуществующего `heading-order` обёртки демо), контраст WCAG 1.4.3, ARIA-семантика (`role="combobox"` строго на `<input>`, `aria-expanded`, `aria-controls`, `aria-invalid`, `aria-describedby`, `aria-multiselectable`, `label for`), клавиатурная навигация (`Tab`, `Shift+Tab`, `Enter`, `Space`, `ArrowDown`, `ArrowUp`, `Escape`), `:focus-visible`, размер целей `>= 24×24px`, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 text spacing.
- **LOG**: `0` console errors, `0` page errors, `0` failed network requests в Chrome, Firefox и WebKit.

---

## VIS — Визуальный рендеринг

### [TC-VIS-001] Light Theme (1440×900)
- Priority: P0
- Environments: Chrome, Firefox, WebKit
- Expected: Все экземпляры `D1Select` отображаются без переполнения и обрезки, нативный `<input>` имеет `role="combobox"`.

### [TC-VIS-002] Dark Theme (.d1-dark, 1440×900)
- Priority: P0
- Environments: Chrome, Firefox, WebKit
- Expected: Поверхности, границы, иконки и тексты поля и открытого меню читаемы в тёмной теме.

### [TC-VIS-003] RTL (dir="rtl", 1440×900)
- Priority: P1
- Environments: Chrome, Firefox, WebKit
- Expected: Иконка стрелки, `#leading`/`#trailing`, `#prefix`/`#suffix`, лейблы и содержимое выпадающего меню корректно зеркалируются.

### [TC-VIS-004] Внешние виды, размеры, палитры, `width` и `block`
- Priority: P1
- Environments: Chrome
- Expected: `Classic`, `Filled`, `Outlined`, `Tonal`, `Boxed`, `Basic`, `sm`/`md`/`lg`/`display`, `blue`/`emerald`/`red`, `260px` и `block` визуально различимы и не переполняются.

### [TC-VIS-005] Слоты поля и меню (`#label`, `#prefix`, `#suffix`, `#caption`, `#leading`, `#trailing`, `#title`, `#contextTop`, `#contextBottom`, `#footer`) и `hideList`
- Priority: P1
- Environments: Chrome
- Expected: Все слоты поля отображаются без перекрытий, `#label` связан с `<input>`, при открытии видны `#title`, `#contextTop`, `#contextBottom`, `#footer`; для `hideList` меню открывается с `#contextTop` без списка опций.

### [TC-VIS-006] Состояния (`disabled`, `readonly`, `focus`, `loading`, `skeleton`) и стили выбора (`auto`, `checkbox`, `radio`, `checkmark`)
- Priority: P1
- Environments: Chrome, Firefox, WebKit
- Expected: Все состояния визуально различимы; открытый список отображает соответствующий индикатор выбора.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Открытие меню, выбор опции, синхронизация `v-model`, `cancel` и повторный выбор
- Priority: P0
- Environments: Chrome, Firefox, WebKit
- Expected: Клик по `Single Select` открывает `role="listbox"`; выбор `First Option` обновляет отображаемое значение и `Single Value`; `Set 0` / `Set Unicode` / `Clear Single` синхронны.

### [TC-INT-002] Множественный выбор (`multiple`, `max=3`), лимит и очистка через `cancel`
- Priority: P0
- Environments: Chrome, Firefox, WebKit
- Expected: Можно выбрать до 3 элементов, 4-й не добавляется; кнопка `cancel` сбрасывает список, после чего можно снова выбирать опции.

### [TC-INT-003] `showSearch`, `filterMode` и прямой ввод `editValue` (+ `autocomplete="language"`)
- Priority: P0
- Environments: Chrome, Firefox, WebKit
- Expected: Поиск внутри меню фильтрует опции; при `editValue` `<input>` не `readonly`, имеет `autocomplete="language"`, ввод открывает меню и фильтрует список; клик по варианту обновляет `Editable`.

### [TC-INT-004] Навигация стрелками (`arrow="carousel"` / `arrow="stepper"`)
- Priority: P1
- Environments: Chrome, Firefox, WebKit
- Expected: Кнопки предыдущий/следующий переключают значение `Carousel` и `Stepper` без открытия списка.

### [TC-INT-005] Дублирующиеся лейблы и отключённая опция внутри списка
- Priority: P1
- Environments: Chrome
- Expected: Выбор первого/второго `"Duplicate Label"` сохраняет уникальный `value` (`dup-1` / `dup-2`); клик по `Disabled Option` не меняет значение.

### [TC-INT-006] Защищённые состояния (`disabled`, `readonly`, `disabled + editValue`, `readonly + editValue`, динамические переключатели)
- Priority: P0
- Environments: Chrome, Firefox, WebKit
- Expected: `disabled` и `readonly` (включая связку с `editValue`) не открывают меню и блокируют ввод (`readonly` input сохраняет атрибут `readonly`, `disabled` input — `disabled`).

### [TC-INT-007] Интеграция `<D1Form>` (submit / invalid / reset)
- Priority: P0
- Environments: Chrome, Firefox, WebKit
- Expected: Пустой submit обязательного поля блокируется (`Form invalid (blocked)`), после выбора значения submit проходит, `Reset D1Form` очищает значение.

### [TC-INT-008] События и программный `expose` API
- Priority: P1
- Environments: Chrome, Firefox, WebKit
- Expected: `toOpen()`, `toClose()`, `toFocus()`, `setValue('option1')`, `clear()` и `Read Expose` корректно меняют состояние и вывод; события `focus`, `update:modelValue`, `change`/`changeLite`, `blur` фиксируются в трекере.

### [TC-INT-009] Нативная CDP IME-композиция (`editValue`, Chrome)
- Priority: P1
- Environments: Chrome
- Expected: После `compositionstart`/`compositionupdate`/`insertText` значение `<input>` и модели `Editable` содержит `"Tiếng Việt 日本語"`.

### [TC-INT-010] Покадровая rAF-анимация открытия/закрытия меню и прерывание (Chrome)
- Priority: P2
- Environments: Chrome
- Expected: Плавное открытие/закрытие без NaN/отрицательных размеров, быстрая серия открытий/закрытий оставляет DOM и состояние консистентными.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Граничные значения (`0`, `[]`, фабрики `() => []` / `() => list`, длинный текст, Unicode)
- Priority: P0
- Environments: Chrome, Firefox, WebKit
- Expected: `Zero Value (0)` отображает `Zero Option (0)` и имеет `isValue`; пустой список `[]` и `Empty Option Factory` (`() => []`) не открывают пустое окно; `Populated Option Factory` открывает список; длинный текст и Unicode не вызывают переполнения в `240px`.

### [TC-BND-002] XSS-экранирование (`<img src=x onerror=alert(1)>`)
- Priority: P0
- Environments: Chrome
- Expected: Значение отображается как буквальный текст, `<img>` в DOM не создаётся (`injectedImgCount === 0`), alert не срабатывает.

### [TC-BND-003] Жизненный цикл `v-if` (unmount при открытом меню / remount)
- Priority: P1
- Environments: Chrome
- Expected: Unmount удаляет DOM-элемент и портальное меню без утечек и ошибок консоли; remount восстанавливает рабочее состояние.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`
- Priority: P0
- Environments: Chrome, Firefox, WebKit
- Expected: Отсутствие горизонтального переполнения (`scrollWidth <= clientWidth`) на всех разрешениях.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Priority: P0
- Environments: Chrome
- Expected: `scrollWidth <= 320`, открытое меню остаётся в пределах вьюпорта.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] `axe-core` в Light и Dark темах (Chrome)
- Priority: P0
- Expected: `0` нарушений `axe-core` внутри `D1Select` (исключая предсуществующий `heading-order` обёртки демо-страницы `D1Group` `h4` внутри `D1Page` `h1`).

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light и Dark)
- Priority: P0
- Expected: Основной текст, лейблы, helper и сообщение валидации имеют контраст `>= 4.5:1`.

### [TC-A11Y-003] ARIA-семантика, клавиатурная навигация (`Tab`/`ArrowDown`/`Enter`/`Escape`), `:focus-visible` и цели `>= 24×24px`
- Priority: P0
- Expected: Ровно один `role="combobox"` на `<input>`, нет `role="combobox"` на `SelectValue`, `aria-invalid` и `aria-describedby` проброшены, `aria-expanded` меняется при открытии/закрытии, клавиатурное управление выбирает опцию и закрывает список с возвратом фокуса.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 text spacing
- Priority: P1
- Expected: В `forced-colors: active` границы и текст читаемы; при `prefers-reduced-motion: reduce` анимации сведены к минимуму; при увеличенных интервалах текста нет горизонтального переполнения.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сеть
- Priority: P0
- Environments: Chrome, Firefox, WebKit
- Expected: `0` ошибок консоли, `0` `pageerror`, `0` упавших сетевых запросов (в Firefox допускается предсуществующее уведомление Quirks Mode из `packages/demo/index.html`).
