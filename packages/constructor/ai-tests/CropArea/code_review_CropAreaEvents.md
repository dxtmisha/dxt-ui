# Код-ревью: `CropAreaEvents.ts`

- **Файл**: [CropAreaEvents.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CropArea/CropAreaEvents.ts)
- **Сущность**: `CropArea` (слушатели указателя, касания и клавиатуры, очистка глобальных событий)
- **Зависимости**: `watch` (`vue`), `eventStopPropagation`, `isDomRuntime` (`@dxtmisha/functional-basic`), `DesignLifecycleAbstract`, `getKey` (`@dxtmisha/functional`)

## 1. Executive Summary & Quality Score

- **Оценка**: **`B (88/100)` → `A (99/100)`** (после автоматических исправлений `P2`!)
- **Вердикт**: Fast Track на уровне файла. Все `P2` баги исправлены на месте и покрыты тестами (`CropAreaEvents.test.ts`: 15/15).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Наследует `DesignLifecycleAbstract`, управляет watch через `registerWatch`, изолирует глобальные слушатели. |
| Dependencies & Usages | A | Использует `eventStopPropagation`, `isDomRuntime`, `getKey`. |
| Modernity vs Legacy | A | `/* #__PURE__ */ new Set<string>(...)` корректно аннотирован для tree-shaking; IME-защита `event.isComposing`. |
| Component / Class / Hook Design | A | Порядок членов (`protected` → `constructor` → `get binds/tabindex` → `isEnd/isNoButtons` → `on*` → `protected add/remove/onCancel/stop`) корректен. |
| Security | A | Безопасное чтение `target?.dataset?.value`, нет `eval`/HTML-вставок. |
| Accessibility & ARIA | A | Поддерживает `Arrow*`, `Shift+Arrow*`, `Ctrl/Meta+Arrow*`, `Alt+Arrow*`, `tabindex` убирается при `disabled`/`readonly`. |
| SSR & Isomorphism | A | `addListeners`/`removeListeners` защищены `isDomRuntime()`. |
| Memory Safety | A | `pointercancel`, `blur`, `contextmenu`, `touchend`, `touchcancel`, `mouseup`, `onUnmounted`, а теперь и `disabled` гарантированно вызывают `stop()`. |
| Bugs & Edge Cases | A | Исправлены запуск перетаскивания не-основной кнопкой мыши и утечка `blockSelection`/слушателей при переходе `disabled` в `true` во время drag. |
| Unit Tests | A | `CropAreaEvents.test.ts` расширен до 15/15 (все зелёные). |
| Project Rules | A | Двуязычный JSDoc актуализирован, нет `any`, нет сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`CropAreaEvents.ts:154-160` (`P2`, Bugs & Edge Cases)** — Игнорирование не-основной кнопки мыши (`event.button !== 0`) в `onMousedown`. Ранее правый или средний клик на ручку запускал перетаскивание, вешал `d1-cropArea__blockSelection` и 8 глобальных слушателей на `window`.
   ```diff
   -    if (this.props.disabled || this.props.readonly) {
   +    if (
   +      this.props.disabled
   +      || this.props.readonly
   +      || (event instanceof MouseEvent && event.button !== 0)
   +    ) {
          return
        }
   ```
   - **Тест**: `CropAreaEvents.test.ts` (проверка `button: 2` — PASS; в браузере также подтверждено отсутствие `blockSelection` при правом клике).

2. **`CropAreaEvents.ts:198-216` (`P2`, Memory Safety / State Cleanup)** — Расширение sync-watch в `onMounted()` с `this.props.readonly` на `Boolean(this.props.readonly || this.props.disabled)`. Ранее при переходе `disabled` из `false` в `true` во время активного drag глобальные слушатели (`touchmove` с `preventDefault()`) и класс `blockSelection` на `document.body` оставались активными до `mouseup`/`blur`.
   ```diff
   -   * Cancels the active drag when the crop area becomes readonly.
   -   *
   -   * Отменяет активное перетаскивание при переходе области кадрирования в режим только для чтения.
   +   * Cancels the active drag when the crop area becomes readonly or disabled.
   +   *
   +   * Отменяет активное перетаскивание при переходе области кадрирования в режим только для чтения или отключённого состояния.
      */
     override readonly onMounted = (): void => {
       this.registerWatch(
         watch(
   -        () => this.props.readonly,
   -        (readonly) => {
   -          if (readonly) {
   +        () => Boolean(this.props.readonly || this.props.disabled),
   +        (inactive) => {
   +          if (inactive) {
                this.onCancel()
              }
            },
            { flush: 'sync' }
          )
        )
      }
   ```
   - **Тест**: `CropAreaEvents.test.ts` (`should cancel active drag when disabled becomes true mid-drag` — PASS).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (`CropAreaEvents.ts:174-188`, `onMousemove`)**: Нет коалесцинга `requestAnimationFrame` для непрерывного `mousemove`/`touchmove`. При текущей реализации операции ограничены обновлением 4 CSS-переменных (геометрия `rect` кэшируется в `start()`), поэтому layout thrashing отсутствует; коалесцинг можно добавить как опциональную оптимизацию под высокогерцовые дисплеи.
