# Отчёт визуального и функционального тестирования: D1DraggableWrapper

## 1. Сводка выполнения

- **Компонент:** `D1DraggableWrapper` (`@dxtmisha/d1`)
- **Исходный код:** [`D1DraggableWrapper`](../../src/components/Ui/DraggableWrapper), [`DraggableWrapper`](../../../constructor/src/constructors/DraggableWrapper), [`DemoDraggableWrapperPage.vue`](../../../demo/src/pages/components/DemoDraggableWrapperPage.vue)
- **Целевой URL:** `http://localhost:3000/component-draggable-wrapper`
- **Материалы (`materials/`):** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-07T01:16:14Z`
- **Окружение:** `Headless Chrome (Puppeteer / CDP, Desktop 1440×900, Tablet 768×1024, Mobile 375×812 / 320×568)`
- **Покрытие тест-кейсов:** `22 / 22` (`100%`)
- **Итог:** **22 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — `D1DraggableWrapper` успешно прошёл все визуальные, серийные интерактивные, граничные, адаптивные, A11y и runtime-проверки (SSR `HTTP 200`, 3 раунда базовой сортировки + 6 раундов серийного/несмежного мультиперетаскивания + 6 раундов одиночных переносов подряд со 100% совпадением DOM и реактивного состояния, `expose.toNewPosition()` -> `Beta, Gamma, Delta, Alpha`, `0` переполнений на `320px`–`1440px` и `0` ошибок консоли).

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый список сортировки и scoped-привязки слота `#default` | ✅ | Отрисованы 5 базовых карточек без клиппинга; `Scoped Slot Classes` (`className`, `classClick`, `classDrop`, `classPosition`, `classSelected`) содержат корректные BEM-имена. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Зоны сброса (`Zone A` и `Zone B`, `classDrop`) | ✅ | Обе зоны сброса с пунктирными границами, карточками и кнопками выбора для мультисброса отрендерены ровно. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Отключённое состояние (`disabled`) | ✅ | Класс `.d1-draggableWrapper--disabled` применён при `Disabled: true`, карточки отображаются ровно без артефактов. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Отображение в тёмной теме (`Dark Mode`) | ✅ | Токены фона карточек, рамок, зон сброса и активного выделения корректно адаптированы к тёмной теме. | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Многократная базовая сортировка с задержкой по умолчанию (`delay = 640ms`) | ✅ | За 3 раунда (`item-1 -> item-4`, `item-5 -> item-2`, `item-2 -> item-1`) DOM-порядок и `Current Order` совпали на каждом шаге (`Item 5, Item 3, Item 4, Item 1, Item 2`), зафиксировано событие `position`. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Перетаскивание за дочернюю ручку (`classClick`) и игнорирование тела карточки | ✅ | Захват за текст `Task 1` игнорируется; перетаскивание за ручку `☰` переносит всю карточку (`Task 2, Task 3, Task 1, Task 4`). | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Активное состояние перетаскивания и `classesSquare` (массив и строка) | ✅ | В процессе drag активны `.d1-draggableWrapper__square--show` и `.demo-draggable-wrapper-page__square` как для массива, так и для строкового пропа; порядок обновляется корректно. | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Серийное и несмежное мультиперетаскивание (`item--selected`) без рассинхронизации Vue Fragment | ✅ | Все 6 последовательных переносов (`multi-2 -> end -> 2nd slot -> 1st slot -> end`, затем несмежные `multi-1,3,5 -> multi-4` x2) сохранили 100% совпадение DOM, кнопок и `Multi Order` (`Card 4, Card 2, Card 5, Card 1, Card 3`); классы `--active`/`--selection` и `blockSelection` очищены. | ![TC-INT-004-drag](./screenshots/TC-INT-004-drag.png) ![TC-INT-004](./screenshots/TC-INT-004.png) |
| `TC-INT-005` | Перетаскивание одного элемента в дроп-зону (`Zone A -> Zone B`) | ✅ | При наведении `Zone B` получает `.d1-draggableWrapper__drop--active`; после сброса `Zone A`: `Drag B, Drag C`, `Zone B`: `Drag A`, зафиксировано событие `drop`. | ![TC-INT-005](./screenshots/TC-INT-005.png) |
| `TC-INT-006` | Мультиперетаскивание нескольких элементов в дроп-зону (`Drag B + Drag C -> Zone B`) | ✅ | Оба выбранных элемента перенесены одновременно (`Zone A`: `Empty`, `Zone B`: `Drag A, Drag B, Drag C`), `blockSelection` снят с `document.body`. | ![TC-INT-006](./screenshots/TC-INT-006.png) |
| `TC-INT-007` | Обратное перетаскивание из дроп-зоны (`Zone B -> Zone A`) | ✅ | После переноса `Drag A` обратно в `Zone A`: `Zone A`: `Drag A`, `Zone B`: `Drag B, Drag C`, событие `drop` сработало повторно. | ![TC-INT-007](./screenshots/TC-INT-007.png) |
| `TC-INT-008` | Варианты задержки (`delay=0` и `delay="150"`) внутри кастомного тега `<section>` | ✅ | Сортировка при `delay=0` (`40ms`) срабатывает мгновенно (`Fast 2, Fast 3, Fast 1`), при `delay="150"` (`220ms`) — после истечения порога `150ms`. | ![TC-INT-008](./screenshots/TC-INT-008.png) |
| `TC-INT-009` | Программный вызов `expose.toNewPosition()` и интерактивное снятие `disabled` | ✅ | `Move First to Last` переупорядочивает список в `Beta, Gamma, Delta, Alpha` (`Expose Order: Beta, Gamma, Delta, Alpha`); `Move Last to First` и `Reset Order` работают штатно; снятие `disabled` включает drag & drop. | — |
| `TC-INT-010` | Жизненный цикл монтирования и размонтирования (`v-if`) и перетаскивание после ремонтирования | ✅ | `Unmount` переводит в `Mounted: false`, `Mount` восстанавливает DOM и слушатели, последующий перенос `life-1 -> life-2` даёт `["Lifecycle 2", "Lifecycle 1"]` без ошибок. | — |
| `TC-INT-011` | Серийная стресс-перестановка одиночных элементов (`delay=0`, 6 переносов подряд) | ✅ | На всех 6 последовательных шагах DOM-порядок и `Fast Order` совпали (`Fast 2, Fast 3, Fast 1`), `residualActive: 0`. | ![TC-INT-011](./screenshots/TC-INT-011.png) |

### 2.3 Граничные случаи и устойчивость (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Попытка перетаскивания в отключённом состоянии (`disabled`) | ✅ | Реальный жест `mousedown` + `mousemove` + `mouseup` не активирует плейсхолдер и `--active`; порядок остаётся `Locked 1, Locked 2, Locked 3`. | — |
| `TC-BND-002` | Короткий клик (`80ms` < `delay = 640ms`) не активирует перетаскивание | ✅ | Перетаскивание не запускается, порядок базового списка остаётся неизменным. | — |
| `TC-BND-003` | Игнорирование правого клика (`button: 2`) и отмена активного жеста по `window blur` | ✅ | Правый клик игнорируется; отправка `window` `blur` во время drag очищает состояние (`anyActive: false`, `anySquareShown: false`, `bodyHasBlockSelection: false`). | — |
| `TC-BND-004` | Пустой/одиночный списки, `0`, Unicode, длинная строка, XSS, узкий контейнер и SSR | ✅ | SSR `HTTP 200` (`hasComponent: true`); пустой и одиночный списки работают без ошибок; все 4 узкие карточки `.demo-draggable-wrapper-page__narrow-item` имеют `scrollWidth: 218 === clientWidth: 218`; длинный токен переносится, `0` и `Học tiếng Việt • Кириллица 🚀` читаемы, `badImgs: 0`, `hasEscapedPayloadText: true`. | ![TC-BND-004](./screenshots/TC-BND-004.png) |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Вьюпорты Desktop (`1440px`), Tablet (`768px`), Mobile (`375px`, `320px`) | ✅ | Горизонтальное переполнение отсутствует на всех 4 вьюпортах: `1440×900` (`1440 === 1440`), `768×1024` (`768 === 768`), `375×812` (`375 === 375`), `320×568` (`320 === 320`, `overflowX: false`). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Семантические теги (`<section>`, `<ul role="list">`), `tabindex` и очистка `blockSelection` | ✅ | Рендерятся `<section class="d1-draggableWrapper">` и `<ul class="d1-draggableWrapper" role="list" aria-label="Sortable accessible list">` с `<li>`; остаточные `--active`, `--selection` и `blockSelection` на `document.body` отсутствуют. | — |

### 2.6 Консоль и стабильность runtime (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Проверка событийных payload, консоли, исключений и сетевых запросов | ✅ | События `position` и `drop` логируются с корректным payload; `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Полнота drag & drop и `expose`-контракта:** Одиночная сортировка (`640ms`, `0`, `'150'`), ручка `classClick`, кастомный `classesSquare` (массив и строка), мультиперетаскивание стопки, дроп-зоны `Zone A <-> Zone B` и программный `expose.toNewPosition()` (`Beta, Gamma, Delta, Alpha`) работают стабильно без остаточных классов на `document.body`.
2. **Эргономика API мультивыбора (реализовано):** `classSelected` добавлен в `DraggableWrapperClassesData.getControl()` и тип `DraggableWrapperControl`; `DemoDraggableWrapperPage.vue`, `DemoSectionDraggableWrapperList.vue` и `wiki` переведены на использование `classSelected` из слота `#default`.
3. **Адаптивность и чистота рантайма:** Узкие карточки (`218 === 218`), пустой/одиночный списки, SSR `HTTP 200`, `v-if` lifecycle и все вьюпорты `320px`–`1440px` пройдены с нулевым горизонтальным скроллом и чистой консолью.
4. **Серийная визуальная верификация (`2026-12-07T01:07:52Z`, 22 / 22 ✅):** подтверждены работа `DraggableWrapperDelay.ts` (`toNumberNonNegative`), исправление `DraggableWrapperSquare.ts` (`nextSibling` вместо `nextElementSibling` для удержания элементов строго внутри `<!-- ] -->` Vue Fragment) в 6 подряд мультиперетаскиваниях (конец -> 2-я позиция -> 1-я позиция -> конец и несмежный набор) и 6 подряд одиночных переносах, рендеринг в тёмной теме (`.d1-dark`), адаптивность (`320px`–`1440px`, `overflowX: false`) и `0` ошибок консоли/Vue.
