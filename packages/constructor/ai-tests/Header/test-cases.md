# Тест-кейсы: `Header` (`D1Header` / `/component-header`)

**Цель тестирования:** `D1Header` (`@dxtmisha/constructor/Header` -> `@dxtmisha/d1/D1Header`)
**URL стенда:** `http://127.0.0.1:4173/component-header`
**Исходники:**
- [Header.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Header/Header.ts)
- [HeaderDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Header/HeaderDesign.tsx)
- [HeaderInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Header/HeaderInclude.ts)
- [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Header/style.scss)
- [D1Header.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Header/D1Header.vue)
- [DemoHeaderPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoHeaderPage.vue)

---

## Матрица покрытия

| Покрываемое требование / область контракта | Идентификаторы кейсов |
| --- | --- |
| Шкала заголовков `tag="h1".."h6"` и типографика Light/Dark | `TC-VIS-001`, `TC-VIS-002`, `TC-INT-001` |
| Направление RTL (`dir="rtl"`) и `iconDir` | `TC-VIS-003` |
| Слоты `#default`, `#caption`, `#trailing` и кастомная иконка | `TC-VIS-004`, `TC-INT-003` |
| Модификаторы иконки (`iconTurn`, `iconHide`, `selected`, `iconPalette`) | `TC-INT-002` |
| Контекст `area` и `AreaInclude` | `TC-INT-004` |
| Жизненный цикл монтирования/размонтирования | `TC-INT-005`, `TC-BND-005`, `TC-LOG-001` |
| Граничные данные, XSS, узкий контейнер и badge `#trailing` | `TC-BND-001`, `TC-BND-002`, `TC-BND-003`, `TC-BND-004` |
| Адаптивность (`1920`–`320`), zoom `200%`, WCAG `1.4.12` | `TC-RSP-001`, `TC-RSP-002` |
| `axe-core`, WCAG-контраст, клавиатура, ARIA, `forced-colors`, `reduced-motion` | `TC-A11Y-001`, `TC-A11Y-002`, `TC-A11Y-003`, `TC-A11Y-004` |

---

## VIS — Визуальное отображение и соответствие дизайну

### [TC-VIS-001] Семантические шкалы `h1`–`h6` и базовая вёрстка (Light)
- **Приоритет:** P1
- **Окружение:** Chromium, Firefox, WebKit (`1440×900`, светлая тема)
- **Шаги:** Открыть `/component-header`, дождаться загрузки шрифтов, проверить теги и размеры шрифтов для `h1`–`h6`.
- **Ожидаемый результат:** Теги `<h1>`–`<h6>` отображаются с соответствующими размерами (`32px`, `28px`, `24px`, `16px`, `14px`, `12px`), `0px` горизонтального скролла.

### [TC-VIS-002] Контрастность и читаемость в Dark Mode
- **Приоритет:** P1
- **Окружение:** Chromium, Firefox, WebKit (`1440×900`, `.d1-dark`)
- **Шаги:** Переключить переключатель `Theme: Light` в `Theme: Dark`, измерить контраст `.d1-header__label` и `.d1-header__caption`.
- **Ожидаемый результат:** Контраст текста заголовка и подписи не ниже `4.5:1` по WCAG 2.2 AA в обеих темах.

### [TC-VIS-003] RTL-направление и зеркалирование направленной иконки
- **Приоритет:** P1
- **Окружение:** Chromium, Firefox, WebKit (`1440×900`, `dir="rtl"`)
- **Шаги:** Переключить `Direction: LTR` -> `Direction: RTL` и проверить `[data-testid="demo-header-rtl"]`.
- **Ожидаемый результат:** Поток флексбокса инвертируется справа налево, направленная иконка получает класс `.d1-icon--dir`.

### [TC-VIS-004] Рендеринг слотов `#default`, `#caption`, `#trailing`
- **Приоритет:** P1
- **Окружение:** Chromium, Firefox, WebKit (`1440×900`)
- **Шаги:** Осмотреть блок `[data-testid="demo-header-slots"]`.
- **Ожидаемый результат:** Пользовательские слоты `#default` и `#caption` располагаются в основной группе, `.d1-header__space` отжимает `<D1Button label="Action"/>` к правому краю.

---

## INT — Функциональность и интерактивные состояния

### [TC-INT-001] Реактивное переключение тега (`h1`–`h6`) и сохранение `labelId`
- **Приоритет:** P1
- **Шаги:** Нажимать кнопки `h1`, `h6`, `h3`, проверять `tagName`, `id="demo-header-reactive-id"` и `font-size`.
- **Ожидаемый результат:** Элемент `#demo-header-reactive-id` реактивно меняет DOM-тег (`h1` `32px`, `h6` `12px`, `h3` `24px`) без потери `id`.

### [TC-INT-002] Модификаторы иконки (`iconTurn`, `iconHide`, `selected`, `iconPalette`)
- **Приоритет:** P1
- **Шаги:** Нажимать `Toggle Turn`, `Toggle Active Icon`, `Toggle Hide`, затем вернуть в исходное состояние.
- **Ожидаемый результат:** На `.d1-icon` внутри `[data-testid="demo-header-icon-reactive"]` переключаются классы `--turn`, `--hide`, `--asPalette` и активная иконка.

### [TC-INT-003] Интерактив и клавиатурная активация кнопки в `#trailing`
- **Приоритет:** P1
- **Шаги:** Кликнуть по `Action`, перевести фокус, нажать `Enter` и `Space`.
- **Ожидаемый результат:** Счётчик `trailingClicks` увеличивается последовательно `0 -> 1 -> 2 -> 3`.

### [TC-INT-004] Реактивная смена контекста `area` (`header` <-> `compact`)
- **Приоритет:** P1
- **Шаги:** Нажать `area = compact`, затем `area = header`.
- **Ожидаемый результат:** Дочерний `<D1Area>` внутри `[data-testid="demo-header-area"]` переключает видимый текст `Area slot: #compact` <-> `Area slot: #header`.

### [TC-INT-005] Жизненный цикл монтирования (`Toggle Mount`)
- **Приоритет:** P2
- **Шаги:** Нажать `Toggle Mount` дважды, контролируя наличие `[data-testid="demo-header-lifecycle"]` и консоль.
- **Ожидаемый результат:** Компонент корректно удаляется и повторно монтируется без ошибок и утечек.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Пустые, пробельные, `undefined`, `0`, отрицательные числа и один символ
- **Приоритет:** P1
- **Шаги:** Проверить `demo-header-empty`, `demo-header-whitespace`, `demo-header-nullish`, `demo-header-zero`, `demo-header-numeric`, `demo-header-single-char`.
- **Ожидаемый результат:** Пустые/пробельные/`undefined` значения не создают `.d1-header__label`/`.d1-header__caption`; `0/0`, `-42/3.14` и `A/B` рендерятся точно.

### [TC-BND-002] Многоязычный заголовок + длинная подпись + встроенный бейдж (`demo-header-merged`)
- **Приоритет:** P1
- **Шаги:** Измерить позицию `<D1Badge label="New" overlap="static"/>` относительно `demo-header-merged` и границ окна.
- **Ожидаемый результат:** `position: static`, бейдж расположен строго внутри `#trailing` границ `Header` и вьюпорта.

### [TC-BND-003] Сверхдлинные неразрывные строки в узком контейнере (`demo-header-narrow`)
- **Приоритет:** P1
- **Шаги:** Проверить `scrollWidth` и `clientWidth` для 40×`A` и 40×`B` в контейнере `240px`.
- **Ожидаемый результат:** Текст переносится без горизонтального переполнения (`scrollWidth === clientWidth`).

### [TC-BND-004] XSS-устойчивость строковых пропсов (`demo-header-xss`)
- **Приоритет:** P0
- **Шаги:** Передать `<img src=x onerror=alert(1)>` и `<script>alert('xss')</script>` в `label` и `caption`.
- **Ожидаемый результат:** Теги экранируются как текст, `<img>` и `<script>` в DOM отсутствуют, JS не исполняется.

### [TC-BND-005] Unit, Integration, Design и Node SSR-тесты
- **Приоритет:** P1
- **Шаги:** Запустить `vitest run` для `Header` и зависимых конструкторов (`Block`, `Group`, `Page`, `PageArea`, `Section`).
- **Ожидаемый результат:** `100%` тестов пройдены в `jsdom` и изолированном `node` SSR-окружении.

---

## RSP — Адаптивность и респонсивное поведение

### [TC-RSP-001] Матрица вьюпортов (`1920`–`320`), `200%` zoom (`640px`) и WCAG `1.4.12` Text Spacing
- **Приоритет:** P1
- **Шаги:** Проверить `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`, reflow `640×400` и CSS-инъекцию WCAG `1.4.12`.
- **Ожидаемый результат:** Нулевое горизонтальное переполнение страницы и отсутствие клиппинга заголовков на всех ширинах.

### [TC-RSP-002] Читаемость переносов длинного заголовка с длинной подписью на `375px` и `320px`
- **Приоритет:** P2
- **Шаги:** Визуально проинспектировать перенос слов в `demo-header-merged` на `375×812` и `320×568`.
- **Ожидаемый результат:** Обычные слова не разрываются посередине (или зафиксировано расхождение при `nowrap` + `wrapAnywhere`).

---

## A11Y — Доступность и инклюзивность

### [TC-A11Y-001] Автоматизированный скан `axe-core` (WCAG 2.2 AA) в Light и Dark темах
- **Приоритет:** P1
- **Шаги:** Запустить `axe.run` в Chromium, Firefox и WebKit в светлой и тёмной темах.
- **Ожидаемый результат:** `0` нарушений `axe-core`, относящихся к компоненту `Header`.

### [TC-A11Y-002] Режимы подписи (`aria-live` vs `captionDecorative`) и связь `aria-labelledby`
- **Приоритет:** P1
- **Шаги:** Проверить DOM-атрибуты `demo-header-polite`, `demo-header-decorative` и `demo-header-a11y`.
- **Ожидаемый результат:** Обычная подпись имеет `aria-live="polite" aria-atomic="true"`, декоративная — `aria-hidden="true"`, заголовок — `id="demo-header-a11y-heading"`.

### [TC-A11Y-003] Фокус клавиатуры, видимый `:focus-visible` и размер интерактивной цели
- **Приоритет:** P1
- **Шаги:** Проверить размер кнопки `Action` (`>= 24×24px`) и стили `:focus-visible` / `outline`.
- **Ожидаемый результат:** Размер цели `>= 24×24px`, кольцо фокуса чётко различимо.

### [TC-A11Y-004] Поддержка `prefers-reduced-motion: reduce` и `forced-colors: active`
- **Приоритет:** P2
- **Шаги:** Включить эмуляцию обоих медиа-правил в Playwright.
- **Ожидаемый результат:** Длительность переходов обнуляется (`0s`), текст сохраняет читаемый системный цвет.

---

## LOG — Журналы, сеть и стабильность среды

### [TC-LOG-001] Чистота консоли, отсутствие `pageerror` и сетевых сбоев
- **Приоритет:** P1
- **Шаги:** Отслеживать `console`, `pageerror` и `requestfailed` на всём сценарии прогона в Chromium, Firefox и WebKit.
- **Ожидаемый результат:** `0` ошибок консоли, `0` непойманных исключений, `0` failed requests.
