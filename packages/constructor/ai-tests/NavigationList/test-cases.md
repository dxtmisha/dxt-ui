# Спецификация визуального и функционального тестирования: `NavigationList` (`D1NavigationList`)

- **Компонент:** `D1NavigationList` (`packages/d1/src/components/Ui/NavigationList/D1NavigationList.vue`)
- **Конструктор:** `NavigationList` (`packages/constructor/src/constructors/NavigationList/`) ← наследует `List`
- **Демо-стенд:** `http://127.0.0.1:4175/component-navigation-list` (`packages/demo/src/pages/components/DemoNavigationListPage.vue`)
- **Матрица браузеров:** Google Chrome (полная матрица + `axe-core` в Light/Dark/open-state + контраст + CDP IME + rAF), Mozilla Firefox, WebKit
- **Категории:** `VIS`, `INT`, `BND`, `RSP`, `A11Y`, `LOG`

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Рендеринг в светлой теме (Light, `1440×900`)
- Priority: P1
- Requirement: Все 27 экземпляров `D1NavigationList` отображаются без переполнения, обрезки, перекрытий и битых иконок.
- Environment: Chrome, Firefox, WebKit (`1440×900`, LTR, Light)
- Steps:
  1. Открыть стенд и дождаться `networkidle` + `document.fonts.ready`.
  2. Измерить `scrollWidth`/`clientWidth` документа и каждого `.d1-navigationList`.
  3. Снять полный скриншот в Chrome.
- Expected result: `docOverflow: false`, `overflowingLists: []`, все тексты и иконки читаемы.
- Evidence: `TC-VIS-001-chrome-light-1440x900.png`, DOM-метрики.

### [TC-VIS-002] Рендеринг в тёмной теме (Dark, `.d1-dark`, `1440×900`)
- Priority: P1
- Requirement: Корректная адаптация поверхностей, границ, иконок и текстов под `.d1-dark`.
- Environment: Chrome, Firefox, WebKit (`1440×900`, LTR, Dark)
- Steps:
  1. Применить класс `.d1-dark` к `html` и `body`.
  2. Проверить геометрию и переполнения, снять скриншот.
- Expected result: Нет нечитаемого текста и переполнений во всех 3 движках.
- Evidence: `TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] Рендеринг в режиме RTL (`dir="rtl"`, `1440×900`)
- Priority: P1
- Requirement: Зеркальное отображение иконок, контролов, отступов, чекбоксов, галочек и стрелок под RTL.
- Environment: Chrome, Firefox, WebKit (`1440×900`, RTL, Light)
- Steps:
  1. Установить `dir="rtl"` на `document.documentElement`.
  2. Проверить геометрию и переполнения, снять скриншот.
- Expected result: Корректное зеркалирование без наложений и горизонтального скролла.
- Evidence: `TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Базовый список, множественный выбор, Record и custom key mapping
- Priority: P1
- Requirement: Визуальное различие `selected`, `focus`, `disabled`, бейджа, `Record`-объекта и `keyLabel`/`keyValue`.
- Environment: Chrome (`1440×900`, Light)
- Expected result: Активные, сфокусированные и заблокированные пункты чётко различимы.
- Evidence: `TC-VIS-004-chrome-basic-closeup.png`.

### [TC-VIS-005] Структурированная иерархия (`subtitle`, `line`, `space`, `group`, `menu`, слот и HTML)
- Priority: P1
- Requirement: Отображение подзаголовков, разделителей, отступов, групп, подменю, именованного слота `#customNavSlot` и fallback `inlineNavHtml`.
- Environment: Chrome (`1440×900`, Light)
- Expected result: Все типы элементов рендерятся корректно, слот и `<strong>Navigation Badge</strong>` видимы.
- Evidence: `TC-VIS-005-chrome-structured-closeup.png`.

### [TC-VIS-006] Оси (`axis="x"` / `axis="y"`), теги (`div`/`button`/`a`/`span`) и `selectionStyle` (`none`/`checkmark`/`checkbox`/`radio`)
- Priority: P1
- Requirement: `axis="x"` раскладывает элементы горизонтально с `aria-orientation="horizontal"`; все режимы `selectionStyle` имеют явный визуальный индикатор выбранного состояния (включая галочку `iconCheckbox: 'check'` в `D1NavigationItem`).
- Environment: Chrome, Firefox, WebKit (`1440×900`, Light)
- Expected result: `flexDirection: "row"`, `aria-orientation="horizontal"`; у `checkmark`, `checkbox`, `radio` есть видимый индикатор выбора (`24×24px`, `opacity: 1`).
- Evidence: `TC-VIS-006-chrome-axis-styles-closeup.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Одиночный выбор, внешние кнопки управления и блокировка `disabled`-элемента
- Priority: P1
- Requirement: Клик обновляет `selected (single)`, клик по `disabled` (`Billing`) игнорируется, кнопки `Select Settings`, `Clear Single`, `Focus Settings` синхронизируют состояние.
- Environment: Chrome, Firefox, WebKit

### [TC-INT-002] Множественный выбор (`max=2`, `aria-multiselectable="true"`, `checkbox`)
- Priority: P1
- Requirement: При достижении лимита `max=2` выбор 3-го пункта блокируется (`aria-disabled="true"`); снятие 1-го позволяет выбрать новый пункт.
- Environment: Chrome, Firefox, WebKit

### [TC-INT-003] Режим `Record` и кастомные ключи (`keyLabel="title"`, `keyValue="slug"`)
- Priority: P2
- Requirement: Клик по `Workspace Three` обновляет `selectedCustomKey` на `"ws-3"`.
- Environment: Chrome, Firefox, WebKit

### [TC-INT-004] Раскрытие `group` (`rAF`-анимация), открытие/закрытие `menu`, слот, HTML и `axe-core` открытого состояния
- Priority: P1
- Requirement: Клик по `Team Management` раскрывает `Members`/`Roles` без артефактов анимации (`rAF`); клик по `Integrations` открывает `Webhooks`, `Escape` закрывает; открытое состояние не содержит нарушений `axe-core` внутри `D1NavigationList`.
- Environment: Chrome (+ rAF + `axe-core`), Firefox, WebKit
- Evidence: `TC-INT-004-chrome-group-expanded.png`.

### [TC-INT-005] Поиск (`showSearch`, `filterMode`), очистка, `textNotFound`, диакритика и `highlight`
- Priority: P1
- Requirement: Ввод `"manag"` фильтрует до 2 элементов, очистка возвращает 4, `"zzzz-not-found"` показывает `"No navigation match"`, кнопки подсветки обновляют `highlight`. Проверить поиск с диакритикой `"rôle"`.
- Environment: Chrome, Firefox, WebKit
- Evidence: `TC-VIS-007-chrome-search-highlight-closeup.png`.

### [TC-INT-006] Нативная CDP IME-композиция (вьетнамский язык)
- Priority: P1
- Requirement: `compositionstart` / `compositionupdate` / `compositionend` через CDP (`Input.imeSetComposition` + `Input.insertText`) корректно вводят `"Tiếng Việt"` в поле поиска.
- Environment: Chrome (CDP)

### [TC-INT-007] Переключение режима `lite` (`liteThreshold=3`)
- Priority: P2
- Requirement: Кнопка `Disable Lite Mode` / `Enable Lite Mode` переключает состояние `lite` и обновляет вывод без потерь элементов.
- Environment: Chrome, Firefox, WebKit
- Evidence: `TC-VIS-008-chrome-lite-skeleton-closeup.png`.

### [TC-INT-008] Публичный Expose API и события (`click`, `clickLite`)
- Priority: P1
- Requirement: `isSelected()`, `getSelectedList()`, `getSelectedNames()`, `getSelectedValues()` и события `click`/`clickLite` отражают актуальное состояние после клика и очистки.
- Environment: Chrome, Firefox, WebKit

### [TC-INT-009] Клавиатурная навигация (`control=false` и `control=true`)
- Priority: P1
- Requirement: При `control=false`: `Tab` фокусирует список с видимым `:focus-visible`, `ArrowDown` переводит фокус, `Enter` выбирает элемент. При `control=true`: `tabindex` снимается (`null`), глобальный `Escape` генерирует событие `close` и сбрасывает `control`.
- Environment: Chrome, Firefox, WebKit

### [TC-INT-010] Защищённое состояние `disabled` на корневом списке
- Priority: P1
- Requirement: Клик по элементам полностью заблокированного списка не вызывает `click`/`clickLite` (`Blocked Click Count: 0`).
- Environment: Chrome, Firefox, WebKit

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Пустой массив (`[]`) и `list="undefined"`
- Priority: P1
- Requirement: `[]` отображает `"Empty navigation fallback"`, `undefined` рендерится без ошибок.
- Environment: Chrome, Firefox, WebKit

### [TC-BND-002] Числовой ноль (`label: 0, value: 0, selected: 0`), пустой `label` и Unicode/emoji
- Priority: P1
- Requirement: Элемент с `0` отображается и визуально отмечен галочкой (`checkmark`) как выбранный; `''` и `"Tiếng Việt / Кириллица / 🚀"` рендерятся корректно.
- Environment: Chrome, Firefox, WebKit
- Evidence: `TC-VIS-009-chrome-boundary-narrow-closeup.png`.

### [TC-BND-003] Защита от XSS в обычных элементах
- Priority: P0
- Requirement: Строки `<img src=x onerror=alert(1)>` и `<svg onload=alert(1)>` выводятся буквально как текст, `injectedImgCount: 0`, `injectedSvgOnload: 0`, `dialogs: []`.
- Environment: Chrome, Firefox, WebKit

### [TC-BND-004] Узкий контейнер (`240px`) с длинным текстом и непрерывной строкой `AAAA...`
- Priority: P1
- Requirement: Корректный перенос строк без горизонтального переполнения контейнера (`overflow: false`).
- Environment: Chrome, Firefox, WebKit
- Evidence: `TC-VIS-009-chrome-boundary-narrow-closeup.png`.

### [TC-BND-005] Жизненный цикл `v-if` (размонтирование и повторное монтирование)
- Priority: P2
- Requirement: Смена `Mounted` `true -> false -> true` корректно удаляет и заново создаёт DOM без утечек и ошибок.
- Environment: Chrome, Firefox, WebKit

---

## RSP — Адаптивность

### [TC-RSP-001] Адаптивная матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`
- Priority: P1
- Requirement: Отсутствие горизонтального переполнения на всех контрольных разрешениях.
- Environment: Chrome (`1920..375`), Firefox (`1440, 768, 375`), WebKit (`1440, 768, 375`)
- Evidence: `TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Priority: P1
- Requirement: `scrollWidth <= clientWidth` при ширине `320px`.
- Environment: Chrome (`320×568`)
- Evidence: `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark)
- Priority: P0
- Requirement: `0` нарушений `axe-core` внутри `D1NavigationList` в темах Light и Dark (предсуществующие замечания обёртки демо `heading-order` и `document-title` фиксируются отдельно).
- Environment: Chrome (`1440×900`, Light & Dark)

### [TC-A11Y-002] Контрастность текста WCAG 1.4.3 (Light & Dark)
- Priority: P1
- Requirement: Интерактивный и информационный текст (включая `.d1-navigationList__none`) имеет контраст ≥ `4.5:1`.
- Environment: Chrome (`1440×900`, Light & Dark)

### [TC-A11Y-003] ARIA-семантика, разделение контейнера поиска, `:focus-visible` и размер целей WCAG 2.5.8
- Priority: P1
- Requirement: Наличие `aria-label` (`27/27`), `aria-orientation="horizontal"` для `axis="x"`, отсутствие `aria-multiselectable="false"` на `role="menu"`, разделение `filterInput` и внутреннего `[role="listbox"]`, видимый `:focus-visible` контур ≥ `3:1`, размер целей ≥ `24×24px`.
- Environment: Chrome

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (`640px`)
- Priority: P1
- Requirement: `transition-duration: 0s` при `prefers-reduced-motion: reduce`; читаемые контуры при `forced-colors: active`; отсутствие переполнения при переопределении интервалов текста на `640px`.
- Environment: Chrome
- Evidence: `TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Отсутствие ошибок консоли, `pageerror` и сбоев сети
- Priority: P0
- Requirement: `0` console errors, `0` page errors, `0` failed network requests во всех 3 браузерных движках.
- Environment: Chrome, Firefox, WebKit
