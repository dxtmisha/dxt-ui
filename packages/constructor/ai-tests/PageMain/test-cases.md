# Спецификация визуального и функционального тестирования: `PageMain` (`D1PageMain`)

- **Целевой компонент:** `D1PageMain` (`packages/d1/src/components/Ui/PageMain/D1PageMain.vue`) на базе конструктора `PageMain` (`packages/constructor/src/constructors/PageMain/`)
- **Демо-страница:** `packages/demo/src/pages/components/DemoPageMainPage.vue` (`/component-page-main`)
- **Язык отчёта:** Русский

---

## VIS — Визуальный рендеринг и соответствие дизайн-токенам

### [TC-VIS-001] Базовый рендеринг `D1PageMain` с глобальными отступами и вертикальным `gap`
- **Приоритет:** P0
- **Требование:** `D1PageMain` рендерит `<main class="d1-pageMain">` с `display: flex`, `flex-direction: column`, `box-sizing: border-box`, `padding-inline: var(--d1-layout-paddingX)`, `padding-block: var(--d1-layout-paddingY)`, `gap: var(--d1-layout-gapY)`.
- **Окружение:** Chromium (1440×900)
- **Шаги:**
  1. Открыть `/component-page-main`.
  2. Найти `[data-testid="demo-page-main-default"]`.
  3. Проверить тег, CSS-классы и вычисленные стили (`display`, `flexDirection`, `paddingLeft`, `paddingRight`, `paddingTop`, `paddingBottom`, `rowGap`).
- **Ожидаемый результат:** Тег `MAIN`, класс `d1-pageMain`, ненулевые отступы из `--d1-layout-paddingX`/`--d1-layout-paddingY` и `rowGap` из `--d1-layout-gapY`; отсутствие визуального наложения дочерних блоков и отсутствие коллизии с `<body class="d1-main">`.
- **Доказательства:** Скриншот и измеренные computed styles.

### [TC-VIS-002] Переопределение CSS-переменных `--d1-pageMain-paddingX`, `--d1-pageMain-paddingY`, `--d1-pageMain-gap`
- **Приоритет:** P1
- **Требование:** Компонент корректно реагирует на переопределение локальных CSS-токенов.
- **Окружение:** Chromium (1440×900)
- **Шаги:**
  1. Проверить вычисленные стили блоков `.demo-page-main-page__padding-none` и `.demo-page-main-page__spacing-large`.
- **Ожидаемый результат:** В первом `padding` = `0px`, во втором `padding-inline` = `48px`, `padding-block` = `32px`, `row-gap` = `24px`.
- **Доказательства:** Измеренные computed styles и скриншот.

---

## INT — Функциональное поведение и интерактивные состояния

### [TC-INT-001] Динамическое переключение `tag` и контекста `area` (интеграция с `D1Area`)
- **Приоритет:** P1
- **Требование:** Изменение `tag` меняет корневой HTML-тег, изменение `area` реактивно обновляет слот внутри вложенного `D1Area`.
- **Окружение:** Chromium (1440×900)
- **Шаги:**
  1. Проверить начальное состояние `[data-testid="demo-page-main-interactive"]`: тег `MAIN`, текст `#page`.
  2. Нажать `tag: section` и `area: content`.
  3. Нажать `tag: article` и `area: unknown`.
  4. Нажать `area: undefined`.
- **Ожидаемый результат:** Тег переключается `MAIN` → `SECTION` → `ARTICLE`; вложенный `D1Area` последовательно отображает `#page` → `#content` → `#default` → `#fallback (areaDefault)`.
- **Доказательства:** DOM-проверка и скриншот.

### [TC-INT-002] Прокидывание атрибутов/событий и `expose().elementHtml`
- **Приоритет:** P1
- **Требование:** Внешние атрибуты (`aria-label`, `data-testid`), обработчик `@click` и `expose().elementHtml` работают корректно.
- **Окружение:** Chromium (1440×900)
- **Шаги:**
  1. Кликнуть по `[data-testid="demo-page-main-exposed"]`.
  2. Нажать кнопку `Inspect elementHtml`.
- **Ожидаемый результат:** Счётчик `Click count` увеличивается с `0` до `1`, `Exposed elementHtml` отображает `<section class="d1-pageMain demo-page-main-page__frame">`.
- **Доказательства:** Текстовые значения на странице.

### [TC-INT-003] Жизненный цикл (Mount / Unmount)
- **Приоритет:** P2
- **Требование:** Чистое размонтирование и повторное монтирование без ошибок консоли.
- **Окружение:** Chromium (1440×900)
- **Шаги:**
  1. Нажать `Unmount PageMain`, убедиться что блок исчез.
  2. Нажать `Mount PageMain`, убедиться что блок вернулся и показывает `#lifecycle`.
- **Ожидаемый результат:** Чистое переключение без предупреждений и ошибок.

---

## BND — Граничные случаи и устойчивость

### [TC-BND-001] Пустой слот, длинные неразрывные строки, многоязычный текст и XSS-строка
- **Приоритет:** P1
- **Требование:** Пустой `D1PageMain` рендерится без ошибок; длинный текст и Unicode/Emoji не выходят за пределы узкого контейнера (`280px`); HTML-подобный текст экранирован.
- **Окружение:** Chromium (1440×900)
- **Шаги:**
  1. Проверить `[data-testid="demo-page-main-empty"]` — присутствует в DOM, `innerHTML === ''`.
  2. Проверить `.demo-page-main-page__narrow` — `scrollWidth <= clientWidth + 1`, текст `<img src=x onerror=alert(1)>` отображается как обычный текст, не выполняясь.
- **Ожидаемый результат:** Нет горизонтального переполнения и нет выполнения инъекции.

---

## RSP — Адаптивность

### [TC-RSP-001] Адаптивное изменение глобальных отступов `--d1-layout-paddingX` / `--d1-layout-gapY` на брейкпоинте `768px` (Desktop 1440×900 vs Mobile 375×812)
- **Приоритет:** P0
- **Требование:** На ширине `1440px` применяются `--d1-sys-spacing-grid-paddingX-lg` / `--d1-sys-spacing-grid-gapY-lg`, на `375px` — `--d1-sys-spacing-grid-paddingX-md` / `--d1-sys-spacing-grid-gapY-md`, без горизонтального скролла страницы.
- **Окружение:** Chromium (1440×900, 768×1024, 375×812)
- **Шаги:**
  1. Замерить `paddingLeft`, `paddingTop`, `rowGap` у `[data-testid="demo-page-main-default"]` на `1440×900`, `768×1024` и `375×812`.
  2. Проверить отсутствие горизонтального переполнения `document.documentElement.scrollWidth <= window.innerWidth`.
- **Ожидаемый результат:** Адаптивные отступы соответствуют токенам макета на каждом брейкпоинте; горизонтального переполнения нет.
- **Доказательства:** Скриншоты на `1440×900` и `375×812` + измеренные значения.

---

## A11Y — Доступность

### [TC-A11Y-001] Семантика `<main>`, `aria-label` и отсутствие коллизии стилей на `<body>`
- **Приоритет:** P1
- **Требование:** Базовый `D1PageMain` рендерит landmark `<main>`, `aria-label` прокидывается на корневой элемент, а `<body class="d1-main">` не получает `padding`/`gap` от `D1PageMain`.
- **Окружение:** Chromium (1440×900)
- **Шаги:**
  1. Проверить `tagName` и `aria-label` у `D1PageMain`.
  2. Проверить `getComputedStyle(document.body)` на отсутствие `padding` и `rowGap` от `.d1-pageMain`.
- **Ожидаемый результат:** `document.body` имеет `padding: 0px`, `D1PageMain` имеет корректный landmark и `aria-label`.

---

## LOG — Ошибки консоли, сети и гидрации

### [TC-LOG-001] Чистота консоли и сети при открытии и всех интерактивных переходах
- **Приоритет:** P0
- **Требование:** Ноль `console.error`, ноль `pageerror`, ноль `Vue warn`, ноль неудачных сетевых запросов.
- **Окружение:** Chromium (1440×900, 375×812)
- **Ожидаемый результат:** Все счётчики ошибок равны `0`.
