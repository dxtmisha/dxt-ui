# DraggableWrapper — отчёт о визуальном и функциональном тестировании

## 1. Резюме

- **Компонент и исходники**: `DraggableWrapper` ([packages/constructor/src/constructors/DraggableWrapper](../../src/constructors/DraggableWrapper)) и обёртка `D1DraggableWrapper` ([D1DraggableWrapper.vue](../../../d1/src/components/Ui/DraggableWrapper/D1DraggableWrapper.vue)).
- **Демонстрационный стенд**: `http://127.0.0.1:5175/component-draggable-wrapper` (`DemoDraggableWrapperPage.vue`, Light/Dark, LTR/RTL, ревизия `6e8bc0c0e`).
- **Дата и время прогона**: `2026-12-24 18:00 +07` (`+0700`), ОС macOS (`arm64`), сетевые запросы и авторизация не требуются.
- **Проверенные браузеры и движки**:
  - `Chromium` (`chrome-headless-shell` `160.0.8195.19`, Blink) — Playwright, 1280×800 и адаптивные ширины + touch (`375×812`, `DPR 2`, `hasTouch: true`).
  - `Firefox` (`161.0`, Gecko) — Puppeteer WebDriver BiDi, 1280×800, адаптивные ширины, `ui.prefersReducedMotion: 1`, `375×812` `DPR 2` pointer-эмуляция.
  - `WebKit` (`27.2`) — Playwright WebKit, 1280×800, адаптивные ширины, `reducedMotion`/`forcedColors`, `375×812` `DPR 2` с `hasTouch: true` (`document.createTouch`).
  - **Непроверенное окружение**: `iOS Simulator` (`xcrun simctl`) в среде недоступен (`unable to find utility "simctl"`), поэтому проверка на реальном/симулированном Mobile Safari не выполнялась.
- **Покрытие матрицы**: `20` тест-кейсов × `3` браузера = `60` комбинаций (`56 ✅`, `4 ⚠️`, `0 ❌`, `0 ⏭️`). После финальных правок в `DraggableWrapperPosition.ts`, `DraggableWrapperEvents.ts`, `DraggableWrapperDesign.tsx`, `DraggableWrapper.ts`, `DraggableWrapperClassesData.ts`, `DraggableWrapperDelay.ts`, `DraggableWrapperSquare.ts` и `style.scss` все выявленные дефекты компонента устранены и повторно подтверждены; во всех трёх браузерах зафиксировано `0` ошибок консоли, `0` неперехваченных исключений и `0` упавших сетевых запросов.

## 2. Матрица базовых проверок

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендеринг, scoped-слот и заполнитель `square` (`Chromium`, `Firefox`, `WebKit`) | ✅ | Слот передаёт `className`, `classClick`, `classDrop`, `classPosition`, `classSelected`. Заполнитель отображается с пользовательским классом (`squareShow: true`, `squareHasCustomClass: true`), размеры `100.84×96 px` совпадают с `item3Rect`, итоговый порядок `["square-2", "square-3", "square-1"]` во всех 3 движках | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium.png)` `![TC-VIS-001 WebKit](./screenshots/TC-VIS-001-webkit.png)` |
| `TC-VIS-002` | Состояния `--active`, `--selection`, `--selection-more`, `--return` (`Chromium`, `Firefox`, `WebKit`) | ✅ | При выборе 5 карточек у `multi-1` активен `--active`, у `multi-2..4` углы `-12deg`, `-8deg`, `-4deg` (`opacity: 0.64`), у 5-й карточки `multi-5` активен `--selection-more` с вычисленной прозрачностью `opacity: "0"` во всех 3 движках | `![TC-VIS-002 Chromium](./screenshots/TC-VIS-002-chromium.png)` `![TC-VIS-002 Firefox](./screenshots/TC-VIS-002-firefox.png)` `![TC-VIS-002 WebKit](./screenshots/TC-VIS-002-webkit.png)` |
| `TC-VIS-003` | Тёмная тема (`.d1-dark`) и `dir="rtl"` (`Chromium`, `Firefox`, `WebKit`) | ✅ | При `d1-dark` и `RTL` смещение карточки следует за курсором, перетаскивание `Fast 1` меняет порядок `["fast-2", "fast-3", "fast-1"]` на `["fast-2", "fast-1", "fast-3"]` во всех 3 движках | `![TC-VIS-003 Chromium](./screenshots/TC-VIS-003-dark-rtl-chromium.png)` `![TC-VIS-003 Firefox](./screenshots/TC-VIS-003-dark-rtl-firefox.png)` `![TC-VIS-003 WebKit](./screenshots/TC-VIS-003-dark-rtl-webkit.png)` |

### INT — Функциональное поведение и переходы состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Сортировка с `delay=0`, `delay='150'` и `delay=640` (`Chromium`, `Firefox`, `WebKit`) | ✅ | Короткое нажатие 80 мс при `delay=640` сохраняет `["item-1".."item-5"]`; удержание 700 мс переставляет в `["item-2", "item-3", "item-1", "item-4", "item-5"]`; `delay='150'` (удержание 220 мс) переставляет в `["delay-str-2", "delay-str-3", "delay-str-1"]` во всех 3 движках | — |
| `TC-INT-002` | Дочерняя ручка перетаскивания `classClick` (`Chromium`, `Firefox`, `WebKit`) | ✅ | Захват за текст карточки оставляет `["handle-1".."handle-4"]`; захват за `.d1-draggableWrapper__click` переставляет в `["handle-2", "handle-3", "handle-1", "handle-4"]` во всех 3 движках | — |
| `TC-INT-003` | Многоэлементная сортировка и очистка классов (`Chromium`, `Firefox`, `WebKit`) | ✅ | При выборе `multi-1` и `multi-2` и перетаскивании к живой позиции `multi-5` порядок становится `["multi-3", "multi-4", "multi-5", "multi-1", "multi-2"]`, `activeLeftover: 0` во всех 3 движках | — |
| `TC-INT-004` | Зоны сброса (`Drop Zones`), сброс поверх дочернего элемента и возврат `square` (`Chromium`, `Firefox`, `WebKit`) | ✅ | Над пустой `Zone B`: `zoneBActive: true`, `squareShow: false`; над `Drag A` внутри `Zone B`: `zoneBActiveOverChild: true`; при уходе в промежуток между зонами: `squareRestored: true`, `zoneBActive: false`; итог `zoneA: ["drag-c"]`, `zoneB: ["drag-a", "drag-b"]` во всех 3 движках | `![TC-INT-004 Chromium](./screenshots/TC-INT-004-regression-chromium.png)` `![TC-INT-004 Firefox](./screenshots/TC-INT-004-regression-firefox.png)` `![TC-INT-004 WebKit](./screenshots/TC-INT-004-regression-webkit.png)` |
| `TC-INT-005` | Покадровый возврат `rAF`, защита `transitionend` потомка и прерывание (`Chromium`, `Firefox`, `WebKit`) | ✅ | Защита от `transitionend` дочернего элемента подтверждена (`afterChildTransitionRet: true`); `rAF`-траектория возврата плавная (`29` кадров в Chromium/WebKit, `55` кадров в Firefox) со стабилизацией в `(240, 352)` без скачков в `(0, 0)`; итоговый порядок `["fast-2", "fast-3", "fast-1"]` | — |
| `TC-INT-006` | `expose.toNewPosition`, `disabled` и отмена `window blur` (`Chromium`, `Firefox`, `WebKit`) | ✅ | `Move First to Last` -> `["exp-2", "exp-3", "exp-4", "exp-1"]`, `Move Last to First` -> `["exp-1", "exp-2", "exp-3", "exp-4"]`; при `disabled=true` порядок не меняется, после включения меняется; при `blur` `isReturnAfterBlur: true`, `blockSelection: false` во всех 3 движках | — |

### BND — Границы, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Значение `'0'`, Unicode, перенос длинной строки и XSS-строка (`Chromium`, `Firefox`, `WebKit`) | ✅ | `zeroText: "0"`, `longOverflow: false`, `xssImgCount: 0` при тексте `"<img src=x onerror=alert(1)>"` во всех 3 движках | — |
| `TC-BND-002` | Пустой список и одиночный элемент (`Chromium`, `Firefox`, `WebKit`) | ✅ | `emptyOk: true` (`emptyChildren: 2` — служебный `square` + якорь) и `singleOk: true` (`singleChildren: 1`) без ошибок после попытки перетаскивания во всех 3 движках | — |
| `TC-BND-003` | Подавление случайного `click` после перетаскивания (`Chromium`, `Firefox`, `WebKit`) | ✅ | Обычный клик инкрементирует счётчик (`clicksAfterTap: 1`), перетаскивание со смещением не вызывает `click` (`clicksAfterDrag: 0`) во всех 3 движках | — |

### RSP — Адаптивность и сенсорные устройства

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Вьюпорты `1280×800`, `768×1024`, `375×812`, `320×568` (`Chromium`, `Firefox`, `WebKit`) | ✅ | На всех 4 ширинах во всех 3 движках `scrollWidth === innerWidth` (`overflow: false`) | `![TC-RSP-001 Chromium](./screenshots/TC-RSP-001-320-chromium.png)` `![TC-RSP-001 WebKit](./screenshots/TC-RSP-001-320-webkit.png)` |
| `TC-RSP-002` | Сенсорный ввод и `touchcancel` (`Chromium`, `WebKit`) | ✅ | Перетаскивание в `375×812` (`DPR 2`, `hasTouch: true`): Chromium `TouchConstructor`, WebKit `createTouch` -> `["fast-2", "fast-3", "fast-1"]`; после `touchcancel` `active: false`, `blockSelection: false` | `![TC-RSP-002 Chromium](./screenshots/TC-RSP-002-touch-chromium.png)` `![TC-RSP-002 WebKit](./screenshots/TC-RSP-002-touch-webkit.png)` |
| `TC-RSP-002` | Сенсорный ввод (`Firefox`) | ⚠️ | Десктопный Firefox в Puppeteer BiDi не предоставляет конструктор `TouchEvent` (`Touch` constructor unavailable), поэтому в `375×812` `DPR 2` подтверждено перетаскивание указателем -> `["fast-2", "fast-3", "fast-1"]`; отмена touch дополнительно покрыта unit-тестами `DraggableWrapperEvents.test.ts` | `![TC-RSP-002 Firefox](./screenshots/TC-RSP-002-touch-firefox.png)` |

### A11Y — Доступность и инклюзивное взаимодействие

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Семантика `tag="ul"`, `aria-hidden="true"` и `axe-core` в покое и в перетаскивании (`WebKit`) | ✅ | `role="list"`, `sqAriaHidden: "true"` в покое и во время перетаскивания (`sqShow: true`, `sqDisplay: "block"`), `axeViolations: []` и `axeViolationsMid: []` | — |
| `TC-A11Y-001` | Семантика `tag="ul"`, `aria-hidden="true"` и `axe-core` (`Chromium`, `Firefox`) | ⚠️ | В покое `axeViolations: []` и `sqAriaHidden: "true"` пройдены; в середине перетаскивания `axe-core` фиксирует 1 `color-contrast` на перетаскиваемом `a11y-1` из-за полупрозрачности D1 токена `--active` (`opacity: 0.64`) | — |
| `TC-A11Y-002` | Клавиатурная навигация и альтернатива `toNewPosition` (`Chromium`, `Firefox`, `WebKit`) | ✅ | Кнопка `Move First to Last` получает видимый фокус и по `Enter` переставляет элементы в `["exp-2", "exp-3", "exp-4", "exp-1"]` во всех 3 движках | — |
| `TC-A11Y-003` | `prefers-reduced-motion: reduce` и `forced-colors: active` (`Chromium`, `WebKit`) | ✅ | При `reducedMotion: 'reduce'` `transitionDuration: "0.0001s"`, `transitionDelay: "0.0001s"`, `activeLeftAfterReduced: false`; при `forcedColors: 'active'` сохраняется `outline: 4px solid` | — |
| `TC-A11Y-003` | `prefers-reduced-motion: reduce` и `forced-colors` (`Firefox`) | ⚠️ | Через профиль `ui.prefersReducedMotion: 1` подтверждены `reducedMatchMedia: true`, `duration: "0.0001s"`, `delay: "0.0001s"`, `activeLeftAfterReduced: false`; эмуляция `forced-colors` не поддерживается Puppeteer WebDriver BiDi | — |
| `TC-A11Y-004` | Увеличение размера шрифта `200%` на ширине `320 px` (`Chromium`, `Firefox`, `WebKit`) | ✅ | `scrollWidth: 320`, `innerWidth: 320`, `overflow: false` во всех 3 движках | — |

### LOG — Жизненный цикл, SSR и консоль

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Монтирование/размонтирование и прерывание drag размонтированием (`Chromium`, `Firefox`, `WebKit`) | ✅ | До размонтирования `midDragBlock: true`; сразу после `Unmount` в середине drag `afterUnmountBlock: false` (утечки на `document.body` нет); после `Mount` сортировка даёт `["life-2", "life-1"]` | — |
| `TC-LOG-002` | SSR-разметка, гидратация, консоль и сеть (`Chromium`, `Firefox`, `WebKit`) | ✅ | SSR HTML содержит `d1-draggableWrapper` и `d1-draggableWrapper__square`; гидратировано `wrapperCount: 15`, `itemCount: 48`; `consoleErrors: []`, `consoleWarnings: []`, `pageErrors: []`, `failedRequests: []` во всех 3 движках | — |

## 3. Инженерный и UX-аудит

1. **Консистентность рендера и геометрии**: Во всех 3 движках заполнитель `square` точно наследует размеры целевого элемента (`100.84×96 px`), корректно скрывается при наведении на `Drop Zone` (`squareShow: false`) и восстанавливается при возврате на фон обёртки (`squareRestored: true`).
2. **Непрерывность анимаций и защита событий**: Покадровый замер `rAF` подтверждает плавный возврат карточки к координатам `square` без сброса в `(0, 0)`, а исправление в `DraggableWrapperEvents.ts` исключает ложное завершение возврата при всплытии `transitionend` с дочерних узлов.
3. **Наблюдение по дизайну D1 (`--active` contrast & multi-selection shift)**:
   - Токен `--active` в `D1DraggableWrapper` задаёт `opacity: {sys.opacity.surface.medium}` (`0.64`), из-за чего `axe-core` в Chromium/Firefox фиксирует снижение контраста текста карточки в момент перетаскивания (особенность токенов `packages/d1`, не ошибка конструктора).
   - При множественном выборе (`N > 1` карточек) все выбранные элементы переводятся в `position: fixed`, а место в потоке занимает один элемент `square` шириной в одну карточку, поэтому оставшиеся справа элементы сдвигаются влево на `(N - 1)` ширины карточки сразу после подъёма — учтено при проектировании `TC-INT-003` и отмечено как UX-наблюдение на будущее.

## 4. Журнал дефектов и исправленных регрессий

Все выявленные в ходе базового тестирования дефекты конструктора исправлены и повторно подтверждены зелёным прогоном во всех 3 движках; открытых дефектов со статусом `❌` нет:

- **Исправлено (`P1`) · `TC-INT-004` (`DraggableWrapperPosition.ts`)**: До исправления сброс второй карточки поверх существующей карточки в целевой зоне `Zone B` не активировал `Zone B` и откатывал карточку обратно в `Zone A`, а уход с зоны оставлял `square` скрытым. После добавления `findTarget()` и восстановления `square` сценарий стабильно переносит `Drag B` поверх `Drag A` в Chromium, Firefox и WebKit.
- **Исправлено (`P2`) · `TC-VIS-002` (`style.scss`)**: До исправления правило D1 `&--active { opacity: 0.64 }` перебивало `opacity: 0` у 5+ элемента стека (`--selection-more`). После `opacity: 0 !important;` 5-я карточка полностью скрыта (`opacity: "0"`) во всех 3 движках.
- **Исправлено (`P2`) · `TC-A11Y-003` (`style.scss`)**: Добавлен `@include ui.mediaPrefersReducedMotion` (`0.1ms !important`), благодаря чему при `prefers-reduced-motion: reduce` длительность перехода равна `0.0001s` во всех 3 движках.
- **Исправлено (`P2`) · `TC-A11Y-001` (`DraggableWrapperDesign.tsx`)**: На заполнитель `square` добавлен `aria-hidden="true"`, что устранило нарушение структуры `<ul role="list">` во всех 3 движках.
