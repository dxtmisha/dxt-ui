# Спецификация визуального и функционального тестирования: `CarouselMultiple` (`D1CarouselMultiple`)

## 1. Общие сведения

- **Целевой компонент:** `D1CarouselMultiple` ([`packages/d1/src/components/Ui/CarouselMultiple/`](../../../d1/src/components/Ui/CarouselMultiple))
- **Конструктор:** `CarouselMultiple` ([`packages/constructor/src/constructors/CarouselMultiple/`](../../src/constructors/CarouselMultiple))
- **Демо-страница:** `http://127.0.0.1:5175/component-carousel-multiple` ([`DemoCarouselMultiplePage.vue`](../../../demo/src/pages/components/DemoCarouselMultiplePage.vue))
- **Storybook Docs:** `http://127.0.0.1:6006/?path=/docs/ui-carouselmultiple--docs`
- **Матрица браузеров:**
  - Chrome / Chromium (Blink — Puppeteer + встроенный `browser`) — полный прогон
  - Firefox (Gecko — Puppeteer WebDriver BiDi) — ключевые визуальные, геометрические, интерактивные, адаптивные и LOG проверки
  - Safari (WebKit — `safaridriver`) — ключевые междвижковые проверки
  - iOS Simulator — недоступен (`xcrun simctl` отсутствует)

## 2. Тест-кейсы

### VIS — Визуальное отображение и дизайн

- **`TC-VIS-001` (P0):** Базовый неконтролируемый (`cm-uncontrolled`) и контролируемый (`cm-basic`, `columns=3`, 10 слайдов) рендеринг — ненулевые высоты `viewport`/`track`, ровные пропорции фото и отсутствие обрезки.
- **`TC-VIS-002` (P0):** Условный `peek`: при `8 > 3` слайдов есть класс `--peek` и ширина карточки меньше, чем при `peek=false`; при `3 <= 3` слайдов класса `--peek` нет и карточки занимают всю ширину.
- **`TC-VIS-003` (P1):** Режимы `itemWidth="240px"` и `itemAuto` (смешанная ширина карточек `160–380px`), без утечки `width`/`background` в HTML-атрибуты `d1-carouselItem`.
- **`TC-VIS-004` (P1):** Расположение стрелок (`inside`, `outside`, `top`, `bottom`) и пагинации (`inside`, `outside`, `top`), контраст frosted-кнопок в `inside`, плюс все 6 типов пагинации (`bullet`, `dot`, `line`, `fraction`, `progressbar`, `dynamic`).
- **`TC-VIS-005` (P1):** Вертикальный режим (`vertical`, `columns=2`, `peek=true`), Dark Mode (`.d1-dark`) и RTL (`dir="rtl"`).
- **`TC-VIS-006` (P0):** Storybook Docs `http://127.0.0.1:6006/?path=/docs/ui-carouselmultiple--docs`: все карусели имеют ненулевые `viewportH`/`trackH`, нет обрезанных контролов, нет ошибок в консоли.
- **`TC-VIS-007` (P0):** Именованные слоты по `item.index` (`#promo`, `#cta`, `#flash-deal`, `#vip-pass`), `#default` и `#item` (`cm-slots`, `cm-named-slots`, `cm-commerce-products`, `cm-commerce-feed`) — отсутствие дублирования `<D1Image>` у слотовых слайдов при наличии фото-fallback для остальных элементов `list`, отсутствие атрибутов `index`/`title`/`badge` в DOM, отсутствие перекрытия текста стрелками.
- **`TC-VIS-008` (P1):** Кастомные иконки (`iconArrow*`, `iconPlay`/`iconPause`), `tag="section"`, проброшенные `button*Attrs`/`carouselItemAttrs` и локализованные тексты (`cm-custom-config`).

### INT — Интерактивность и переходы состояний

- **`TC-INT-001` (P0):** `v-model:selected` и переключение `columns` (`1 → 5`), реактивное ограничение `selected` при увеличении `columns`.
- **`TC-INT-002` (P0):** Режимы `step`: `'page'` (`columns=4`: `1 → 5 → 7`), `'overlap'` (`1 → 4 → 7`), числовой авто-лимит (`step=10, columns=4`: `1 → 5`).
- **`TC-INT-003` (P0):** Динамическое пересечение порога `peek` (`3 → 4 → 3`) и живые мутации коллекции (`+ Add Slide`, `- Remove Last`, `Reverse`, `Clear (0)`, `Reset (8)` в `cm-dynamic-list`).
- **`TC-INT-004` (P1):** Переключатели видимости (`showArrows`, `hideDisabledArrows`, `showPagination`, `showAutoplayControl`, `loop`) и переключение типов пагинации (`bullet` → `progressbar` → `dynamic`).
- **`TC-INT-005` (P1):** `autoplay` / пауза / `loop` и переключение `isPlaying` (включая `#autoplay` слот).
- **`TC-INT-006` (P0):** Перетаскивание указателем (`drag`) по карточкам с `<img>` (`cm-commerce-products`, `cm-commerce-feed`) и колесо (`wheel`): `-webkit-user-drag: none`, `dragstart` предотвращается, отпускание drag вне дорожки не блокирует клик по CTA (`Add to Cart`, `Save`, `Code: MULTI25`).
- **`TC-INT-007` (P1):** Императивное API (`expose`: `next`, `previous`, `first`, `last`, `set(4)`, `set(4, 'instant')`, `play`, `pause`, `toggleAutoplay`, `update`), покадровая проверка движения `rAF` и прерывания плавного скролла.

### BND — Граничные значения и безопасность

- **`TC-BND-001` (P1):** Пустой список (`0`), помещающиеся слайды (`2 / 3 col`) и стресс (`12` слайдов).
- **`TC-BND-002` (P0):** Безопасное экранирование XSS-строк, Unicode/emoji, вьетнамской диакритики и длинных неразрывных слов без утечки `title` в DOM-атрибуты `d1-carouselItem`.
- **`TC-BND-003` (P1):** Жизненный цикл mount / unmount без утечек и исключений.

### RSP — Адаптивность

- **`TC-RSP-001` (P0):** 6 ширин экрана (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`): отсутствие непреднамеренного горизонтального скролла страницы, включая e-commerce карточки и смешанную ленту.
- **`TC-RSP-002` (P1):** Динамический пересчёт числа колонок в `itemWidth` при изменении ширины экрана.

### A11Y — Доступность (WCAG 2.2 AA)

- **`TC-A11Y-001` (P0):** Автопроверка `axe-core` по всем `.d1-carouselMultiple` (0 нарушений).
- **`TC-A11Y-002` (P1):** Клавиатурная навигация (`Tab`, `ArrowRight`/`ArrowLeft`, `Home`/`End`, RTL реверс, `control=false`, игнорирование `ArrowUp`/`ArrowDown` в горизонтальной пагинации) + `aria-valuetext` на `progressbar` и `aria-setsize`/`aria-posinset` в `dynamic`.
- **`TC-A11Y-003` (P1):** Поддержка `prefers-reduced-motion: reduce` и `forced-colors: active`.
- **`TC-A11Y-004` (P1):** Размеры интерактивных целей (`>= 24×24px`).

### LOG — Рантайм, события и стабильность

- **`TC-LOG-001` (P0):** 0 ошибок консоли, 0 `pageerror`, 0 failed network requests на Demo и Storybook Docs.
- **`TC-LOG-002` (P1):** Проверка структуры событий `change`, `scroll`, `reachStart`, `reachEnd`, `autoplayChange`, `click`, `clickLite`.
