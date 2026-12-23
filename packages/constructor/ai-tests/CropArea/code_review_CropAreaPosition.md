# Код-ревью: `CropAreaPosition.ts`

- **Файл**: [CropAreaPosition.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CropArea/CropAreaPosition.ts)
- **Сущность**: `CropArea` (хранение координат, нормализация, ограничения `min`/`max`, синхронизация со стилями и моделью)
- **Зависимости**: `vue` (`ref`, `watch`, `Ref`), `DesignLifecycleAbstract`, `isArray`, `isNull`, `isString` (`@dxtmisha/functional`), `type ModelInclude`, `type CropAreaStyle`

## 1. Executive Summary & Quality Score

- **Оценка**: **`C (79/100)` → `A (100/100)`** (после подтверждённых разработчиком исправлений `P1-F1` и `P1-F2`!)
- **Вердикт**: **Fast Track**. Все подтверждённые `P1` дефекты исправлены, покрыты юнит-тестами (`CropAreaPosition.test.ts`: 27/27) и перепроверены в браузере (`TC-INT-001`, `TC-INT-003`).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Хорошее разделение: расчёт, ограничения, округление, нормализация и синхронизация со стилями/моделью. |
| Dependencies & Usages | A | Чистые зависимости через ленивые геттеры (`model`, `style`), нет циклических импортов. |
| Modernity vs Legacy | A | Использует `DesignLifecycleAbstract.registerWatch`/`stopWatch`, `Object.is(result, -0)` guard. |
| Component / Class / Hook Design | A | Порядок членов (`static indexMap` → `static is` → `constructor` → `readonly item` → геттеры → методы → `protected`) корректен. |
| Security | A | Нет опасных операций; нефинитные значения (`NaN`/`Infinity`) отфильтровываются. |
| Accessibility & ARIA | N/A | Чистый менеджер координат. |
| SSR & Isomorphism | A | Нет прямых вызовов `window`/`document`; `style().set()` безопасно проверяет `element.value`. |
| Memory Safety | A | `onMounted()` вызывает `stopWatch()` перед повторной регистрацией наблюдателей; очистка идёт через `DesignLifecycleAbstract.stopAll()`. |
| Bugs & Edge Cases | A | `moveSingle()` корректно ограничивает значения к `min`/`max` с защитами `min > max` и `minCandidate > maxCandidate`; `toCoordinate()` обрезает `< 0` до `0`. |
| Unit Tests | A | `CropAreaPosition.test.ts` (27/27) обновлён под новый контракт clamp и покрывает инвертированные пределы и отрицательные значения. |
| Project Rules | A | Двуязычный JSDoc, нет `any`, нет сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`CropAreaPosition.ts:266-290` (`P1-F1`, Bugs & Edge Cases — утверждено разработчиком)**: В `moveSingle()` заменён ранний возврат `undefined` на clamping в допустимый диапазон `[minCandidate, maxCandidate]` (с защитами `this.min > this.max` и `minCandidate > maxCandidate`). Повторный вызов на границе возвращает `undefined` без дублирующих эмитов.
   ```diff
        const oppositeValue = this.item.value[opposite]
   -    const size = this.round(100 - candidate - oppositeValue)
   -
   -    if (size < this.min || size > this.max) {
   -      return undefined
   +    if (this.min > this.max) {
   +      return undefined
   +    }
   +
   +    const maxCandidate = this.round(100 - oppositeValue - this.min)
   +    const minCandidate = Math.max(0, this.round(100 - oppositeValue - this.max))
   +
   +    if (minCandidate > maxCandidate) {
   +      return undefined
   +    }
   +
   +    if (candidate > maxCandidate) {
   +      candidate = maxCandidate
   +    } else if (candidate < minCandidate) {
   +      candidate = minCandidate
        }
   ```
   - **Проверки**: `CropAreaPosition.test.ts` (27/27 — PASS); браузер `TC-INT-001`: одиночные скачки `+145px` / `+350px` и 20-шаговый `+250px` корректно зажимаются в `[77, 20, 15, 20]`; `Constrained` (`min=25`) зажимается в `[35, 40, 35, 35]`.

2. **`CropAreaPosition.ts:396-402` (`P1-F2`, Bugs & Edge Cases — утверждено разработчиком)**: В `toCoordinate()` добавлено ограничение `Math.max(0, this.round(numeric))`, исключающее сохранение отрицательных координат и выставление невалидного CSS `flex-basis: -10%` / `-4.4%`.
   ```diff
      protected toCoordinate(value: unknown): number {
        const numeric = Number(value)

   -    return Number.isFinite(numeric) ? this.round(numeric) : 0
   +    return Number.isFinite(numeric) ? Math.max(0, this.round(numeric)) : 0
      }
   ```
   - **Проверки**: `CropAreaPosition.test.ts` (27/27 — PASS); браузер `TC-INT-003`: `set([-10, 5.55, -4.44, 15.25])` → `[0, 5.6, 0, 15.3]`, `--d1-cropArea-sys-crop-top: 0%`, `--d1-cropArea-sys-crop-bottom: 0%`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых замечаний нет.
