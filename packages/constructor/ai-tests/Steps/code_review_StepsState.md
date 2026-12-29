# Код-ревью: `StepsState.ts`

## 1. Резюме и оценка качества

- **Оценка**: **D (61/100) -> C (74/100)** *(грейд ограничен `C` из-за 2 нерешённых поведенческих `P1`)*
- **Файл**: [StepsState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/StepsState.ts)
- **Назначение**: Подкласс управления состоянием компонента `Steps` — хранение и ограничение текущего индекса шага, вычисление статусов (`wait` / `process` / `finish` / `error`), проверка кликабельности/отключения, линейные ограничения (`linear`) и навигация (`setCurrent`, `next`, `previous`, `select`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистое выделение логики состояния из оркестратора, зависимости передаются через ленивые геттеры `() => EnabledInclude` и `() => ModelValueInclude<number>`, порядок аргументов конструктора и методов соблюдён. |
| Dependencies & Usages | A | Использует только `import type`, циклических runtime-зависимостей нет. |
| Modernity vs Legacy | A | Современный строгий TS, `readonly StepsItem[]`, отсутствие устаревших обёрток. |
| Component / Class / Hook Design | C | `isItemDisabled` смешивает `readonly` с `disabled`; программные методы `setCurrent`/`next`/`previous` обходят `readonly`/`disabled` и не пропускают отключённые шаги. |
| Security | A | Внешних URL, HTML или небезопасных операций с объектами нет. |
| Accessibility & ARIA | C | Косвенно влияет на A11y: при `readonly: true` `isItemDisabled()` возвращает `true`, что приводит к простановке нативного `disabled` на кнопках и потере фокусируемости. |
| SSR & Isomorphism | A | Браузерных API и глобального состояния нет, полностью изоморфен. |
| Memory Safety | A | Собственных таймеров, слушателей и подписок нет; ранний выход в `getCurrent()` при пустом `items` предотвращает лишнее создание `ModelValueInclude`. |
| Bugs & Edge Cases | C | Исправлен возврат `NaN` из `setCurrent(Number.NaN)` и ранний выход при пустом `items`; остаются поведенческие дефекты `readonly` и `next()`/`previous()` на отключённых шагах. |
| Unit Tests | F | Директория `packages/constructor/src/constructors/Steps/__tests__/` отсутствует; модульных тестов нет. |
| Project Rules | A | Двуязычный TSDoc (`English / Russian`), явные возвращаемые типы, отсутствие `any` и сокращений, корректная сортировка методов. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`StepsState.ts:156-168`** — **`P1` (неповеденческий баг), Bugs & Edge Cases**:
   - **Причина**: При передаче `Number.NaN` в `setCurrent(index)` выражение `Math.min(items.length - 1, Math.max(0, Math.floor(index)))` вычислялось в `NaN`, элемент `items[NaN]` был `undefined`, модель не обновлялась, но метод возвращал `NaN` вопреки контракту «возвращает применённый/ограниченный индекс шага».
   - **Исправление**: Добавлена ранняя проверка `if (Number.isNaN(index)) { return this.getCurrent() }`.
   ```diff
   @@ -158,6 +158,10 @@ export class StepsState {
        if (items.length === 0) {
          return 0
        }
   +
   +    if (Number.isNaN(index)) {
   +      return this.getCurrent()
   +    }
   
        const clamped = Math.min(items.length - 1, Math.max(0, Math.floor(index)))
   ```
   - **Проверка**: Локальная трассировка: при `items.length === 3`, `current === 1`, `setCurrent(Number.NaN)` возвращает `1` без мутации модели и без события `change`; для `Infinity` / `-Infinity` сохраняется прежнее ограничение в `[0, items.length - 1]`. Общая проверка типов/линтера выполняется централизованно оркестратором.

2. **`StepsState.ts:82-95`** — **`P2`, Memory Safety / Performance**:
   - **Причина**: В `getCurrent()` проверка `if (items.length === 0)` выполнялась после `this.model().get()`. При пустом списке шагов это принудительно создавало ленивый экземпляр `ModelValueInclude` (и его два Vue-наблюдателя) без практической необходимости.
   - **Исправление**: Ранний выход `if (items.length === 0) { return 0 }` перенесён до обращения к `this.model().get()`.
   ```diff
   @@ -80,12 +80,12 @@ export class StepsState {
      getCurrent(): number {
        const items = this.getItems()
   -    const raw = this.model().get() ?? this.props.modelValue ?? this.props.value ?? 0
   -    const numeric = Number.isFinite(raw) ? Math.floor(raw) : 0
   
        if (items.length === 0) {
          return 0
        }
   +
   +    const raw = this.model().get() ?? this.props.modelValue ?? this.props.value ?? 0
   +    const numeric = Number.isFinite(raw) ? Math.floor(raw) : 0
   
        return Math.min(items.length - 1, Math.max(0, numeric))
      }
   ```
   - **Проверка**: При `items = []` возвращается `0` без создания `model`; при непустом `items` результат полностью идентичен.

## 3. Детальные замечания и баги (P0–P3)

1. **`P1` (поведенческий / заморожен) — `isItemDisabled(index)` смешивает состояния `readonly` и `disabled`** (`StepsState.ts:71-74`):
   - **Описание**: Метод проверяет `!this.enabled().isEnabled || Boolean(item?.disabled)`. В `EnabledInclude.ts:86-91` геттер `isEnabled` возвращает `false` как при `disabled: true`, так и при `readonly: true`. Из-за этого в режиме `readonly` каждый шаг помечается как отключённый (`disabled`), что противоречит контракту `EnabledInclude` (`isDisabled` vs `isReadonly`) и семантике WAI-ARIA (элемент `readonly` должен оставаться доступным для чтения/фокуса и не выглядеть как `disabled`).
   - **Детерминированная трасса**:
     `<D1Steps readonly clickable :items="[{ label: 'One' }, { label: 'Two' }]" />` (`props.disabled === false`, `props.readonly === true`) -> `StepsState.isItemDisabled(0)` (`StepsState.ts:73`) -> `EnabledInclude.isEnabled` (`EnabledInclude.ts:87-88`) возвращает `false` -> `isItemDisabled(0)` возвращает `true` -> `Steps.getItemClasses(0)` (`Steps.ts:179`) вешает класс `d1-steps--disabled` на `<li>`, `Steps.getSlotData()` (`Steps.ts:231`) передаёт `disabled: true` в слоты, а `Steps.getItemButtonBinds(0)` (`Steps.ts:159`) выставляет нативный атрибут `disabled: true` на `<button>` -> ожидается `isItemDisabled(0) === false` и `isItemClickable(0) === false` (блокировка клика без статуса `disabled`).
   - **Предлагаемое изменение (требует подтверждения разработчика, т.к. меняет возвращаемое значение `isItemDisabled` и `slotData.disabled`)**:
     ```diff
     -  isItemClickable(index: number): boolean {
     -    const item = this.getItem(index)
     -
     -    if (!item || !this.props.clickable || this.isItemDisabled(index)) {
     -      return false
     -    }
     +  isItemClickable(index: number): boolean {
     +    const item = this.getItem(index)
     +
     +    if (!item || !this.props.clickable || !this.enabled().isEnabled || this.isItemDisabled(index)) {
     +      return false
     +    }
     ...
       isItemDisabled(index: number): boolean {
         const item = this.getItem(index)
     -    return !this.enabled().isEnabled || Boolean(item?.disabled)
     +    return this.enabled().isDisabled || Boolean(item?.disabled)
       }
     ```

2. **`P1` (поведенческий / заморожен) — `setCurrent()`, `next()` и `previous()` игнорируют `readonly`/`disabled`, а `next()`/`previous()` попадают на отключённые шаги (`item.disabled`)** (`StepsState.ts:156-199`):
   - **Описание**: `Steps.ts:76` передаёт `() => this.props.readonly` в `ModelValueInclude`, однако `ModelValueInclude` проверяет `isReadonly()` только в `onClick()`, а `StepsState.setCurrent()` вызывает `this.model().set(clamped)` напрямую. В результате программные методы `setCurrent`/`next`/`previous` изменяют активный шаг и испускают `update:modelValue` / `change` даже при `readonly: true` или `disabled: true`. Дополнительно `next()`/`previous()` делают жёсткий шаг `+1`/`-1` и останавливаются на шаге с `item.disabled: true`.
   - **Детерминированная трасса**:
     - *Случай A (`readonly`)*: `<D1Steps readonly :value="0" :items="[{ label: 'A' }, { label: 'B' }]" />` -> вызов `stepsRef.next()` -> `StepsState.next()` (`StepsState.ts:188`) -> `StepsState.setCurrent(1)` (`StepsState.ts:171`) -> `ModelValueInclude.set(1)` (`ModelValueInclude.ts:104`, без проверки `isReadonly()`) -> `value` меняется на `1`, испускаются `change` и `update:modelValue` несмотря на `readonly: true`.
     - *Случай B (`item.disabled`)*: `items = [{ label: 'A' }, { label: 'B', disabled: true }, { label: 'C' }]`, `current = 0` -> вызов `stepsRef.next()` (`StepsState.ts:188`) -> `setCurrent(1)` -> активным становится отключённый шаг `1` вместо перехода к доступному шагу `2` (или отклонения перехода).
   - **Предлагаемое изменение (требует подтверждения контракта `StepsExpose`)**: уточнить, должны ли `setCurrent`/`next`/`previous` уважать `readonly`/`disabled` и пропускать элементы с `item.disabled: true`.
     ```diff
       setCurrent(index: number): number {
         const items = this.getItems()
     
         if (items.length === 0) {
           return 0
         }
     
     -    if (Number.isNaN(index)) {
     +    if (Number.isNaN(index) || !this.enabled().isEnabled) {
           return this.getCurrent()
         }
     ```

3. **`P3` — Отсутствуют модульные тесты для `StepsState`** (`packages/constructor/src/constructors/Steps/__tests__/`):
   - **Описание**: Необходимо покрыть граничные случаи: пустой `items`, выход `value`/`modelValue` за границы (`< 0`, `>= items.length`, `NaN`, `Infinity`, дробные числа), `linear` ограничения, переопределение `item.status` поверх вычисленного статуса, `select()` для отключённых/линейных шагов.
