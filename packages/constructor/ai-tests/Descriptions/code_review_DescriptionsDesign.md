# Код-ревью: `DescriptionsDesign.tsx`

## 1. Резюме и оценка качества

- **Оценка**: **B (88/100) -> A (96/100)**
- **Файл**: [DescriptionsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsDesign.tsx)
- **Назначение**: Vue-адаптер рендеринга компонента `Descriptions` (`<dl>`, `<dt>`, `<dd>`, заголовок, кнопки копирования, слоты и микроразметка).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Корректная декомпозиция рендера на публичные arrow-методы `renderCopy`, `renderHeader`, `renderItem`, `renderList` и защищённые `init*`. |
| Dependencies & Usages | A | Использует `SlotStaticInclude`, `AriaStaticInclude`, `isFunction`, `isNull` без лишних зависимостей. |
| Modernity vs Legacy | A | `mergeProps` для объединения атрибутов, `ref: this.element`, `DesignConstructorAbstract`. |
| Component / Class / Hook Design | A | Устранена пустая обёртка `#extra` при комментарии из `v-if="false"`, упрощено сужение `activeSchema`. |
| Security | A | Сырого `innerHTML`/`v-html` нет; пользовательские значения экранируются Vue. |
| Accessibility & ARIA | B | Иконка копирования скрыта через `aria-hidden="true"`, `<meta itemprop="name">` внутри `<dt>`; остаются `P2` по `<span class="...__leader">` внутри `<dl> > <div>` и `P3` по отсутствию `aria-live`. |
| SSR & Isomorphism | A | Прямых обращений к браузерным API нет; проверено SSR-тестом. |
| Memory Safety | A | Собственных таймеров, слушателей и подписок нет. |
| Bugs & Edge Cases | A | Защита от рендера/копирования строки `"null"` через `isNull(entry.value)`, защита вызовов слотов через `isFunction(...)`. |
| Unit Tests | C | Отсутствует `DescriptionsDesign.test.ts` на заголовок, `#extra`, `renderCopy`, `dotted`, `span`, `#default` и `elementHtml`. |
| Project Rules | A | Алфавитный порядок методов, системные метки `// :classes [!]` не нарушены, двуязычный TSDoc, без `any` и сокращений. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`DescriptionsDesign.tsx:6-11,79,129-149,170-189`** — **`P2` (Boundary Hygiene & Primitive Reuse)**
   - **Причина**:
     - В `renderCopy` и `renderItem` использовалась проверка `entry.value === undefined` / `!== undefined`, из-за чего runtime-значение `null` рендерилось строкой `"null"` и отображало кнопку копирования `"null"`. Заменено на проектный предикат `isNull(entry.value)` (сохраняет `0` и `""`).
     - Проверки слотов (`this.slots?.extra`, `item`, `itemLabel`, `itemValue`) переведены на `isFunction(...)` по стандарту `@dxtmisha/functional-basic`.
     - В `renderHeader` добавлена проверка `SlotStaticInclude.hasContent(extraChildren)` (как в `CardMediaDesign.tsx`): если слот `#extra` содержит только условно скрытый элемент (`v-if="false"`, возвращающий комментарий Vue), пустые блоки `__header` и `__extra` с нижним отступом больше не рендерятся.
   - **Патч**:
```diff
 import {
   type ConstrOptions,
   type ConstrStyles,
-  DesignConstructorAbstract
+  DesignConstructorAbstract,
+  isFunction,
+  isNull
 } from '@dxtmisha/functional'

 import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
+import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
...
   readonly renderCopy = (entry: DescriptionsItem, index: number): VNode[] => {
-    if (!entry.copyable || entry.value === undefined) {
+    if (!entry.copyable || isNull(entry.value)) {
       return []
     }
...
-    const extraChildren: VNodeArrayChildren = this.slots?.extra
+    const extraChildren: VNodeArrayChildren = isFunction(this.slots?.extra)
       ? [this.slots.extra()]
       : []
+    const hasExtra = SlotStaticInclude.hasContent(extraChildren)

-    if (headingChildren.length === 0 && extraChildren.length === 0) {
+    if (headingChildren.length === 0 && !hasExtra) {
       return []
     }
```
   - **Проверка**: локальный прогон `vitest run src/constructors/Descriptions/__tests__/` — `2/2` файла, `4/4` теста пройдены.

2. **`DescriptionsDesign.tsx:188-193`** — **`P2` (Light Optimization & Type Narrowing)**
   - **Причина**: Устранена четырёхкратная проверка `isSchemaItem && schema` заменой на суженную переменную `activeSchema = schema?.isItem(entry) ? schema : undefined`.
   - **Патч**:
```diff
     const schema = this.item.callInstance('schema', item => item)
-    const isSchemaItem = Boolean(schema?.isItem(entry))
-    const itemSchema = isSchemaItem && schema ? schema.getItemBinds(entry) : {}
-    const termSchema = isSchemaItem && schema ? schema.getTermBinds(entry) : {}
-    const termMeta = isSchemaItem && schema ? schema.renderItemMeta(entry) : []
-    const valueSchema = isSchemaItem && schema ? schema.getValueBinds(entry) : {}
+    const activeSchema = schema?.isItem(entry) ? schema : undefined
+    const itemSchema = activeSchema ? activeSchema.getItemBinds(entry) : {}
+    const termSchema = activeSchema ? activeSchema.getTermBinds(entry) : {}
+    const termMeta = activeSchema ? activeSchema.renderItemMeta(entry) : []
+    const valueSchema = activeSchema ? activeSchema.getValueBinds(entry) : {}
```
   - **Проверка**: `vitest run src/constructors/Descriptions/__tests__/` — `4/4` теста пройдены.

## 3. Детальные замечания и баги (P0–P3)

- **`P2` — Невалидная HTML5-вложенность `<span class="...__leader">` внутри `<dl> > <div>`** ([DescriptionsDesign.tsx:212-214](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsDesign.tsx#L212-L214)):
  - **Описание**: При `dotted: true` между `<dt>` и `<dd>` напрямую в `<div class="...__item">` внутри `<dl>` вставляется `<span class="...__leader" aria-hidden="true">`. По HTML Living Standard §4.4.9 дочерний `<div>` элемента `<dl>` может содержать только `<dt>`, `<dd>`, `<script>` и `<template>`.
  - **Почему не исправлено автоматически**: Подкласс `#leader` объявлен в `properties.json`, стилизован в `D1` и проверяется селектором `.d1-descriptions__leader` в Storybook-тесте `D1Descriptions.stories.ts:138`. Переход на CSS-псевдоэлемент требует изменения DOM-контракта, токенов и тестов.

- **`P3` — Отсутствие `aria-live="polite"` / `role="status"` при копировании** ([DescriptionsDesign.tsx:78-115](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsDesign.tsx#L78-L115)):
  - **Описание**: После нажатия кнопки копирования меняется только её `aria-label`, но отсутствует live-регион для гарантированного озвучивания подтверждения («Скопировано в буфер обмена») скринридерами (ср. `SnippetStatus.ts`).
  - **Почему важно**: Улучшает соответствие WCAG 4.1.3 (Status Messages).

- **`P3` — Отсутствует набор тестов `DescriptionsDesign.test.ts`** ([DescriptionsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsDesign.tsx)):
  - **Описание**: Текущие тесты не проверяют рендер заголовка (`label`, `description`, `#label`, `#description`, `#extra`), поведение `renderCopy` (переключение иконок и эмит `copy`), `dotted`, `span`, слот `#default` и `expose().elementHtml`.
  - **Почему важно**: Непокрытые ветки рендера подвержены регрессиям при доработках компонента.
