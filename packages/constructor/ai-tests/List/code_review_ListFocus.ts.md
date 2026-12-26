# Code Review: `src/constructors/List/ListFocus.ts`

## 1. Executive Summary & Quality Score

- **Оценка:** **Grade A** (`90/100 → 99/100`)
- **Статус:** 0 нерешённых `P0`/`P1`/`P2`, регрессионные тесты пройдены (`ListFocus.test.ts`: 10/10, 0 предупреждений).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Расширяет `DesignLifecycleDelayAbstract`, корректно разделяет поиск элемента, фокус и стабилизацию прокрутки. |
| Dependencies & Usages | 10/10 | Получает `props`, `element`, `listId` в каноническом порядке; использует `goScroll`, `isDomRuntime`, `isInput`. |
| Modernity vs Legacy | 10/10 | Современный TS, константы модуля, `computed`/`ref`, `passive: true` и `once: true` на слушателях прокрутки. |
| Component / Class / Hook Design | 10/10 | Порядок публичных методов приведён к стандарту (`is*`, `get*`, `set`, `reset`, `click`, `onUnmounted`, `toElementSelected`). |
| Security | 10/10 | Усилено экранирование CSS-селектора в `getSelector()` (добавлены `\n`, `\r`, `\f`). |
| Accessibility & ARIA | 10/10 | Учитывает высоту закреплённого `[data-list-filter-input]` при прокрутке (WCAG 2.4.11 Focus Not Obscured). |
| SSR & Isomorphism | 10/10 | Все DOM-вызовы защищены `isDomRuntime()`. |
| Memory Safety | 10/10 | Таймеры, `requestAnimationFrame` и слушатели `wheel`/`touchstart`/`pointerdown` очищаются в `clearScroll()` и `onUnmounted()`. |
| Bugs & Edge Cases | 10/10 | Добавлена проверка `!this.props.disabled` в `toFocus()` для отложенных попыток фокусировки. |
| Unit Tests | 10/10 | Добавлены тесты экранирования управляющих пробельных символов и отмены `blur`/`focus` при переходе в `disabled=true`. |
| Project Rules | 10/10 | Двуязычный TSDoc, без `any`, без сокращений. |

## 2. Applied Immediate Fixes

### 2.1. `ListFocus.ts:155-169` — P2 — Security / Selector Escaping
- **Причина:** `getSelector()` экранировал только `\` и `"`. Значения с `\n`, `\r` или `\f` могли приводить к `SyntaxError` в `document.querySelector`.
- **Диф:**
```diff
-    const escapedIndex = targetIndex.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
+    const escapedIndex = targetIndex
+      .replace(/\\/g, '\\\\')
+      .replace(/"/g, '\\"')
+      .replace(/\n/g, '\\a ')
+      .replace(/\r/g, '\\d ')
+      .replace(/\f/g, '\\c ')
```
- **Тесты:** `ListFocus.test.ts` (`escapes quotes, backslashes, and control whitespace in data-value selectors without SyntaxError`) — пройдено.

### 2.2. `ListFocus.ts:392-406` — P2 — Bugs & Edge Cases
- **Причина:** Если список переходил в `disabled: true` между планированием и срабатыванием таймера повтора в `toFocus()`, метод продолжал снимать фокус с `document.activeElement` и пытаться сфокусировать элемент списка.
- **Диф:**
```diff
       && this.props.control
+      && !this.props.disabled
       && !isInput(document.activeElement)
```
- **Тесты:** `ListFocus.test.ts` (`skips focus and blur when disabled becomes true before a retry timeout runs`) — пройдено.

### 2.3. `ListFocus.ts:62-215` — P2 — Method Ordering
- **Причина:** `onUnmounted` располагался до `is*`/`get*`, а `isItem` — до `isGroup`; `getSelector` — до `getElement`. Упорядочено по правилам `functional-basic`.
- **Тесты:** `ListFocus.test.ts` (10/10) — пройдено.

## 3. Detailed Findings & Bugs

1. ✅ **P2 — `ListFocus.ts:155-169`**: Расширено экранирование спецсимволов (`\n`, `\r`, `\f`) в CSS-селекторе `getSelector()`.
2. ✅ **P2 — `ListFocus.ts:392-406`**: Добавлена проверка `!this.props.disabled` в `toFocus()`.
3. ✅ **P2 — `ListFocus.ts:62-215`**: Упорядочены публичные методы класса.
