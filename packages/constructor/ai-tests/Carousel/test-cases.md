# Спецификация визуального и функционального тестирования: `Carousel`

Компонент: `Carousel` ([src/constructors/Carousel](../../src/constructors/Carousel), [D1Carousel](../../../d1/src/components/Ui/Carousel/D1Carousel.vue))
Стенд: `http://127.0.0.1:5175/component-carousel` ([DemoCarouselPage.vue](../../../demo/src/pages/components/DemoCarouselPage.vue))
Storybook Docs: `http://127.0.0.1:6006/?path=/docs/ui-carousel--docs`
Целевые браузеры: Chrome / Chromium (Puppeteer + встроенный `browser`), Firefox (Puppeteer WebDriver BiDi), Safari / WebKit (`safaridriver`), iOS Simulator (недоступен: `xcrun simctl` отсутствует).

## 1. Матрица покрытия

### VIS — Визуальный рендер и темы

- **`TC-VIS-001` (P0)**: Базовый рендер Light LTR (`1440×900`) — отображаются 8 слайдов, стрелки `inside` с frosted-подложкой, пагинация `outside`, без наложений, обрезки и ошибок загрузки изображений.
- **`TC-VIS-002` (P1)**: Расположение стрелок (`inside`, `outside`, `top`, `bottom`) и пагинации (`outside`, `inside`, `top`), скрытие контролов (`showArrows=false`, `showPagination=false`, `hideDisabledArrows`, `hideArrowsIfFit`, `showAutoplayControl=false`).
- **`TC-VIS-003` (P1)**: Типы пагинации через `carouselPaginationAttrs` (`bullet`, `dot`, `line`, `fraction`, `progressbar`, `dynamic`).
- **`TC-VIS-004` (P1)**: Режимы `snap`, `snapAlign`, `align` (`stretch`, `start`, `center`, `end` с разной высотой), `bleed`, `vertical`.
- **`TC-VIS-005` (P1)**: Тёмная тема (`.d1-dark`) и палитры D1 (`blue`, `emerald`, `rose`, `violet`, `amber`).
- **`TC-VIS-006` (P1)**: Пользовательские слоты (`#default`, `#item`, `#previous`, `#next`, `#autoplay`, `#pagination`) — при использовании `#item` на списке с `image` не рендерится дублирующий `<D1Image>`, отображается только контент слота.
- **`TC-VIS-007` (P0)**: Реальные сценарии баннеров (`demo-carousel-hero-banners` и `demo-carousel-promo-banners`) — все 5 именованных слотов по `item.index` (`#hero-overlay`, `#split-product`, `#glass-card`, `#centered-campaign`, `#feature-grid`) + 6-й слайд fallback на стандартное фото `D1CarouselItem`, и 4 компактных промо-баннера через `#item`: ровно 1 картинка на промо-слайд (нет дубля справа), контрастные кнопки (`palette="white" outline` на тёмном фоне), отсутствие утечки `title`/`badge` в DOM-атрибуты `d1-carouselItem`.
- **`TC-VIS-008` (P0)**: Storybook Docs `http://127.0.0.1:6006/?path=/docs/ui-carousel--docs` — все карусели в историях и документации имеют ненулевую высоту (`viewportH`/`trackH > 0`), без обрезанных стрелок и консольных ошибок.

### INT — Функциональность, взаимодействия и анимации

- **`TC-INT-001` (P0)**: Навигация стрелками «Вперёд» / «Назад», пагинацией и двусторонняя привязка `v-model:selected` (`1 → 2 → 3 → 5 → 8 → 1`).
- **`TC-INT-002` (P0)**: Клавиатурная навигация (`ArrowRight`, `ArrowLeft`, `Home`, `End`, вертикальные `ArrowDown`/`ArrowUp`, RTL-инверсия стрелок, блокировка при `control=false`).
- **`TC-INT-003` (P1)**: Покадровая проверка анимации (`requestAnimationFrame`) плавной прокрутки дорожки (`smooth`), а также прерывание/разворот быстрыми повторными кликами с корректным финальным выравниванием.
- **`TC-INT-004` (P1)**: Режим `loop` и автовоспроизведение (`autoplay: 1200`, `autoplayDirection`, `pauseOnHover`, `pauseOnFocus`, `pauseOnInteraction`, кнопка паузы/воспроизведения).
- **`TC-INT-005` (P0)**: Перетаскивание мышью (`drag=true`) — плавный сдвиг `scrollLeft`, подавление синтетического клика, очистка при `pointercancel` / `window blur`, **плюс регрессия по `<img>` и CTA**: drag поверх `<img>` вызывает `event.preventDefault()` на `dragstart` (нет браузерного ghost-drag), `-webkit-user-drag: none` применён на `img`, а отпускание drag вне дорожки не блокирует последующий клик по CTA-кнопке (`Shop Collection`, `Code: TRAIL40`).
- **`TC-INT-006` (P1)**: Прокрутка колесом (`wheel=true`, `snap="proximity"`) — преобразование `deltaY` в `scrollLeft`.
- **`TC-INT-007` (P1)**: Императивное API (`expose`: `next`, `previous`, `first`, `last`, `set(3)`, `play`, `pause`, `toggleAutoplay`, `update`, `readStatus`) и журнал событий (`change`, `reachStart`, `reachEnd`, `autoplayChange`).
- **`TC-INT-008` (P2)**: Жизненный цикл монтирования/размонтирования (`Toggle Mount` с `autoplay`, `loop`, `drag`).
- **`TC-INT-009` (P1)**: Интерактивные действия в баннерах — переключение всех 6 слайдов (`Hero Overlay` → `Plain Photo Fallback`), клик по CTA-кнопкам и копирование промокода (`Code: TRAIL40` → `Copied: TRAIL40`) обновляют readout `Last CTA` без ложного срабатывания drag.

### BND — Граничные значения и безопасность

- **`TC-BND-001` (P1)**: Пустой `list=[]` (без падений, 0 слайдов), единственный слайд (`hideArrowsIfFit` скрывает стрелки), коллекция из 12 слайдов с динамической пагинацией.
- **`TC-BND-002` (P1)**: Длинная неразрывная строка (`A`×48), многострочный текст, Unicode (вьетнамский, кириллица, emoji) без горизонтального переполнения.
- **`TC-BND-003` (P0)**: Защита от XSS (`<img src=x onerror="window.__xssExecuted=true">`) — строка экранируется, `window.__xssExecuted !== true`; системные/прототипные ключи `item.index` (`__proto__`, `constructor`, `default`) не перехватывают слоты.
- **`TC-BND-004` (P2)**: Быстрая серия кликов по стрелке «Вперёд» на границах и с `loop`.

### RSP — Адаптивность, RTL и интервалы

- **`TC-RSP-001` (P0)**: Адаптивность на 6 вьюпортах (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) без горизонтального переполнения страницы, включая Hero Banners и Promo Banners.
- **`TC-RSP-002` (P1)**: RTL-режим (`dir="rtl"`): направление навигации стрелками, отрицательный `scrollLeft`, корректное центрирование пагинации `inside`.
- **`TC-RSP-003` (P2)**: Увеличенные интервалы текста (WCAG 1.4.12) и минимальный размер целей `>= 24×24 CSS px` (WCAG 2.5.8).

### A11Y — Доступность и инклюзивность

- **`TC-A11Y-001` (P0)**: Автоматический аудит `axe-core` WCAG 2.2 AA в Light и Dark (отделяя компонентные нарушения от известного глобального `document-title` оболочки `@dxtmisha/demo`).
- **`TC-A11Y-002` (P1)**: Роли и ARIA-атрибуты (`role="region"`, `aria-roledescription="carousel"`, `aria-controls` на стрелках и кнопке autoplay, `aria-pressed`, `aria-live`).
- **`TC-A11Y-003` (P1)**: `hideUnselected=true` выставляет `aria-hidden="true"`, `inert`, `tabindex="-1"` на неактивный слайд и блокирует фокус на вложенной кнопке.
- **`TC-A11Y-004` (P1)**: Эмуляция `prefers-reduced-motion: reduce` (`scroll-behavior: auto`, автовоспроизведение не запускается).
- **`TC-A11Y-005` (P1)**: Эмуляция `forced-colors: active` и видимый `:focus-visible` на `#track` при навигации `Tab`.
- **`TC-A11Y-006` (P1)**: Проверка доработок `CarouselPagination` — `aria-valuetext` на `progressbar`, `aria-setsize` / `aria-posinset` в `dynamic`-пагинации (10 и 12 слайдов), игнорирование `ArrowUp`/`ArrowDown` на горизонтальной пагинации.

### LOG — Консоль, сеть и гидратация

- **`TC-LOG-001` (P0)**: Отсутствие `console.error`, `pageerror` и упавших сетевых запросов при загрузке и всех взаимодействиях на Demo и Storybook Docs.
- **`TC-LOG-002` (P1)**: SSR-изоморфизм (Vitest Node `Carousel.ssr.test.ts` и отсутствие ошибок гидратации в браузере).
