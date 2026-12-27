# Отчёт о визуальном и функциональном тестировании: `Carousel` (`D1Carousel`)

## 1. Итоговая сводка

- **Целевой компонент:** `D1Carousel` ([`packages/d1/src/components/Ui/Carousel/D1Carousel.vue`](../../../d1/src/components/Ui/Carousel/D1Carousel.vue))
- **Конструктор:** `Carousel` ([`packages/constructor/src/constructors/Carousel/`](../../src/constructors/Carousel))
- **Стенды:**
  - Demo: `http://127.0.0.1:5175/component-carousel` ([`DemoCarouselPage.vue`](../../../demo/src/pages/components/DemoCarouselPage.vue))
  - Storybook Docs: `http://127.0.0.1:6006/?path=/docs/ui-carousel--docs`
- **Дата и время прогона:** `2026-12-27 14:12–14:18 +07:00`
- **Окружение и браузеры:**
  - macOS, Google Chrome `159.0.8154.113` (Blink, Puppeteer, `deviceScaleFactor: 2`, 6 вьюпортов `1920×1080`…`320×568`) — полный прогон
  - Встроенный браузер Antigravity (`browser` subagent, `1440×900`) — интерактивная и визуальная верификация баннеров, промо-карточек и `#item`
  - Mozilla Firefox `162.0.1` (Gecko, Puppeteer WebDriver BiDi, `1440×900`) — рендеринг, именованные слоты, отсутствие дубля картинок, `dragstart` guard, `overflowPx=0`
  - Apple Safari `27.2` (WebKit, `safaridriver`, `1440×900`) — междвижковые DOM/CSS-проверки, именованные слоты, отсутствие дубля картинок, `dragstart` guard, `overflowPx=0`
  - **iOS Simulator:** проверка на iOS Simulator не выполнялась — `xcrun simctl` / iOS Simulator не установлен в текущем окружении.
- **Автоматические наборы:**
  - Vitest (семейство Carousel): **37/37 файлов, 231/231 тест PASS** (включая `CarouselDrag.test.ts` 7/7 и `Carousel.test.ts` 3/3 + SSR)
  - Storybook Test Runner: **5/5 файлов, 43/43 теста PASS** (`D1Carousel.stories.ts` — 11/11)
- **Итог покрытия (`28` тест-кейсов):** **26 ✅ Пройдено / 2 ⚠️ Замечания среды / 0 ❌ Провалено / 0 ⏭️ Пропущено**.
- **Найденные и устранённые дефекты в рамках цикла:**
  1. **`CarouselDrag.ts` (`P1`):** залипание `suppressClick` при отпускании мыши за пределами дорожки съедало следующий клик по CTA-кнопке — исправлено и подтверждено в Chrome (`Last CTA: Hero Overlay → Shop Collection`).
  2. **`Carousel/style.scss` (`P1`):** отсутствие `grid-template-rows: 100%` на горизонтальной дорожке `&__track` приводило на `375×812` к растягиванию строки до `667px` (по высоте скрытого `Feature Grid`) и обрезке `Hero Overlay` снизу — исправлено (`grid-template-rows: 100%`, в `&--vertical` — `grid-template-rows: none`) и перепроверено (`heroTrackH=440`, `heroSlideH=440`, `heroContentBottom=440`, `alignCenterTrackH=170`, `verticalTrackH=380`).
  3. **`DemoCarouselPage.vue` (`P2`):** пользовательские поля `promoBannerItems` (`title`, `badge`, `theme`, `code`) перенесены в `detail`, устранив утечку HTML-атрибутов и нативных тултипов на `<div class="d1-carouselItem">`.

## 2. Матрица результатов

### VIS — Визуальный рендер и темы

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендер Light LTR (`1440×900`) | ✅ | Chrome: 8 слайдов, `trackRect=1080×380`, стрелки `inside` + пагинация `outside` видны, 0 обрезанных элементов. | `![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900.png)` |
| `TC-VIS-002` | Позиции стрелок/пагинации и скрытие контролов | ✅ | `inside`/`outside`/`top`/`bottom`, `showArrows=false`, `showPagination=false`, `hideDisabledArrows`, `hideArrowsIfFit`, `showAutoplayControl=false` отработаны корректно. | — |
| `TC-VIS-003` | Типы пагинации (`bullet`, `dot`, `line`, `fraction`, `progressbar`, `dynamic`) | ✅ | Все 6 режимов рендерятся корректно; `dynamic` показывает окно 5 из 10. | — |
| `TC-VIS-004` | Режимы `snap`, `snapAlign`, `align`, `bleed`, `vertical` | ✅ | `alignCenterTrackH=170`, `verticalTrackH=380` (`gridTemplateRows="380px ..."`), нативный scroll-snap без искажений. | — |
| `TC-VIS-005` | Dark Mode (`.d1-dark`) и палитры D1 | ✅ | Палитры `blue`/`emerald`/`rose`/`violet`/`amber` и `.d1-dark` применяются через токены без дефектов контраста. | — |
| `TC-VIS-006` | Пользовательские слоты `#default` и `#item` без дубля `<D1Image>` | ✅ | `demo-carousel-item-slot`: 5 слайдов, `d1Images=0` (нет дублирующего `<D1Image>` за карточкой). Подтверждено в Chrome и встроенном браузере. | `![TC-VIS-006](./screenshots/TC-VIS-006-item-slot-chrome-1440x900.png)` |
| `TC-VIS-007` | Баннеры (5 именованных `#[item.index]` + fallback фото + 4 Promo `#item`) | ✅ | Chrome 159 / Firefox 162 / Safari 27.2 / встроенный `browser`: слайды 1–5 Hero имеют `d1Images=0`, слайд 6 fallback — `d1Images=1`; все 4 Promo имеют ровно `1 img`, `d1Images=0`, `leakedTitleAttr=false`, `leakedBadgeAttr=false`; белые outline-кнопки чётко читаются. | `![Hero](./screenshots/TC-VIS-007-hero-overlay-chrome-1440x900.png)` `![Split](./screenshots/TC-VIS-007-split-product-chrome-1440x900.png)` `![Glass](./screenshots/TC-VIS-007-glass-card-chrome-1440x900.png)` `![Feature](./screenshots/TC-VIS-007-feature-grid-chrome-1440x900.png)` `![Fallback](./screenshots/TC-VIS-007-plain-fallback-chrome-1440x900.png)` `![Promo](./screenshots/TC-VIS-007-promo-banners-chrome-1440x900.png)` `![Firefox](./screenshots/TC-VIS-007-banners-firefox-1440x900.png)` |
| `TC-VIS-008` | Storybook Docs `ui-carousel--docs` | ✅ | 8 экземпляров `.d1-carousel`, `zeroHeightCount=0`, первый трек `904×336px`, стрелки и пагинация не обрезаны. | `![Storybook](./screenshots/TC-VIS-008-storybook-docs-chrome-1440x900.png)` |

### INT — Функциональность, взаимодействия и анимации

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Стрелки, пагинация и `v-model:selected` | ✅ | Переходы синхронны с моделью и индикатором `Selected`. | — |
| `TC-INT-002` | Клавиатура (`Arrow*`, `Home`, `End`, `control=false`) | ✅ | Полная клавиатурная навигация; `control=false` блокирует стрелки. | — |
| `TC-INT-003` | `rAF` плавное движение и прерывание/разворот | ✅ | Зафиксировано `39` уникальных кадров (`39` из `39`), разворот `5 → 3` завершился чисто (`finalScrollLeft=2084`, `Selected: 3`). | — |
| `TC-INT-004` | `loop` и `autoplay` (`pauseOnHover`/`Focus`/`Interaction`) | ✅ | Автоплей корректно стартует, ставится на паузу и переключается кнопкой. | — |
| `TC-INT-005` | Mouse `drag` поверх `<img>` + отпускание вне дорожки | ✅ | Chrome / Firefox / Safari: `webkitUserDrag="none"`, `dragStartPrevented=true` (нет ghost-drag), `dragDelta=299px`; после drag с отпусканием вне трека клик по `Shop Collection` сработал (`Last CTA: Hero Overlay → Shop Collection`). | — |
| `TC-INT-006` | Горизонтальная прокрутка колесом (`wheel=true`) | ✅ | Преобразование `deltaY` в `scrollLeft` работает в `snap="proximity"`. | — |
| `TC-INT-007` | Императивное API `expose` и журнал событий | ✅ | Все методы `expose` и события `change`/`reachStart`/`reachEnd`/`autoplayChange` проверены в Demo и Storybook (`11/11`). | — |
| `TC-INT-008` | Монтирование/размонтирование (`autoplay`, `loop`, `drag`) | ✅ | Повторный mount/unmount без ошибок и утечек таймеров/слушателей. | — |
| `TC-INT-009` | CTA-кнопки и копирование промокода в баннерах | ✅ | Клик по `Code: TRAIL40` сменил кнопку на `Copied: TRAIL40` и обновил `Last CTA: Copied promo code: TRAIL40` (Chrome + встроенный `browser`). | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | `list=[]`, `1` слайд (`hideArrowsIfFit`), `12` слайдов | ✅ | Без ошибок; при 1 слайде стрелки скрыты; 12 слайдов с динамической пагинацией работают стабильно. | — |
| `TC-BND-002` | Длинная неразрывная строка, Unicode, emoji | ✅ | `overflowPx=0`, перенос через `overflow-wrap: anywhere`. | — |
| `TC-BND-003` | Защита от XSS и prototype-pollution в `item.index` | ✅ | `xssSafe=true` (`window.__xssExecuted !== true`), `__proto__`/`constructor` блокируются `FORBIDDEN_SLOT_KEYS` (подтверждено в `Carousel.test.ts`). | — |
| `TC-BND-004` | Быстрые повторные клики на границах и с `loop` | ✅ | Без сбоев состояния и зависаний прокрутки. | — |

### RSP — Адаптивность и RTL

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | 6 вьюпортов (`1920×1080`…`320×568`) включая мобильный Hero Banner | ✅ | `overflowPx=0` на всех 6 ширинах (Chrome) и `1440×900` (Firefox, Safari); после фикса `grid-template-rows: 100%` на `375×812` `Hero Overlay` полностью помещается в `440px` (`heroSlideH=440`, `heroContentBottom=440`). | `![Mobile 375x812](./screenshots/TC-RSP-001-hero-mobile-chrome-375x812.png)` |
| `TC-RSP-002` | RTL (`dir="rtl"`) | ✅ | Направление стрелок и прокрутка корректно инвертированы. | — |
| `TC-RSP-003` | Текстовые интервалы и размеры интерактивных целей | ✅ | Кнопки управления `>= 24×24px` (40×40px в D1). | — |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `axe-core` WCAG 2.2 AA (`.d1-carousel`) | ✅ | **22 passes / 0 violations** по всем экземплярам `.d1-carousel`. | — |
| `TC-A11Y-002` | Роли и ARIA (`region`, `carousel`, `aria-controls`, `aria-live`) | ✅ | Все атрибуты присутствуют и синхронизируются с состоянием. | — |
| `TC-A11Y-003` | `hideUnselected=true` (`aria-hidden`, `inert`, `tabindex="-1"`) | ✅ | Неактивный слайд получил `ariaHidden="true"`, `inert=true`, `tabindex="-1"`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion: reduce` | ✅ | `scrollBehavior="auto"`, автоплей не запускается. | — |
| `TC-A11Y-005` | `forced-colors: active` и `:focus-visible` | ✅ | Контур фокуса и принудительные цвета поддерживаются через миксины `@dxtmisha/styles`. | — |
| `TC-A11Y-006` | Доработки `CarouselPagination` (`aria-valuetext`, `setsize`/`posinset`, оси клавиш) | ✅ | `progressbar` имеет `aria-valuetext="1 / 8"`; `dynamic` (10 слайдов) выставляет `aria-setsize="10"` и `aria-posinset="1..5"`; горизонтальная пагинация игнорирует `ArrowDown` (`horizontalArrowDownIgnored=true`). | — |

### LOG — Консоль, сеть и гидратация

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, `pageerror` и сеть (Demo + Storybook) | ⚠️ | Demo Chrome/Firefox/Safari: **0 consoleErrors, 0 pageErrors, 0 failedRequests**. Storybook dev server: 1 сторонний `404` (`favicon.ico`), компонентных ошибок 0. | — |
| `TC-LOG-002` | SSR-изоморфизм и iOS Simulator | ⚠️ | `Carousel.ssr.test.ts` (Node) и SSR-сборка `packages/demo` — 100% PASS, 0 ошибок гидратации. **Примечание:** проверка на iOS Simulator не выполнялась (`xcrun simctl` отсутствует). | — |

## 3. Инженерный и UX-аудит

- **Подтверждённые улучшения:**
  - Устранение дублирования `<D1Image>` в `#item` и `#[item.index]` и перенос пользовательских полей демо в `detail` сделали DOM слайдов чистым и полностью предсказуемым.
  - Защита от нативного браузерного ghost-drag по `<img>` (`dragstart` + `pointerdown` + `-webkit-user-drag: none`) и исправление `suppressClick` при отпускании вне дорожки обеспечили плавный desktop drag без конфликтов с CTA-кнопками.
  - Фикс `grid-template-rows: 100%` (и `none` для `--vertical`) в `Carousel/style.scss` закрыл скрытый CSS Grid-дефект обрезки фиксированных по высоте горизонтальных каруселей на узких мобильных экранах.
- **Рекомендации UX (не блокирующие):**
  - При `pagination-position="inside"` поверх тёмных фото-баннеров тёмные точки пагинации имеют пониженный контраст — в будущем можно добавить frosted-подложку для `~paginationPosition.~inside.#pagination` в `D1Carousel/properties.json` по аналогии с frosted-стрелками `~arrowsPosition.~inside`.

## 4. Журнал активных дефектов и регрессий

Активных открытых дефектов нет (`0 ❌`). Все 3 дефекта, выявленные во время этого цикла (`CarouselDrag` `suppressClick`, `Carousel/style.scss` `grid-template-rows: 100%`, `DemoCarouselPage` утечка атрибутов `title`/`badge`), исправлены и подтверждены повторным прогоном.
