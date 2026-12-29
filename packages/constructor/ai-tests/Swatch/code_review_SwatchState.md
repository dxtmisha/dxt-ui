# Код-ревью: `SwatchState.ts`

Цель: [SwatchState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchState.ts)

## 1. Резюме и оценка качества

- **Итоговая оценка**: `70/100 (C)` -> `79/100 (C)` *(сырой балл после исправлений `88/100`, ограничен грейдом `C` / `79` из-за 1 нерешённого поведенческого `P1`; финализация заморожена до согласования с разработчиком)*.
- **Краткий итог**: `SwatchState` аккуратно инкапсулирует логику одиночного/множественного выбора, проверки `outOfStock` / `allowOutOfStockClick` и формирования строковой подписи выбранных вариантов, соблюдает порядок членов класса, явные типы возврата и двуязычный TSDoc. При этом выявлены и сразу устранены неповеденческий `P1`-баг в `getValue()` (возврат устаревшего `props.value` после `clear()` и `allowEmpty`-сброса) и два `P2`-дефекта (`clear()` с лишним эмитом пустого массива в `multiple`, `O(n*m)` фильтрация и `Array.isArray` вместо `isArray` в `getSelectedItems()`). Остаётся поведенческий `P1`-блокер: `readonly` схлопывается в `isItemDisabled()` через `!this.enabled().isEnabled`, из-за чего readonly-варианты рендерятся как нативно отключённые (`disabled`) вместо доступных для фокуса `aria-readonly`.

| Категория | Оценка (до -> после) | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | `A` -> `A` | Чёткая SRP-декомпозиция, DI через ленивые геттеры `() => EnabledInclude` и `() => ModelValueInclude<SwatchValue>`. |
| Dependencies & Usages | `A` -> `A` | Используются только типовые импорты и `isArray` из `@dxtmisha/functional`; циклических зависимостей нет. |
| Modernity vs Legacy | `B` -> `A` | Заменены ручные вызовы `Array.isArray` на проектный гард `isArray` и `Set` в `getSelectedItems()`. |
| Component / Class / Hook Design | `C` -> `C` | Контракт `isItemDisabled()` смешивает `disabled` и `readonly` (поведенческий `P1`). |
| Security | `N/A` | Прямой работы с DOM, HTML, URL или CSS нет. |
| Accessibility & ARIA | `C` -> `C` | Из-за `isItemDisabled()` в режиме `readonly` кнопки теряют фокусировку и семантику `aria-readonly`. |
| SSR & Isomorphism | `A` -> `A` | Полностью изоморфный класс без обращений к браузерным API и глобального состояния. |
| Memory Safety | `A` -> `A` | Не создаёт слушателей, таймеров, наблюдателей или кэшей; не мутирует входные массивы (`[...current]`). |
| Bugs & Edge Cases | `C` -> `B` | Исправлен баг `getValue()` с `undefined` после `clear()`/`allowEmpty` и повторный эмит в `clear()`. Корректно работает с `value: 0` и `allowOutOfStockClick`. |
| Unit Tests | `F` -> `F` | Тесты `packages/constructor/src/constructors/Swatch/__tests__/` отсутствуют. |
| Project Rules | `B` -> `A` | Нет сокращений, нет `any`, порядок методов (`is*` -> `get*` -> остальные) и двуязычный TSDoc соблюдены. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

### 2.1. `P1` (неповеденческий баг) — `getValue()` воскрешал `props.value` / `props.modelValue` после `clear()` и `allowEmpty`
- **Файл и строки**: [SwatchState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchState.ts#L118-L125) *(исходно L103-L105)*.
- **Категория**: Bugs & Edge Cases.
- **Причина**: `ModelValueInclude` в конструкторе синхронно инициализирует `this.value.value` из `computed(() => this.props.modelValue ?? this.props.value)` и следит за внешними изменениями через `watch`. Запасная цепочка `?? this.props.modelValue ?? this.props.value` перехватывала легитимное `undefined` после `clear()` или снятия выбора при `allowEmpty: true`, возвращая старое значение (в uncontrolled-режиме с `:value` навсегда, а в `v-model` — синхронно до микротаска `watch`, включая вызов `clear(); getValue()` в `D1Swatch.stories.ts`).
- **Дифф**:
```diff
   getValue(): SwatchValue {
-    return this.model().get() ?? this.props.modelValue ?? this.props.value
+    return this.model().get()
   }
```
- **Проверка**: делегирована централизованной верификации оркестратора (локальные команды сборки/линта/тестов не запускались согласно политике изоляции).

### 2.2. `P2` — `clear()` создавал новый `[]` и провоцировал лишний `update:*` эмит в пустом `multiple`-состоянии
- **Файл и строки**: [SwatchState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchState.ts#L131-L150) *(исходно L112-L118)*.
- **Категория**: Bugs & Edge Cases / Reactivity Hygiene.
- **Причина**: В одиночном режиме `ref.value = undefined` при уже пустом значении не вызывает `watch` (`Object.is(undefined, undefined) === true`), тогда как в режиме `multiple` вызов `this.model().set([])` каждый раз записывал новую ссылку массива и запускал лишнюю эмиссию `update:value` / `update:modelValue`.
- **Дифф**:
```diff
   clear(): void {
     if (!this.enabled().isEnabled) {
       return
     }

-    this.model().set(this.props.multiple ? [] : undefined)
+    const current = this.getValue()
+
+    if (this.props.multiple) {
+      if (isArray(current) && current.length === 0) {
+        return
+      }
+
+      this.model().set([])
+      return
+    }
+
+    if (current !== undefined) {
+      this.model().set(undefined)
+    }
   }
```
- **Проверка**: делегирована централизованной верификации оркестратора.

### 2.3. `P2` — Оптимизация `getSelectedItems()` и использование проектного type guard `isArray`
- **Файл и строки**: [SwatchState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchState.ts#L1-L1), [L60-L65](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchState.ts#L60-L65), [L83-L103](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchState.ts#L83-L103), [L174-L176](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchState.ts#L174-L176).
- **Категория**: Performance / Project Rules.
- **Причина**: `getSelectedItems()` вызывал `this.isSelected(item.value)` (а внутри него `this.getValue()` и линейный `.includes()`) для каждого элемента списка, давая сложность `O(n * m)` без раннего выхода на пустом выборе. Кроме того, по правилам `@dxtmisha/functional-basic` (раздел 4) следует переиспользовать `isArray` из `@dxtmisha/functional`.
- **Дифф**:
```diff
-import type { ConstrEmit } from '@dxtmisha/functional'
+import { type ConstrEmit, isArray } from '@dxtmisha/functional'
...
   getSelectedItems(): SwatchItem[] {
-    return this.getItems().filter(item => this.isSelected(item.value))
+    const current = this.getValue()
+
+    if (this.props.multiple) {
+      if (!isArray(current) || current.length === 0) {
+        return []
+      }
+
+      const selectedSet = new Set(current)
+
+      return this.getItems().filter(item => selectedSet.has(item.value))
+    }
+
+    if (current === undefined) {
+      return []
+    }
+
+    return this.getItems().filter(item => item.value === current)
   }
```
- **Проверка**: делегирована централизованной верификации оркестратора.

## 3. Детальные замечания и баги (P0–P3)

### 3.1. `[P1 — Поведенческий / A11y — ЗАМОРОЖЕНО]` Режим `readonly` схлопывается в `disabled` внутри `isItemDisabled()`
- **Файл и строки**: [SwatchState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchState.ts#L41-L47), [L160-L167](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchState.ts#L160-L167).
- **Описание**: Метод `isItemDisabled(item)` проверяет `!this.enabled().isEnabled`. В [EnabledInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/EnabledInclude.ts#L86-L91) геттер `isEnabled` возвращает `false` как при `disabled: true`, так и при `readonly: true`. Из-за этого при `readonly: true` каждый вариант считается отключённым (`disabled`), на `<button>` вешается нативный HTML-атрибут `disabled` и класс `d1-swatch--disabled`, а в `SwatchSlotData` передаётся `disabled: true`.
- **Почему это важно**: По WAI-ARIA и WCAG контролы в состоянии `readonly` не должны позволять изменение значения, но **обязаны оставаться в порядке табуляции, доступными для фокуса и чтения скринридерами**, без визуального затемнения `disabled` и атрибута HTML `disabled`.
- **Детерминированный сценарий воспроизведения**:
  1. Конкретный вход / состояние: `<D1Swatch readonly value="s" :items="[{ value: 's', label: 'S' }, { value: 'm', label: 'M' }]" />`.
  2. Точный путь выполнения: `SwatchDesign.renderItem()` -> `Swatch.getItemBinds()` ([Swatch.ts:207](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts#L207)) -> `SwatchState.isItemDisabled(item)` ([SwatchState.ts:42](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchState.ts#L42)) -> `EnabledInclude.isEnabled` ([EnabledInclude.ts:88](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/EnabledInclude.ts#L88)) возвращает `false` из-за `!this.props.readonly`.
  3. Сломанный результат vs Ожидаемый контракт: `isItemDisabled(item)` возвращает `true` -> кнопки получают `<button disabled class="... d1-swatch--disabled">`, выпадают из `Tab`-навигации и передают `slotData.disabled === true`, тогда как ожидается `disabled === false`, блокировка мутации только в `select()`/`clear()` и атрибут `aria-readonly="true"` на контейнере списка.
- **Предлагаемое исправление (требует согласования разработчика, так как меняет DOM/слот-контракт `readonly`)**:
```diff
   isItemDisabled(item: SwatchItem): boolean {
-    if (!this.enabled().isEnabled || item.disabled) {
+    if (this.enabled().isDisabled || item.disabled) {
       return true
     }

     return Boolean(item.outOfStock && !this.props.allowOutOfStockClick)
   }
...
   select(value: string | number): SwatchValue {
     const item = this.getItems().find(entry => entry.value === value)
     const current = this.getValue()

-    if (!item || this.isItemDisabled(item)) {
+    if (!item || !this.enabled().isEnabled || this.isItemDisabled(item)) {
       return current
     }
```

### 3.2. `[P2 — Покрытие тестами]` Отсутствуют модульные тесты для `SwatchState`
- **Файл и строки**: `packages/constructor/src/constructors/Swatch/__tests__/SwatchState.test.ts` (файл отсутствует).
- **Описание**: Для конструктора `Swatch` отсутствует директория `__tests__/`. После снятия заморозки по `P1` требуется добавить юнит-тесты для `SwatchState`: одиночный выбор, `value: 0` / `label: '0'`, `multiple` (без мутации исходного массива), `allowEmpty`, `clear()` (включая повторный вызов на пустом состоянии и uncontrolled `value`), `outOfStock` / `allowOutOfStockClick`, `disabled` и `readonly`.
