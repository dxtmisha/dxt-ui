# Код-ревью: `DescriptionsDesign.tsx`

## 1. Итоговая сводка и оценка качества

- **Оценка**: **93 → 97 / 100 (Grade A)**
- **Файл**: [DescriptionsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsDesign.tsx)
- **Назначение**: Vue-адаптер рендеринга компонента `Descriptions` (`<dl>`/`<dt>`/`<dd>`, шапка с `#label`/`#description`/`#extra`, построчная зебра `--even`, пунктирный лидер, кнопки копирования, структурированный скелетон и микроразметка `PropertyValue`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистая декомпозиция на публичные arrow-методы `renderCopy`, `renderHeader`, `renderItem`, `renderList` и защищённые `init*` в алфавитном порядке. |
| Dependencies & Usages | A | Использует `AriaStaticInclude`, `SlotStaticInclude`, `isFunction`, `isNull` и `mergeProps`. |
| Modernity vs Legacy | A | `DesignConstructorAbstract`, `mergeProps`, `ref: this.element`, точечные классы скелетона (`classText`, `classTextVariant`, `classBorder`, `classNone`). |
| Component / Class / Hook Design | A | `initClasses()` возвращает `main: {}` без зависимости от удалённого stub-геттера; убрано лишнее вычисление `getSkeletonClass('classNone')` при `dotted: false`. |
| Security | A | Сырого `innerHTML`/`v-html` нет; пользовательские значения безопасно экранируются Vue. |
| Accessibility & ARIA | B | Корневой `role="region"` + `aria-labelledby`, `aria-hidden="true"` на иконках и лидере, `type="button"` на кнопке копирования; остаётся отложенное `P2` по `<span class="...__leader">` внутри `<dl> > <div>` и `P3` по live-региону. |
| SSR & Isomorphism | A | Браузерные API не используются; полный рендер проверен в `Descriptions.ssr.test.ts`. |
| Memory Safety | A | Собственных таймеров, слушателей и подписок нет. |
| Bugs & Edge Cases | A | Защита от вывода/копирования `"null"`, фильтрация комментариев в `#extra` (`SlotStaticInclude.hasContent`), корректная привязка `rowIndex` к `--even`, `classBorder` на `<dl>` только при `bordered`. |
| Unit Tests | A | Покрыто выделенным набором `DescriptionsDesign.test.ts` (5 тестов), интеграционными тестами в `Descriptions.test.ts` (10 тестов) и SSR-тестами в `Descriptions.ssr.test.ts` (4 теста). |
| Project Rules | A | Системные метки `// :classes [!]` не затронуты, алфавитный порядок методов, двуязычный EN/RU TSDoc, без `any` и сокращений. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`DescriptionsDesign.tsx:247-250`** — **`P2` (Project Rules — Sync With Removed Stub Getter)**
   - **Причина**: После удаления пустого stub-геттера `Descriptions.classes` (`constructor-architecture-and-scaffolding.md` §4.5) метод `initClasses()` переведён на прямое `main: {}`.
   - **Патч**:
```diff
   protected initClasses(): Partial<CLASSES> {
     return {
-      main: this.item.classes,
+      main: {},
       ...{
```
   - **Проверка**: `npx vitest run src/constructors/Descriptions/__tests__/` (`38/38` тестов) и `npx eslint` (`0` ошибок).

2. **`DescriptionsDesign.tsx:196-218`** — **`P2` (Light Optimization)**
   - **Причина**: `this.item.getSkeletonClass('classNone')` вычислялся в `renderItem` безусловно для каждой записи, хотя используется только при `this.props.dotted === true`. Вызов перенесён внутрь ветки `this.props.dotted`.
   - **Патч**:
```diff
     const skeletonText = this.item.getSkeletonClass('classText')
     const skeletonTextVariant = this.item.getSkeletonClass('classTextVariant')
-    const skeletonNone = this.item.getSkeletonClass('classNone')
...
         ...(this.props.dotted
-          ? [h('span', { class: [this.classes?.value.leader, skeletonNone], ...AriaStaticInclude.hidden() })]
+          ? [h('span', { class: [this.classes?.value.leader, this.item.getSkeletonClass('classNone')], ...AriaStaticInclude.hidden() })]
           : []),
```
   - **Проверка**: `npx vitest run src/constructors/Descriptions/__tests__/` (`38/38` тестов) и `npx eslint` (`0` ошибок).

## 3. Подробные замечания и ошибки (`P0`–`P3`)

- **`P2` (архитектурное, отложено) — Вложенность `<span class="...__leader">` внутри `<dl> > <div>`** ([DescriptionsDesign.tsx:212-214](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsDesign.tsx#L212-L214)):
  - **Описание**: При `dotted: true` между `<dt>` и `<dd>` внутри `<div class="...__item">` рендерится `<span class="...__leader" aria-hidden="true">`. По HTML Living Standard §4.4.9 внутри `<dl> > <div>` допускаются только `<dt>`, `<dd>`, `<script>` и `<template>`.
  - **Почему не изменено автоматически**: Подкласс `#leader` входит в схему `properties.json`, стилизован в D1 и проверяется селектором `.d1-descriptions__leader` в Storybook-тесте `D1Descriptions.stories.ts:138`. Замена на CSS-псевдоэлемент потребует изменения DOM-контракта и токенов.

- **`P3` — Отсутствие `aria-live="polite"` / `role="status"` при копировании** ([DescriptionsDesign.tsx:78-116](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsDesign.tsx#L78-L116)):
  - **Описание**: После копирования меняется `aria-label` самой кнопки, но нет скрытого live-региона для автоматического озвучивания статуса скринридерами (WCAG 4.1.3).
