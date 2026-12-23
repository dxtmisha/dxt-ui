# Код-ревью: `CropAreaCoordinates.ts`

- **Файл**: [CropAreaCoordinates.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CropArea/CropAreaCoordinates.ts)
- **Сущность**: `CropArea` (расчёт дельт перетаскивания и шагов клавиатуры)
- **Зависимости**: `getMouseClient`, `ImageCoordinator` (`@dxtmisha/functional-basic`), `type CropAreaElement`, `type CropAreaEmit`, `type CropAreaPosition`

## 1. Executive Summary & Quality Score

- **Оценка**: **`A — 98/100`** (замечания `P3` без изменения контракта)
- **Вердикт**: Fast Track на уровне файла (делегирует физическое ограничение границ в `CropAreaPosition`, где зафиксированы `P1-F1`/`P1-F2`).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Хорошая декомпозиция: `updateCorner` и `updateCenterState` устраняют дублирование для углов и центра. |
| Dependencies & Usages | A | Использует проектный хелпер `getMouseClient`, зависимости передаются через геттеры (`() => ...`). |
| Modernity vs Legacy | A | Строгие типы `Extract<...>`, `Readonly<CropAreaCoordinator>`, кортежные индексы `0 \| 2` и `1 \| 3`. |
| Component / Class / Hook Design | A | Порядок членов (`protected` поля → `constructor` → `reset`, `move`, `moveByStep`, `resizeByStep`, `start` → `protected update*`) соответствует стандарту. |
| Security | A | Чистая арифметика, нет опасных операций. |
| Accessibility & ARIA | A | Поддерживает дискретные `moveByStep` и `resizeByStep` (включая `isOpposite`) для клавиатурного управления. |
| SSR & Isomorphism | A | Нет прямого обращения к глобалам браузера; `rect` читается только внутри обработчиков событий. |
| Memory Safety | A | `reset()` очищает `activeDirection` и `rect`, нет подписок и таймеров. |
| Bugs & Edge Cases | A | Защита от деления на ноль (`this.rect.width === 0 \|\| this.rect.height === 0`), проверка `isDirectionDisabled`, `startCoordinator` снимает копию до начала перетаскивания. |
| Unit Tests | A | Покрыт `CropAreaCoordinates.test.ts` (8/8). |
| Project Rules | A | Двуязычный JSDoc, нет `any`, нет сокращений (`deltaX`, `deltaY`, `startCoordinator`). |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (`CropAreaCoordinates.ts:288-308`, `updateCorner()`)**: На каждый `mousemove` при перетаскивании угла вызываются два отдельных `position.moveSingle(...)`. Поскольку каждый вызов `moveSingle` вызывает `this.style().set(...)` и `this.model().emit(...)`, за один тик перетаскивания угла испускается до **2 пар** событий `update:value`/`update:modelValue` (4 эмита вместо 2). Изменение поведения вынесено в рекомендации, чтобы не менять контракт `moveSingle`.
- **`P3` (`CropAreaCoordinates.ts:306`)**: Fallback `?? 0` в `updatedVertical ?? updatedHorizontal ?? 0` недостижим в runtime (условие `if` гарантирует, что хотя бы одно значение `!== undefined`), но безопасен для сужения типов TypeScript.
- **Связанный контекст RTL (исправлено в `style.scss`)**: `updateLeft`, `updateRight` и `updateCenter` используют физические дельты `clientX`, что в `dir="rtl"` приводило к инверсии перетаскивания, пока на корне не был задан `direction: ltr;`. После фикса в `style.scss` логика координат согласована с визуальной геометрией и в LTR, и в RTL.
