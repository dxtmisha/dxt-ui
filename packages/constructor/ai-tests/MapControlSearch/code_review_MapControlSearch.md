# Код-ревью: `MapControlSearch.ts`

## 1. Резюме и оценка качества

- **Оценка**: **F — 52 / 100 -> A — 100 / 100** (все выявленные неповеденческие `P1`-баги и `P2`-замечания исправлены на месте и подтверждены тестами)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Файл**: [MapControlSearch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чистый оркестратор поверх `DesignLogicAbstract`, ленивое создание `inputPlace`, инкапсуляция ARIA и биндингов нативного фолбэка |
| Dependencies & Usages | A | Корректное использование `MapContextInclude`, `InputPlaceInclude`, `ModelInclude`, `TextInclude`, `FieldElementInclude`, `AriaStaticInclude` |
| Modernity vs Legacy | A | Строгий TS, без `any`, утилиты `@dxtmisha/functional` (`isDomRuntime`, `isFilled`, `isFunction`, `isNumber`, `isString`) |
| Component / Class / Hook Design | A | Порядок членов и методов строго соответствует стандарту `@dxtmisha/functional-basic` |
| Security | A | Отсутствуют XSS/инъекции/небезопасные операции; координаты и числовой `zoom` валидируются на `Number.isFinite` |
| Accessibility & ARIA | A | `role="search"`, `aria-label`, `aria-disabled`, передача `aria-label` и `inputAttrs['aria-label']` в `InputPlace` (WCAG 2.2 AA SC 1.3.1 / 3.3.2), IME-защита в нативном фолбэке |
| SSR & Isomorphism | A | Все DOM-вызовы (`focus`, `blur`) защищены `isDomRuntime()`, локализация изолирована через `TextInclude` / `ServerStorage` |
| Memory Safety | A | Все `watch` привязаны к `EffectScope` компонента, маркер автоматически снимается через `MapContextInclude.ensureScopeDispose()` |
| Bugs & Edge Cases | A | Устранены `TypeError` в `focus()`/`blur()`, дублирующие эмиты в `clear()`/`onValueUpdate()`, рассинхронизация `v-model:place`/`v-model:coordinates` и зависающий маркер при выборе места без координат |
| Unit Tests | A | Добавлен [MapControlSearch.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/__tests__/MapControlSearch.unit.test.ts) (7/7), расширен [MapControlSearch.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/__tests__/MapControlSearch.test.ts) (2/2) и [MapControlSearch.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/__tests__/MapControlSearch.ssr.test.ts) (2/2) |
| Project Rules | A | Двуязычный JSDoc (EN / RU), отсутствие сокращений, отсутствие хардкода англоязычных строк, соблюдение порядка методов |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

### Исправление 1 (`P1`, Bugs & Edge Cases) — [MapControlSearch.ts:458-501](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L458-L501)
- **Причина**: Реальный контракт `InputPlaceExpose` (наследует `FieldBasicExpose` и `ConstrExpose<HTMLElement, object>`) экспонирует `toFocus()` и `elementHtml`, но **не имеет** методов `focus()` и `blur()`. Вызовы `item.getElement()?.focus()` и `item.getElement()?.blur()` выбрасывали `TypeError` при подключении реального `D1InputPlace`, а в режиме нативного фолбэка вообще ничего не делали.
- **Изменение**:
```diff
-  readonly focus = (): void => {
-    this.callInstance('inputPlace', item => item.getElement()?.focus())
-  }
-
-  readonly blur = (): void => {
-    this.callInstance('inputPlace', item => item.getElement()?.blur())
-  }
+  readonly focus = (): void => {
+    const inputPlace = this.callInstance('inputPlace', item => item.getElement())
+
+    if (inputPlace && isFunction(inputPlace.toFocus)) {
+      inputPlace.toFocus()
+      return
+    }
+
+    FieldElementInclude.focusElement(inputPlace ?? this.element.value)
+  }
+
+  readonly blur = (): void => {
+    if (!isDomRuntime()) {
+      return
+    }
+
+    const inputPlace = this.callInstance('inputPlace', item => item.getElement())
+    const inputElement = FieldElementInclude.resolveElement(inputPlace)
+
+    if (inputElement && isFunction(inputElement.blur)) {
+      inputElement.blur()
+      return
+    }
+
+    const activeElement = document.activeElement
+
+    if (
+      this.element.value
+      && activeElement instanceof HTMLElement
+      && this.element.value.contains(activeElement)
+    ) {
+      activeElement.blur()
+    }
+  }
```
- **Результат проверки**: Пройдено в `MapControlSearch.unit.test.ts`, `MapControlSearch.test.ts`, `MapControlSearchDesign.test.ts` и `MapControlSearch.ssr.test.ts`.

### Исправление 2 (`P1`, Bugs & Edge Cases) — [MapControlSearch.ts:144-145](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L144-L145), [MapControlSearch.ts:440-456](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L440-L456), [MapControlSearch.ts:508-649](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L508-L649)
- **Причина**: При вызове `MapControlSearch.clear()` метод `InputPlace.clear()` синхронно эмитировал `update:place`, `update:coordinates` и `update:value`, после чего `MapControlSearch.clear()` повторно эмитировал все 6 событий моделей. Аналогично при очистке через кнопку отмены `InputPlace` событие `onValueUpdate('')` повторно эмитировало `placeModel.emit(undefined)` и `coordinatesModel.emit(undefined)`.
- **Изменение**: Добавлен флаг защиты от повторного входа `protected isClearing: boolean = false` вокруг `inputPlace.clear?.()` (с `try / finally`), а в `onValueUpdate` эмиты `placeModel` и `coordinatesModel` выполняются только если `currentPlace` / `currentCoordinates` ещё были определены.
- **Результат проверки**: Пройдено в `MapControlSearch.unit.test.ts` (проверка ровно 1 эмита каждого события) и `MapControlSearch.test.ts`.

### Исправление 3 (`P1`, Reactivity / State Sync) — [MapControlSearch.ts:169-216](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L169-L216), [MapControlSearch.ts:331-332](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L331-L332)
- **Причина**: `currentPlace` и `currentCoordinates` инициализировались только в конструкторе без реактивных `watch` на `props.modelPlace ?? props.place` и `props.modelCoordinates ?? props.coordinates`, а также не пробрасывались в `getInputPlaceBinds()`. При программном обновлении `v-model:place` / `v-model:coordinates` из родителя внутреннее состояние, `expose.getPlace()` / `expose.getCoordinates()` и `slotData` оставались устаревшими.
- **Изменение**: Добавлены `watch` для `place` и `coordinates` (с фолбэком координат из `place?.coordinates`, если явные координаты не заданы) и проброс `place` / `coordinates` в `getInputPlaceBinds()`.
- **Результат проверки**: Пройдено в `MapControlSearch.unit.test.ts`.

### Исправление 4 (`P2`, Bugs & Edge Cases) — [MapControlSearch.ts:44-49](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L44-L49), [MapControlSearch.ts:427-436](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L427-L436), [MapControlSearch.ts:570-611](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L570-L611), [MapControlSearch.ts:659-667](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L659-L667)
- **Причина**:
  1. В `onSelect` выбор места без валидных координат оставлял предыдущий маркер результата на карте; пустая строка `markerId: ''` не заменялась на `DEFAULT_MARKER_ID`; невалидные (`NaN`/`Infinity`) координаты могли передаваться в `flyTo`/`registerMarker`.
  2. В `getTargetZoom` передача `NaN`/`Infinity` в `props.zoom` пробрасывалась в `flyTo`.
  3. В `search()` отсутствовала проверка `isFunction(exposed.search)`.
- **Изменение**: Вынесены константы `DEFAULT_MARKER_ID` и `DEFAULT_ZOOM_FALLBACK`, добавлены проверки `Number.isFinite` для координат и `zoom` (с `isString` / `isNumber`), `isFilled(this.props.markerId)` и `context.unregisterMarker()` при отсутствии валидных координат, а также `isFunction(exposed.search)`.
- **Результат проверки**: Пройдено в `MapControlSearch.unit.test.ts`.

### Исправление 5 (`P2`, Accessibility & Architecture) — [MapControlSearch.ts:313-391](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L313-L391), [MapControlSearch.ts:406-408](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L406-L408), [MapControlSearch.ts:529-555](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L529-L555)
- **Причина**:
  1. Встроенный `InputPlace` получал только `placeholder` без `aria-label` / `inputAttrs['aria-label']`, что нарушает WCAG 2.2 AA (SC 1.3.1 / 3.3.2 — нельзя полагаться только на исчезающий `placeholder`).
  2. Биндинги нативного `<input type="search">` и inline `aria-label` находились в `MapControlSearchDesign.tsx` в нарушение правила инкапсуляции ARIA в оркестраторе (`ai-memory.md` п. 15) и не защищали IME-композицию (`isComposing`).
  3. В `getPlaceholder()` присутствовал лишний захардкоженный англоязычный фолбэк `'Search on map'`, хотя `TextIncludeInstance` уже хранит `mapSearch: 'Search on map'`.
- **Изменение**: Добавлена передача `'aria-label'` и `inputAttrs: { 'aria-label': placeholder }` в `getInputPlaceBinds()` (когда не задан `inputPlaceAttrs?.label`), вынесен метод `getNativeInputBinds()` с `AriaStaticInclude.label(placeholder)` и IME-защитой (`onNativeInput`, `onNativeCompositionend`), убран хардкод `'Search on map'`.
- **Результат проверки**: Пройдено в `MapControlSearch.unit.test.ts`, `MapControlSearchDesign.test.ts`, `MapControlSearch.test.ts`, `MapControlSearch.ssr.test.ts`.

### Исправление 6 (`P2`, Project Rules — Ordering) — [MapControlSearch.ts:100-698](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts#L100-L698)
- **Причина**: Нарушение порядка членов и методов класса по стандарту `@dxtmisha/functional-basic` (`slotData` стоял перед `expose`; `getNear`/`getInputPlaceBinds` нарушали алфавитный порядок `get*`; реактивные `ref`-поля располагались до конструктора; обработчики `on*` не были отсортированы).
- **Изменение**: Все свойства, реактивные поля (сразу после `constructor`), геттеры (`aria`, `binds`, `expose`, `slotData`), методы `is*`, `get*`, оставшиеся публичные методы (с семантической парой `focus`/`blur` и алфавитной сортировкой) и `protected`-методы упорядочены строго по правилам.
- **Результат проверки**: ESLint — 0 ошибок, Vitest — 15/15 пройдено.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Все выявленные замечания `P1` (неповеденческие баги) и `P2` исправлены на месте и задокументированы в Разделе 2. Ниже приведены трассировки воспроизведения устранённых `P1`-дефектов для аудита:

1. **[Устранён, `P1`] `TypeError` в `focus()` и `blur()` при интеграции с реальным `InputPlace`**:
   - *Трассировка до исправления*: `<D1MapControlSearch ref="searchRef" />` (регистрирует `inputPlace: D1InputPlace`, чей `InputPlaceExpose` определяет `toFocus()` и `elementHtml`, но не `focus()`/`blur()`) -> вызов `searchRef.value.focus()` -> [MapControlSearch.ts:371](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts) `item.getElement()?.focus()` -> `undefined()` -> `TypeError: item.getElement()?.focus is not a function` (аналогично для `blur()`).
   - *Ожидаемый контракт*: Фокус устанавливается через `inputPlace.toFocus()`, снятие фокуса — через `FieldElementInclude.resolveElement(inputPlace)?.blur()`, с SSR-безопасным фолбэком для нативного `<input>` и пользовательского слота.

2. **[Устранён, `P1`] Дублирование эмитов моделей в `clear()` и `onValueUpdate()`**:
   - *Трассировка до исправления*: Выбрано место -> вызов `exposed.clear()` -> `inputPlace.getElement()?.clear()` -> `InputPlaceQuery.onClear()` синхронно вызывает `onPlaceUpdate(undefined)`, `onCoordinatesUpdate(undefined)`, `onValueUpdate('')` (эмитируя 6 событий моделей) -> затем `MapControlSearch.clear()` повторно вызывает `emitValue('')`, `placeModel.emit(undefined)`, `coordinatesModel.emit(undefined)` -> 12 эмитов вместо 6.
   - *Ожидаемый контракт*: Каждый эмит обновления модели и событие `clear` испускаются ровно один раз.

3. **[Устранён, `P1`] Устаревшие `currentPlace` и `currentCoordinates` при внешнем обновлении пропсов**:
   - *Трассировка до исправления*: Родитель передаёт `v-model:place="place"` -> обновляет `place.value = newPlace` -> в `MapControlSearch` работал `watch` только для `modelValue ?? value` -> `exposed.getPlace()`, `exposed.getCoordinates()` и `slotData` возвращали прежние значения.
   - *Ожидаемый контракт*: Изменения `modelPlace`/`place` и `modelCoordinates`/`coordinates` реактивно синхронизируются с внутренним состоянием и встроенным `InputPlace`.

Нерешённых замечаний уровней `P0`–`P3` нет.
