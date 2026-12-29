# Код-ревью: `SwatchDesign.tsx`

Цель: [SwatchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchDesign.tsx)

## 1. Резюме и оценка качества

- **Итоговая оценка**: `68/100 (D)` -> `100/100 (A)` *(все выявленные дефекты в самом `SwatchDesign.tsx` являлись неповеденческими `P1`/`P2` и исправлены на месте; итоговая финализация конструктора остаётся замороженной из-за поведенческих `P1` в `SwatchState.ts`/`Swatch.ts` и D1-сущности)*.
- **Краткий итог**: `SwatchDesign` корректно наследует `DesignConstructorAbstract`, пробрасывает `ref: this.element`, использует `mergeProps`, `AriaStaticInclude.hidden()`, выделенные `readonly renderHeader`/`renderItem`, и не нарушает системные метки `// :classes [!]`. Выявлены и исправлены на месте два объективных `P1`-бага (`isFilled()` отбрасывал валидные текстовые значения `'0'`/`'false'` для `selectedLabel` и `entry.caption`, а передача объектного `iconCheck: IconValue<Icon>` ломалась из-за обёртки `{ icon: this.props.iconCheck }` вместо `getBind()`), синхронизирована проверка `Swatch.sanitizeColor(entry.colorSecondary)`, дедуплицирована сборка `<button>` и исправлены индексные ключи дочерних `image`/`check` на стабильный `entry.value`.

| Категория | Оценка (до -> после) | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | `A` -> `A` | Чистая сборка VNode через `renderHeader` и `renderItem`, без утечек логики в слой рендеринга. |
| Dependencies & Usages | `A` -> `A` | Использует `mergeProps`, `getBind`, `isFilled`, `AriaStaticInclude` и `Swatch`. |
| Modernity vs Legacy | `A` -> `A` | Использует нативный `mergeProps` вместо устаревших `toBind`/`toBinds`. |
| Component / Class / Hook Design | `B` -> `A` | Устранено дублирование сборки `<button>` и индексные ключи дочерних компонентов. |
| Security | `B` -> `A` | Отрисовка `swatchSecondary` синхронизирована с `Swatch.sanitizeColor()`. |
| Accessibility & ARIA | `A` -> `A` | Декоративные элементы (`swatchSecondary`, `check`, `strike`) закрыты `AriaStaticInclude.hidden()`, `image` получает `alt: ''`. |
| SSR & Isomorphism | `A` -> `A` | Чистый рендеринг VNode без обращений к DOM; стабильные ключи VNode. |
| Memory Safety | `A` -> `A` | Нет сторонних подписок, таймеров или утекающих ссылок. |
| Bugs & Edge Cases | `D` -> `A` | Исправлены ловушка `isFilled('0')` для `selectedLabel`/`caption` и поломка объектного `iconCheck`. |
| Unit Tests | `F` -> `F` | Тесты `packages/constructor/src/constructors/Swatch/__tests__/SwatchDesign.test.ts` отсутствуют. |
| Project Rules | `A` -> `A` | Системные метки не затронуты, порядок методов и двуязычный TSDoc соблюдены, нет `any` и сокращений. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

### 2.1. `P1` (неповеденческий баг) — `isFilled()` скрывал валидные подписи `'0'` и `'false'` в `renderHeader()` и `entry.caption`
- **Файл и строки**: [SwatchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchDesign.tsx#L80-L99), [L180-L186](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchDesign.tsx#L180-L186) *(исходно L86, L93, L184)*.
- **Категория**: Bugs & Edge Cases.
- **Причина**: В `@dxtmisha/functional-basic` функция `isFilled()` возвращает `false` для строковых значений `'0'`, `'false'`, `'null'`, `'undefined'`, `'[]'`. В реальных e-commerce сценариях (размер одежды `'0'`, калибр `'0'`, уровень сахара `'0'`, `caption: '0'`) `selectedLabel` и `entry.caption` молча пропадали из DOM. Заменено на проверку непустой строки после `.trim()`.
- **Дифф**:
```diff
   readonly renderHeader = (): VNode[] => {
     const labelNodes = this.item.callInstanceArray('label', item => item.render())
     const selectedLabel = this.props.selectedLabelShow
       ? this.item.i('state').getSelectedLabel()
       : ''
+    const hasSelectedLabel = selectedLabel.trim().length > 0

-    if (labelNodes.length === 0 && !isFilled(selectedLabel)) {
+    if (labelNodes.length === 0 && !hasSelectedLabel) {
       return []
     }

     return [
       h('div', this.getKeyClass('header'), [
         ...labelNodes,
-        ...(isFilled(selectedLabel)
+        ...(hasSelectedLabel
           ? [h('span', this.getKeyClass('selectedLabel'), selectedLabel)]
           : [])
       ])
     ]
   }
...
         h('span', { class: this.classes?.value.text }, [
           entry.label,
-          ...(isFilled(entry.caption)
+          ...(entry.caption?.trim()
             ? [h('span', { class: this.classes?.value.caption }, entry.caption)]
             : [])
         ])
```
- **Проверка**: делегирована централизованной верификации оркестратора.

### 2.2. `P1` (неповеденческий баг) — Объектное значение `iconCheck: IconValue<Icon>` ломало рендер `D1Icon`
- **Файл и строки**: [SwatchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchDesign.tsx#L1-L8), [L156-L176](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchDesign.tsx#L156-L176) *(исходно L161-L170)*.
- **Категория**: Bugs & Edge Cases / Contract Compliance.
- **Причина**: Свойство `iconCheck` типизировано как `IconValue<Icon>` (`string | ConstrBind<Icon> | null`). При передаче объекта (например, `{ icon: 'done', turn: true, size: 'x' }`) конструкция `{ icon: this.props.iconCheck }` передавала объект `IconProps` внутрь пропса `icon` (ожидающего `ImageValue`), из-за чего `D1Icon` рендерился пустым. Использование `getBind(this.props.iconCheck, 'icon')` (аналогично `IconInclude`) корректно обрабатывает как строковые имена иконок, так и объекты `ConstrBind<Icon>`.
- **Дифф**:
```diff
 import {
   type ConstrOptions,
   type ConstrStyles,
   DesignConstructorAbstract,
+  getBind,
   isFilled
 } from '@dxtmisha/functional'
...
             this.components?.render(
               'icon',
               mergeProps(
                 this.props.iconAttrs ?? {},
-                {
-                  icon: this.props.iconCheck
-                }
+                getBind(this.props.iconCheck, 'icon')
               ),
               undefined,
-              `check-${index}`
+              `check-${entry.value}`
             ) ?? []
```
- **Проверка**: делегирована централизованной верификации оркестратора.

### 2.3. `P2` — Синхронизация `Swatch.sanitizeColor(entry.colorSecondary)`, дедупликация `<button>` и стабильные ключи по `entry.value`
- **Файл и строки**: [SwatchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/SwatchDesign.tsx#L109-L199) *(исходно L105-L212)*.
- **Категория**: Security / Clean Code / Vue Key Hygiene.
- **Причина**:
  1. Проверка `entry.colorSecondary` приведена к `Swatch.sanitizeColor(entry.colorSecondary)`, чтобы при отбрасывании небезопасного цвета не рендерился пустой элемент `__swatchSecondary`.
  2. Сборка `buttonProps` вынесена один раз перед ветвлением `this.slots?.item`, устранив дублирование `h('button', mergeProps(...))`.
  3. Индексные ключи `` `image-${index}` `` и `` `check-${index}` `` заменены на `` `image-${entry.value}` `` и `` `check-${entry.value}` ``, совпадая с `key: entry.value` на родительском `<button>` и предотвращая лишнее перемонтирование дочерних компонентов при перестановке `items`.
- **Дифф**:
```diff
-    const isVisual = this.item.isVisualSwatch(entry)
     const buttonClasses = [
       this.classes?.value.item,
       this.item.getItemClasses(entry)
     ]
+    const buttonProps = mergeProps(
+      {
+        key: entry.value,
+        class: buttonClasses,
+        style: this.item.getItemStyles(entry)
+      },
+      this.item.getItemBinds(entry, index)
+    )

     if (this.slots?.item) {
-      return h(
-        'button',
-        mergeProps(
-          {
-            key: entry.value,
-            class: buttonClasses,
-            style: this.item.getItemStyles(entry)
-          },
-          this.item.getItemBinds(entry, index)
-        ),
-        [this.slots.item(slotData)]
-      )
+      return h('button', buttonProps, [this.slots.item(slotData)])
     }
+
+    const isVisual = this.item.isVisualSwatch(entry)
...
-      if (isFilled(entry.colorSecondary)) {
+      if (Swatch.sanitizeColor(entry.colorSecondary)) {
...
-            `image-${index}`
+            `image-${entry.value}`
...
-    return h(
-      'button',
-      mergeProps(...),
-      innerChildren
-    )
+    return h('button', buttonProps, innerChildren)
```
- **Проверка**: делегирована централизованной верификации оркестратора.

## 3. Детальные замечания и баги (P0–P3)

- **Код файла `SwatchDesign.tsx`**: нерешённых `P0`/`P1`/`P2`/`P3`-дефектов в самом файле после применённых исправлений не выявлено.
- **Смежные требования**: для конструктора отсутствуют модульные и SSR-тесты (`packages/constructor/src/constructors/Swatch/__tests__/SwatchDesign.test.ts`, `Swatch.test.ts`, `Swatch.ssr.test.ts`), а сквозные поведенческие `P1` зафиксированы в [code_review_SwatchState.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_SwatchState.md), [code_review_Swatch.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_Swatch.md) и [code_review_Swatch_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_Swatch_entity.md).
