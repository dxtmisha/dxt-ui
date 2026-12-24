# Спецификация визуального и функционального тестирования: `Headroom` (`D1Headroom`)

- **Целевой компонент**: `Headroom` (`packages/constructor/src/constructors/Headroom/`, `packages/constructor/src/classes/Headroom/`) / `D1Headroom` (`packages/d1/src/components/Ui/Headroom/D1Headroom.vue`)
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoHeadroomPage.vue` (маршрут `/component-headroom`)
- **Матрица окружений**: Chromium (Blink), Firefox (Gecko), WebKit (Safari engine), а также встроенный браузер (baseline-проверка).
- **Viewport-ы**: Desktop `1440×900`, Tablet `768×1024`, Mobile `375×812`.

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Базовый рендеринг и липкое позиционирование
- **Приоритет**: P0
- **Предусловия**: Открыта `/component-headroom`, прокрутка контейнеров на `0`.
- **Шаги**:
  1. Проверить рендеринг секции «Basic Sticky Header» (`[data-testid="headroom-basic"]`).
  2. Нажать «Scroll Down» (`[data-testid="btn-basic-scroll-down"]`).
- **Ожидаемый результат**: `position: sticky`, `top: 0px`; заголовок остаётся приклеенным к верхней границе скролл-контейнера (`boundingBox.top === scrollerBox.top + borderTop`).
- **Артефакты**: Скриншот и замеры геометрии.

### [TC-VIS-002] Визуальное скрытие и появление в режиме `disappears`
- **Приоритет**: P0
- **Предусловия**: Секция «Disappears Mode», `Disappears: ON`.
- **Шаги**:
  1. Нажать «Scroll 120px Down» (`[data-testid="btn-disappears-down"]`).
  2. Нажать «Scroll 40px Up» (`[data-testid="btn-disappears-up"]`).
- **Ожидаемый результат**: При прокрутке вниз применяется класс `--disappears` и `--d1-headroom-sys-top < 0px`, сдвигая заголовок вверх за пределы видимой области; при прокрутке вверх заголовок смещается обратно вниз к `0px`.
- **Артефакты**: Скриншоты состояний hidden/revealed и `--d1-headroom-sys-top`.

### [TC-VIS-003] Прогрессивная трансформация (`--d1-headroom-sys-percent`)
- **Приоритет**: P1
- **Предусловия**: Секция «Transform Threshold», выбран порог `120`.
- **Шаги**:
  1. Нажать «Scroll 60px» (`[data-testid="btn-transform-scroll-60"]`).
  2. Нажать «Scroll 120px» (`[data-testid="btn-transform-scroll-120"]`).
- **Ожидаемый результат**: На `60px` `--d1-headroom-sys-percent` равен `0.5`, `--d1-headroom-sys-value` равен `60px`; на `120px` — `1` и `120px` соответственно, визуальный фон заголовка плавно насыщается.
- **Артефакты**: Скриншот и computed CSS custom properties.

### [TC-VIS-004] Внешний вид в тёмной теме (`.d1-dark`)
- **Приоритет**: P2
- **Предусловия**: Включена тёмная тема / класс `.d1-dark`.
- **Шаги**: Проверить контраст и читаемость заголовков и скроллеров на `/component-headroom`.
- **Ожидаемый результат**: Текст и границы корректно адаптируются к тёмной палитре без потери читаемости.

---

## INT — Функциональное поведение и состояния взаимодействия

### [TC-INT-001] Переключение `disappears` (`ON` ↔ `OFF`) и очистка стилей
- **Приоритет**: P0
- **Шаги**:
  1. Прокрутить вниз при `Disappears: ON`.
  2. Нажать `[data-testid="btn-disappears-toggle"]` для переключения в `OFF`.
- **Ожидаемый результат**: Инлайн-переменная `--d1-headroom-sys-top` удаляется, заголовок немедленно возвращается в `top: 0px`, прослушивание прокрутки останавливается (так как `transformThreshold === 0`).

### [TC-INT-002] Динамическая смена `transformThreshold` (`0`, `80`, `120`, `200`)
- **Приоритет**: P1
- **Шаги**: При прокрутке `120px` поочерёдно нажимать `[data-testid="btn-threshold-80"]`, `[data-testid="btn-threshold-200"]`, `[data-testid="btn-threshold-0"]`.
- **Ожидаемый результат**: `data-headroom-transform`, `--d1-headroom-sys-threshold` и `transformPercent` пересчитываются мгновенно; при `0` отслеживание отключается.

### [TC-INT-003] Форматы `scrollElement`: CSS-селектор, `HTMLElement` ref и `window`
- **Приоритет**: P1
- **Шаги**:
  1. Прокрутить `[data-testid="headroom-selector-scroller"]` на `90px`.
  2. Прокрутить `[data-testid="headroom-ref-scroller"]` на `90px`.
  3. Показать Window Headroom (`[data-testid="btn-window-toggle"]`) и прокрутить страницу.
- **Ожидаемый результат**: Все три формата корректно фиксируют `data-headroom="sticky"` и вычисляют `transformValue`.

### [TC-INT-004] Публичное API `expose` (`isSticky`, `getValues`, `update`)
- **Приоритет**: P1
- **Шаги**:
  1. Нажать «Scroll 100px» (`[data-testid="btn-expose-scroll-100"]`).
  2. Нажать «Call update()» и «Read getValues()».
- **Ожидаемый результат**: `value-expose-sticky` показывает `true`, `value-expose-values` отражает `value: 100`, `transformThreshold: 120`, `transformValue: 100`.

### [TC-INT-005] События `@headroom-scroll` и `@headroom-sticky` и их счётчики
- **Приоритет**: P1
- **Шаги**:
  1. Нажать «Scroll 80px» (`[data-testid="btn-events-scroll-80"]`).
  2. Нажать «Scroll Top» (`[data-testid="btn-events-reset"]`).
- **Ожидаемый результат**: При прокрутке вниз срабатывают `headroom-scroll` и `headroom-sticky` (`isSticky: true`), при возврате наверх срабатывает `headroom-sticky` (`isSticky: false`).

### [TC-INT-006] Жизненный цикл: условное монтирование и размонтирование (`v-if`)
- **Приоритет**: P1
- **Шаги**:
  1. Размонтировать компонент через `[data-testid="btn-lifecycle-toggle"]`.
  2. Прокрутить `[data-testid="headroom-lifecycle-scroller"]` на `80px`.
  3. Повторно смонтировать компонент.
- **Ожидаемый результат**: При размонтировании компонент удаляется из DOM без ошибок консоли; при повторном монтировании при прокрученном контейнере сразу вычисляется `data-headroom="sticky"`.

---

## BND — Граничные случаи, устойчивость и безопасность

### [TC-BND-001] Пустой слот и нулевой порог (`transformThreshold: 0`)
- **Приоритет**: P2
- **Шаги**: Проверить `[data-testid="headroom-empty"]` и прокрутить `[data-testid="headroom-zero-scroller"]`.
- **Ожидаемый результат**: Пустой `Headroom` рендерится без падений; при `disappears: false` и `transformThreshold: 0` атрибуты `data-headroom` не активируются.

### [TC-BND-002] Unicode, кириллица, вьетнамский, эмодзи, длинный текст и XSS-строка
- **Приоритет**: P1
- **Шаги**: Проверить `[data-testid="headroom-unicode-xss"]` и `[data-testid="headroom-narrow"]`.
- **Ожидаемый результат**: Строка `<img src=x onerror=alert(1)>` отображается как безопасный текст без выполнения скрипта; длинная непрерывная строка `AAAA...` переносится внутри узкого контейнера (`240px`) без горизонтального переполнения.

---

## RSP — Адаптивность и поведение на разных экранах

### [TC-RSP-001] Отображение и работа на Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`375×812`)
- **Приоритет**: P1
- **Шаги**: Изменить viewport и проверить отсутствие нежелательного горизонтального скролла страницы (`document.documentElement.scrollWidth <= window.innerWidth`), а также работу прокрутки в контейнерах.
- **Ожидаемый результат**: Скролл-контейнеры и заголовки `Headroom` корректно адаптируются на всех трёх разрешениях.

---

## A11Y — Доступность (WCAG 2.2 AA и WAI-ARIA)

### [TC-A11Y-001] Полиморфные теги, ARIA-роли и клавиатурная прокрутка
- **Приоритет**: P1
- **Шаги**:
  1. Проверить теги и роли у `headroom-tag-header`, `headroom-tag-nav`, `headroom-tag-div`, `headroom-tag-section`.
  2. Сфокусироваться (`Tab`) на `[data-testid="headroom-tag-reactive-scroller"]` и нажать `ArrowDown` / `PageDown`.
  3. Переключить тег через `[data-testid="btn-tag-nav"]`.
- **Ожидаемый результат**: Корневые теги и `aria-label` соответствуют пропсам; клавиатурная прокрутка сфокусированного контейнера обновляет `data-headroom="sticky"`.

---

## LOG — Здоровье runtime, консоль и ошибки

### [TC-LOG-001] Отсутствие ошибок консоли, исключений страницы и сбоев сети/SSR
- **Приоритет**: P0
- **Шаги**: Собрать все события `console.error`, `pageerror` и упавшие сетевые запросы за время прохождения всех сценариев.
- **Ожидаемый результат**: `0` `console.error`, `0` `pageerror`, `0` failed requests.
