# Отчёт о визуальном и функциональном тестировании: `CarouselItem`

## 1. Краткое резюме

| Параметр | Значение |
| --- | --- |
| Компонент | `CarouselItem` ([src/constructors/CarouselItem](../../src/constructors/CarouselItem), [D1CarouselItem](../../../d1/src/components/Ui/CarouselItem/D1CarouselItem.vue)) |
| Стенд | `http://127.0.0.1:4173/component-carousel-item` ([DemoCarouselItemPage.vue](../../../demo/src/pages/components/DemoCarouselItemPage.vue)) |
| Дата прогона (регресс после P1–P3) | 25.12.2026 (UTC+7) |
| Ревизия Git | `787614439` + применённые правки `CarouselItem`, `DemoCarouselItemPage.vue`, сборок `@dxtmisha/constructor` и `@dxtmisha/d1` |
| Браузеры и окружение | macOS (`darwin` arm64); Playwright: Chromium `159.0.8154.113` (`channel: chrome`), Firefox `162.0.1`, WebKit `27.2`; эмуляция `reducedMotion: 'reduce'`, `forcedColors: 'active'`; вьюпорты `320×568` — `1920×1080`; темы Light / Dark; LTR / RTL |
| Бэкенд / моки | Не используются (чистый UI-компонент со статическими SVG `data:image/svg+xml`) |
| Покрытие кейсов | **27 кейсов / 100% матрицы в Chromium, ключевой и кроссбраузерной матрицы в Firefox и WebKit**: **25 ✅ / 2 ⚠️ / 0 ❌** |
| Код-ревью | [code_review_CarouselItem_entity.md](./code_review_CarouselItem_entity.md) — **A (100/100)** |

**Ограничения среды (iOS Simulator и прочее):**
- **iOS Simulator не запускался:** команда `xcrun simctl list devices` завершилась ошибкой `xcrun: error: unable to find utility "simctl", not a developer tool or in PATH` (Xcode Developer Tools не активен). Кросс-движковая совместимость движка Safari проверена в `WebKit 27.2`.
- Настоящий Windows High Contrast и аппаратный скринридер (VoiceOver/NVDA) не запускались.

---

## 2. Матрица результатов

### VIS — Визуальный рендер и темы

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый рендер слайдов, фоновых SVG-изображений и подписей (Light LTR, `1440×900`) | ✅ | Chromium 159 / Firefox 162 / WebKit 27.2: все 23 элемента `.d1-carouselItem` отрисованы без наложений и обрезки; баннеры `1280×180`, подписи `color: #ffffff` поверх SVG читаемы | [Light top](./screenshots/TC-VIS-001-chromium-light-top-1440x900.png) · [Full](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) · [Firefox](./screenshots/TC-VIS-005-firefox-light-top-1440x900.png) · [WebKit](./screenshots/TC-VIS-005-webkit-light-top-1440x900.png) |
| `TC-VIS-002` | Атрибуты изображения `cover` и `contain` (`Image & Image Attributes`) | ✅ | Во всех 3 движках: слайд `1/2` (`d1-image--size--cover`) заполняет `632×180`; слайд `2/2` (`d1-image--size--contain`) центрирован с полями, пропорции сохранены | [Full](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |
| `TC-VIS-003` | Тёмная тема (`.d1-dark`) и контраст слайдов-ссылок `<a>` (`href` / `to`) | ✅ | Исправлено: после добавления `color: inherit; text-decoration: none` все 4 элемента `a.d1-carouselItem` во всех 3 движках наследуют `rgba(248, 250, 252, 0.8)`, `textDecorationLine: none`; `0` нарушений `color-contrast` в `axe-core` | [Dark links](./screenshots/TC-VIS-003-chromium-dark-links-1440x900.png) · [Dark full](./screenshots/TC-VIS-003-chromium-dark-full-1440x900.png) |
| `TC-VIS-004` | Выравнивание `snap` (`start`, `center`, `end`, `none`) | ✅ | Chromium / Firefox / WebKit: `scrollSnapAlign` на 4 карточках ровно `start`, `center`, `end`, `none`; размеры `308×128 px` | [Light top](./screenshots/TC-VIS-001-chromium-light-top-1440x900.png) |
| `TC-VIS-005` | Пропорции подписей и `<DemoBox>` внутри слайдов стенда | ✅ | Исправлено: в `Skeleton` лишняя рамка `.demo-box` убрана, заголовок `40px` лежит на SVG `180px`; в `Boundary` карточки `.demo-carousel-item-page__box` растянуты до `height: 156px` вровень с рядом | [Skeleton OFF](./screenshots/TC-VIS-004-chromium-skeleton-off.png) · [Boundary](./screenshots/TC-INT-002-chromium-hide-unselected.png) |

### INT — Функциональность и состояния

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Переключение `activeSlide` (`1 → 2 → 0 → 1`) и скролл трека в LTR | ✅ | Все 3 движка: `Active Slide`: `1 → 2 → 0 → 1`; `trackScrollLeft`: `0 → 1296 → 2592 → 0`; активный слайд получает `.d1-carouselItem--selected` и выравнивается по `leftInTrack: 0` | [Slide 2](./screenshots/TC-INT-001-chromium-slide2-1440x900.png) |
| `TC-INT-002` | Режим `hideUnselected` для невыбранного и выбранного слайда (`promo-4`) | ✅ | Все 3 движка: при `isSelected: false` + `hideUnselected: true` слайд получает `aria-hidden="true"`, `inert`, `tabindex="-1"`, фокус на вложенной `D1Button` заблокирован (`btnFocusable: false`) | [Hide state](./screenshots/TC-INT-002-chromium-hide-unselected.png) |
| `TC-INT-003` | Переключение состояния `Skeleton` (`D1Skeleton :active`) | ✅ | Все 3 движка: обёртка `.d1-skeleton` переключает `aria-busy="true"→"false"`, `inert`, `.d1-skeleton--active`; сам слайд переключает `.d1-skeleton__background` | [Skeleton OFF](./screenshots/TC-VIS-004-chromium-skeleton-off.png) |
| `TC-INT-004` | События `clickLite`, `@load` и `expose` API (`isSelected`, `getSlide`, `getValue`, `getDetail`) | ✅ | Все 3 движка: на старте `Event Name: load`; клик по углу `promo-4` даёт `clickLite` с `{"type":"click","value":"promo-4","detail":{"section":"hero"}}`; `Read Expose API` возвращает актуальный `expose` | [Hide state](./screenshots/TC-INT-002-chromium-hide-unselected.png) |
| `TC-INT-005` | Клавиатура `Enter`/`Space` на `<div tabindex="0" click>` и изоляция клика вложенной `D1Button` | ✅ | Исправлено: при клике по `Focusable Slide Content` счётчик `Nested Button Clicks` растёт `0 → 1`, а `Event Name` остаётся `load` (во всех 3 движках); затем `Enter` / `Space` на сфокусированном слайде меняют `Event Name` на `clickLite` | [Focus](./screenshots/TC-A11Y-005-chromium-focus-visible.png) |
| `TC-INT-006` | Ссылки `href` (внешняя) и `to` (строка и объект маршрутизатора) | ✅ | Все 3 движка: `href="https://example.com"` с `target="_blank" rel="noopener noreferrer"`; клик по `Router Link String` переводит URL на `?slide=string` | — |
| `TC-INT-007` | Монтирование и демонтирование (`Toggle Mount`) | ✅ | Все 3 движка: `.d1-carouselItem` изменяется `23 → 22 → 23`, статус `Mounted: true → false → true`, ошибок нет | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Числовой `0`, пустые строки (`""`), `undefined`, отрицательные (`-1`, `-1.5`) | ✅ | Все 3 движка: `0` сохраняется (`data-value="0"`, `aria-label="0 / 3"`); пустые слайды рендерятся стабильно; `-1` и `-1.5` выводят `aria-label="-1"`, `data-value="-1.5"` | [Full](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |
| `TC-BND-002` | Длинная неразрывная строка (`A`×48) в контейнере `200px` | ✅ | Все 3 движка: `clientWidth = 146 px`, `scrollWidth = 146 px`, переносится без переполнения (`narrowWrapOverflow: false`) | [Hide/Boundary](./screenshots/TC-INT-002-chromium-hide-unselected.png) |
| `TC-BND-003` | XSS (`<img src=x onerror=alert(1)>`), вьетнамский текст, кириллица и emoji | ✅ | `window.__xssExecuted === false` во всех 3 движках; тег экранирован, диакритика и emoji отображены верно | [Hide/Boundary](./screenshots/TC-INT-002-chromium-hide-unselected.png) |
| `TC-BND-004` | Односимвольный слайд (`A / 1`) и пользовательский тег `tag="article"` в `role="list"` | ✅ | Все 3 движка: `<div role="list">` оборачивает `<article role="listitem" aria-label="Featured promotional slide" aria-roledescription="slide">` | [Full](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |

### RSP — Адаптивность, RTL и интервалы

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Адаптивность LTR (`320×568`, `375×812`, `768×1024`, `1024×768`, `1920×1080`) | ✅ | Все 3 движка на 5 вьюпортах: `overflowX: false` (`docScrollW === winW`) | [Mobile 320px](./screenshots/TC-RSP-001-chromium-mobile-320x568.png) |
| `TC-RSP-002` | RTL-режим (`Direction: RTL`, `1440×900` и `320×568`, скролл трека) | ✅ | Все 3 движка: `dir="rtl"`, `overflowX: false` (`1440`, `320`); `trackScrollLeft` `0 → -1296 → -2592 → 0`, выбранный слайд выравнивается по `leftInTrack: 0` | [RTL Desktop](./screenshots/TC-RSP-002-chromium-rtl-desktop-1440x900.png) · [RTL 320px](./screenshots/TC-RSP-003-chromium-rtl-mobile-320x568.png) |
| `TC-RSP-003` | Увеличенные интервалы текста (WCAG 1.4.12) | ✅ | Chromium 159: `docOverflow: false`, `overflowItems: 0` | — |
| `TC-RSP-004` | Размер интерактивных целей >= `24×24 CSS px` (WCAG 2.5.8) | ✅ | Все 3 движка на 5 вьюпортах: `smallTargetsUnder24: 0` | — |

### A11Y — Доступность и инклюзивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Доступные имена `CarouselItem`-ссылок (`axe-core` WCAG 2.2 AA) | ✅ | Исправлено: `0` нарушений `label-content-name-mismatch` и `0` `aria-label` на ссылках с текстом (`ariaLabel: null` на всех 4 `a.d1-carouselItem`) во всех 3 движках в Light и Dark | — |
| `TC-A11Y-002` | Разметка демо-стенда и оболочки (`axe-core` WCAG 2.2 AA) | ⚠️ | `aria-required-parent` и `scrollable-region-focusable` на стенде исправлены (`0` нарушений). Во всех 3 движках в Light/Dark остаётся лишь глобальный `document-title` общей оболочки `@dxtmisha/demo` без `<title>` | — |
| `TC-A11Y-003` | Эмуляция `prefers-reduced-motion: reduce` (WCAG 2.3.3) | ✅ | Исправлено: в Chromium 159 измерено `transitionDuration: "0s"`, `transitionProperty: "none"` | — |
| `TC-A11Y-004` | Эмуляция `forced-colors: active` (Windows High Contrast) | ✅ | Исправлено: в Chromium 159 у `.d1-carouselItem--selected` измерено `selectedOutline: "2px solid ..."` — активный слайд выделяется системной рамкой | [Forced colors](./screenshots/TC-A11Y-002-chromium-forced-colors.png) |
| `TC-A11Y-005` | Видимый фокус `:focus-visible` (`Tab`) и изоляция при `hideUnselected` | ✅ | Исправлено: при `Tab` на `promo-4` `matches(':focus-visible') === true`, `outlineStyle: "solid"`, `outlineWidth: "2px"`, `outlineOffset: "-2px"`; при `hideUnselected` вложенная кнопка заблокирована | [Focus visible](./screenshots/TC-A11Y-005-chromium-focus-visible.png) |

### LOG — Консоль, сеть и гидратация

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Консоль, JS-исключения и сетевые ошибки | ⚠️ | От `CarouselItem` и `DemoCarouselItemPage`: `0` `console.error`, `0` `pageerror`, `0` `failedRequests` в Chromium/Firefox/WebKit. Глобальная оболочка `@dxtmisha/demo` не содержит `<!DOCTYPE html>` (предупреждение Firefox о Quirks Mode) | — |
| `TC-LOG-002` | SSR (Vitest Node) и гидратация | ✅ | `CarouselItem.ssr.test.ts`: `4/4` PASS с `ServerStorage.reset()` (всего `5/5` файлов, `43/43` тестов PASS); в браузере ошибок гидратации нет | — |

---

## 3. Инженерный и UX-аудит

- После исправлений P1–P3 компонент `CarouselItem` прошёл полный кроссбраузерный прогон (`Chromium 159`, `Firefox 162`, `WebKit 27.2`) с нулём компонентных и страничных нарушений `axe-core`, корректным контрастом ссылок в Dark Mode, поддержкой `prefers-reduced-motion` (`0s`), `forced-colors: active` (`--selected`), видимым `:focus-visible` (`2px solid`, `-2px`), клавиатурой `Enter`/`Space` и полной изоляцией кликов вложенных интерактивных элементов.
- Единственные два оставшихся предупреждения (`document-title` в `TC-A11Y-002` и `Quirks Mode` в `TC-LOG-001`) относятся к глобальному корневому `packages/demo/index.html` всего приложения `@dxtmisha/demo`, а не к `CarouselItem` или `DemoCarouselItemPage.vue`.

---

## 4. Активные дефекты и регрессии

Активных падений компонента нет (`0 ❌`). Все 5 провалов предыдущего прогона исправлены и верифицированы 25.12.2026:

| Кейс | Уровень | Что исправлено | Движки | Источник |
| --- | :---: | --- | --- | --- |
| `TC-A11Y-001` | `P1` | `resolveAriaLabel`: убран авто-`aria-label` на ссылках `<a>` (`href`/`to`) и на `<a>` без назначения | Chromium 159, Firefox 162, WebKit 27.2 | [CarouselItemData.ts](../../src/constructors/CarouselItem/CarouselItemData.ts#L138-L157) |
| `TC-VIS-003` | `P1` | `color: inherit; text-decoration: none` в `mixinCarouselItem` + пересборка `@dxtmisha/d1` | Chromium 159, Firefox 162, WebKit 27.2 | [style.scss](../../src/constructors/CarouselItem/style.scss#L12-L21) |
| `TC-A11Y-003` | `P2` | `@include ui.mediaPrefersReducedMotion` (`&#{&}`) → `0s` / `none` | Chromium 159 | [style.scss](../../src/constructors/CarouselItem/style.scss#L53-L60) |
| `TC-A11Y-004`, `TC-A11Y-005` | `P2` / `P3` | `@include ui.forcedColorsSelected` + `&:focus-visible` (`2px solid`, `-2px`) | Chromium 159 | [style.scss](../../src/constructors/CarouselItem/style.scss#L41-L51) |
| `TC-INT-005` | `P2` | `isNestedControlClick` в `CarouselItem.ts` (вложенная `D1Button` не вызывает `clickLite` слайда; `Enter`/`Space` подтверждены) | Chromium 159, Firefox 162, WebKit 27.2 | [CarouselItem.ts](../../src/constructors/CarouselItem/CarouselItem.ts#L157-L185) |
| `TC-A11Y-002`, `TC-VIS-005` | `P1`/`P2` (демо) | Добавлены `role="list"`, `tabindex="0"` на трек, `height: 100%` для карточек и убрана лишняя рамка `.demo-box` в скелетоне | Chromium 159, Firefox 162, WebKit 27.2 | [DemoCarouselItemPage.vue](../../../demo/src/pages/components/DemoCarouselItemPage.vue) |
