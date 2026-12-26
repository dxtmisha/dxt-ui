# Code Review: `src/constructors/List/ListControl.ts`

## 1. Executive Summary & Quality Score

- **Оценка:** **Grade A** (`83/100 → 98/100`)
- **Статус:** 0 нерешённых `P0`/`P1`/`P2`, регрессионные тесты пройдены (`ListControl.test.ts`: 13/13, полный набор `List/__tests__`: 8 файлов, 60/60, 0 предупреждений).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Расширяет `DesignLifecycleAbstract`, использует `registerWatch`, `registerEventItem`, `startAnimationFrame`; статические `is()` и `getRootBinds()`. |
| Dependencies & Usages | 10/10 | Ленивые геттеры `data`, `go`, `search` передаются в каноническом порядке. |
| Modernity vs Legacy | 9.5/10 | Убрана аллокация массива управляющих клавиш на каждое событие в пользу `Set` с `/* #__PURE__ */`. |
| Component / Class / Hook Design | 10/10 | Методы упорядочены по видимости и префиксам (`onBlur`, `onFocus`, `onInput`, `onMounted`, `onUnmounted`; `isControlKey`, `isNotInput`). |
| Security | 10/10 | Безопасная работа с DOM и событиями; без опасных API. |
| Accessibility & ARIA | 9.5/10 | Добавлен `event.stopPropagation()` для `Escape` (не закрывает родительские оверлеи); IME-защита (`event.isComposing`) присутствует. |
| SSR & Isomorphism | 10/10 | Все обращения к `document` защищены `isDomRuntime()`. |
| Memory Safety | 10/10 | Слушатели `keydown`/`keypress`, `requestAnimationFrame` и наблюдатель `isActive` очищаются в `onUnmounted()`. |
| Bugs & Edge Cases | 9.5/10 | Исправлено всплытие `Escape` во вложенных оверлеях и добавлена защита `event.key?.length === 1`. |
| Unit Tests | 10/10 | Добавлена проверка `stopPropagation()` для `Escape` (пустой и непустой список) и синтетического `keypress` без `event.key`. |
| Project Rules | 10/10 | Двуязычный TSDoc, без `any`, без сокращений, `/* #__PURE__ */` на константе уровня модуля. |

## 2. Applied Immediate Fixes

### 2.1. `ListControl.ts:328-395` — P1 — Bugs & Edge Cases / Nested Overlay Escape
- **Причина:** При нажатии `Escape` в `ListControl` вызывался только `event.preventDefault()` без `event.stopPropagation()`, из-за чего событие всплывало и могло одновременно закрыть родительское окно/модальное окно (в отличие от `WindowEsc.ts`).
- **Диф:**
```diff
     if (!this.data().getLength()) {
       if (
         key === 'Escape'
         || key === 'Esc'
         || key === 27
       ) {
         event.preventDefault()
+        event.stopPropagation()
         this.go().close()
       }
       return
     }
...
         case 'Escape':
         case 'Esc':
         case 27:
           event.preventDefault()
+          event.stopPropagation()
           this.go().close()
           break
```
- **Тесты:** `ListControl.test.ts` (`stops Escape propagation in both empty and populated lists and ignores keypress without event.key`) — пройдено.

### 2.2. `ListControl.ts:20-33,173-186,405` — P2 — Performance, Edge Case & Ordering
- **Причина:** `isControlKey()` создавал новый массив и вызывал `.indexOf()` на каждое нажатие клавиши; в ветке `default` обращение `event.key.length` могло выбросить `TypeError` на синтетическом `keypress` без `key`. Методы в группах `public`/`protected` приведены к алфавитному порядку.
- **Диф:**
```diff
+const LIST_CONTROL_KEYS = /* #__PURE__ */ new Set<string | number>([
+  'ArrowUp', 38, 'ArrowDown', 40, 'Enter', 13, 'Backspace', 8, 'Escape', 'Esc', 27
+])
...
   protected isControlKey(event: KeyboardEvent): boolean {
     const key = getKey(event)
-    return key !== undefined && [...].indexOf(key) !== -1
+    return key !== undefined && LIST_CONTROL_KEYS.has(key)
   }
...
-            && event.key.length === 1
+            && event.key?.length === 1
```
- **Тесты:** `ListControl.test.ts` (13/13) — пройдено.

## 3. Detailed Findings & Bugs

1. ✅ **P1 — `ListControl.ts:328-395`**: Отсутствовал `event.stopPropagation()` на `Escape` в пустом и непустом списке. Исправлено.
2. ✅ **P2 — `ListControl.ts:20-33,173-186`**: Повторная аллокация массива управляющих клавиш заменена на `/* #__PURE__ */ new Set(...)`.
3. ✅ **P2 — `ListControl.ts:405`**: Добавлена защита `event.key?.length === 1` от `TypeError` на событиях без `key`.
4. ✅ **P2 — `ListControl.ts:110-195`**: Упорядочены методы в группах `public` и `protected`.
5. ℹ️ **P3 — `ListControl.ts:355-390`**: Для горизонтальных списков (`axis="x"`) навигация продолжает использовать `ArrowDown`/`ArrowUp`, а `ArrowRight`/`ArrowLeft` привязаны к `open()`/`close()`. Изменение поведения не вносилось во избежание регрессии; при необходимости можно рассмотреть поддержку `axis="x"` и RTL отдельной задачей.
