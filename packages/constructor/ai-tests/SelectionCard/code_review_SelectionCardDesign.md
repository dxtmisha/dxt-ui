# Код-ревью: `SelectionCardDesign.tsx`

## 1. Резюме и оценка качества

**Итоговая оценка:** `95/100 (A)` → **`99/100 (A)`** (после применённых `P2`-исправлений; `0` неразрешённых замечаний `P0`/`P1`).

Класс рендеринга [SelectionCardDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectionCard/SelectionCardDesign.tsx) формирует валидную HTML5-разметку внутри корневого `<label>` (исключительно `<span>`-контейнеры), связывает `ref: this.element`, `this.getAttrs()` и `mergeProps(...)`, применяет структурированные классы скелетона (`classBackground` на индикаторе/иконке/изображении/fallback-бейдже, `classText` на заголовке/метаданных, `classTextVariant` на описании/подписи, `isSkeleton` на встроенном `Badge`) и корректно поддерживает все 8 слотов с `SelectionCardSlotData`. В ходе свежего аудита устранена перезапись `badgeAttrs.isSkeleton` значением `undefined` в `mergeProps(...)`, добавлена обрезка пробелов для `labelId`/`descriptionId` и ленивое вычисление `getSkeletonClass` в `renderLeading()`.

| Категория | Оценка (до → после) | Комментарий |
| :--- | :--- | :--- |
| Архитектура и модульность | `A` → `A` | Чёткая декомпозиция на `renderBadge`, `renderContent`, `renderIndicator`, `renderLeading` |
| Зависимости и использования | `A` → `A` | Используются `isFilledOrNumber`, `isObjectNotArray`, `AriaStaticInclude`, `mergeProps` |
| Современность vs Legacy | `A` → `A` | Отсутствуют `toBind`/`toBinds`/`getRef`, все слияния атрибутов через `mergeProps` |
| Дизайн компонента | `A` → `A` | Валидное вложение `<span>` внутри `<label>`, алфавитный порядок методов, системные метки `// :classes [!]` не нарушены |
| Безопасность | `A` → `A` | Нет `v-html`/`innerHTML`, все значения рендерятся как текстовые VNode-потомки |
| Доступность и ARIA | `A` → `A` | Обрезанные `labelId`/`descriptionId` синхронизированы с `aria-labelledby`/`aria-describedby`; индикатор и иконка скрыты `AriaStaticInclude.hidden()` |
| SSR и изоморфность | `A` → `A` | Детерминированный `h()`-рендеринг без обращений к DOM; проверен в Node SSR |
| Безопасность памяти | `A` → `A` | Нет подписок, таймеров или утечек ссылок |
| Баги и крайние случаи | `B` → `A` | Устранено затирание `badgeAttrs.isSkeleton` через `isSkeleton: undefined` и пустой `id="   "`; проверены `0`/`'0'`, fallback-бейдж без компонента и пустая карточка |
| Юнит-тесты | `A` → `A` | Покрыт 7 тестами в [SelectionCardDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectionCard/__tests__/SelectionCardDesign.test.ts) и 2 SSR-тестами в [SelectionCard.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectionCard/__tests__/SelectionCard.ssr.test.ts) |
| Правила проекта | `A` → `A` | Двуязычный TSDoc (`EN / RU`), явные возвращаемые типы, ноль сокращений, `initRender` без инлайн-обёрток |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`packages/constructor/src/constructors/SelectionCard/SelectionCardDesign.tsx:95-106` — `P2` (Гигиена границ / Затирание `undefined` в `mergeProps`)**
   - **Причина:** Передача `{ isSkeleton: this.props.isSkeleton, class: this.classes?.value.badge }` последним аргументом в `mergeProps(badgeProps, this.props.badgeAttrs ?? {}, ...)` перезаписывала `badge.isSkeleton` или `badgeAttrs.isSkeleton` значением `undefined`, когда проп `isSkeleton` не был задан на самой карточке.
   - **Исправление:** `isSkeleton` передаётся первым объектом в `mergeProps` и только при `this.props.isSkeleton !== undefined`, сохраняя приоритет явных переопределений в `badge` / `badgeAttrs`.
   - **Diff:**
```diff
       return this.components.render(
         'badge',
         mergeProps(
+          this.props.isSkeleton !== undefined ? { isSkeleton: this.props.isSkeleton } : {},
           badgeProps,
           this.props.badgeAttrs ?? {},
           {
-            isSkeleton: this.props.isSkeleton,
             class: this.classes?.value.badge
           }
         ),
         undefined,
         'badge'
       )
```
   - **Проверка:** Проверено тестом в `SelectionCardDesign.test.ts` (`badgeAttrs: { isSkeleton: true }` сохраняется при неуказанном `isSkeleton` на карточке).

2. **`packages/constructor/src/constructors/SelectionCard/SelectionCardDesign.tsx:144-149, 176-181, 245-272` — `P2` (Согласованность `id` и лёгкая оптимизация `renderLeading`)**
   - **Причина:** `props.labelId` и `props.descriptionId` не очищались `.trim()` перед записью в `id` (пробельная строка `'   '` создавала невалидный HTML `id`, расходясь с `.trim()` в `SelectionCard.ts`), а в `renderLeading()` вызов `this.item.getSkeletonClass('classBackground')` выполнялся даже при отсутствии изображения и иконки.
   - **Diff:**
```diff
+    const labelId = this.props.labelId?.trim()
     const labelProps = {
       key: 'label',
       class: [this.classes?.value.label, skeletonText],
-      ...(this.props.labelId ? { id: this.props.labelId } : {})
+      ...(labelId ? { id: labelId } : {})
     }
...
+    const descriptionId = this.props.descriptionId?.trim()
     const descriptionProps = {
       key: 'description',
       class: [this.classes?.value.description, skeletonTextVariant],
-      ...(this.props.descriptionId ? { id: this.props.descriptionId } : {})
+      ...(descriptionId ? { id: descriptionId } : {})
     }
...
-    const skeletonBackground = this.item.getSkeletonClass('classBackground')
     const imageNodes = this.item.callInstanceArray('image', item => item.render())
```
   - **Проверка:** Все 32 теста (`npx vitest run src/constructors/SelectionCard/__tests__/`) и `npx eslint packages/constructor/src/constructors/SelectionCard/` пройдены (`0` ошибок, `0` предупреждений).

## 3. Детальные замечания и баги (P0–P3)

- **`P3` — Дублирование BEM-классов `__image` и `__icon` на обёртке и дочернем компоненте (`SelectionCardDesign.tsx:249-269`)**
  - `ImageInclude.render()` и `IconInclude.renderIcon()` также добавляют классы `d1-selectionCard__image` и `d1-selectionCard__icon` на сами `<D1Image>` и `<D1Icon>`, тогда как `renderLeading()` оборачивает их в `<span>` с теми же классами (для передачи скелетона и `aria-hidden`). В текущих стилях (`flexCenter`, `flex-shrink: 0`, CSS-переменные `--d1-icon-width`/`--d1-image-font-size`) дефекта нет, но при будущем добавлении внешних отступов/рамок на `#image`/`#icon` правила применятся к обоим уровням.
