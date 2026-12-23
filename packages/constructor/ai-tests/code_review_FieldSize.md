# Code Review: `FieldSize.ts`

**Файл:** [FieldSize.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/FieldSize.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **95 / 100 (`A`) → 100 / 100 (`A`)** *(Fast Track — 0 открытых `P0`/`P1`)*
- **Автофиксы:** 1 (`P2`: хранение `appliedElement` и сброс `appliedElement`/`appliedValues` в `onUnmounted()` для корректного повторного применения CSS-переменных при смене DOM-узла)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Реализует `ResizeObserverBatchItem` и делегирует наблюдение в общий `ResizeObserverInstance.getInstance()`. |
| Dependencies & Usages | A | Отслеживает минимальный набор целей (`space`, `scoreboard`, `prefix`) без рекурсивного обхода детей. |
| Modernity vs Legacy | A | `watch` внутри `onMounted()`, пакетный `rAF` read-then-write через `ResizeObserverInstance`. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён; корректное наследование `FrameAbstract`. |
| Security | N/A | Не работает с внешним HTML/URL/сетью. |
| Accessibility & ARIA | N/A | Расчёт CSS-отступов. |
| SSR & Isomorphism | A | Проверки `isDomRuntime()` в `onMounted()` и `isRtl()`. |
| Memory Safety | A | `onUnmounted()` вызывает `unobserveAll()`, сбрасывает кэш ссылок/значений, останавливает слушатели и кадры. |
| Bugs & Edge Cases | A | При подмене `element.value` на новый DOM-элемент с идентичными размерами CSS-переменные теперь гарантированно применяются; в браузере (LTR и RTL) при первичной загрузке без resize — `96/96` масок без наложений. |
| Unit Tests | A | `FieldSize.test.ts` (12/12): включает общий `ResizeObserver` и тест повторного применения при смене DOM-узла. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`, аббревиатур и алиасов. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`FieldSize.ts:34-40,87-91,251-270` | `P2` | Stale Cache Guard on Element Replacement**
  - **Обоснование:** `appliedValues` кэшировал `{ left, right, title }` без привязки к конкретному DOM-элементу. Если `this.element.value` заменялся новым элементом с такими же размерами, `hasChanged` оставался `false`, и CSS-переменные `--*-sys-left/right/title` не записывались на новый элемент.
  - **Diff:**
    ```diff
    +  protected appliedElement?: HTMLDivElement
       protected appliedValues?: { ... }
    ...
       override readonly onUnmounted = (): void => {
         ResizeObserverInstance.getInstance().unobserveAll(this.observedElements, this)
    +    this.appliedElement = undefined
    +    this.appliedValues = undefined
         this.stopAll()
         this.stopFrame()
       }
    ...
    -  const hasChanged = !this.appliedValues
    +  const hasChanged = this.appliedElement !== element
    +    || !this.appliedValues
         ...
       if (hasChanged) {
         ...
    +    this.appliedElement = element
         this.appliedValues = { ... }
       }
    ```
  - **Проверка:** ESLint (`0`), `vue-tsc --noEmit` (`0`), `FieldSize.test.ts` (`12/12`), Puppeteer LTR/RTL без resize (`96/96` масок без наложений: `US Default` `83px/51px` LTR и `84px/51px` RTL, `Germany Default` `83px/52px` LTR и `84px/51px` RTL).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых замечаний нет.

## 3. Слияние веток

Наблюдение за корневым элементом поля из параллельной ветки заменено на общий `ResizeObserverInstance`: он тоже измеряет поле, смонтированное скрытым.
