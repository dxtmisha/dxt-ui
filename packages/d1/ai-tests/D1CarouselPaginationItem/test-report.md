# Отчёт визуального и функционального тестирования: D1CarouselPaginationItem

## 1. Сводка выполнения

- **Компонент:** `D1CarouselPaginationItem` (`@dxtmisha/d1`)
- **Исходный код:** [`D1CarouselPaginationItem`](../../src/components/Ui/CarouselPaginationItem), [`CarouselPaginationItem`](../../../constructor/src/constructors/CarouselPaginationItem), [`DemoCarouselPaginationItemPage.vue`](../../../demo/src/pages/components/DemoCarouselPaginationItemPage.vue)
- **Целевой URL:** `http://localhost:3000/component-carousel-pagination-item`
- **Материалы (`materials/`):** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-05T12:30:54Z`
- **Окружение:** `Headless Chrome (Puppeteer / CDP, Desktop 1440×900, Tablet 768×1024, Mobile 375×812 / 320×568)`
- **Покрытие тест-кейсов:** `14 / 14` (`100%`)
- **Итог:** **14 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все 3 типа (`bullet`/`dot`/`line`), горизонтальная и вертикальная (`vertical`) ориентации, 4 варианта масштаба (`none`/`xs`/`sm`/`md`), состояния (`default`/`selected`/`readonly`/`disabled`), 24 палитры с контрастным белым текстом `onPrimary` на выделенном элементе, слот `#default`, интерактивный выбор и блокировка кликов, `expose`, граничные значения/XSS, адаптивность (`1440`/`768`/`375`/`320`), WAI-ARIA + `:focus-visible`, SSR (`HTTP 200`) и консоль (`0` ошибок, `0` `[Vue warn]`) пройдены без дефектов.

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовые состояния и варианты масштаба (`none`, `xs`, `sm`, `md`) | ✅ | Рендерится `<button type="button">` с `border-radius: 128px`, точными матрицами масштабирования (`none` -> `0×0`, `xs` -> `3.84×3.84` `matrix(0.48)`, `sm` -> `6.08×6.08` `matrix(0.76)`, `md` -> `8×8` `matrix(1)`), корректными классами состояний и `cursor: pointer` (для активных) / `cursor: default` (для `readonly` и `disabled`). | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Полная матрица всех 24 цветовых палитр и белый текст на выделенном элементе | ✅ | Все 24 палитры (`count: 24`) имеют `d1-palette` и `d1-palette--<name>`; выделенные элементы рендерят белый текст (`color: rgba(248, 250, 252, 0.92)`) поверх цветного фона (`blue`: `rgba(23, 37, 84, 0.72)`, `red`: `rgba(69, 10, 10, 0.72)`). | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Кастомный слот `#default` (`{ value, selected }`) с белым текстом на выбранном элементе | ✅ | Невыбранная кнопка `1` имеет тёмный текст (`rgb(2, 6, 23)`), выбранная `[2]` — тёмный фон (`rgba(2, 6, 23, 0.72)`) и белый текст (`rgba(248, 250, 252, 0.92)`). | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |

| `TC-VIS-004` | Типы индикатора (`bullet`, `dot`, `line`) и вертикальная ориентация (`vertical`) | ✅ | Классы `--type--bullet`/`--dot`/`--line` и `--vertical` применяются с точными размерами: горизонтальные `bullet` (`8×8` -> `24×8`), `dot` (`8×8`), `line` (`24×4`); вертикальные `bullet` (`8×8` -> `8×24`), `dot` (`8×8`), `line` (`4×24`). | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Реактивное переключение `type`, `vertical`, `scale`, `selected`, `readonly`, `disabled` | ✅ | Переключение `bullet` + `vertical` даёт `8×24`, `line` + `vertical` — `4×24`; `scale: xs` + `readonly` выставляет `--scale--xs`, `--readonly`, `tabindex="-1"`, `disabled: false`; `disabled` выставляет `--disabled`, `disabled: true`, `aria-disabled="true"`. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Интерактивный выбор в tablist и блокировка кликов в `readonly` / `disabled` | ✅ | Клик по слайду `4` переключает `aria-selected="true"`, `tabindex="0"`, `Selected Slide: 4` и эмитит `click`/`clickLite` (`{"type":"click","value":4,"detail":{"slide":4,"group":"interactive"}}`); клики по `readonly` и `disabled` блокируются (`Blocked Click Count: 0`). | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Интерактивное переключение слота `#default` | ✅ | Клик по `1` синхронно обновляет слот: первый элемент становится `[1]` (`--selected`, белый цвет `rgba(248, 250, 252, 0.92)`), второй возвращается к `2`, `Slot Selected: 1`. | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Жизненный цикл: условное монтирование и размонтирование (`v-if`) | ✅ | Размонтирование полностью удаляет `demo-cpi-conditional` (`unmountedExists: false`), повторное монтирование восстанавливает элемент (`remountedExists: true`) без ошибок. | — |

### 2.3 Граничные случаи и устойчивость (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Граничные значения (`0`, `"0"`, `-1`, `""`, `null`, `undefined`, `href`/`to`) | ✅ | `0` (`data-value="0"`, `aria-label="Slide 0"`), `"0"` (`data-value="0"`, `aria-label="Slide 0"`), `-1` (`data-value="-1"`, `aria-label="Slide -1"`); для `""`, `null`, `undefined` атрибут `aria-label` корректно отсутствует (`null`). | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Unicode, XSS-экранирование и перенос в узком контейнере | ✅ | Вьетнамский/эмодзи `aria-label="Trang 1 — Tiếng Việt 🚀"` сохраняется без искажений; XSS `<img src=x onerror=alert(1)>` отображается строго как текст (`badImgs: 0`, `dialogs: []`); в узком контейнере (`152px`) все 8 индикаторов помещаются без переполнения (`narrowScrollWidth: 152 === narrowClientWidth: 152`). | ![TC-BND-002](./screenshots/TC-BND-002.png) |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Десктоп (`1440×900`) и планшет (`768×1024`) без переполнения | ✅ | На `1440×900` (`scrollWidth: 1440 === 1440`, `overflowX: false`) и `768×1024` (`scrollWidth: 768 === 768`, `overflowX: false`) раскладка стабильна без горизонтального переполнения. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |
| `TC-RSP-002` | Мобильные вьюпорты (`375×812` и `320×568`) без переполнения | ✅ | На `375×812` (`scrollWidth: 375 === 375`, `overflowX: false`) и `320×568` (`scrollWidth: 320 === 320`, `overflowX: false`) компоненты корректно адаптируются без горизонтальной прокрутки. | ![TC-RSP-002](./screenshots/TC-RSP-002.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Семантика WAI-ARIA, приоритет `ariaLabel` / `textSlide` и `:focus-visible` | ✅ | Все элементы имеют `role="tab"`, `type="button"`, корректный roving `tabindex` (`0` у активного, `-1` у остальных) и приоритет меток (`Slide 1`, `Go to step 2`, `Callback slide 3`, `Cover image slide`); клавиатурный фокус (`Tab`) отображает видимый `outline: 2px solid rgba(37, 99, 235, 0.12)` (`matchesFocusVisible: true`). | ![TC-A11Y-001](./screenshots/TC-A11Y-001.png) |

### 2.6 Консоль и стабильность runtime (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Программный `expose` (`getValue`, `getDetail`, `isSelected`), SSR (`HTTP 200`) и чистота консоли | ✅ | SSR возвращает `HTTP 200` (`hasComponent: true`); `expose` синхронно отдаёт `{"value":7,"detail":{"key":"featured-slide"},"isSelected":false}` -> `true`; зафиксировано `0` ошибок (`consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []`). | — |

---

## 3. AI-аудит и рекомендации

1. **Контраст и дизайн-токены (`onPrimary`):** Токены `color: {sys.palette.onPrimary}` и `color-opacity: {sys.opacity.primary.high}` в `selected` обеспечивают чёткий контраст белого текста на всех цветных и тёмных палитрах (как для точек, так и для числовых/слотовых индикаторов). Палитра `white` ожидаемо предназначена для использования на тёмных поверхностях/фотографиях карусели.
2. **Производительность и рендеринг:** Индикатор рендерится как один плоский DOM-элемент `<button>` без лишних обёрток; типы (`bullet`/`dot`/`line`) и вертикальная ориентация (`vertical`) полностью управляются декларативными токенами самого `CarouselPaginationItem`, а анимация масштаба (`scale`) и размеров работает через `transition` без лишних обёрток.
3. **Чистота runtime:** `D1CarouselPaginationItem` и весь демо-стенд работают полностью чисто — `0` ошибок консоли, `0` предупреждений Vue, `0` сетевых ошибок на протяжении всего прогона.
