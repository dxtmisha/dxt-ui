# Code Review: `TabsSelected.ts`

## 1. Executive Summary & Quality Score

- **Файл:** `packages/constructor/src/constructors/Tabs/TabsSelected.ts`
- **Итоговый грейд:** **A**
- **Оценка:** `82 -> 98 / 100` (после автоисправлений P1 и P2)
- **Статус:** ✅ Готово (0 нерешённых дефектов P0–P2; зафиксированы P3-наблюдения по паритету с `TabsNavigation`)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Наследует `DesignLifecycleAbstract`, получает `model` как ленивый геттер `() => ModelInclude<...>`. |
| Dependencies & Usages | A | Переиспользует `getFirst`, `hasKey`, `isFilled`, `isNull`, `isObjectNotArray`, `isSelected`, `isString`. |
| Modernity vs Legacy | A | Наблюдатель строго внутри `onMounted` через `this.registerWatch(...)` после `this.stopWatch()`. |
| Component / Class / Hook Design | A | Свойство `readonly item` вынесено перед `constructor`; `TabsProps` заменён на `TabsPropsBasic`. |
| Security | A | Динамический доступ по `keyValue` защищён `FORBIDDEN_KEYS` и `hasKey(first, valueKey)`. |
| Accessibility & ARIA | N/A | Управляет состоянием выбора; ARIA формируется в `TabsNavigation`/`TabItem`/`TabsDesign`. |
| SSR & Isomorphism | A | Нет DOM-вызовов; `onMounted` не выполняется на сервере. |
| Memory Safety | A | `DesignLifecycleAbstract` автоматически очищает watcher при размонтировании (`stopAll()`). |
| Bugs & Edge Cases | A | Приоритет `tabsNavigationAttrs` согласован с `ComponentIncludeAbstract.toBinds()`; пустой `keyValue` и `list: undefined` обрабатываются корректно; `0`/`false`/`''` сохраняются. |
| Unit Tests | A | Покрыт `TabsSelected.test.ts` (11 тестов) + `testWarnings.ts`. |
| Project Rules | A | Ноль `any`, явные возвращаемые типы, `Readonly<TabsPropsBasic>`, `/* #__PURE__ */`, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

### 1. Исправление приоритета `tabsNavigationAttrs` над `tabs`, fallback для пустого `keyValue` и `list: undefined`
- **Локация:** `packages/constructor/src/constructors/Tabs/TabsSelected.ts:121-148`
- **Severity:** `P1` (неповеденческое исправление объективного рассинхрона между `TabsSelected` и `TabsNavigationInclude`)
- **Категория:** Bugs & Edge Cases
- **Обоснование:** В `ComponentIncludeAbstract.toBinds()` выполняется `mergeProps(getExtra(), getPropsAttrs(), ...)`, поэтому `tabsNavigationAttrs` всегда переопределяет `tabs`. Ранее `TabsSelected.getFirstValue()` брал `tabsConfig.list` и `tabsConfig.keyValue` первыми, что вызывало расхождение начально выбранной вкладки с реально отрендеренным списком. Также `keyValue: ''` не сбрасывался на `'value'`, а `tabs: { list: undefined }` не откатывался на `tabsNavigationAttrs.list` (хотя `getObjectNoUndefined` в `toBinds()` удаляет `list: undefined`).
- **Diff:**
```diff
-    const list = tabsConfig
-      ? tabsConfig.list
-      : (tabs ?? this.props.tabsNavigationAttrs?.list)
+    const list = navigationAttrs?.list
+      ?? (tabsConfig ? tabsConfig.list : tabs)
     const first = getFirst(list)
 
     if (isObjectNotArray(first)) {
-      const configKeyValue = tabsConfig && isString(tabsConfig.keyValue)
+      const navigationKeyValue = isString(navigationAttrs?.keyValue) && isFilled(navigationAttrs.keyValue)
+        ? navigationAttrs.keyValue
+        : undefined
+      const configKeyValue = tabsConfig && isString(tabsConfig.keyValue) && isFilled(tabsConfig.keyValue)
         ? tabsConfig.keyValue
         : undefined
-      const valueKey = configKeyValue
-        ?? this.props.tabsNavigationAttrs?.keyValue
+      const valueKey = navigationKeyValue
+        ?? configKeyValue
         ?? 'value'
```
- **Результат проверки:** Добавлен тест `should give tabsNavigationAttrs precedence over tabs config and fall back on empty keyValue or undefined list` в `TabsSelected.test.ts`. Все тесты и линтер зелёные.

### 2. Защита чтения `[valueKey]` от прототипных и унаследованных ключей
- **Локация:** `packages/constructor/src/constructors/Tabs/TabsSelected.ts:21-26, 142-147`
- **Severity:** `P2`
- **Категория:** Security & Edge Cases
- **Обоснование:** Выражение `(first as Record<string, unknown>)[valueKey]` при `keyValue` равном `'constructor'`, `'prototype'`, `'__proto__'` или `'toString'` возвращало свойство `Object.prototype` вместо `undefined`. Добавлена проверка `!FORBIDDEN_KEYS.has(valueKey) && hasKey(first, valueKey)`.
- **Diff:**
```diff
+const FORBIDDEN_KEYS: ReadonlySet<string> = /* #__PURE__ */ new Set([
+  '__proto__',
+  'constructor',
+  'prototype'
+])
...
-      return (first as Record<string, unknown>)[valueKey] as ListSelectedList | undefined
+      if (
+        !FORBIDDEN_KEYS.has(valueKey)
+        && hasKey(first, valueKey)
+      ) {
+        return (first as Record<string, unknown>)[valueKey] as ListSelectedList | undefined
+      }
```
- **Результат проверки:** Добавлен тест `should block prototype property lookup for forbidden or inherited keyValue entries` в `TabsSelected.test.ts`.

### 3. Порядок членов класса и переход на `Readonly<TabsPropsBasic>`
- **Локация:** `packages/constructor/src/constructors/Tabs/TabsSelected.ts:19, 36-47`
- **Severity:** `P2`
- **Категория:** Project Rules (Class Member Ordering & Typing)
- **Обоснование:** Поле `readonly item = ref<ListSelectedList>()` находилось после `constructor`, а тип параметра `props` ссылался на `TabsProps` вместо `TabsPropsBasic`.
- **Diff:**
```diff
 export class TabsSelected extends DesignLifecycleAbstract {
+  readonly item = ref<ListSelectedList>()
+
   constructor(
-    protected readonly props: Readonly<TabsProps>,
+    protected readonly props: Readonly<TabsPropsBasic>,
     protected readonly model: () => ModelInclude<ListSelectedList | undefined>
   ) {
     super()
     this.item.value = this.initSelected()
   }
-
-  readonly item = ref<ListSelectedList>()
```
- **Результат проверки:** `npx vitest run src/constructors/Tabs` и `npx eslint --fix` — 0 ошибок, 0 предупреждений.

## 3. Detailed Findings & Bugs

- **✅ P1 (`TabsSelected.ts:121-141`):** Рассинхрон приоритета `tabs` vs `tabsNavigationAttrs` с `ComponentIncludeAbstract.toBinds()`, обработка `list: undefined` и `keyValue: ''` — исправлено.
- **✅ P2 (`TabsSelected.ts:21-26, 142-147`):** Чтение прототипных/унаследованных свойств при динамическом `valueKey` — исправлено.
- **✅ P2 (`TabsSelected.ts:19, 36-47`):** Порядок поля `item` после `constructor` и использование `TabsProps` вместо `TabsPropsBasic` — исправлено.
- **ℹ️ P3 (`TabsSelected.ts:124-126`):** Если передать `props.tabs` как словарь вкладок, содержащий ключ с именем `'list'`, `hasKey(tabs, 'list')` трактует объект как конфигурацию `TabsNavigationProps`. Это полностью совпадает с поведением `getBind(tabs, extra, 'list')` в `TabsNavigationInclude.ts`.
- **ℹ️ P3 (`TabsSelected.ts:103-111`):** При асинхронной загрузке `props.tabs` после монтирования (когда `selected`/`modelSelected` изначально `undefined`) первая вкладка автоматически не выбирается — поведение совпадает с `TabsNavigationSelected.ts`.
