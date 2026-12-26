# Спецификация визуального и функционального тестирования: `Carousel`

Компонент: `Carousel` ([src/constructors/Carousel](../../src/constructors/Carousel), [D1Carousel](../../../d1/src/components/Ui/Carousel/D1Carousel.vue))
Стенд: `http://127.0.0.1:5175/component-carousel` ([DemoCarouselPage.vue](../../../demo/src/pages/components/DemoCarouselPage.vue))
Целевые браузеры: Chromium (Puppeteer), встроенный браузерный просмотрщик (Antigravity `browser`), Firefox (попытка запуска через Puppeteer WebDriver BiDi), Safari/WebKit (проверка `safaridriver`), iOS Simulator (недоступен: `xcrun simctl` отсутствует).

## 1. Матрица покрытия

### VIS — Визуальный рендер и темы

- **`TC-VIS-001` (P0)**: Базовый рендер Light LTR (`1440×900`) — отображаются 5 слайдов, стрелки `inside`, пагинация `outside`, без наложений, обрезки и ошибок загрузки изображений.
- **`TC-VIS-002` (P1)**: Расположение стрелок (`inside`, `outside`, `top`, `bottom`) и пагинации (`outside`, `inside`, `top`), скрытие контролов (`showArrows=false`, `showPagination=false`, `hideDisabledArrows`, `hideArrowsIfFit`).
- **`TC-VIS-003` (P1)**: Типы пагинации через `carouselPaginationAttrs` (`bullet`, `dot`, `line`, `fraction`, `progressbar`, `dynamic`).
- **`TC-VIS-004` (P1)**: Режимы `snap`, `snapAlign`, `align` (`stretch`, `start`, `center`, `end` с разной высотой), `bleed`, `vertical`.
- **`TC-VIS-005` (P1)**: Тёмная тема (`.d1-dark`) и палитры D1 (`blue`, `emerald`, `rose`, `violet`, `amber`).
- **`TC-VIS-006` (P2)**: Пользовательские слоты (`#default`, `#item`, `#previous`, `#next`, `#autoplay`, `#pagination`).

### INT — Функциональность, взаимодействия и анимации

- **`TC-INT-001` (P0)**: Навигация стрелками «Вперёд» / «Назад», пагинацией и двусторонняя привязка `v-model:selected` (`1 → 2 → 3 → 5 → 1`).
- **`TC-INT-002` (P0)**: Клавиатурная навигация (`ArrowRight`, `ArrowLeft`, `Home`, `End`, вертикальные `ArrowDown`/`ArrowUp`, RTL-инверсия стрелок, блокировка при `control=false`).
- **`TC-INT-003` (P1)**: Покадровая проверка анимации (`requestAnimationFrame`) плавной прокрутки дорожки (`smooth`), а также прерывание/разворот быстрыми повторными кликами с корректным финальным выравниванием.
- **`TC-INT-004` (P1)**: Режим `loop` и автовоспроизведение (`autoplay: 1200`, `autoplayDirection`, `pauseOnHover`, `pauseOnFocus`, `pauseOnInteraction`, кнопка паузы/воспроизведения).
- **`TC-INT-005` (P1)**: Перетаскивание мышью (`drag=true`) с подавлением клика и очисткой при `pointercancel` / `window blur`.
- **`TC-INT-006` (P1)**: Прокрутка колесом (`wheel=true`, `snap="proximity"`) — преобразование `deltaY` в `scrollLeft`.
- **`TC-INT-007` (P1)**: Императивное API (`expose`: `next`, `previous`, `first`, `last`, `set(3)`, `play`, `pause`, `toggleAutoplay`, `update`, `readStatus`) и журнал событий (`change`, `reachStart`, `reachEnd`, `autoplayChange`).
- **`TC-INT-008` (P2)**: Жизненный цикл монтирования/размонтирования (`Toggle Mount` с `autoplay`, `loop`, `drag`).

### BND — Граничные значения и безопасность

- **`TC-BND-001` (P1)**: Пустой `list=[]` (без падений, 0 слайдов), единственный слайд (`hideArrowsIfFit` скрывает стрелки), коллекция из 12 слайдов с динамической пагинацией.
- **`TC-BND-002` (P1)**: Длинная неразрывная строка (`A`×48), многострочный текст, Unicode (вьетнамский, кириллица, emoji) без горизонтального переполнения.
- **`TC-BND-003` (P0)**: Защита от XSS (`<img src=x onerror="window.__xssExecuted=true">`) — строка экранируется, `window.__xssExecuted !== true`.
- **`TC-BND-004` (P2)**: Быстрая серия кликов по стрелке «Вперёд» на границах и с `loop`.

### RSP — Адаптивность, RTL и интервалы

- **`TC-RSP-001` (P0)**: Адаптивность на 6 вьюпортах (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) без горизонтального переполнения страницы.
- **`TC-RSP-002` (P1)**: RTL-режим (`dir="rtl"`): направление навигации стрелками, отрицательный `scrollLeft`, корректное центрирование пагинации `inside`.
- **`TC-RSP-003` (P2)**: Увеличенные интервалы текста (WCAG 1.4.12) и минимальный размер целей `>= 24×24 CSS px` (WCAG 2.5.8).

### A11Y — Доступность и инклюзивность

- **`TC-A11Y-001` (P0)**: Автоматический аудит `axe-core` WCAG 2.2 AA в Light и Dark (отделяя компонентные нарушения от известного глобального `document-title` оболочки `@dxtmisha/demo`).
- **`TC-A11Y-002` (P1)**: Роли и ARIA-атрибуты (`role="region"`, `aria-roledescription="carousel"`, `aria-controls` на стрелках и кнопке autoplay, `aria-pressed`, `aria-live`).
- **`TC-A11Y-003` (P1)**: `hideUnselected=true` выставляет `aria-hidden="true"`, `inert`, `tabindex="-1"` на неактивный слайд и блокирует фокус на вложенной кнопке.
- **`TC-A11Y-004` (P1)**: Эмуляция `prefers-reduced-motion: reduce` (`scroll-behavior: auto`, автовоспроизведение не запускается).
- **`TC-A11Y-005` (P1)**: Эмуляция `forced-colors: active` и видимый `:focus-visible` на `#track` при навигации `Tab`.

### LOG — Консоль, сеть и гидратация

- **`TC-LOG-001` (P0)**: Отсутствие `console.error`, `pageerror` и упавших сетевых запросов при загрузке и всех взаимодействиях.
- **`TC-LOG-002` (P1)**: SSR-изоморфизм (Vitest Node `Carousel.ssr.test.ts` и отсутствие ошибок гидратации в браузере).
