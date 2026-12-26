# Код-ревью сущности: `Carousel`

Директория: [Carousel](../../src/constructors/Carousel)

## 1. Итог и оценка качества

**Оценка: 94 (A) → 100 (A)** после автофиксов `P1`/`P2` в подчинённых классах и очистки бэктиков в JSDoc вспомогательных файлов (`props.ts`, `basicTypes.ts`) для совместимости с генератором `dxt-ui`.

Пофайловые отчёты:

| Файл | До | После |
| --- | :---: | :---: |
| [CarouselItemInclude.ts](../CarouselItem/code_review_CarouselItemInclude.md) | 100 | 100 |
| [CarouselDrag.ts](./code_review_CarouselDrag.md) | 88 | 100 |
| [CarouselSelected.ts](./code_review_CarouselSelected.md) | 88 | 100 |
| [CarouselTrack.ts](./code_review_CarouselTrack.md) | 91 | 100 |
| [CarouselAutoplay.ts](./code_review_CarouselAutoplay.md) | 98 | 100 |
| [CarouselControl.ts](./code_review_CarouselControl.md) | 100 | 100 |
| [CarouselNavigation.ts](./code_review_CarouselNavigation.md) | 97 | 100 |
| [CarouselInclude.ts](./code_review_CarouselInclude.md) | 100 | 100 |
| [CarouselAbstract.ts](./code_review_CarouselAbstract.md) | 100 | 100 |
| [CarouselDesignAbstract.tsx](./code_review_CarouselDesignAbstract.md) | 100 | 100 |
| [Carousel.ts](./code_review_Carousel.ts.md) | 100 | 100 |
| [CarouselDesign.tsx](./code_review_CarouselDesign.md) | 100 | 100 |

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Нативный CSS Scroll-Snap; общие `CarouselAbstract`/`CarouselDesignAbstract` переиспользуются `CarouselMultiple` без дублирования |
| Зависимости и использование | A | Зависит от `Button`, `CarouselItem`, `CarouselPagination`, `Icon` (типы) и общих утилит `ResizeObserverInstance`, `ResumableTimer`, `ScrollToXInclude`, `TextInclude`; циклов нет |
| Современность (vs Legacy) | A | Vue 3 `useId`, `mergeProps`, `PointerEvent`, `MutationObserver`, пакетный `ResizeObserverInstance`, `scrollend` + debounce fallback |
| Дизайн сущности | A | `index.ts` экспортирует все 14 модулей; `properties.json`, `props.ts`, `types.ts`, `basicTypes.ts` и [style.scss](../../src/constructors/Carousel/style.scss) согласованы; `style.scss` использует `@include ui.scrollbarHide` до `scroll-behavior: smooth`, RTL-центрирование через `ui.isDir()`, `ui.forcedColorsFocus`, `ui.mediaPrefersReducedMotion` |
| Безопасность | A | Нет `v-html`/`innerHTML`/`eval`; безопасный рендер через `h()` |
| Доступность и ARIA | A | WAI-ARIA Carousel pattern: `role="region"`, `aria-roledescription="carousel"`, `aria-live`, `aria-controls` на стрелках и autoplay, `aria-pressed`, `TextInclude`, клавиатура RTL/vertical/Home/End с IME-защитой |
| SSR и изоморфизм | A | Детерминированные `useId()` и `getTotal()` по `props.list.length`, слотовый `selected` не сбрасывается до замера DOM |
| Безопасность памяти | A | Все таймеры, `ResizeObserver`, `MutationObserver`, `document` `visibilitychange`, `pointermove`/`pointerup`/`pointercancel`/`lostpointercapture`/`blur` освобождаются |
| Баги и граничные случаи | A | Исправлены `lostpointercapture`/`window blur` в `CarouselDrag`, слотовый начальный `selected` в `CarouselSelected`, асимметричный RTL `scroll-padding` в `CarouselTrack` |
| Unit-тесты | A | 6 индивидуальных файлов для вспомогательных классов + `Carousel.unit.test.ts`, `Carousel.test.ts`, `CarouselDesign.test.ts`, `CarouselInclude.test.ts`, `Carousel.ssr.test.ts` |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any` (кроме возвращаемых типов `*Slots`), без сокращений, `/* #__PURE__ */` на константах, системные метки `// :* [!]` сохранены |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

1. **В логических файлах** (подробные `diff` в пофайловых отчётах):
   - `CarouselDrag.ts` (`P1`): очистка drag-состояния при `lostpointercapture` и `window` `blur`.
   - `CarouselSelected.ts` (`P1`): сохранение валидного `selected` в слотовом режиме до первичного замера DOM в `CarouselTrack.onMounted`.
   - `CarouselTrack.ts` (`P2`): асимметричный `scroll-padding` в RTL (`scrollToSlide`, `detectActiveSlide`), кэширование `children.length`, вызов `this.selected().clamp()` после первичного `updateMetrics()`.
   - `CarouselAutoplay.ts` (`P2`): проверка `isReducedMotion()` в `onTick`.
   - `CarouselNavigation.ts` (`P2`): `aria-controls={trackId}` на кнопке autoplay.
2. **Во вспомогательных файлах (`P2`, совместимость с `dxt-ui`):**
   - [props.ts](../../src/constructors/Carousel/props.ts#L75) и [basicTypes.ts](../../src/constructors/Carousel/basicTypes.ts#L13-L28): убраны сырые бэктики (`` ` ``) из JSDoc-комментариев, чтобы генерация `wikiData.ts` в `@dxtmisha/d1` не падала с `TS1005`.

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых дефектов `P0`–`P3` нет. Переходим к добавлению поклассовых unit-тестов, сборке, wiki, демо-странице и мультиплатформенному визуальному тестированию.
