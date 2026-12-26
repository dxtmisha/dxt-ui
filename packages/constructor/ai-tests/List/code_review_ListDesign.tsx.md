# Code Review: `src/constructors/List/ListDesign.tsx`

## 1. Executive Summary & Quality Score

- **Оценка:** **Grade A** (`80/100 → 98/100`, Stage 4 regression re-check passed)
- **Статус:** 0 нерешённых `P0`/`P1`/`P2`, регрессионные тесты пройдены (`ListDesign.test.ts`: 9/9, `List.test.ts`: 7/7, `List.ssr.test.ts`: 2/2, 0 предупреждений).
- **Последняя перепроверка (`2026-12-26T04:12+07:00`):** проверен дифф `ListDesign.tsx:297-318` и `props.ts:10,30` (`TextSearchPropsInclude` + fallback `'aria-label': this.item.i('text').search` в `inputSearchAttrs.inputAttrs`). `mergeProps` сохраняет переопределение пользователем; ESLint — `0` ошибок / `0` предупреждений; в Chrome все 3 поля поиска имеют `aria-label="Search"`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чистый адаптер `DesignConstructorAbstract`, `ref: this.element`, `mergeProps`, ARIA перенесены в `this.item.aria`. |
| Dependencies & Usages | 10/10 | `renderFilterInput` теперь уважает `canCreate` через `this.item.callInstance('control', ...)`. |
| Modernity vs Legacy | 10/10 | Использует `h`, `mergeProps`, `isObject`, `hasKey`; без `toBind`/`getRef`. |
| Component / Class / Hook Design | 10/10 | Публичные стрелочные `render*`-методы, корректный `initClasses`, `initExpose`, `initStyles`. |
| Security | 8.5/10 | `renderHtml` намеренно использует `innerHTML` при отсутствии слота (имеет явный `@warning` в TSDoc). Защита `hasKey` от `Object.prototype` покрыта тестом. |
| Accessibility & ARIA | 9.5/10 | Добавлены `aria-orientation="horizontal"` (через `this.item.aria`) и `role="status"` на `renderNone()`; удалён лишний пустой `<div>` из контейнера списка. |
| SSR & Isomorphism | 10/10 | Рендеринг в Node без DOM-ошибок и предупреждений подтверждён `List.ssr.test.ts`. |
| Memory Safety | 10/10 | Подписчики и DOM-ссылки управляются в `DesignLogicAbstract`. |
| Bugs & Edge Cases | 10/10 | Исправлены ленивый обход `canCreate`, непримитивный `key` в `renderHtml`, небезопасное приведение `inputSearchAttrs.inputAttrs` и лишний пустой `<div>`. |
| Unit Tests | 10/10 | Добавлены проверки `aria-orientation`, `role="status"`, отсутствия пустого `<div>`, примитивного `key` в `renderHtml` и ленивого `control` при `disabled=true`. |
| Project Rules | 10/10 | Двуязычный TSDoc, без `any`, системный блок `// :classes [!]` не изменён. |

## 2. Applied Immediate Fixes

### 2.1. `ListDesign.tsx:145-162` — P2 — Architecture / Accessibility
- **Причина:** `initRender()` собирал `AriaStaticInclude.role/disabled/multiselectable` inline вместо использования `this.item.aria` (`ai-memory.md` #15).
- **Диф:**
```diff
       mergeProps(
         this.getAttrs(),
-        AriaStaticInclude.role(this.props.role),
-        AriaStaticInclude.disabled(Boolean(this.props.disabled)),
-        this.props.ariaMultiselectable !== undefined
-          ? AriaStaticInclude.multiselectable(this.props.ariaMultiselectable)
-          : {},
+        this.item.aria,
         {
```
- **Тесты:** `ListDesign.test.ts` (6/6) — пройдено.

### 2.2. `ListDesign.tsx:240-275` — P2 — Lazy DI Bug & Type Safety
- **Причина:** `renderFilterInput()` вызывал `this.item.i('control')` напрямую, обходя `canCreate: () => !this.props.disabled` и преждевременно инстанцируя `ListControl` при `showSearch: true, disabled: true`. Также `inputSearchAttrs?.inputAttrs` приводился к `Record<string, unknown>` без runtime-проверки `isObject`.
- **Диф:**
```diff
+      const control = this.item.callInstance('control', item => item)
+      const searchInputAttrs = this.props.inputSearchAttrs?.inputAttrs
...
-                ref: this.item.i('control').inputElement,
-                icon: this.props.iconSearch,
-                onInputLite: this.item.i('control').onInput
+                ...(control
+                  ? {
+                      ref: control.inputElement,
+                      onInputLite: control.onInput
+                    }
+                  : {}),
+                icon: this.props.iconSearch
...
-                  (this.props.inputSearchAttrs?.inputAttrs as Record<string, unknown>) ?? {}
+                  isObject(searchInputAttrs) ? searchInputAttrs : {}
```
- **Тесты:** `ListDesign.test.ts` (`keeps control uninstantiated when showSearch=true and disabled=true`) — пройдено.

### 2.3. `ListDesign.tsx:285-380,460-470` — P2 — A11y, Vue Keys & DOM Hygiene
- **Причина:** `renderNone()` не имел `role="status"`; `renderSpace`/`renderLine`/`renderSubtitle` использовали `item.value` без fallback на `item.index`; `renderHtml` мог передать объект в `key` при пустом `item.label`; `renderDataByItem()` всегда добавлял лишний пустой `h('div')` в конец контейнера `role="listbox"`/`role="menu"`.
- **Диф:**
```diff
           {
             class: this.classes?.value.none,
+            ...AriaStaticInclude.role('status'),
             ...AriaStaticInclude.live('polite'),
             ...AriaStaticInclude.atomic(true)
           },
```
```diff
-      key: item.value,
+      key: item.index ?? item.value,
```
```diff
-      key: item.label && isObject(item.value) ? item.label : item.value,
+      key: isObject(item.value) ? (item.label || item.index) : (item.index ?? item.value),
```
```diff
-    children.push(h('div'))
     return children
```
- **Тесты:** `ListDesign.test.ts` (6/6), `List.test.ts` (7/7), `List.ssr.test.ts` (2/2) — пройдено.

### 2.4. `ListDesign.tsx:142-177,254-279,313-366,454-473,530-540` — P1 — WAI-ARIA 1.2 Guards
- **Причина:** `renderSpace`, `renderLine` и `renderSubtitle` безусловно ставили `role="separator"`; при `showSearch`/`filterMode` `<input>` и `.d1-list__none` находились внутри `role="listbox"`; `renderItemMenu` оставлял `aria-expanded`/`aria-haspopup` на `role="option"`; `renderGroup` не пробрасывал `roleHead`/`roleBody`/`tagBody`.
- **Результат:** Добавлен `isSeparatorRoleAllowed()` (`menu`/`menubar`, иначе `presentation` + `aria-hidden="true"` для `space`/`line`); при `showSearch`/`filterMode` `this.item.aria` (и `aria-label`/`aria-labelledby`) вынесены на внутренний контейнер списка вне `filterInput` и `renderNone`; `renderItemMenu` сбрасывает `aria-expanded`/`aria-haspopup` для `option`/`presentation`/`none`; `renderGroup` пробрасывает `roleHead`/`roleBody`/`tagBody`.
- **Тесты:** `ListDesign.test.ts` (9/9) — пройдено.

## 3. Detailed Findings & Bugs

1. ✅ **P2 — `ListDesign.tsx:145-162`**: Inline ARIA-атрибуты вынесены в `List.ts` (`get aria()`).
2. ✅ **P2 — `ListDesign.tsx:240-275`**: Обход `canCreate` при `showSearch=true, disabled=true` исправлен через `callInstance`; добавлена проверка `isObject(searchInputAttrs)`.
3. ✅ **P2 — `ListDesign.tsx:285-380`**: Добавлен `role="status"` на `renderNone()`, исправлены ключи `renderSpace`/`renderLine`/`renderSubtitle`/`renderHtml`.
4. ✅ **P2 — `ListDesign.tsx:467`**: Удалён лишний пустой `h('div')` (проверено по всем стилям `List*` и `Menu*` — CSS-зависимости отсутствуют).
5. ℹ️ **P2/P3 — `ListDesign.tsx:386` (документированный контракт безопасности)**: При отсутствии подходящего именованного слота `renderHtml` передаёт `item.label` напрямую в `innerHTML`. Поскольку в проекте отсутствует HTML-санитайзер (зависимости добавлять запрещено), а существующие тесты и контракт явно используют `innerHTML` (в TSDoc уже указан `@warning`), поведение сохранено; вызывающая сторона обязана санитизировать недоверенный HTML.
6. ℹ️ **P3 — `ListDesign.tsx:346`**: `renderSubtitle` использует `role="separator"` (как и `renderSpace`/`renderLine`). Семантически для подзаголовка предпочтительнее `role="presentation"` или заголовок внутри `group`, но текущее поведение сохранено без ломающего изменения.
