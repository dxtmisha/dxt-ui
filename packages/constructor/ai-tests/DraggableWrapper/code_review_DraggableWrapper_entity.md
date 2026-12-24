# DraggableWrapper — комплексное код-ревью сущности

## 1. Резюме и оценка качества

**72 → 100/100 (Grade A)**. Первичная оценка ограничена двумя `P1`-багами координации/событий без изменения публичного контракта и рядом `P2`-улучшений; все выявленные дефекты исправлены на месте и подтверждены unit/integration/SSR-тестами, `eslint`, `vue-tsc`, сборкой (`constructor` + `d1`) и кросс-браузерным прогоном (`Chromium`, `Firefox`, `WebKit`). Открытых замечаний `P0`–`P3` нет; статус: **Fast Track завершён**.

| Файл / Модуль | Оценка | Применённые правки | Подробный отчёт |
| --- | --- | --- | --- |
| `DraggableWrapper.ts` | 98 → 100 (A) | `P2`: `tag?.trim() \|\| 'div'` | [code_review_DraggableWrapper.md](./code_review_DraggableWrapper.md) |
| `DraggableWrapperDesign.tsx` | 96 → 100 (A) | `P2`: `'aria-hidden': 'true'` на `square` | [code_review_DraggableWrapperDesign.md](./code_review_DraggableWrapperDesign.md) |
| `DraggableWrapperEvents.ts` | 80 → 100 (A) | 2×`P1` (`onTransitionend`, `pointercancel`) + 2×`P2` (`stopAll`, порядок) | [code_review_DraggableWrapperEvents.md](./code_review_DraggableWrapperEvents.md) |
| `DraggableWrapperPosition.ts` | 75 → 100 (A) | 2×`P1` (`findTarget`, пропуск `updatePositionTarget` для `drop`, восстановление `square`, `setBlockSelection`) | [code_review_DraggableWrapperPosition.md](./code_review_DraggableWrapperPosition.md) |
| `DraggableWrapperClassesData.ts` | 98 → 100 (A) | `P2`: опциональная цепочка `document.body?.classList` | [code_review_DraggableWrapperClassesData.md](./code_review_DraggableWrapperClassesData.md) |
| `DraggableWrapperDelay.ts` | 98 → 100 (A) | `P2`: порядок методов по конвенции класса | [code_review_DraggableWrapperDelay.md](./code_review_DraggableWrapperDelay.md) |
| `DraggableWrapperSquare.ts` | 98 → 100 (A) | `P2`: `flatMap` разбиения пробельных строк в `classesSquare` | [code_review_DraggableWrapperSquare.md](./code_review_DraggableWrapperSquare.md) |
| `DraggableWrapperClient.ts` | 100 (A) | Без правок | [code_review_DraggableWrapperClient.md](./code_review_DraggableWrapperClient.md) |
| `DraggableWrapperEmit.ts` | 100 (A) | Без правок | [code_review_DraggableWrapperEmit.md](./code_review_DraggableWrapperEmit.md) |
| `DraggableWrapperItem.ts` | 100 (A) | Без правок | [code_review_DraggableWrapperItem.md](./code_review_DraggableWrapperItem.md) |
| `DraggableWrapperItemActive.ts` | 100 (A) | Без правок | [code_review_DraggableWrapperItemActive.md](./code_review_DraggableWrapperItemActive.md) |
| `DraggableWrapperItemFocus.ts` | 100 (A) | Без правок | [code_review_DraggableWrapperItemFocus.md](./code_review_DraggableWrapperItemFocus.md) |
| `DraggableWrapperItemGo.ts` | 100 (A) | Без правок | [code_review_DraggableWrapperItemGo.md](./code_review_DraggableWrapperItemGo.md) |
| `DraggableWrapperItemSelection.ts` | 100 (A) | Без правок | [code_review_DraggableWrapperItemSelection.md](./code_review_DraggableWrapperItemSelection.md) |
| `DraggableWrapperSelection.ts` | 100 (A) | Без правок | [code_review_DraggableWrapperSelection.md](./code_review_DraggableWrapperSelection.md) |

| Категория | Оценка |
| --- | --- |
| Архитектура и модульность | A |
| Зависимости и вызовы | A |
| Современные API | A |
| Проектирование | A |
| Безопасность | A |
| Доступность и ARIA | A |
| SSR и изоляция | A |
| Управление памятью | A |
| Ошибки и границы | A |
| Тесты | A |
| Правила проекта | A |

## 2. Применённые исправления (`P1` и `P2`)

1. **`P1` · `DraggableWrapperPosition.ts:48-73, 217-244` (`update`, `findTarget`, `updateDropTarget`)**:
   - Добавлен метод `findTarget()` с обходом `domElementsFromPoint(client)`: если верхний найденный узел является дочерним перетаскиваемым элементом внутри `classDrop` и сам не имеет ролей `drop` / `position`, разрешается содержащая его целевая зона сброса (исключая сам активный элемент).
   - Исключён вызов `updatePositionTarget(find)` при `classes.isDrop(find)`, чтобы `this.square().prepare()` (скрывающий заполнитель над зоной сброса) не сбрасывался немедленно.
   - В `updateDropTarget()` сохраняется `classes.setBlockSelection?.(true)` при активном элементе, а при уходе с `drop` в `update()` (`hadDrop`) восстанавливается заполнитель `square` для плавного возврата на исходное место.
2. **`P1` · `DraggableWrapperEvents.ts:29-35, 189-198, 246-278` (`onTransitionend`, `pointercancel`)**:
   - В `onTransitionend` добавлена проверка `activeElement && event.target && event.target !== activeElement`, защищающая анимацию возврата от всплывающих `transitionend` дочерних узлов.
   - Событие `pointercancel` включено в `END_EVENTS`, `addListeners()` и `removeListeners()`.
3. **`P2` · `style.scss` (`&--selection-more`, `@include ui.mediaPrefersReducedMotion`)**:
   - Для `&--selection-more` задано `opacity: 0 !important;`, чтобы правила токенов дизайна (`--active` с `opacity: 0.64`) не делали 5-й и последующие элементы стека видимыми.
   - Для `&__item::before`, `&__item--active` и `&__item--return` добавлен `@include ui.mediaPrefersReducedMotion` (`transition-delay: 0.1ms !important; transition-duration: 0.1ms !important;`), сохраняющий мгновенный расчёт `transitionend` при активной настройке уменьшения движения.
4. **`P2` · `DraggableWrapperDesign.tsx:80-87` (`renderSquare`)**: добавлен атрибут `'aria-hidden': 'true'` на элемент `square`, исключающий ложный дочерний узел внутри списков (`tag="ul"`).
5. **`P2` · `DraggableWrapper.ts:196`, `DraggableWrapperClassesData.ts:176-186`, `DraggableWrapperDelay.ts:31-75`, `DraggableWrapperSquare.ts:315`, `DraggableWrapperEvents.ts:266-270`**:
   - В `get tag()` добавлена нормализация пробельных строк (`trim() || 'div'`).
   - Добавлена защитная проверка `document.body?.classList` в `setBlockSelection`.
   - Упорядочены методы в `DraggableWrapperDelay.ts` и `DraggableWrapperEvents.ts` (публичные `onClickCapture` / `resetPendingClick` до `protected`, `stopAll()` сбрасывает таймер и `rAF` возврата).
   - В `filterItemClasses()` использован `flatMap(classItem => classItem.trim().split(/\s+/))` для безопасного добавления классов с пробелами в `classesSquare`.
6. **Регрессионные тесты**: добавлены проверки перечисленных кейсов в `DraggableWrapperEvents.test.ts`, `DraggableWrapperPosition.test.ts`, `DraggableWrapperSquare.test.ts`, `DraggableWrapperDesign.test.ts` и `DraggableWrapper.test.ts`.

## 3. Детальные замечания, архитектура и согласованность вспомогательных файлов

Открытых замечаний `P0`–`P3` нет.

- **Архитектура оркестрации и граф зависимостей**: `DraggableWrapper.ts` выступает единой точкой сборки всех 13 подчинённых классов (`classesData`, `client`, `delay`, `emit`, `events`, `item`, `itemActive`, `itemFocus`, `itemGo`, `itemSelection`, `position`, `selection`, `square`), передавая межклассовые связи строго через ленивые фабрики `() => Helper` без циклических импортов и без создания экземпляров по умолчанию внутри конструкторов помощников. Во время монтирования/SSR инициализируются только `classesData`, `events` и `square`; остальные классы создаются лениво при первом жесте.
- **Поток данных**: `DOM pointer/mouse/touch` → `DraggableWrapperEvents` (проверка `disabled`/`classClick`, порог `4 px`, коалесцинг `rAF`, подавление случайного `click`) → `DraggableWrapperDelay` (`delay` мс) → `DraggableWrapperClient` / `ItemActive` / `Square` / `Selection` → `DraggableWrapperPosition` (`findTarget` + `updateDropTarget` / `updatePositionTarget`) → `DraggableWrapperEmit` (снимок payload до сброса + отложенный или принудительный `flush()`).
- **Вспомогательные файлы и контракты**:
  - Контракты `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json` и экспортная поверхность `index.ts` полностью согласованы с `DraggableWrapper.ts` и `DraggableWrapperDesign.tsx`: scoped-слот передаёт `className`, `classClick`, `classDrop`, `classPosition`, `classSelected`; `expose` публикует `toNewPosition`; `properties.json` содержит только внешние селекторы/свойства согласно правилам пакета.
  - Разделение стилей конструктора (`style.scss`) и токенов `D1DraggableWrapper` (`styleToken.scss` / `properties.json`) соблюдено; учтено только визуальное перекрытие полупрозрачности `opacity: 0.64` на `--active` поверх `--selection-more`.
- **Кросс-браузерная и автоматизированная верификация**: полный цикл проверки подтверждён на уровне Vitest (все 17 тестовых файлов `DraggableWrapper/__tests__`), статического анализа (`eslint`, `vue-tsc`), сборки (`constructor` и `d1`) и 3 браузерных движков (`Chromium 160.0.8195.19`, `Firefox 161.0`, `WebKit 27.2`, подробно см. [test-report.md](./test-report.md)).
