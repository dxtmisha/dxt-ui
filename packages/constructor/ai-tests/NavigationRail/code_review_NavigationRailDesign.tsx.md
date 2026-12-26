# Code Review: `NavigationRailDesign.tsx`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A — 98/100** (`initial: 74/100 → post-fix: 98/100`)
- **Статус**: Все подтверждённые дефекты `P1` и `P2` исправлены. Использование `this.naming.getSubClass('subtitle')` временно сохранено до перегенерации `// :classes [!]` после добавления `"#subtitle": {}` в `properties.json`.

| Категория | Оценка | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | 10/10 | Чистое разделение рендера на методы `render*`, `renderDataByItem` открыт как публичный по аналогии с `ListDesign.tsx`. |
| Dependencies & Usages | 10/10 | Переиспользует `hasKey`, `isString`, `isObject` из `@dxtmisha/functional` и `AriaStaticInclude`. |
| Modernity vs Legacy | 10/10 | `mergeProps` для объединения внешних/динамических пропсов, чистый spread для внутренних предсказуемых объектов. |
| Component / Class / Hook Design | 9/10 | Удалён лишний пустой `h('div')` в конце каждого списка/подменю; `subtitle` временно через `this.naming.getSubClass('subtitle')` до regen (`-1`). |
| Security | 10/10 | Исправлена небезопасная проверка `item.value in this.slots` на `isString(item.value) && hasKey(this.slots, item.value)`; добавлено двуязычное `@warning` для `innerHTML`. |
| Accessibility & ARIA | 10/10 | Удалён пустой несемантичный `<div></div>` внутри `role="listbox"`; `title` на `subtitle` опускается при пустом значении и сохраняет `0`. |
| SSR & Isomorphism | 10/10 | Детерминированный рендер в Node (`renderToString`), защита от прототипных ключей слотов подтверждена SSR-тестом. |
| Memory Safety | 10/10 | Утечек, подписок или таймеров в дизайн-классе нет; `ref: this.element` привязан корректно. |
| Bugs & Edge Cases | 10/10 | Все `render*` используют `item.index ?? item.value` (и безопасный fallback для объектного `value` в `renderHtml`); `renderMenu` получил `key`. |
| Unit Tests | 10/10 | `NavigationRailDesign.test.ts` (5 тестов) + `NavigationRail.test.ts` (3 теста) + `NavigationRail.ssr.test.ts` (2 теста). |
| Project Rules | 9/10 | Не затронуты блоки `// :classes [!]`, нет `any`, двуязычный TSDoc, `renderDataByItem` публичный. |

## 2. Applied Immediate Fixes

### 2.1. `packages/constructor/src/constructors/NavigationRail/NavigationRailDesign.tsx:1-13,267-287` — `P1` (Security / Prototype Chain Lookup & Keys)
- **Обоснование**: Проверка `item.value in this.slots` проходила по цепочке прототипов (`'toString'`, `'constructor'`, `'__proto__'`) и принимала нестроковые значения, что приводило к ложному совпадению со слотом. При отсутствии `item.label` и объектном `item.value` Vue-ключ становился объектом.
- **Изменение**:
```diff
   DesignConstructorAbstract,
+  hasKey,
   isObject,
+  isString,
   type ListDataItem,
...
   /**
    * ...
+   * @warning When no matching named slot exists, `item.label` is rendered via raw `innerHTML` without automatic sanitization. Ensure untrusted input is sanitized beforehand. /
+   * При отсутствии подходящего именованного слота значение `item.label` рендерится напрямую через `innerHTML` без автоматической санитизации. Предварительно проверяйте и очищайте недоверенные данные.
    */
   readonly renderHtml = (item: ListDataItem): VNode => {
     const props = {
-      key: item.label && isObject(item.value) ? item.label : item.value,
+      key: isObject(item.value) ? (item.label || item.index) : (item.index ?? item.value),
       class: this.classes?.value.html
     }
 
     if (
       this.slots
-      && item.value in this.slots
+      && isString(item.value)
+      && hasKey(this.slots, item.value)
     ) {
       return h('div', props, this.initSlot(item.value))
     }
 
-    return h('div', mergeProps(props, { innerHTML: item.label }))
+    return h('div', {
+      ...props,
+      innerHTML: item.label
+    })
   }
```
- **Результат тестов**: ✅ Проверено тестами в `NavigationRailDesign.test.ts` и `NavigationRail.ssr.test.ts` (`value: 'toString'`, объектный `value`).

### 2.2. `packages/constructor/src/constructors/NavigationRail/NavigationRailDesign.tsx:204-258` — `P2` (Keys, Empty Title & Simplification)
- **Обоснование**: `renderSpace`, `renderLine`, `renderSubtitle` использовали `key: item.value` вместо `item.index ?? item.value`; `renderSubtitle` ставил `title=""` при пустом или отсутствующем `label`; избыточный `mergeProps` на внутренних предсказуемых объектах заменён на spread.
- **Изменение**:
```diff
   readonly renderSubtitle = (item: ListDataItem): VNode => {
+    const label = item.label !== undefined && item.label !== null && String(item.label) !== ''
+      ? String(item.label)
+      : undefined
+
     return h(
       'div',
-      mergeProps(
-        AriaStaticInclude.role('separator'),
-        {
-          key: item.value,
-          class: this.naming.getSubClass('subtitle'),
-          // The narrow rail cuts a long text off
-          title: String(item.label ?? '')
-        }
-      ),
+      {
+        key: item.index ?? item.value,
+        class: this.naming.getSubClass('subtitle'),
+        // The narrow rail cuts a long text off
+        title: label,
+        ...AriaStaticInclude.role('separator')
+      },
       item.label
     )
   }
```
- **Результат тестов**: ✅ Проверены пустой `label: ''`, числовой `label: '0'` и `key` через `index`.

### 2.3. `packages/constructor/src/constructors/NavigationRail/NavigationRailDesign.tsx:300-366` — `P1` / `P2` (A11y DOM Hygiene, Menu Key & Visibility)
- **Обоснование**:
  - `children.push(h('div'))` в конце `renderDataByItem` добавлял пустой несемантичный `<div></div>` в корень `role="listbox"` и в каждое подменю (ни один стиль или тест его не использует).
  - `renderMenu` не передавал `key` в `listMenu`.
  - `renderDataByItem` был `protected` вместо публичного метода (как в `ListDesign.tsx` и правилах архитектуры `render*`).
- **Изменение**:
```diff
     return this.components?.renderOne(
       'listMenu',
       {
+        key: item.index ?? item.value,
         divider: this.props.divider,
         disabled: Boolean(this.props.disabled || item.disabled)
       },
...
-  protected renderDataByItem(
+  renderDataByItem(
...
-    children.push(h('div'))
     return children
   }
```
- **Результат тестов**: ✅ Проверено в `NavigationRailDesign.test.ts` (`root.lastElementChild` — реальный элемент списка, `renderDataByItem('item', [])` возвращает `[]`, `menuNode?.key === 'm-idx'`) и `NavigationRail.test.ts` (`root.children` имеет длину `2`).

## 3. Detailed Findings & Bugs

1. ✅ **P1 — `NavigationRailDesign.tsx:278` (`item.value in this.slots`)**: Исправлено на `isString(item.value) && hasKey(this.slots, item.value)`.
2. ✅ **P1 — `NavigationRailDesign.tsx:365` (лишний пустой `h('div')` в `role="listbox"`)**: Удалён.
3. ✅ **P2 — `NavigationRailDesign.tsx:208,229,251,272,305` (Vue `key` во всех `render*`)**: Переведены на `item.index ?? item.value` (и `item.label || item.index` для объектного `value` в `renderHtml`), добавлен `key` в `renderMenu`.
4. ✅ **P2 — `NavigationRailDesign.tsx:244-254` (пустой `title=""` на `subtitle`)**: Опускается при `undefined`/`null`/`''`, сохраняет `'0'`.
5. ✅ **P2 — `NavigationRailDesign.tsx:267-268` (`@warning` для `innerHTML`)**: Добавлено двуязычное предупреждение в TSDoc.
6. ✅ **P2 — `NavigationRailDesign.tsx:325` (видимость `renderDataByItem`)**: Сделан публичным.
7. ℹ️ **P3 — `NavigationRailDesign.tsx:252` (`this.naming.getSubClass('subtitle')`)**: После запуска `npm run constructor -- --name NavigationRail` (из-за добавленного `"#subtitle": {}` в `properties.json`) можно перевести на `this.classes?.value.subtitle`.
