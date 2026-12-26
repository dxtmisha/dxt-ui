# Code Review: `TableFlexRecordLazy.ts`

- **Файл:** [TableFlexRecordLazy.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlexRecord/TableFlexRecordLazy.ts)
- **Роль:** Контроллер ленивой видимости строки флекс-таблицы (`DesignLifecycleAbstract` + `useLazyItemByMarginRef`)

## 1. Executive Summary & Quality Score

- **Оценка:** **A (`86 → 100 / 100`)**
- **Сводка:** Надёжный lifecycle-помощник с `IntersectionObserver` и корректным фолбэком при отсутствии observer и в SSR. В ходе аудита обнаружены и устранены `4` `P2`-проблемы: защита `isStickyTop()` от чтения прототипных свойств и не-массивов `columns` (с сохранением реактивности Vue 3 Proxy через `in` + `Object.hasOwn`), устранение повторного вызова `isLazy()` / `isStickyTop()` в геттере `classes`, защита `getMinHeight()` от переполнения `'Infinitypx'` и не-строковых runtime-значений. Все `28/28` тестов в `TableFlexRecordLazy.test.ts` и ESLint пройдены без предупреждений.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Наследует `DesignLifecycleAbstract`; конструктор свободен от побочных эффектов; `watch` зарегистрирован строго в `onMounted` через `this.registerWatch`. |
| Dependencies & Usages | A (100) | Переиспользует `useLazyItemByMarginRef`, `isArray`, `isNumber`, `isObjectNotArray`, `isString` из `@dxtmisha/functional`. |
| Modernity vs Legacy | A (100) | `shallowRef`, `WatchHandle`, `Object.hasOwn`, `Number.isFinite`. |
| Component / Class / Hook Design | A (100) | Строгий порядок членов и методов (`static` → поля → `constructor` → `visible` → `onMounted`/`onUnmounted` → getters → `is*` → `update` → `reset` → protected `get*`/`make`/`stop`). |
| Security | A (100) | `isStickyTop()` защищён `Object.hasOwn` от обращения к прототипу (`__proto__`, `Object.prototype`); `getMinHeight()` отбрасывает не-строковые/не-числовые runtime-объекты и `Infinity`. |
| Accessibility & ARIA | A (100) | Не скрывает `stickyTop`-строки; когда строка вне области видимости (`--lazy--hidden`), ячейки не рендерятся, поэтому в DOM нет скрытых фокусируемых элементов. |
| SSR & Isomorphism | A (100) | При `isMounted.value === false` возвращает `is() === true` (строки полностью рендерятся для SSR и гидратации); `onMounted` не выполняется на сервере. |
| Memory Safety | A (100) | `statusWatch` и `useLazyItemByMarginRef` корректно освобождаются в `stop()`, вызываемом из `reset()` / `onUnmounted()`. Повторный `onMounted()` безопасен (`stopWatch()`). |
| Bugs & Edge Cases | A (100) | Устранены: обход прототипа в `isStickyTop()`, потеря реактивности Vue 3 при голом `Object.hasOwn` без `in`, переполнение `'9'.repeat(400)` → `'Infinitypx'`, преобразование `{}`/`true` через `String(...)`. |
| Unit Tests | A (100) | `TableFlexRecordLazy.test.ts` (`28/28`): `is()`, `isStickyTop()` (в т.ч. prototype, `null`-proto, non-array `columns`), реактивная мутация `cell.stickyTop` и смена `columns`, повторный вызов `onMounted`, фолбэк без `IntersectionObserver`, `18` кейсов `defaultHeight`, spy на однократный вызов `isStickyTop` в `classes`. |
| Project Rules | A (100) | Ноль `any`, явные типы возврата, ноль сокращений, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

### Fix 1 — Защита `isStickyTop()` от чтения прототипных свойств, не-массивов `columns` и сохранение Vue 3 реактивности
- **Файл:** `TableFlexRecordLazy.ts:51-78`
- **Критичность:** `P2` (Security / Edge Case / Vue Reactivity)
- **Причина:** Ранее `record[column]` и `cell.stickyTop` читались без проверки `Object.hasOwn` и без `isArray(columns)`. При этом голый `Object.hasOwn` без оператора `in` не регистрируется `has`-ловушкой Vue 3 Proxy при добавлении нового свойства `cell.stickyTop = true` на существующей реактивной ячейке (подтверждено новым регрессионным тестом). Комбинация `in` + `Object.hasOwn` гарантирует и защиту от прототипов (включая `Object.create(null)`), и полное реактивное отслеживание `ADD`/`DELETE` в Vue 3.
- **Diff:**
```diff
-    const record = props?.item
-
-    if (!isObjectNotArray(record)) {
+    const record = props?.item
+    const columns = props?.columns
+
+    if (!isObjectNotArray(record) || !isArray(columns)) {
       return false
     }
 
-    return Boolean(props?.columns?.some((column) => {
+    return columns.some((column) => {
+      if (
+        !(column in record)
+        || !Object.hasOwn(record, column)
+      ) {
+        return false
+      }
+
       const cell = record[column]
 
-      return isObjectNotArray(cell) && Boolean(cell.stickyTop)
-    }))
+      return isObjectNotArray(cell)
+        && ('stickyTop' in cell)
+        && Object.hasOwn(cell, 'stickyTop')
+        && Boolean(cell.stickyTop)
+    })
```
- **Результат проверки:** `TableFlexRecordLazy.test.ts` (`28/28`) ✅.

### Fix 2 — Устранение повторного вызова `isLazy()` / `isStickyTop()` в `get classes()`
- **Файл:** `TableFlexRecordLazy.ts:132-151`
- **Критичность:** `P2` (Performance)
- **Причина:** Геттер `classes` вызывал `this.isLazy()`, а затем `this.is()`, который повторно вызывал `this.isLazy()` (и перебирал `props.columns` в `isStickyTop()`).
- **Diff:**
```diff
   get classes(): ConstrClassObject {
     const isLazy = this.isLazy()
-    const isVisible = this.is()
+
+    if (!isLazy) {
+      return {
+        [this.naming.getStatusClass('lazy')]: false,
+        [this.naming.getStatusClass('lazy', 'visible')]: false,
+        [this.naming.getStatusClass('lazy', 'hidden')]: false
+      }
+    }
+
+    const isVisible = !this.isMounted.value || this.visible.value
 
     return {
-      [this.naming.getStatusClass('lazy')]: isLazy,
-      [this.naming.getStatusClass('lazy', 'visible')]: isLazy && isVisible,
-      [this.naming.getStatusClass('lazy', 'hidden')]: isLazy && !isVisible
+      [this.naming.getStatusClass('lazy')]: true,
+      [this.naming.getStatusClass('lazy', 'visible')]: isVisible,
+      [this.naming.getStatusClass('lazy', 'hidden')]: !isVisible
     }
   }
```
- **Результат проверки:** `TableFlexRecordLazy.test.ts` (`should evaluate isStickyTop only once when reading classes`) ✅.

### Fix 3 — Проверка `isString` и `Number.isFinite` в `getMinHeight()`
- **Файл:** `TableFlexRecordLazy.ts:242-260`
- **Критичность:** `P2` (Bugs & Edge Cases)
- **Причина:** Строки из 400+ цифр проходят `NUMBER_REGEXP` в `isNumber()`, но `Number(normalizedHeight)` возвращает `Infinity`, что порождало невалидный CSS `Infinitypx`. Кроме того, `String(defaultHeight)` мог превратить ошибочные runtime-объекты/булевы значения (`{}`, `true`) в `'[object Object]'` или `'true'`.
- **Diff:**
```diff
-    const normalizedHeight = String(defaultHeight).trim()
+    if (!isString(defaultHeight)) {
+      return undefined
+    }
+
+    const normalizedHeight = defaultHeight.trim()
 
     if (!normalizedHeight) {
       return undefined
     }
 
     if (isNumber(normalizedHeight)) {
       const numericHeight = Number(normalizedHeight)
 
-      return numericHeight >= 0
+      return Number.isFinite(numericHeight) && numericHeight >= 0
         ? `${numericHeight}px`
         : undefined
     }
```
- **Результат проверки:** `TableFlexRecordLazy.test.ts` (`18` кейсов `defaultHeight`), `TableFlexRecord.ssr.test.ts` (`3/3`) ✅.

## 3. Detailed Findings & Bugs

1. ✅ **`P2` (`TableFlexRecordLazy.ts:51-78`):** `isStickyTop()` не проверял `isArray(columns)` и `Object.hasOwn`. Исправлено связкой `in` + `Object.hasOwn` (сохраняет Vue 3 реактивность при добавлении `stickyTop` в существующую ячейку).
2. ✅ **`P2` (`TableFlexRecordLazy.ts:132-151`):** Избыточный повторный вызов `isLazy()` / `isStickyTop()` при чтении `classes`. Устранён ранним возвратом и прямым вычислением `isVisible`.
3. ✅ **`P2` (`TableFlexRecordLazy.ts:242-260`):** Отсутствовала проверка `isString(defaultHeight)` и `Number.isFinite(numericHeight)` в `getMinHeight()`. Исправлено.
4. **`P3` (Наблюдение):** `// ai-none` в строке 1 сохранён как системный маркер проекта (по аналогии с `TableRecordInclude.ts`).
