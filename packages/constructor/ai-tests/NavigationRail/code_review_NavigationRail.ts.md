# Code Review: `NavigationRail.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A — 98/100** (`initial: 72/100 → post-fix: 98/100`)
- **Статус**: Все подтверждённые дефекты `P1` и `P2` исправлены на корневом уровне без нарушения публичных контрактов. Небольшая историческая опечатка в имени публичного метода (`getItemManagementFormMenu`) оставлена как информационный `P3` для совместимости с `List.ts` и тестами.

| Категория | Оценка | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | 10/10 | Оркестратор `DesignLogicAbstract`, ленивые зависимости, переиспользование `ListControl.is(...)`, `getItemRole` и `withDisabled`. |
| Dependencies & Usages | 10/10 | Корректная интеграция с `ListControl`, `ListDataRef`, `ListFocus`, `ListGo`, `EnabledInclude`, `EventClickInclude`; `enabled` переведён в ленивый режим через `canCreate`. |
| Modernity vs Legacy | 10/10 | `mergeProps`, `toRef`, `computed`, без `toBind`/`toBinds` и `getRef`. |
| Component / Class / Hook Design | 9/10 | Порядок членов и методов приведён к стандарту (`itemBinds` после `constructorItems`, `getItem`, `getItemManagementFormMenu`, `getItemMenu`, `onMounted`/`onUnmounted` в `protected`). `-1` за историческое имя `getItemManagementFormMenu`. |
| Security | 10/10 | Прямой работы с DOM/HTML и внешними источниками нет; прототипная безопасность и `innerHTML` относятся к `NavigationRailDesign.tsx`. |
| Accessibility & ARIA | 10/10 | `aria` инкапсулирован в отдельном геттере; `roleItem` теперь работает как fallback и не затирает явные роли элементов и `extraAttrs`. |
| SSR & Isomorphism | 10/10 | Изоляция счётчика `id` через `ServerStorage`, отсутствие глобального состояния запросов и DOM-обращений на этапе создания. |
| Memory Safety | 10/10 | Защита асинхронного `onMounted` через `isDestroyed` и повторную проверку `ListControl.is(...)` после `await nextTick()`. |
| Bugs & Edge Cases | 10/10 | Исправлен баг `undefined === undefined` для `focus` в `getItemManagement`, исправлены `key: item.index ?? item.value` и перезапись `role`. |
| Unit Tests | 10/10 | `NavigationRail.unit.test.ts` (13 тестов): ленивость `enabled`, `roleItem` fallback, `focus` при `undefined`, отмена `preparationBySelected` при `disabled`/размонтировании, `0`-границы. |
| Project Rules | 9/10 | Полное соответствие правилам (`readonly`, без `any`, двуязычный TSDoc, порядок членов класса). |

## 2. Applied Immediate Fixes

### 2.1. `packages/constructor/src/constructors/NavigationRail/NavigationRail.ts:63-99` — `P2` (Architecture & Performance)
- **Обоснование**: Использовался ручной предикат `Boolean(this.props.control && !this.props.disabled)` вместо переиспользования `ListControl.is(...)`; `enabled` создавался при каждом клике даже при `disabled !== true`.
- **Изменение**:
```diff
     control: {
       item: ListControl,
-      conditions: () => Boolean(this.props.control && !this.props.disabled),
+      conditions: () => ListControl.is(this.props as ListProps),
       canCreate: () => !this.props.disabled,
...
     enabled: {
       item: EnabledInclude,
+      canCreate: () => Boolean(this.props.disabled),
       parameters: () => [this.props]
     },
     event: {
       item: EventClickInclude,
       parameters: () => [
         undefined,
-        () => this.i('enabled'),
+        () => this.callInstance('enabled', item => item),
         this.emits
       ]
     },
```
- **Результат тестов**: ✅ `NavigationRail.unit.test.ts` подтверждает, что `enabled` остаётся несозданным при обычном клике и создаётся только при `disabled: true`.

### 2.2. `packages/constructor/src/constructors/NavigationRail/NavigationRail.ts:121-134` — `P2` (Project Rules / Class Member Ordering)
- **Обоснование**: По стандарту проекта вычисляемое свойство `computed` должно располагаться сразу после свойств/конструктора, а не после публичных геттеров; `onMounted`/`onUnmounted` перенесены в секцию `protected`-методов; публичные методы `getItem`, `getItemManagementFormMenu`, `getItemMenu` отсортированы по алфавиту.
- **Изменение**: Перемещены `itemBinds` перед `get aria()`, методы `getItemMenu` после `getItemManagementFormMenu`, а `onMounted`/`onUnmounted` после `getItemRole`.
- **Результат тестов**: ✅ Все тесты `NavigationRail` проходят (0 ошибок ESLint).

### 2.3. `packages/constructor/src/constructors/NavigationRail/NavigationRail.ts:199-250` — `P1` (Bugs, Keys, ARIA & Consistency)
- **Обоснование**:
  - `key: item.value` мог давать некорректные/дублирующиеся ключи `[object Object]` для пунктов меню с массивом/объектом в `value` (заменено на `item.index ?? item.value`).
  - `if (this.props.roleItem !== undefined) { itemOverrides.role = this.props.roleItem }` перезаписывал явные `item.role` и `itemAttrs.role` (вынесен `getItemRole`, применён в `getItem`, `getItemMenu`, `getItemManagement`).
  - `getItemMenu` не содержал `'data-item': true`, а `getItem` дублировал проверку `disabled` вместо переиспользования `withDisabled`.
- **Изменение**:
```diff
   getItem(
     item: ConstrBind<ListDataItem>
   ): ConstrBind<ListDataItem> {
     const itemOverrides: Partial<ConstrBind<ListDataItem>> = {
-      'key': item.value,
+      'key': item.index ?? item.value,
+      ...this.getItemRole(item, this.props.itemAttrs),
       'data-item': true
     }
-    if (this.props.roleItem !== undefined) {
-      itemOverrides.role = this.props.roleItem
-    }
-    if (this.props.disabled) {
-      itemOverrides.disabled = true
-    }
     return mergeProps(
       this.itemBinds.value,
       item,
-      itemOverrides
+      this.withDisabled(itemOverrides)
     ) as ConstrBind<ListDataItem>
   }
```
- **Результат тестов**: ✅ Покрыто новым тестом `applies roleItem as fallback without overriding explicit item or extra role and uses index as key`.

### 2.4. `packages/constructor/src/constructors/NavigationRail/NavigationRail.ts:272-279` — `P1` (Runtime Logic Bug)
- **Обоснование**: Выражение `item.index === this.i('focus').focus.value` возвращало `true` при `undefined === undefined`, помечая все управляющие элементы без `index` как находящиеся в фокусе.
- **Изменение**:
```diff
-      'focus': item.index === this.i('focus').focus.value,
+      'focus': item.index !== undefined && item.index === this.i('focus').focus.value,
```
- **Результат тестов**: ✅ Покрыто регрессионным тестом `does not treat management items with undefined index as focused when focus is undefined`.

### 2.5. `packages/constructor/src/constructors/NavigationRail/NavigationRail.ts:318-328` — `P1` (Async Race Condition & Lifecycle)
- **Обоснование**: После `await nextTick()` в `onMounted` не сбрасывался `isDestroyed` при повторном монтировании и не проверялся повторно `ListControl.is(this.props as ListProps)` (если `disabled` стал `true` между монтированием и следующим тиком).
- **Изменение**:
```diff
   protected override readonly onMounted = async (): Promise<void> => {
-    if (this.props.control && !this.props.disabled) {
+    this.isDestroyed = false
+
+    if (ListControl.is(this.props as ListProps)) {
       await nextTick()
 
-      if (!this.isDestroyed) {
+      if (!this.isDestroyed && ListControl.is(this.props as ListProps)) {
         this.i('go').preparationBySelected()
       }
     }
   }
```
- **Результат тестов**: ✅ Покрыто тестом `cancels deferred preparationBySelected if disabled or unmounted before nextTick resolves`.

## 3. Detailed Findings & Bugs

1. ✅ **P1 — `NavigationRail.ts:272` (`focus` при `undefined === undefined`)**: Исправлено проверкой `item.index !== undefined`.
2. ✅ **P1 — `NavigationRail.ts:202,240` (`key: item.value` и перезапись явной роли `roleItem`)**: Заменено на `item.index ?? item.value` и `getItemRole(item, extraAttrs)` по аналогии с `List.ts`.
3. ✅ **P1 — `NavigationRail.ts:318-328` (гонка в `onMounted`)**: Добавлены сброс `isDestroyed = false` и повторная проверка `ListControl.is(...)` после `await nextTick()`.
4. ✅ **P2 — `NavigationRail.ts:66,90-97,243` (ленивый `enabled`, `ListControl.is`, `data-item`, `withDisabled`)**: Исправлено.
5. ✅ **P2 — `NavigationRail.ts:121-134` (порядок членов класса и методов)**: `itemBinds` поднят после `constructorItems`, методы сгруппированы по видимости и префиксам.
6. ℹ️ **P3 — `NavigationRail.ts:226` (`getItemManagementFormMenu`)**: Историческая опечатка `Form` вместо `From` сохранена намеренно для полной совместимости с `List.ts`, внешними потребителями и тестами (аналогично решению в `ai-tests/List/code_review_List.ts.md`).
