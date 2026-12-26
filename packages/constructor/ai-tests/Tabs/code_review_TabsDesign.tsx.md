# Code Review: `TabsDesign.tsx`

## 1. Executive Summary & Quality Score

- **Файл:** `packages/constructor/src/constructors/Tabs/TabsDesign.tsx`
- **Итоговый грейд:** **A**
- **Оценка:** `90 -> 98 / 100` (после автоисправлений P2)
- **Статус:** ✅ Готово (0 нерешённых дефектов P0–P2; зафиксировано P3-наблюдение по фрагментному рендеру и `inheritAttrs: false`)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Тонкий адаптер на `DesignConstructorAbstract`, делегирующий логику в `Tabs` и рендер в `tabsNavigation` / `motionAxis`. |
| Dependencies & Usages | A | Чистые `import type` для типов; `hasKey` переиспользуется из `@dxtmisha/functional`. |
| Modernity vs Legacy | A | Использует `callInstance`, `AriaStaticInclude`, `/* #__PURE__ */`. |
| Component / Class / Hook Design | A | Публичный метод `renderSlides` вынесен перед `protected`-методами; `init*` отсортированы по алфавиту. |
| Security | A | Защита от загрязнения прототипа (`FORBIDDEN_KEYS`: `__proto__`, `constructor`, `prototype`) и от чтения унаследованных ключей через `hasKey`. |
| Accessibility & ARIA | A | Слоты оборачиваются в `role="tabpanel"` с реактивным `aria-labelledby`, связанным с собственными ID вкладок. |
| SSR & Isomorphism | A | Нет DOM-вызовов; `forOwn` и `hasKey` полностью изоморфны. |
| Memory Safety | A | Нет ручных слушателей, таймеров или утечек ссылок. |
| Bugs & Edge Cases | A | Слоты `toString`/`valueOf` больше не получают функцию прототипа в `aria-labelledby`; `constructor`/`prototype`/`__proto__` пропускаются. |
| Unit Tests | A | Покрыт `TabsDesign.test.ts` (6 тестов) + `testWarnings.ts`, включая проверку `FORBIDDEN_KEYS` и `toString`. |
| Project Rules | A | Ноль `any`, явные возвращаемые типы, `/* #__PURE__ */`, двуязычный TSDoc, соблюдён порядок членов класса. |

## 2. Applied Immediate Fixes

### 1. Защита `renderSlides` от загрязнения прототипа и унаследованных ключей `ids`
- **Локация:** `packages/constructor/src/constructors/Tabs/TabsDesign.tsx:24-28, 96-119`
- **Severity:** `P2`
- **Категория:** Security & Edge Cases
- **Обоснование:** Запись `slots['__proto__'] = fn` на обычном объекте `{}` изменяла прототип возвращаемого объекта `slots`, а обращение `item.ids?.[key]` для ключей вроде `toString` или `valueOf` возвращало функцию из `Object.prototype` в качестве `aria-labelledby`. Добавлен `FORBIDDEN_KEYS` с `/* #__PURE__ */` и проверка собственных свойств через `hasKey(ids, key)`.
- **Diff:**
```diff
+const FORBIDDEN_KEYS: ReadonlySet<string> = /* #__PURE__ */ new Set([
+  '__proto__',
+  'constructor',
+  'prototype'
+])
...
       forOwn(this.slots, (slot, key) => {
-        if (isFunction(slot)) {
+        if (
+          isFunction(slot)
+          && !FORBIDDEN_KEYS.has(key)
+        ) {
           slots[key] = () => {
-            const tabId = this.item.callInstance('tabsNavigation', item => item.ids?.[key])
+            const tabId = this.item.callInstance('tabsNavigation', (item) => {
+              const ids = item.ids
+
+              return ids && hasKey(ids, key)
+                ? ids[key]
+                : undefined
+            })
```
- **Результат проверки:** Добавлен регрессионный тест в `TabsDesign.test.ts` (`should guard renderSlides against forbidden prototype slot keys and inherited ids lookups`). `npx vitest run src/constructors/Tabs` и `npx eslint --fix` — 0 ошибок, 0 предупреждений.

### 2. Порядок членов класса и чистота `import type`
- **Локация:** `packages/constructor/src/constructors/Tabs/TabsDesign.tsx:14-21, 96-175`
- **Severity:** `P2`
- **Категория:** Project Rules (Class Member Ordering & Style)
- **Обоснование:** Публичный метод-свойство `renderSlides` располагался после `protected`-методов, а `protected`-методы `init*` не были отсортированы по алфавиту. `renderSlides` перенесён перед `protected`, `init*` отсортированы (`initClasses` -> `initExpose` -> `initRender` -> `initStyles`), импорты типов переведены на `import type`.
- **Diff:**
```diff
-import { type TabsPropsBasic } from './props'
-import { type TabsClasses, ... } from './types'
+import type { TabsPropsBasic } from './props'
+import type { TabsClasses, ... } from './types'
...
+  readonly renderSlides = ...
   protected initClasses(): Partial<CLASSES>
   protected initExpose(): EXPOSE
   protected initRender(): VNode[]
   protected initStyles(): ConstrStyles
```
- **Результат проверки:** `npx vitest run src/constructors/Tabs` и `npx eslint --fix` — 0 ошибок, 0 предупреждений.

## 3. Detailed Findings & Bugs

- **✅ P2 (`TabsDesign.tsx:24-28, 96-119`):** Небезопасная запись `__proto__` в объект `slots` и чтение унаследованных свойств из `item.ids?.[key]` — исправлено.
- **✅ P2 (`TabsDesign.tsx:96-175`):** Нарушение порядка видимости и сортировки методов (`renderSlides` после `protected`, порядок `init*`) — исправлено.
- **✅ P3 (`TabsDesign.tsx:14-21`):** Смешанный синтаксис `import { type ... }` вместо `import type { ... }` — исправлено.
- **ℹ️ P3 (`TabsDesign.tsx:160-165`):** `initRender()` возвращает фрагмент `VNode[]` из двух сиблингов (`tabsNavigation` и `motionAxis`) без корневой обёртки и без `ref: this.element`. Поэтому `this.getAttrs()` не пробрасывается (а `D1Tabs.vue` имеет `inheritAttrs: false`), а `elementHtml` в `expose` остаётся `undefined`. Обёртка в `<div>` не добавлялась, так как это изменило бы DOM-структуру и вёрстку `D1Tabs`.
