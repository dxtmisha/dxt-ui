# Отчёт визуального и функционального тестирования: D1CarouselPagination

## 1. Сводка выполнения

- **Компонент:** `D1CarouselPagination` (`@dxtmisha/d1`)
- **Исходный код:** [`D1CarouselPagination`](../../src/components/Ui/CarouselPagination), [`CarouselPagination`](../../../constructor/src/constructors/CarouselPagination), [`DemoCarouselPaginationPage.vue`](../../../demo/src/pages/components/DemoCarouselPaginationPage.vue)
- **Целевой URL:** `http://localhost:3000/component-carousel-pagination`
- **Материалы (`materials/`):** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-06T11:00:00Z`
- **Окружение:** `Headless Chrome (Puppeteer / CDP, Desktop 1440×900, Tablet 768×1024, Mobile 375×812 / 320×568)`
- **Покрытие тест-кейсов:** `12 / 12` (`100%`)
- **Итог:** **12 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все 5 типов отображения (`bullet`, `dot`, `line`, `fraction`, `progressbar`), вертикальные `bullet`/`line`/`progressbar` с компактной пилюлей, 24 палитры, делегирование в `D1CarouselPaginationItem`, `itemAttrs`, слоты (`#item` с `{ value, selected }`, `#fraction`, `#progress`), `textSlide`/`textPagination`, приоритет `modelSelected` над `selected`, `EventClickInclude` (`click`/`clickLite`), динамическое масштабирование (`xs`/`sm`/`md`), `expose`, граничные/XSS-кейсы, адаптивность (`1440`/`768`/`375`/`320`), WAI-ARIA + клавиатура, SSR (`HTTP 200`) и `0` ошибок/предупреждений Vue пройдены полностью успешно.

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Все 5 типов отображения (`bullet`, `dot`, `line`, `fraction`, `progressbar`) и все 24 палитры | ✅ | Все 5 типов (`bullet`: `120×16`, активный `24×8`; `dot`: `104×16`, `8×8`; `line`: `184×4`, `24×4`; `fraction`: `82×24` `Slide 2 of 6`; `progressbar`: `186×4`) и все `24` палитры рендерятся корректно с компактным обтеканием пилюли. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Вертикальная ориентация (`vertical`), динамический режим (`dynamic`) и слоты (`#item`, `#fraction`, `#progress`) | ✅ | Вертикальные варианты (`bullet`: `8×8` -> `8×24` в аккуратной вертикальной пилюле; `line`: `4×24`; `progressbar`); кастомный слот `#item` рендерит `1 (*)`, `2 (-)`, `3 (-)`, `4 (-)` внутри `D1CarouselPaginationItem` через `:item-attrs` без вложенных кнопок (`nestedButtons: 0`); `#fraction` (`Page 1 / 4 [1 / 4]`) и `#progress` (`1/4 (25%)`) корректны. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Клик по индикатору и синхронизация `v-model:selected` / `v-model:modelSelected` | ✅ | Клик по 4-му буллету выставляет `aria-selected="true"`; при одновременном `:selected="1"` и `v-model:model-selected="3"` активен слайд `3` (`initialModelSelected: "3"`) с `aria-label="Go to slide 3"` (проброс `textSlide`); кнопки `Set modelSelected = 5` и `Reset modelSelected = 1` синхронно обновляют выбор (`5` -> `1`). | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Динамическое скользящее окно (`dynamic`, `count="12"`, `visible="5"`) и блокировка при `control=false` | ✅ | `Last (12)` смещает окно в `["8","9","10","11","12"]` с классами масштаба `scale--xs`, `scale--sm`, `scale--md`, `scale--md`, `scale--md`; `First (1)` возвращает `["1","2","3","4","5"]`; при `control=false` клик заблокирован (`Blocked Selected: 2`). | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Методы Expose API (`next()`, `previous()`, `set(4)`, `getSelected()`, `getCount()`) и события (`change`, `click`, `clickLite`, `update:selected`, `update:modelSelected`) | ✅ | Вызовы `next()` -> `set(4)` -> `previous()` дают `Expose Output: {"selected":3,"count":5}`; клик по 5-му индикатору эмитит `Event Name: clickLite` с `EventClickValue` (`{"type":"click","value":5}`). | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Условное монтирование и размонтирование (`v-if`) | ✅ | Размонтирование удаляет компонент (`unmountedCount: 0`), повторное монтирование восстанавливает его (`remountedCount: 1`) без ошибок и утечек. | — |

### 2.3 Граничные случаи и устойчивость (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Скрытие при одном слайде (`hideIfOne`), `count=0` и `count=1` | ✅ | `count=1, hideIfOne=true` скрыт (`hiddenExists: false`), `count=1, hideIfOne=false` видим (`visibleExists: true`), `count=0` рендерит `0` индикаторов (`zeroItemCount: 0`) без ошибок. | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Отрицательные/дробные числа (`count=-2`, `selected=0`, `4.9`/`2.8`), XSS в `template` и узкий `DemoBox` | ✅ | `count=4.9, selected=2.8` нормализуется в `2 / 4`; XSS `<img src=x onerror=alert(1)> 1/3 🚀` экранируется как текст (`badImgs: 0`, `dialogs: []`); в узком контейнере переполнения нет (`narrowScrollWidth: 136 === narrowClientWidth: 136`). | ![TC-BND-002](./screenshots/TC-BND-002.png) |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Планшетный (`768×1024`) и десктопный (`1440×900`) вьюпорты | ✅ | Горизонтальное переполнение отсутствует: `1440×900` (`scrollWidth: 1440 === 1440`, `overflowX: false`) и `768×1024` (`scrollWidth: 768 === 768`, `overflowX: false`). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |
| `TC-RSP-002` | Мобильные вьюпорты (`375×812` и `320×568`) | ✅ | На узких мобильных экранах переполнение отсутствует: `375×812` (`scrollWidth: 375 === 375`, `overflowX: false`) и `320×568` (`scrollWidth: 320 === 320`, `overflowX: false`). | ![TC-RSP-002](./screenshots/TC-RSP-002.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | WAI-ARIA атрибуты, `textPagination`, `textSlide` и клавиатурная навигация (`ArrowRight`, `ArrowLeft`, `End`, `Home`) | ✅ | `role="tablist"`, `aria-orientation="horizontal"`, `aria-label="Carousel slide navigation"`, `role="progressbar"` (`aria-valuenow="4"`, `aria-valuemax="6"`), `aria-label="Go to slide 3"`; клавиатурные события `ArrowRight` (`2`), `End` (`5`), `Home` (`1`) корректно переключают активный слайд и фокус. | — |

### 2.6 Консоль и стабильность runtime (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Чистота консоли браузера, SSR и отсутствие `[Vue warn]` | ✅ | SSR возвращает `HTTP 200` (`hasComponent: true` для `d1-carouselPagination` и `d1-carouselPaginationItem`); `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Декомпозиция стилей в `CarouselPaginationItem` и единое именование `type`:** Управление размерами и ориентацией элементов (`bullet`, `dot`, `line`, `vertical`) полностью перенесено в токены `CarouselPaginationItem`, а значения `type` приведены к единственному числу (`bullet`, `dot`, `line`, `fraction`, `progressbar`).
2. **Фиксация пилюли по содержимому (`inline-flex` / `fit-content`) и вертикальных отступов:** В ходе повторного визуального аудита выявлено растягивание пилюли `bullet`/`dot` на 100% ширины колоночных контейнеров (`Dynamic Window`, `Events`, `Vertical Bullet`); переключение контейнера на `inline-flex; width: fit-content` (при `width: 100%` для `progressbar`) и перестановка отступов `--vertical` (`paddingX: x`, `paddingY: xs`) полностью устранили дефект.
3. **Чистота runtime и адаптивность:** Зафиксированы `0` ошибок консоли, `0` предупреждений Vue, `0` сетевых ошибок и отсутствие горизонтального скролла на `1440`, `768`, `375` и `320` px.
4. **Повторная визуальная верификация (2026-12-06):** подтверждён рефакторинг `CarouselPaginationSelected.ts` (46 экземпляров, все 5 типов, клик по табам `0 -> 2`, динамическое окно `Prev`/`Next`/`Last`, `expose` и клавиатура), `overflowX: false` на 4 вьюпортах и `0` ошибок консоли/`[Vue warn]`.
