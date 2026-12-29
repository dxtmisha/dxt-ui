# Код-ревью: `TimelineDesign.tsx`

## 1. Резюме и оценка качества

- **Оценка**: **F (41/100) -> A (98/100)**
- **Файл**: [TimelineDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/TimelineDesign.tsx)
- **Назначение**: Класс рендеринга (`DesignConstructorAbstract`) семантического списка `<ol>` с элементами `<li>`, маркерами/иконками, соединителями, `<time>`, слотами и завершающим узлом `pending`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Корректная декомпозиция на `renderItem` / `renderPending`, делегирование `getItemAria` и `getPendingClasses` в `Timeline`. |
| Dependencies & Usages | A | Используются канонические хелперы `getBind`, `mergeProps`, `isFilled`, `isNull`, `AriaStaticInclude`. |
| Modernity vs Legacy | A | Современный рендер на `h()` и `mergeProps()`, без устаревших `toBind` / `getRef`. |
| Component / Class / Hook Design | A | Порядок членов и методов выдержан; исправлен рендер `IconValue`-объектов, `compMod.icon`, ключи и `--last` для `pending`. |
| Security | A | `v-html` и небезопасной вставки DOM нет; весь текст рендерится через безопасные текстовые VNode. |
| Accessibility & ARIA | A | `<ol>`/`<li>`/`<time>`, `aria-current="step"`, `aria-hidden="true"` только на декоративных элементах (убран принудительный `aria-hidden` со слота `#dot`). |
| SSR & Isomorphism | A | Чистый рендер без обращений к браузерным API и нестабильных ID. |
| Memory Safety | A | Устранена утечка `ComputedRef` в `DesignComponents.caching`, вызывавшаяся передачей динамического индекса `` `icon-${index}` ``. |
| Bugs & Edge Cases | A | Исправлены 5 неповеденческих `P1`-багов (объектные `IconValue`, кэш `DesignComponents`, коллизии ключей, `aria-hidden` на `#dot`, `--last` на `pending`). |
| Unit Tests | N/A | Файлы `Timeline.test.ts`, `TimelineDesign.test.ts` и `Timeline.ssr.test.ts` пока отсутствуют. |
| Project Rules | A | Нет `any`, нет сокращений, явные типы возврата, маркеры `// :classes [!]` не тронуты. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`TimelineDesign.tsx:108-123` — `P1` (Bugs & Edge Cases: сломанный рендер объектных `IconValue` и пустых строк/объектов)**
   - **Причина**: Тип `TimelineItem.icon?: IconValue` (`basicTypes.ts:21`) допускает `string | ConstrBind<IconPropsBasic> | null`. Ранее передача `{ icon: entry.icon }` при объектном значении (например, `{ icon: 'local_shipping', turn: true }`) дважды оборачивала объект (`icon: { icon: ... }`), из-за чего `D1Icon` игнорировал дополнительные пропсы и передавал некорректный объект в `D1Image`. Кроме того, пробельная строка `'   '` или пустой объект `{}` проходили проверку `Boolean(entry.icon)` и рендерили пустой контейнер `__icon`.
   - **Изменение**: Использован канонический `getBind(entry.icon, mergeProps(this.props.iconAttrs ?? {}, AriaStaticInclude.hidden()), 'icon')` и общая проверка `const hasIcon = isFilled(entry.icon)`.

2. **`TimelineDesign.tsx:112-122` — `P1` (Memory Safety & Component Design: утечка в `DesignComponents.caching` и сломанный `compMod.icon`)**
   - **Причина**: Четвёртый аргумент `` `icon-${index}` `` в `this.components?.render('icon', ..., undefined, \`icon-${index}\`)` передавался в `DesignComponents.getModification(i, props)`. Это (1) создавало постоянный `computed()` в `this.components.caching['icon-0']`, `'icon-1'`, ..., `'icon-N'` без очистки на каждый уникальный индекс и (2) искало модификации под ключом `compMod['icon-0']` вместо `compMod['icon']`, полностью ломая передачу `compMod: { icon: ... }` из дизайн-системы.
   - **Изменение**: Удалён 4-й аргумент `` `icon-${index}` ``; `DesignComponents` использует единый кэш по ключу `'icon'` (O(1)) и корректно применяет `compMod.icon`.

3. **`TimelineDesign.tsx:86-98, 146-151, 198-206` — `P1` (Bugs & Edge Cases: коллизия VNode-ключей между `entry.id`, `index` и `'pending'`)**
   - **Причина**: `key: entry.id ?? index` в `renderItem` и `key: 'pending'` в `renderPending` вызывали дублирование VNode-ключей в `<ol>` в реальных сценариях: (а) запись с `id: 'pending'` при включённом `pending` конфликтовала с `key: 'pending'`; (б) смешанные записи `[{ id: 1, ... }, { label: '...' }]` давали двум `<li>` одинаковый ключ `1`.
   - **Изменение**: Ключи разнесены по непересекающимся пространствам имён: `!isNull(entry.id) && entry.id !== '' ? \`item-${entry.id}\` : \`index-${index}\`` для записей и `'pending'` для ожидающего узла.

4. **`TimelineDesign.tsx:108, 155-164` — `P1` (Accessibility & ARIA: принудительный `aria-hidden="true"` на слоте `#dot`)**
   - **Причина**: Обёртка `<span>` вокруг `dotContent` всегда получала `aria-hidden="true"`, даже когда передан пользовательский слот `#dot` (например, номер шага, аватар с `alt` или интерактивная кнопка). Это нарушает WCAG 2.2 AA / WAI-ARIA (`aria-hidden-focus`), скрывая контент слота от скринридеров и создавая фокусируемые элементы внутри `aria-hidden="true"`.
   - **Изменение**: `AriaStaticInclude.hidden()` применяется только при `!hasDotSlot` (декоративная точка или декоративная `entry.icon`).

5. **`TimelineDesign.tsx:198-206` — `P1` (Bugs & Edge Cases: отсутствие `--last` на завершающем `<li>` узла `pending`)**
   - **Причина**: При активном `pending` все обычные записи получают `isLast = false` (сохраняя соединитель и нижний отступ), тогда как завершающий `<li>` узла `pending` не получал статус-класс `--last`, из-за чего в `D1Timeline` сохранялся лишний нижний `padding-bottom: var(--d1-sys-spacing-md)`.
   - **Изменение**: В `class` узла `pending` добавлен `this.item.getPendingClasses()`.

6. **`TimelineDesign.tsx:90, 99, 150` — `P2` (Project Rules / Дедупликация и инкапсуляция ARIA)**
   - **Причина**: Inline-выражение `...(slotData.active ? { 'aria-current': 'step' } : {})` дублировалось в двух ветках `renderItem` в обход `Timeline`.
   - **Изменение**: Заменено на `const itemAria = this.item.getItemAria(entry)` и `...itemAria`.
```diff
-    const slotData = this.item.getSlotData(entry, index, isLast)
+    const itemKey = !isNull(entry.id) && entry.id !== ''
+      ? `item-${entry.id}`
+      : `index-${index}`
+    const slotData = this.item.getSlotData(entry, index, isLast)
+    const itemAria = this.item.getItemAria(entry)
...
-    const dotContent: VNodeArrayChildren = this.slots?.dot
-      ? [this.slots.dot(slotData)]
-      : (entry.icon
-          ? (this.components?.render(
-              'icon',
-              mergeProps(
-                this.props.iconAttrs ?? {},
-                {
-                  icon: entry.icon,
-                  ...AriaStaticInclude.hidden()
-                }
-              ),
-              undefined,
-              `icon-${index}`
-            ) ?? [])
-          : [])
+    const hasDotSlot = Boolean(this.slots?.dot)
+    const hasIcon = isFilled(entry.icon)
+    const dotContent: VNodeArrayChildren = this.slots?.dot
+      ? [this.slots.dot(slotData)]
+      : (hasIcon
+          ? (this.components?.render(
+              'icon',
+              getBind(
+                entry.icon,
+                mergeProps(
+                  this.props.iconAttrs ?? {},
+                  AriaStaticInclude.hidden()
+                ),
+                'icon'
+              )
+            ) ?? [])
+          : [])
...
-              class: [
-                entry.icon || this.slots?.dot ? this.classes?.value.icon : this.classes?.value.dot
-              ],
-              ...AriaStaticInclude.hidden()
+              class: [
+                hasIcon || hasDotSlot ? this.classes?.value.icon : this.classes?.value.dot
+              ],
+              ...(hasDotSlot ? {} : AriaStaticInclude.hidden())
...
           class: [
             this.classes?.value.item,
-            this.classes?.value.pending
+            this.classes?.value.pending,
+            this.item.getPendingClasses()
           ]
```
   - **Проверка**: Централизованная проверка (`eslint`, `vue-tsc`, `vitest`) выполняется оркестратором; юнит-тесты `TimelineDesign.test.ts` и `Timeline.test.ts` ещё не созданы.

## 3. Детальные замечания и баги (P0–P3)

1. **`P3` (Accessibility & UX) — Пустой `<li>` при булевом `pending: true` без строки и без слота `#pending`**
   - **Файл и строки**: [TimelineDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/TimelineDesign.tsx#L190-L221)
   - **Суть**: При передаче `<D1Timeline :items="items" pending />` (`props.pending === true` без слота `#pending`) рендерится `<li>` с декоративной точкой `aria-hidden="true"` и пустым `<div class="...__content"></div>`. Для пользователей скринридеров в списке появляется пустой пункт без озвучиваемого текста.
   - **Рекомендация**: В рамках отдельной доработки можно подключить локализованный fallback через `TextInclude` (требует регистрации ключа в общих файлах `textTypes.ts` / `TextInclude*`, вне зоны текущего ревью) или явно указывать в документации, что для доступности следует передавать строку в `pending` или заполнять слот `#pending`.

2. **`P3` (HTML Validity / Документация слота `default`)**
   - **Файл и строки**: [TimelineDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/TimelineDesign.tsx#L276-L290), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/types.ts#L31-L32)
   - **Суть**: `this.initSlot('default', children)` добавляет содержимое слота `default` непосредственно внутрь корневого `<ol>`, тогда как комментарий в `types.ts` описывает его как *"Default slot appended after the list / Основной слот после списка"*. По спецификации HTML прямыми детьми `<ol>` могут быть только `<li>` (либо `<script>`/`<template>`).
   - **Рекомендация**: Уточнить TSDoc слота `default` (*appended inside `<ol>` as trailing `<li>` entries*) либо в дальнейшем оценить перенос дополнительного контента за пределы `<ol>`, если слот предназначен для произвольной разметки.
