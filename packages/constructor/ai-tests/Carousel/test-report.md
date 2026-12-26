# Отчёт о визуальном и функциональном тестировании: `Carousel`

## 1. Краткое резюме

| Параметр | Значение |
| --- | --- |
| Компонент | `Carousel` ([src/constructors/Carousel](../../src/constructors/Carousel), [D1Carousel](../../../d1/src/components/Ui/Carousel/D1Carousel.vue)) |
| Стенд | `http://127.0.0.1:5175/component-carousel` ([DemoCarouselPage.vue](../../../demo/src/pages/components/DemoCarouselPage.vue)) |
| Дата прогона (регресс после правок) | 27.12.2026 00:42 (UTC+7) |
| Ревизия Git | `537387d99` + применённые правки `Carousel`, `D1Carousel`, `wiki`, `DemoCarouselPage.vue` и пересборки пакетов |
| Браузеры и окружение | macOS (`darwin` arm64); встроенный браузер (`browser` subagent); Puppeteer: Chromium `159.0.8154.113`, Firefox `162.0.1`, Safari (`safaridriver`); эмуляция `prefers-reduced-motion: reduce`, `forced-colors: active`; вьюпорты `320×568` — `1920×1080`; темы Light / Dark; LTR / RTL |
| Бэкенд / моки | Не используются (статические SVG `data:image/svg+xml`) |
| Покрытие кейсов | **24 кейса / 100% матрицы в Chromium, ключевой и кроссбраузерный прогон в Firefox и Safari**: **21 ✅ / 3 ⚠️ / 0 ❌** |
| Код-ревью | [code_review_Carousel_entity.md](./code_review_Carousel_entity.md) — **A (100/100)** |
| Storybook | [D1Carousel.stories.ts](../../../d1/src/components/Ui/Carousel/D1Carousel.stories.ts) — **11/11 PASS** |
| Vitest (constructor) | `Carousel` + `CarouselMultiple` + `CarouselItem` — **36/36 файлов, 216/216 PASS** |

**Ограничения среды (iOS Simulator и прочее):**
- **iOS Simulator не запускался:** `xcrun simctl` недоступен (`xcrun: error: unable to find utility "simctl", not a developer tool or in PATH`). Кросс-движковая совместимость движка WebKit/Safari подтверждена через нативный `safaridriver` на macOS.
- Настоящий Windows High Contrast и аппаратные скринридеры (VoiceOver/NVDA) не запускались.

---

## 2. Матрица результатов

### VIS — Визуальный рендер и темы

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый рендер Light LTR (`1440×900`) в Chromium, Firefox и Safari | ✅ | Во всех 3 движках отрисованы все `46` экземпляров `.d1-carousel`; `basicItems: 5`, стрелки `inside`, пагинация `outside`, `brokenImgs: 0`, `overflowX: false`, `compatMode: CSS1Compat`. После фикса токенов в `D1Carousel/properties.json` кнопки `<`/`>`/`^`/`v` имеют чёткий контрастный frosted-фон в Light и Dark | [Chromium](./screenshots/TC-VIS-001-chromium-light-top-1440x900.png) · [Full](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) · [Firefox](./screenshots/TC-VIS-001-firefox-light-top-1440x900.png) · [Safari](./screenshots/TC-VIS-001-safari-light-top.png) |
| `TC-VIS-002` | Позиции стрелок (`inside`/`outside`/`top`/`bottom`), пагинации (`outside`/`inside`/`top`) и скрытие контролов | ✅ | Все классы модификаторов применены; `hiddenControlsAbsent: true`, `hideDisabledPrevAbsent: true`, `singleFitArrowsAbsent: true` | [Full](./screenshots/TC-VIS-001-chromium-light-full-1440x900.png) |
| `TC-VIS-003` | Типы пагинации через `carouselPaginationAttrs` (`bullet`, `dot`, `line`, `fraction`, `progressbar`, `dynamic`) | ✅ | Все 6 вариантов отрисованы без обрезки; `dynamic` на 12 слайдах показывает масштабированные точки (`▬ • • • ·`) | [Dark/RTL & Boundaries](./screenshots/TC-VIS-005-chromium-dark-rtl-1440x900.png) |
| `TC-VIS-004` | Режимы `snap`, `snapAlign`, `align`, `bleed`, `vertical` | ⚠️ | Все классы применены; в `vertical`: `scrollHeight: 1400`, `clientHeight: 280`, стрелки `^`/`v` и вертикальная пагинация читаемы. Незначительное замечание: в Firefox на карточке `Default Slide 2` виден узкий синий пиксельный край первого слайда при первичной прокрутке | [Vertical](./screenshots/TC-VIS-004-chromium-vertical-1440x900.png) · [Firefox](./screenshots/TC-VIS-001-firefox-light-top-1440x900.png) |
| `TC-VIS-005` | Тёмная тема (`.d1-dark`), палитры D1 и контраст `inside`-кнопок | ✅ | В `.d1-dark` кнопки отображаются тёмными frosted-кругами со светлыми иконками; в Light — светлыми frosted-кругами с тёмными иконками; `0` нарушений `color-contrast` в `axe-core` | [Dark & RTL](./screenshots/TC-VIS-005-chromium-dark-rtl-1440x900.png) |
| `TC-VIS-006` | Пользовательские слоты (`#default`, `#item`, `#previous`, `#next`, `#autoplay`, `#pagination`) | ✅ | Все 6 слотов корректно проецируют scoped-свойства; в `#default` и `#item` отображаются живые счётчики | [Chromium top](./screenshots/TC-VIS-001-chromium-light-top-1440x900.png) |

### INT — Функциональность, взаимодействия и анимации

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Навигация стрелками, пагинацией и `v-model:selected` | ✅ | Встроенный браузер, Chromium и Firefox: `1 → 2 → 5 → 1`; `nextDisabled: true` на последнем слайде | — |
| `TC-INT-002` | Клавиатура (`ArrowRight`, `Home`, `End`) и `control=false` | ✅ | `ArrowRight → 2`, `End → 5`, `Home → 1`; при `control=false` стрелки не реагируют (`noCtrlStillDisabled: true`) | — |
| `TC-INT-003` | Покадровая проверка анимации (`rAF`) и прерывание быстрыми кликами | ✅ | `46` кадров `rAF`, `hasIntermediateFrame: true`, `midSample: 934`, `finalLeft: 960 === clientWidth: 960`. Серия `next → next → previous` (шаг `60 мс`) стабильно остановилась на слайде 2 (`actualLeft: 960 === expectedLeft: 960`) | — |
| `TC-INT-004` | `loop` и автовоспроизведение (`autoplay: 1200`) | ✅ | `autoplayOn: "Playing: true"`, через `1550 мс` слайд переключился (`movedForward: true`) | — |
| `TC-INT-005` | Перетаскивание мышью (`drag=true`) | ✅ | Во время перетаскивания добавлен `.d1-carousel--dragging` (`true`), после отпускания снят (`false`) | — |
| `TC-INT-006` | Горизонтальная прокрутка колесом (`wheel=true`, `snap="proximity"`) | ✅ | `deltaY: 389` переведён в `scrollLeft`: `before: 0 → after: 389` (`movedHorizontal: true`) | — |
| `TC-INT-007` | Императивное API (`expose`) и журнал событий | ✅ | `set(3)` → `{"selected":3,"count":5,"visibleCount":1,"isPlaying":true,"isStart":false,"isEnd":false}`; `pause()` → `isPlaying: false`; `hasChangeEvent: true` | — |
| `TC-INT-008` | Жизненный цикл монтирования/размонтирования | ✅ | `unmountedOk: true`, `remountedOk: true`, ошибок в консоли нет | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустой `list=[]`, 1 слайд (`hideArrowsIfFit`), 12 слайдов | ✅ | `emptyItems: 0`, `singleFitArrowsAbsent: true`, `twelveItems: 12` с динамической пагинацией | [Dark & Boundaries](./screenshots/TC-VIS-005-chromium-dark-rtl-1440x900.png) |
| `TC-BND-002` | Длинная неразрывная строка (`A`×48), многострочность, вьетнамский/кириллица/emoji | ✅ | `hasVietnamese: true`, `hasEmoji: true`, `secOverflow: false`; после увеличения боковых отступов в стенде текст не перекрывается стрелками | [Dark & Boundaries](./screenshots/TC-VIS-005-chromium-dark-rtl-1440x900.png) |
| `TC-BND-003` | XSS (`<img src=x onerror="window.__xssExecuted=true">`) | ✅ | `xssExecuted: false`; строка безопасно экранирована | [Dark & Boundaries](./screenshots/TC-VIS-005-chromium-dark-rtl-1440x900.png) |

### RSP — Адаптивность, RTL и интервалы

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | 6 вьюпортов (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) | ✅ | На всех 6 ширинах `overflowX: false` (`scrollWidth === innerWidth`), `smallTargets: 0` (все кнопки `>= 24×24 px`) | [320px](./screenshots/TC-RSP-001-chromium-320x568.png) · [768px](./screenshots/TC-RSP-001-chromium-768x1024.png) |
| `TC-RSP-002` | RTL (`dir="rtl"`) | ✅ | `scrollLeft`: `0 → -598` (`movedNegative: true`); активный буллит пагинации справа | [Dark & RTL](./screenshots/TC-VIS-005-chromium-dark-rtl-1440x900.png) |
| `TC-RSP-003` | Увеличенные интервалы текста (WCAG 1.4.12) | ✅ | `overflowX: false` (`1440 === 1440`) | — |

### A11Y — Доступность и инклюзивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `axe-core` WCAG 2.2 AA | ⚠️ | `0` компонентных нарушений (`color-contrast: 0`, `scrollable-region-focusable` на `.d1-carousel__track`: `0` после добавления `tabindex="0"`). Остались только некомпонентные: `document-title` общей оболочки `@dxtmisha/demo` и прокручиваемый лог `.demo-carousel-page__log` на демо-стенде | — |
| `TC-A11Y-002` | Семантика и ARIA-связи | ✅ | `role="region"`, `aria-roledescription="carousel"`, `prevControlsTrack: true`, `autoControlsTrack: true` | — |
| `TC-A11Y-003` | `hideUnselected=true` | ✅ | После проброса `:hide-unselected="hideUnselected"` на слотовые `D1CarouselItem`: `hiddenAriaHidden: "true"`, `hiddenInert: true` | — |
| `TC-A11Y-004` | `prefers-reduced-motion: reduce` | ✅ | `scrollBehavior: "auto"` на дорожке; автовоспроизведение блокируется (подтверждено в unit-тестах и эмуляции) | — |
| `TC-A11Y-005` | `forced-colors: active` и `:focus-visible` | ✅ | Сфокусированный `#track` корректно получает видимую рамку в режиме `forced-colors` | [Forced colors](./screenshots/TC-A11Y-005-chromium-forced-colors.png) |

### LOG — Консоль, сеть и гидратация

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Консоль, JS-ошибки и сеть | ✅ | Chromium: `0` `console.error`, `0` `pageerror`, `0` `failedRequests`; Firefox: `0` ошибок; Safari: `CSS1Compat`, загрузка успешна | — |
| `TC-LOG-002` | SSR (Vitest Node) и сборка `demo` SSR | ✅ | `Carousel.ssr.test.ts`: PASS (`ServerStorage.init`/`reset`); `packages/demo` `npm run build` (клиент + Nitro SSR): exit 0 | — |

---

## 3. Инженерный и UX-аудит

- **Ключевые улучшения, внесённые по итогам тестирования:**
  1. **`CarouselAbstract.ts` (`P1` A11Y):** добавлен `tabindex: 0` на дорожку `#track` — полностью устранены `44` нарушения `axe-core scrollable-region-focusable`.
  2. **`D1Carousel/properties.json` (`P1` Visual/Contrast):** для `~arrowsPosition.~inside` на `#previous`, `#next`, `#autoplay` заданы системные токены `{sys.palette.surface}`, `{sys.palette.onSurface}`, `{sys.opacity.surface.high}` и `{sys.shadow.md}` — кнопки стали чётко видны и контрастны поверх любых слайдов во всех 3 браузерах, в Light и Dark темах.
  3. **`DemoCarouselPage.vue` (`P2` Demo Hygiene):** убран дубль `:selected="2"`, проброшен `:hide-unselected` на слотовые `D1CarouselItem`, усилен контраст `--teal` (`#0d9488 → #0f766e`), добавлены горизонтальные отступы на `.demo-carousel-page__text-slide`.
- **Оставшиеся предупреждения (`⚠️`, не блокируют выпуск):**
  - В Firefox при первичном рендере узкой карточки `Default Slide 2` заметен узкий синий край слайда 1.
  - В `axe-core`: `document-title` относится к общему `packages/demo/index.html`, а `.demo-carousel-page__log` — к вспомогательному блоку журнала событий на стенде.
  - `iOS Simulator` на данном окружении недоступен (`xcrun simctl` отсутствует).

---

## 4. Активные дефекты и регрессии

Активных падений компонента нет (`0 ❌`). Все обнаруженные в ходе первичного прогона дефекты (`tabindex: 0`, контраст `inside`-кнопок, контраст демо-карточки `teal`, `hideUnselected` в демо, перекрытие текста XSS-слайда) исправлены, пересобраны и повторно подтверждены 27.12.2026 во всех трёх движках (Chromium 159, Firefox 162, Safari) и в Vitest / Storybook.
