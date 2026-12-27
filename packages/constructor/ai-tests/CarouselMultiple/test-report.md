# Отчёт о визуальном и функциональном тестировании: `CarouselMultiple` (`D1CarouselMultiple`)

## 1. Итоговая сводка

- **Целевой компонент:** `D1CarouselMultiple` ([`packages/d1/src/components/Ui/CarouselMultiple/D1CarouselMultiple.vue`](../../../d1/src/components/Ui/CarouselMultiple/D1CarouselMultiple.vue))
- **Конструктор:** `CarouselMultiple` ([`packages/constructor/src/constructors/CarouselMultiple/`](../../src/constructors/CarouselMultiple))
- **Стенды:**
  - Demo (максимальное покрытие): `http://127.0.0.1:5175/component-carousel-multiple` ([`DemoCarouselMultiplePage.vue`](../../../demo/src/pages/components/DemoCarouselMultiplePage.vue))
  - Storybook Docs: `http://127.0.0.1:6006/?path=/docs/ui-carouselmultiple--docs`
- **Дата и время прогона:** `2026-12-27 14:41–14:44 +07:00`
- **Окружение и браузеры:**
  - macOS, Google Chrome `159.0.8154.113` (Blink, Puppeteer, `deviceScaleFactor: 2`, 6 вьюпортов `1920×1080`…`320×568`) — полный прогон
  - Встроенный браузер Antigravity (`browser` subagent, `1440×900`) — интерактивная проверка неконтролируемого режима, e-commerce карточек, смешанной ленты, живых мутаций списка, типов пагинации и слотов
  - Mozilla Firefox `162.0.1` (Gecko, Puppeteer WebDriver BiDi, `1440×900`) — `peek`, карточки, именованные слоты без дубля `<D1Image>`, `dragstart` guard, `overflowPx=0`
  - Apple Safari `27.2` (WebKit, `safaridriver`, `1440×900`) — `peek`, карточки, именованные слоты, `dragstart` guard, `overflowPx=0`
  - **iOS Simulator:** проверка на iOS Simulator не выполнялась — `xcrun simctl` / iOS Simulator не установлен в текущем окружении.
- **Автоматические наборы:**
  - Vitest (`CarouselMultiple` + `Carousel`): **17/17 файлов, 61/61 тест PASS** (включая `CarouselMultipleLayout.test.ts` 8/8, `CarouselMultiple.test.ts` 4/4, `CarouselMultiple.ssr.test.ts`)
  - Storybook Test Runner (`D1CarouselMultiple.stories.ts`): **16/16 тестов PASS** (включая новые `CarouselMultipleSlots` с `#[item.index]`/`#autoplay` и `CarouselMultipleTestNamedSlotsAndDrag`)
- **Итог покрытия (`26` тест-кейсов):** **24 ✅ Пройдено / 2 ⚠️ Замечания среды / 0 ❌ Провалено / 0 ⏭️ Пропущено**.
- **Найденные и устранённые дефекты в рамках цикла:**
  1. **`CarouselMultiple.ts` (`P1`):** в `onLayoutChange()` вызов `this.i('layout').update()` перенесён до `selected.clamp()`, чтобы ограничение индекса всегда опиралось на свежие DOM-метрики.
  2. **`CarouselMultipleLayout.ts` (`P1` + `P2`):** добавлено `this.props.vertical` в реактивный watcher `onMounted()`, дедуплицировано форматирование `peek` и упорядочены реактивные `ref`-поля.
  3. **`DemoCarouselMultiplePage.vue` (`RSP`):** переведены `cm-commerce-products` и `cm-commerce-feed` на адаптивный `item-width="280px"`, благодаря чему на `375×812` автоматически отображается `1` полноразмерная карточка + `peek` (`prodCols="1"`, `feedCols="1"`), а на `1440×900` — `3`/`4` карточки + `peek`.

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Неконтролируемый (`cm-uncontrolled`) и контролируемый (`cm-basic`, `columns=3`) рендер | ✅ | `uncontrolledCount=8`, `basicCount=10`, `basicTrackRect=1246×296px`, пропорции и стрелки без дефектов. | `![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900.png)` |
| `TC-VIS-002` | Условный `peek` (`8 > 3` vs `3 <= 3`) | ✅ | Chrome / Firefox / Safari: `peek=true` при переполнении и неактивен при `total <= columns`. | — |
| `TC-VIS-003` | `itemWidth` (`180px`..`20rem`) и `itemAuto` без утечки DOM-атрибутов | ✅ | `item-width="280px"` динамически выдаёт `1` колонку на `375px` и `3–4` на `1440px`; `width`/`background` передаются через `detail`. | — |
| `TC-VIS-004` | Позиции стрелок/пагинации и все 6 типов `carouselPaginationAttrs` | ✅ | `bullet`, `dot`, `line`, `fraction`, `progressbar` (4px полоса), `dynamic` (`visible=5` с плавным масштабом буллетов) проверены в Chrome и встроенном браузере. | — |
| `TC-VIS-005` | `vertical`, Dark Mode (`.d1-dark`), RTL (`dir="rtl"`) | ✅ | Корректная вертикальная прокрутка, палитры, тёмная тема и RTL. | — |
| `TC-VIS-006` | Storybook Docs `ui-carouselmultiple--docs` | ✅ | `13` экземпляров `.d1-carouselMultiple`, `zeroHeightCount=0`, все истории (`16/16`) проходят. | `![Storybook](./screenshots/TC-VIS-006-storybook-docs-chrome-1440x900.png)` |
| `TC-VIS-007` | E-Commerce карточки (`#item`), смешанная лента (`#flash-deal`, `#vip-pass` + фото fallback), `#default`, `#promo`/`#cta` | ✅ | Chrome / Firefox / Safari / встроенный `browser`: `prodZeroDupD1Img=true`, `prodNoLeakedAttrs=true`, `feedNamedZeroDup=true`, `feedFallbackHasImg=true`, `#promo` и `#flash-deal` без перекрытия текста стрелками. | `![Products](./screenshots/TC-VIS-007-commerce-products-chrome-1440x900.png)` `![Feed](./screenshots/TC-VIS-007-commerce-feed-chrome-1440x900.png)` `![Named](./screenshots/TC-VIS-007-named-slots-chrome-1440x900.png)` `![Firefox](./screenshots/TC-VIS-007-commerce-firefox-1440x900.png)` |
| `TC-VIS-008` | Кастомные иконки, `tag="section"`, `button*Attrs`, `carouselItemAttrs`, локализация (`cm-custom-config`) | ✅ | `tagName="SECTION"`, `ariaLabel="Featured showcase gallery"`, `hasCustomPrev/Next/Autoplay/Item=true`, `prevAriaLabel="Backward"`. | — |

### INT — Интерактивность и переходы состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | `v-model:selected` и переключение `columns` (`1 → 5`) | ✅ | Двусторонняя синхронизация и clamping работают без расхождений. | — |
| `TC-INT-002` | Режимы `step`: `'page'`, `'overlap'`, числовой авто-лимит `10` | ✅ | `page` → `1 → 5`, `overlap` → `1 → 4`, `step=10` → авто-лимит `1 → 5`. | — |
| `TC-INT-003` | Динамический порог `peek` и живые мутации коллекции (`cm-dynamic-list`) | ✅ | `beforeCount=8` → `+ Add` (`9`) → `Clear` (`0`) → `Reset` (`8`); пагинация и `--peek` обновляются мгновенно. | — |
| `TC-INT-004` | Переключатели видимости и типов пагинации | ✅ | Все переключатели контролов и типов пагинации отрабатывают без ошибок. | — |
| `TC-INT-005` | `autoplay`, пауза, `loop` и кастомный `#autoplay` слот | ✅ | `Stop Auto` / `Start Auto` корректно переключают состояние. | — |
| `TC-INT-006` | `drag` по карточкам с `<img>` + отпускание вне трека + `wheel` | ✅ | Chrome / Firefox / Safari: `webkitUserDrag="none"`, `dragStartPrevented=true`; после drag с отпусканием вне трека клики `Add to Cart` и `Code: MULTI25` сработали (`Cart: 1`, `Last Action: Copied code: MULTI25`). | — |
| `TC-INT-007` | Императивное API `expose` и покадровая проверка `rAF` | ✅ | `35` кадров (`12` уникальных позиций), разворот `last() → set(4)` завершился чисто (`finalScrollLeft=1262`). | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой список (`0`), `2 / 3 col`, стресс `12` слайдов | ✅ | Стабильный рендер без ошибок и без лишнего `--peek` на `2 / 3`. | — |
| `TC-BND-002` | XSS, Unicode/emoji, вьетнамская диакритика, неразрывные строки | ✅ | Экранирование работает, `title`/`background` не утекают в DOM-атрибуты `d1-carouselItem`. | — |
| `TC-BND-003` | Жизненный цикл mount / unmount | ✅ | Без утечек и консольных предупреждений. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | 6 вьюпортов (`1920×1080`…`320×568`) | ✅ | `overflowPx=0` на всех 6 ширинах в Chrome и на `1440×900` в Firefox/Safari; на `375×812` карточки с `item-width="280px"` перестроились в 1 полноразмерную карточку + `peek`. | `![Mobile 375x812](./screenshots/TC-RSP-001-mobile-chrome-375x812.png)` |
| `TC-RSP-002` | Динамический пересчёт колонок `itemWidth` при ресайзе | ✅ | `375px`: `prodCols=1, feedCols=1` → `1440px`: `prodCols=3, feedCols=4`. | — |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `axe-core` WCAG 2.2 AA (`.d1-carouselMultiple`) | ✅ | **21 passes / 0 violations** по всем экземплярам `.d1-carouselMultiple`. | — |
| `TC-A11Y-002` | Клавиатура, оси пагинации, `aria-valuetext`, `setsize`/`posinset` | ✅ | `progressbar` `aria-valuetext="1 / 10"`, `dynamic` `aria-setsize="10"`, `aria-posinset="1"`, горизонтальная пагинация игнорирует `ArrowDown` (`arrowDownIgnored=true`). | — |
| `TC-A11Y-003` | `prefers-reduced-motion: reduce` и `forced-colors: active` | ✅ | `reducedMotion="auto"`. | — |
| `TC-A11Y-004` | Размеры интерактивных целей `>= 24×24px` | ✅ | Кнопки управления `40×40px` (`>= 24×24px`). | — |

### LOG — Рантайм, события и стабильность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Demo + Storybook) | ⚠️ | Demo Chrome/Firefox/Safari/встроенный `browser`: **0 consoleErrors, 0 pageErrors, 0 failedRequests**. Storybook dev server: 1 сторонний `404` (`favicon.ico`), компонентных ошибок 0. | — |
| `TC-LOG-002` | События `change`, `scroll`, `reachStart`, `reachEnd`, `autoplayChange`, `click`, `clickLite` + iOS Simulator | ⚠️ | События и SSR-изоморфизм подтверждены. **Примечание:** проверка на iOS Simulator не выполнялась (`xcrun simctl` отсутствует). | — |

## 3. Инженерный и UX-аудит

- Максимальное покрытие контракта `CarouselMultiple` (включая неконтролируемый режим, адаптивный `itemWidth="280px"`, живые мутации коллекции, все 6 типов пагинации, кастомные иконки/атрибуты/тексты, `#default`/`#item`/`#[item.index]`/`#autoplay`, `expose` и события) подтверждено в 4 браузерных окружениях без единой ошибки и с `0` нарушений `axe-core`.

## 4. Журнал активных дефектов и регрессий

Активных открытых дефектов нет (`0 ❌`).
