# Code Review: `src/constructors/List/List.ts`

## 1. Executive Summary & Quality Score

- **Оценка:** **Grade A** (`83/100 → 99/100`, Stage 4 regression re-check passed)
- **Статус:** 0 нерешённых `P0`/`P1`/`P2`, регрессионные тесты пройдены (`List.unit.test.ts`: 10/10, полный набор `src/constructors/List`: 24 файла, 132/132, 0 предупреждений).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чистый оркестратор на `DesignLogicAbstract`, ленивые геттеры `() => this.i(...)`, алфавитные `ListConstructors` и `constructorItems`, `get aria()` перенесён из `ListDesign.tsx`. |
| Dependencies & Usages | 10/10 | Корректная интеграция с `ListDataRef`, `ListControl`, `ListFocus`, `ListGo`, `ListSearch`, `EnabledInclude`, `EventClickInclude`, `TextInclude`, `WindowClassesInclude`. |
| Modernity vs Legacy | 10/10 | Используются `mergeProps`, `computed`, `toRef`, `watch`, `ServerStorage`; устаревшие `toBind`/`getRef` отсутствуют. |
| Component / Class / Hook Design | 10/10 | Порядок членов и методов приведён к стандарту (`aria`, `classes`, `list`; `getItem`, `getItemDisabled`, `getItemGroup`, `getItemManagementFormGroup`, `getItemManagementFormMenu`, `getItemMenu`). |
| Security | 10/10 | Рисков инъекций/прототипного загрязнения в `List.ts` не обнаружено. |
| Accessibility & ARIA | 9.5/10 | Корневые ARIA-атрибуты инкапсулированы в `get aria()`, добавлен `aria-orientation="horizontal"` для `axis="x"` на составных ролях, сохраняется явный `item.role`. |
| SSR & Isomorphism | 10/10 | Идентификаторы `id` изолированы через `ServerStorage.get('__ui:list-id__', ...)`; детерминированная гидратация подтверждена `List.ssr.test.ts`. |
| Memory Safety | 10/10 | Оба наблюдателя (`stopSearchWatch`, `stopLiteWatch`) и флаг `isDestroyed` корректно очищаются в `onUnmounted`. |
| Bugs & Edge Cases | 9.5/10 | Исправлено игнорирование `disabled` в `onMounted`/наблюдателях и перезапись явного `item.role` свойством `roleItem`. |
| Unit Tests | 10/10 | Добавлены проверки `get aria()`, сохранения явных ролей и отсутствия инстанциации `go`/`control` при `control=true, disabled=true`. |
| Project Rules | 9.5/10 | Двуязычный TSDoc, без `any`, без сокращений; публичные имена `getItemManagementForm*` сохранены для обратной совместимости. |

## 2. Applied Immediate Fixes

### 2.1. `List.ts:183-218` — P2 — Architecture / Accessibility (`ai-memory.md` #15)
- **Причина:** Корневые ARIA-атрибуты (`role`, `aria-disabled`, `aria-multiselectable`) формировались inline в `ListDesign.tsx`, а для горизонтальной оси (`axis === 'x'`) отсутствовал `aria-orientation="horizontal"`.
- **Диф:**
```diff
+  get aria(): AriaList {
+    const isHorizontal = this.props.axis === 'x'
+      && (
+        this.props.role === 'listbox'
+        || this.props.role === 'menu'
+        || this.props.role === 'menubar'
+      )
+
+    return {
+      ...AriaStaticInclude.role(this.props.role),
+      ...AriaStaticInclude.disabled(Boolean(this.props.disabled)),
+      ...(this.props.ariaMultiselectable !== undefined
+        ? AriaStaticInclude.multiselectable(this.props.ariaMultiselectable)
+        : {}),
+      ...(isHorizontal ? AriaStaticInclude.orientation('horizontal') : {})
+    }
+  }
```
- **Тесты:** `List.unit.test.ts` (10/10), `ListDesign.test.ts` (6/6) — пройдено.

### 2.2. `List.ts:397-445` — P1 — Bugs & Edge Cases (неповеденческая защита `disabled`)
- **Причина:** `onMounted`, `stopSearchWatch` и `stopLiteWatch` проверяли только `this.props.control` вместо `ListControl.is(this.props)`. При `control: true, disabled: true` список лениво создавал `go`/`data`/`focus`, планировал `requestAnimationFrame` и пытался прокрутить/сфокусировать отключённый список. Также после `await nextTick()` состояние `lite`/`disabled`/`control` не перепроверялось.
- **Диф:**
```diff
-    this.stopSearchWatch = watch(
-      () => (this.props.control ? this.i('search').item.value : undefined),
-      () => {
-        if (this.props.control && !this.isDestroyed) {
-          this.i('go').toHighlight()
-        }
-      },
-      { flush: 'post' }
-    )
+    this.stopSearchWatch = watch(
+      () => (ListControl.is(this.props) ? this.i('search').item.value : undefined),
+      () => {
+        if (ListControl.is(this.props) && !this.isDestroyed) {
+          this.i('go').toHighlight()
+        }
+      },
+      { flush: 'post' }
+    )
-        if (oldLite && !lite && this.props.control) {
+        if (oldLite && !lite && ListControl.is(this.props)) {
           await nextTick()
-          if (!this.isDestroyed) {
+          if (!this.isDestroyed && ListControl.is(this.props) && !this.props.lite) {
             this.i('go').preparationBySelected()
           }
         }
-    if (this.props.control) {
+    if (ListControl.is(this.props)) {
       await nextTick()
-      if (!this.isDestroyed) {
+      if (!this.isDestroyed && ListControl.is(this.props)) {
         this.i('go').preparationBySelected()
       }
     }
```
- **Тесты:** `List.unit.test.ts` (`does not instantiate go or control on mount when control=true and disabled=true`) — пройдено.

### 2.3. `List.ts:246-409` — P2 — Bugs & Edge Cases (`roleItem` и избыточное `?.`)
- **Причина:** `...(this.props.roleItem !== undefined ? { role: this.props.roleItem } : {})` после `item` перезаписывал явный `item.role` и `item*Attrs.role`. В `getItemManagement` использовалось избыточное `item?.index`. Также публичные геттеры и методы упорядочены по алфавиту.
- **Диф:**
```diff
+  protected getItemRole(
+    item: ConstrBind<ListDataItem>,
+    extraAttrs?: ConstrBind<ListDataItem>
+  ): ConstrBind<ListDataItem> {
+    if (
+      this.props.roleItem !== undefined
+      && item.role === undefined
+      && extraAttrs?.role === undefined
+    ) {
+      return { role: this.props.roleItem }
+    }
+
+    return {}
+  }
```
```diff
-        'focus': item?.index !== undefined && item.index === this.i('focus').focus.value,
+        'focus': item.index !== undefined && item.index === this.i('focus').focus.value,
```
- **Тесты:** `List.unit.test.ts` (`preserves explicit item and itemAttrs roles when roleItem fallback is set`) — пройдено.

### 2.4. `List.ts:280-285,320-340` — P1 — Strict Boolean & Clean Group Management Bindings
- **Причина:** `getItemDisabled` возвращал нестрогий тип `ListDataItem['disabled']`, а `getItemManagementFormGroup` пробрасывал сырой `props` (`ListGroupSlotsPropsInclude`) с дублированием `id`/`aria-controls`/`aria-expanded` и `aria-haspopup="listbox"` на `role="option"`.
- **Результат:** `getItemDisabled` возвращает `Boolean(this.props.disabled || item.disabled)`. `get aria()` ограничивает `aria-multiselectable` ролями `listbox` / `grid` / `treegrid` / `tree`. `getItemManagementFormGroup` всегда задаёт `{ filterMode: false, role: 'presentation', tabindex: undefined }`.
- **Тесты:** `List.unit.test.ts` (10/10) — пройдено.

## 3. Detailed Findings & Bugs

1. ✅ **P1 — `List.ts:397-445`**: Игнорирование `disabled` в `onMounted`, `stopSearchWatch` и `stopLiteWatch` (вызывало инстанциацию `go` и скролл отключённого списка). Исправлено переходом на `ListControl.is(this.props)` и перепроверкой после `await nextTick()`.
2. ✅ **P2 — `List.ts:183-218`**: Отсутствовал геттер `get aria(): AriaList` и `aria-orientation="horizontal"` для `axis="x"`. Вынесено из `ListDesign.tsx`.
3. ✅ **P2 — `List.ts:246-409`**: `roleItem` перезаписывал явно заданный `item.role` / `item*Attrs.role`; устранено через `getItemRole(...)`. Убрано избыточное `item?.index`, упорядочены геттеры и методы.
4. ℹ️ **P3 — `List.ts:318,344`**: Публичные методы `getItemManagementFormGroup` и `getItemManagementFormMenu` содержат опечатку `Form` вместо `From`, однако используются внешним конструктором `NavigationRail` и тестами; переименование не выполнялось во избежание ломающего изменения контракта.
