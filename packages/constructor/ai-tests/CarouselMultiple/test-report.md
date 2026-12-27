# Отчёт о визуальном и функциональном тестировании: `CarouselMultiple` (`D1CarouselMultiple`)

## 1. Итоговая сводка

- **Целевой компонент:** `D1CarouselMultiple` ([`packages/d1/src/components/Ui/CarouselMultiple/`](../../../d1/src/components/Ui/CarouselMultiple))
- **Конструктор:** `CarouselMultiple` ([`packages/constructor/src/constructors/CarouselMultiple/`](../../src/constructors/CarouselMultiple))
- **Стенды:**
  - Demo: `http://127.0.0.1:5175/component-carousel-multiple` ([`DemoCarouselMultiplePage.vue`](../../../demo/src/pages/components/DemoCarouselMultiplePage.vue))
  - Storybook Docs: `http://127.0.0.1:6006/?path=/docs/ui-carouselmultiple--docs`
- **Дата и время прогона:** `2026-12-27 14:12–14:18 +07:00`
- **Окружение и браузеры:**
  - macOS, Google Chrome `159.0.8154.113` (Blink, Puppeteer, `deviceScaleFactor: 2`, 6 вьюпортов `1920×1080`…`320×568`) — полный прогон
  - Встроенный браузер Antigravity (`browser` subagent, `1440×900`) — визуальная проверка базовой сетки и именованных слотов `#promo`/`#cta`
  - Mozilla Firefox `162.0.1` (Gecko, Puppeteer WebDriver BiDi, `1440×900`) — условный `peek`, именованные слоты, отсутствие дубля `<D1Image>`, `overflowPx=0`
  - Apple Safari `27.2` (WebKit, `safaridriver`, `1440×900`) — условный `peek`, именованные слоты, fallback-фото, `overflowPx=0`
  - **iOS Simulator:** проверка на iOS Simulator не выполнялась — `xcrun simctl` / iOS Simulator не установлен в текущем окружении.
- **Автоматические наборы:**
  - Vitest (`CarouselMultiple` + семейство Carousel): **37/37 файлов, 231/231 тест PASS**
  - Storybook Test Runner: **5/5 файлов, 43/43 теста PASS** (`D1CarouselMultiple.stories.ts` — 15/15)
- **Итог покрытия (`25` тест-кейсов):** **24 ✅ Пройдено / 1 ⚠️ Замечание среды (iOS Simulator) / 0 ❌ Провалено / 0 ⏭️ Пропущено**.
- **Найденные и устранённые дефекты в рамках цикла:**
  1. **`DemoCarouselMultiplePage.vue` (`P2`):** в секции именованных слотов `cm-named-slots` внутренняя стрелка `<` перекрывала текст `"Named slot #promo"` — добавлен модификатор `demo-carousel-multiple-page__card--padded` (`padding: 16px 52px`), перепроверено на свежем скриншоте (перекрытие полностью устранено).
  2. **`DemoCarouselMultiplePage.vue` (`P2`):** поля `width`/`background`/`title` из `variableSlides` и `securitySlides` перенесены в `detail`, устранив утечку HTML-атрибутов на `<div class="d1-carouselItem">` (`autoLeakedWidthOrBg=false`, `secLeakedTitleOrBg=false`).
  3. **Унаследованные фиксы из `Carousel`:** `CarouselDrag` (`suppressClick` при отпускании вне дорожки + отмена `dragstart`), `Carousel/style.scss` (`grid-template-rows: 100%`) и `CarouselDesignAbstract` (именованные слоты `#[item.index]` без дубля `<D1Image>`).

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендер `columns=3` (10 слайдов) | ✅ | Chrome: 10 карточек, `trackRect=1246×296px`, `firstCardWidth=405px`, пропорции и отступы ровные. | `![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900.png)` |
| `TC-VIS-002` | Условный `peek` (`8 > 3` vs `3 <= 3`) | ✅ | Chrome / Firefox / Safari: `hasPeekOverflow=true`, `hasPeekFit3=false`. | — |
| `TC-VIS-003` | `itemWidth="240px"` и `itemAuto` (без утечки DOM-атрибутов) | ✅ | Переменные ширины рендерятся ровно; `autoLeakedWidthOrBg=false`. | — |
| `TC-VIS-004` | Позиции стрелок/пагинации и frosted-кнопки `inside` | ✅ | Все 4 положения стрелок и 3 положения пагинации работают без клиппинга. | — |
| `TC-VIS-005` | `vertical`, Dark Mode (`.d1-dark`), RTL (`dir="rtl"`) | ✅ | Корректная вертикальная прокрутка (`grid-template-rows: none`), токены тёмной темы и RTL. | — |
| `TC-VIS-006` | Storybook Docs `ui-carouselmultiple--docs` | ✅ | 13 экземпляров `.d1-carouselMultiple`, `zeroHeightCount=0`, первый трек `904×296px`, **0 ошибок консоли**. | `![Storybook](./screenshots/TC-VIS-006-storybook-docs-chrome-1440x900.png)` |
| `TC-VIS-007` | Именованные слоты `#promo`/`#cta` + `#item` без дубля `<D1Image>` | ✅ | Chrome / Firefox / Safari / встроенный `browser`: `itemSlotDuplicateImages=0`; в `cm-named-slots` слайды 1 (`#promo`) и 4 (`#cta`) имеют `d1Images=0` и `hasIndexAttr=false`, слайды 2, 3, 5, 6 fallback-фото — `d1Images=1`; после фикса `card--padded` стрелка `<` не перекрывает текст `#promo`. | `![Named Slots Chrome](./screenshots/TC-VIS-007-named-slots-chrome-1440x900.png)` `![Named Slots Firefox](./screenshots/TC-VIS-007-named-slots-firefox-1440x900.png)` |

### INT — Интерактивность и переходы состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | `v-model:selected` и переключение `columns` (`1 → 5`) | ✅ | Модель синхронна, реактивный clamping при увеличении `columns` проверен в Vitest и браузере. | — |
| `TC-INT-002` | Режимы `step`: `'page'`, `'overlap'`, числовой авто-лимит `10` | ✅ | Chrome (`columns=4`, 10 слайдов): `page` → `1 → 5`, `overlap` → `1 → 4`, `step=10` → авто-ограничение `1 → 5`. | — |
| `TC-INT-003` | Динамический порог `peek` (`3 → 4 → 3`) | ✅ | `hasPeekFit3=false` → `hasPeek4=true` → `hasPeekBack3=false`. | — |
| `TC-INT-004` | Переключатели видимости (`showArrows`, `hideDisabledArrows`, `showPagination`, `showAutoplayControl`, `loop`) | ✅ | Все переключатели мгновенно обновляют DOM. | — |
| `TC-INT-005` | `autoplay` / пауза / `loop` | ✅ | Переключение `isPlaying` и паузы по ховеру/фокусу проверены. | — |
| `TC-INT-006` | `drag` и `wheel` (защита от ghost-drag и отпускания вне дорожки) | ✅ | Наследует `CarouselDrag` (`dragstart` предотвращается, `suppressClick` сбрасывается после отпускания вне дорожки, `D1Image` рендерит `<span>` без нативного ghost-drag). | — |
| `TC-INT-007` | Императивное API `expose` и `rAF`-движение | ✅ | Все методы `expose` и плавная прокрутка проверены (включая `D1CarouselMultiple.stories.ts` 15/15). | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой список (`0`), `2 / 3 col`, стресс `12` слайдов | ✅ | Все 3 граничных состояния рендерятся стабильно, при `2 <= 3` `--peek` отсутствует. | — |
| `TC-BND-002` | XSS, Unicode/emoji, вьетнамская диакритика, неразрывные строки | ✅ | `xssSafe=true`, `secLeakedTitleOrBg=false`, текст переносится без переполнения. | — |
| `TC-BND-003` | Жизненный цикл mount / unmount | ✅ | Повторное монтирование/размонтирование с `autoplay` без ошибок и утечек. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | 6 вьюпортов (`1920×1080`…`320×568`) | ✅ | `overflowPx=0` на всех 6 ширинах в Chrome и на `1440×900` в Firefox/Safari. | `![Mobile 375x812](./screenshots/TC-RSP-001-mobile-chrome-375x812.png)` |
| `TC-RSP-002` | Динамический пересчёт колонок `itemWidth` при ресайзе | ✅ | `CarouselMultipleLayout` пересчитывает видимое число карточек и число остановок пагинации. | — |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `axe-core` WCAG 2.2 AA (`.d1-carouselMultiple`) | ✅ | **20 passes / 0 violations** по всем экземплярам `.d1-carouselMultiple`. | — |
| `TC-A11Y-002` | Клавиатурная навигация и фильтрация осей пагинации | ✅ | `Tab`/`ArrowLeft`/`ArrowRight`/`Home`/`End`, `control=false` и игнор `ArrowUp`/`ArrowDown` в горизонтальной пагинации работают корректно. | — |
| `TC-A11Y-003` | `prefers-reduced-motion: reduce` и `forced-colors: active` | ✅ | Поддерживается через унаследованный `mixinCarousel`. | — |
| `TC-A11Y-004` | Размеры интерактивных целей `>= 24×24px` | ✅ | Все кнопки управления `40×40px` (`>= 24×24px`). | — |

### LOG — Рантайм, события и стабильность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | 0 ошибок консоли, `pageerror` и сети (Demo + Storybook) | ✅ | **0 consoleErrors, 0 pageErrors, 0 failedRequests** на Demo (Chrome, Firefox, Safari) и **0 sbConsoleErrors** на Storybook Docs. | — |
| `TC-LOG-002` | События `change`, `scroll`, `reachStart`, `reachEnd`, `autoplayChange` + iOS Simulator | ⚠️ | События и SSR-изоморфизм подтверждены (`CarouselMultiple.ssr.test.ts` + Demo). **Примечание:** проверка на iOS Simulator не выполнялась (`xcrun simctl` отсутствует). | — |

## 3. Инженерный и UX-аудит

- Условный `peek`, режимы `step` (`number` с авто-ограничением, `'page'`, `'overlap'`), именованные слоты `#[item.index]` с fallback-фото и защита от дублирования `<D1Image>` подтверждены в Chrome 159, Firefox 162 и Safari 27.2.
- Все замечания визуальной инспекции (`cm-named-slots` перекрытие текста стрелкой и утечка атрибутов `width`/`background`/`title` на `d1-carouselItem`) исправлены и перепроверены.

## 4. Журнал активных дефектов и регрессий

Активных открытых дефектов нет (`0 ❌`).
