# Спецификация тест-кейсов: D1CarouselPaginationItem

- **Сущность**: `D1CarouselPaginationItem`
- **Путь к исходному коду**: `packages/d1/src/components/Ui/CarouselPaginationItem`, `packages/constructor/src/constructors/CarouselPaginationItem`, `packages/demo/src/pages/components/DemoCarouselPaginationItemPage.vue`
- **Целевой URL**: `http://localhost:3000/component-carousel-pagination-item`
- **Справочные материалы (`materials/`)**: `Отсутствуют`
- **Последняя проверка / обновление**: `2026-12-05`
- **Всего тест-кейсов**: `14`

---

## 1. Обзор матрицы покрытия

| Категория | Код | Кол-во | Распределение приоритетов | Фокус проверки |
| :--- | :--- | :---: | :--- | :--- |
| **Визуал и токены** | `VIS` | 4 | P0, P1 | Базовые размеры (`8×8px`), типы `bullet`/`dot`/`line`, ориентация `vertical`, варианты `scale`, состояния, 24 палитры и контраст `onPrimary` |
| **Интерактивность и состояния** | `INT` | 4 | P0, P1 | Реактивные переключатели `type`/`vertical`/`scale`/состояний, интерактивный tablist (`click`/`clickLite`), блокировка кликов в `readonly`/`disabled`, слот `#default`, `v-if` |
| **Границы и крайние случаи** | `BND` | 2 | P1, P2 | Число `0`, строка `"0"`, `-1`, `""`, `null`, `undefined`, Unicode/вьетнамский/эмодзи, экранирование XSS, узкий контейнер |
| **Адаптивность и вьюпорты** | `RSP` | 2 | P1, P2 | Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`375×812` и `320×568`) без горизонтального переполнения |
| **Доступность (A11y)** | `A11Y` | 1 | P1 | `role="tab"`, `type="button"`, `aria-selected`, `aria-disabled`, roving `tabindex`, приоритет `ariaLabel` над `textSlide`, `:focus-visible` |
| **Консоль и runtime** | `LOG` | 1 | P0 | SSR (`HTTP 200`), события `click`/`clickLite`, `expose` (`getValue`, `getDetail`, `isSelected`), `0` ошибок консоли и `[Vue warn]` |

---

## 2. Детальные тест-кейсы

### 2.1 Визуальный рендеринг и дизайн-система (`VIS`)

#### [TC-VIS-001] Базовые состояния и варианты масштаба (`none`, `xs`, `sm`, `md`)
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Visual & Design System`
- **Предусловия**: Открыть `http://localhost:3000/component-carousel-pagination-item`, вьюпорт `1440×900`, светлая тема.
- **Шаги**:
  1. Найти группу `States & Scale Variants (none, xs, sm, md)`.
  2. Проверить размеры (`8×8px`), `border-radius`, `transform` для всех четырёх вариантов `scale` (`none` -> `0`, `xs` -> `0.48`, `sm` -> `0.76`, `md` -> `1`) и классы состояний `default`, `selected`, `readonly`, `disabled` и их комбинаций.
- **Ожидаемый результат**: Индикаторы рендерятся как `<button type="button">` с корректными классами `.d1-carouselPaginationItem--scale--*`, `.d1-carouselPaginationItem--selected`, `--readonly`, `--disabled` и вычисленными матрицами масштабирования; на активном элементе `cursor: pointer`, на `readonly`/`disabled` — не `pointer`.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-VIS-001.png`)

#### [TC-VIS-002] Полная матрица всех 24 цветовых палитр и белый текст на выделенном элементе
- **Приоритет**: `P1 (High)`
- **Категория**: `Visual & Design System`
- **Предусловия**: Вьюпорт `1440×900`, прокрутить к группе `Palettes (All 24 Tokens)`.
- **Шаги**:
  1. Проверить наличие всех 24 палитр (`red`..`white`) с классами `d1-palette` и `d1-palette--<name>`.
  2. Проверить вычисленный `color` выделенного элемента с текстом (`--d1-sys-palette-onPrimary`) и ненулевую контрастную заливку фона.
- **Ожидаемый результат**: Все 24 палитры рендерятся без клиппинга; выделенный элемент использует светлый/белый цвет текста (`onPrimary`) поверх цветного/тёмного фона.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-VIS-002.png`)

#### [TC-VIS-003] Кастомный слот `#default` (`{ value, selected }`) с белым текстом на выбранном элементе
- **Приоритет**: `P1 (High)`
- **Категория**: `Visual & Design System`
- **Предусловия**: Вьюпорт `1440×900`, прокрутить к группе `Scoped #default Slot ({ value, selected })`.
- **Шаги**:
  1. Осмотреть рендер кнопок `1`, `[2]`, `3`, `4`.
  2. Проверить вычисленный `color` у выбранной кнопки `[2]` и невыбранной кнопки `1`.
- **Ожидаемый результат**: Выбранный индикатор `[2]` имеет тёмный/акцентный фон и белый текст (`onPrimary`), невыбранные — светлый фон и тёмный текст (`onSurface`).
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-VIS-003.png`)

#### [TC-VIS-004] Типы индикатора (`bullet`, `dot`, `line`) и вертикальная ориентация (`vertical`)
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Visual & Design System`
- **Предусловия**: Вьюпорт `1440×900`, прокрутить к группе `Types & Vertical Orientation (bullet, dot, line, vertical)`.
- **Шаги**:
  1. Проверить размеры (`width` × `height`) для горизонтальных `bullet` (`8×8` -> `selected: 24×8`), `dot` (`8×8` -> `selected: 8×8`), `line` (`24×4` -> `selected: 24×4`).
  2. Проверить размеры для вертикальных `bullet` (`8×8` -> `selected: 8×24`), `dot` (`8×8` -> `selected: 8×8`), `line` (`4×24` -> `selected: 4×24`).
- **Ожидаемый результат**: Классы `--type--bullet`, `--type--dot`, `--type--line` и `--vertical` применяются и задают точные размеры по дизайн-токенам без обрезки и наложения.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-VIS-004.png`)

### 2.2 Интерактивность и функциональный контракт (`INT`)

#### [TC-INT-001] Реактивное переключение `type`, `vertical`, `scale`, `selected`, `readonly`, `disabled`
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Interactive & Functional`
- **Предусловия**: Группа `States, Types & Scale Variants`.
- **Шаги**:
  1. Переключить `type: bullet`, нажать `Toggle vertical` и проверить классы `--type--bullet`, `--vertical` и размеры (`8×24` при `selected: true`), затем переключить `type: line` (`4×24`), затем вернуть `dot` и `vertical: false`.
  2. Нажать `scale: xs`, затем `Toggle readonly`, затем `Toggle disabled`, затем вернуть исходные состояния.
  3. Проверить обновление классов, `disabled`, `aria-disabled`, `tabindex` и `<DemoValue>`.
- **Ожидаемый результат**: Все классы, размеры и атрибуты синхронно обновляются при каждом клике.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-INT-001.png`)

#### [TC-INT-002] Интерактивный выбор в tablist и блокировка кликов в `readonly` / `disabled`
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Interactive & Functional`
- **Предусловия**: Группа `Interactive Selection, Events & Blocked Guards`.
- **Шаги**:
  1. Кликнуть по `demo-cpi-interactive-4` и проверить обновление `Selected Slide: 4`, `Event Name`, `Event Payload` (`value: 4`, `detail`).
  2. Кликнуть по `demo-cpi-blocked-readonly` и попытаться кликнуть `demo-cpi-blocked-disabled`.
- **Ожидаемый результат**: Интерактивный клик переключает `selected` на `4` и эмитит `click`/`clickLite`; клики по `readonly` и `disabled` блокируются (`Blocked Click Count: 0`).
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-INT-002.png`)

#### [TC-INT-003] Интерактивное переключение слота `#default`
- **Приоритет**: `P1 (High)`
- **Категория**: `Interactive & Functional`
- **Предусловия**: Группа `Scoped #default Slot`.
- **Шаги**:
  1. Кликнуть по `demo-cpi-slot-1`.
  2. Проверить обновление текста (`[1]` и `2`), класса `--selected` и `Slot Selected: 1`.
- **Ожидаемый результат**: Слот реактивно перерисовывает `{ value, selected }` и цвет текста/фона.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-INT-003.png`)

#### [TC-INT-004] Жизненный цикл: условное монтирование и размонтирование (`v-if`)
- **Приоритет**: `P1 (High)`
- **Категория**: `Interactive & Functional`
- **Предусловия**: Группа `Lifecycle & Conditional Mount (v-if)`.
- **Шаги**:
  1. Нажать `Unmount Item` и убедиться, что `demo-cpi-conditional` удалён из DOM.
  2. Нажать `Mount Item` и убедиться, что элемент смонтирован повторно без ошибок.
- **Ожидаемый результат**: Монтирование и размонтирование проходят чисто без ошибок и предупреждений.
- **Тип доказательства**: `Console/Log`

### 2.3 Граничные случаи и устойчивость (`BND`)

#### [TC-BND-001] Граничные значения (`0`, `"0"`, `-1`, `""`, `null`, `undefined`, `href`/`to`)
- **Приоритет**: `P1 (High)`
- **Категория**: `Boundaries & Edge Cases`
- **Предусловия**: Группа `Boundary Values, Data Types & Narrow Container`.
- **Шаги**:
  1. Проверить `data-value` и `aria-label` для `0`, `"0"`, `-1`, `""`, `null`, `undefined`.
- **Ожидаемый результат**: `0`, `"0"`, `-1` сохраняют `data-value` и формируют `aria-label` (`Slide 0`, `Slide -1`); для `""`, `null`, `undefined` атрибут `aria-label` отсутствует.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-BND-001.png`)

#### [TC-BND-002] Unicode, XSS-экранирование и перенос в узком контейнере
- **Приоритет**: `P1 (High)`
- **Категория**: `Boundaries & Edge Cases`
- **Предусловия**: Группа `Boundary Values, Data Types & Narrow Container`.
- **Шаги**:
  1. Проверить вьетнамский/эмодзи `aria-label` (`Trang 1 — Tiếng Việt 🚀`).
  2. Проверить, что XSS-строка `<img src=x onerror=alert(1)>` отображается как экранированный текст без создания DOM-узлов `<img>` и без вызова `alert()`.
  3. Проверить, что 8 индикаторов внутри узкого контейнера (`max-width: 160px`) не вызывают переполнения контейнера.
- **Ожидаемый результат**: Zero XSS execution (`badImgs: 0`, `dialogs: []`), корректный Unicode, отсутствие переполнения узкого контейнера.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-BND-002.png`)

### 2.4 Адаптивность и вьюпорты (`RSP`)

#### [TC-RSP-001] Десктоп (`1440×900`) и планшет (`768×1024`) без переполнения
- **Приоритет**: `P1 (High)`
- **Категория**: `Responsive & Viewport`
- **Предусловия**: Открытая демо-страница.
- **Шаги**:
  1. Проверить `document.documentElement.scrollWidth <= window.innerWidth` на `1440×900` и `768×1024`.
- **Ожидаемый результат**: Горизонтальное переполнение отсутствует на обоих разрешениях.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-RSP-001.png`)

#### [TC-RSP-002] Мобильные вьюпорты (`375×812` и `320×568`) без переполнения
- **Приоритет**: `P1 (High)`
- **Категория**: `Responsive & Viewport`
- **Предусловия**: Открытая демо-страница.
- **Шаги**:
  1. Изменить вьюпорт на `375×812`, затем на `320×568` и проверить геометрию компонентов и отсутствие горизонтального переполнения.
- **Ожидаемый результат**: На `375×812` и `320×568` компоненты корректно переносятся и не ломают раскладку (`scrollWidth <= innerWidth`).
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-RSP-002.png`)

### 2.5 Доступность (`A11Y`)

#### [TC-A11Y-001] Семантика WAI-ARIA, приоритет `ariaLabel` / `textSlide` и `:focus-visible`
- **Приоритет**: `P1 (High)`
- **Категория**: `Accessibility`
- **Предусловия**: Группа `Accessibility (ariaLabel & textSlide)`.
- **Шаги**:
  1. Проверить `role="tab"`, `type="button"`, `aria-selected`, `tabindex` (`0` только у активного выбранного), а также `aria-label` для default (`Slide 1`), строки `textSlide` (`Go to step 2`), колбэка `textSlide` (`Callback slide 3`) и приоритета `ariaLabel` (`Cover image slide`).
  2. Навести клавиатурный фокус (`Tab`) на выбранный индикатор и проверить видимый `outline` (`:focus-visible`).
- **Ожидаемый результат**: Все ARIA-атрибуты, приоритеты меток и видимое кольцо фокуса соответствуют контракту.
- **Тип доказательства**: `Screenshot` (`./screenshots/TC-A11Y-001.png`)

### 2.6 Консоль и стабильность runtime (`LOG`)

#### [TC-LOG-001] Программный `expose` (`getValue`, `getDetail`, `isSelected`), SSR (`HTTP 200`) и чистота консоли
- **Приоритет**: `P0 (Critical)`
- **Категория**: `Console & Runtime`
- **Предусловия**: Группа `Programmatic Expose` + вся сессия тестирования.
- **Шаги**:
  1. Проверить SSR-ответ `GET /component-carousel-pagination-item` (`HTTP 200`, наличие `.d1-carouselPaginationItem` в HTML).
  2. Нажать `Inspect Expose`, затем `Toggle Selected` и проверить `Expose Output` (`value: 7`, `detail: {"key":"featured-slide"}`, `isSelected: false -> true`).
  3. Проверить отсутствие `console.error`, `[Vue warn]`, `pageerror` и сетевых ошибок за всю сессию.
- **Ожидаемый результат**: SSR `HTTP 200`, методы `expose` возвращают точные значения, `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`.
- **Тип доказательства**: `Console/Log`
