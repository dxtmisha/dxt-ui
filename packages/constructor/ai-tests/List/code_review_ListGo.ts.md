# Code Review: `src/constructors/List/ListGo.ts`

## 1. Executive Summary & Quality Score

- **Оценка:** **Grade A** (`89/100 → 99/100`)
- **Статус:** 0 нерешённых `P0`/`P1`/`P2`, регрессионные тесты пройдены (`ListGo.test.ts`: 5/5, 0 предупреждений).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Расширяет `DesignLifecycleAbstract`, лениво получает `data` и `focus` через фабрики. |
| Dependencies & Usages | 10/10 | Канонический порядок параметров (`props`, `element`, `data`, `focus`, `emits`). |
| Modernity vs Legacy | 10/10 | Чистый TypeScript, ленивый `ListSelectedRef` для массивов `selected`. |
| Component / Class / Hook Design | 10/10 | `onUnmounted` перенесён в конец публичной секции. |
| Security | 10/10 | Рисков безопасности нет. |
| Accessibility & ARIA | 10/10 | Корректная навигация `first`/`last`/`previous`/`next`, открытие/закрытие групп и подменю. |
| SSR & Isomorphism | 10/10 | Нет прямых обращений к `window`/`document`; `startAnimationFrame` SSR-безопасен. |
| Memory Safety | 10/10 | Кадр анимации отменяется в `stop()` и `onUnmounted()`. |
| Bugs & Edge Cases | 10/10 | Исправлен сброс `this.index = -1` в `stop()` и точные проверки `dataset.value !== undefined`. |
| Unit Tests | 10/10 | Добавлены тесты сброса `index` в `stop()` и пропуска `[data-highlight]` без `data-value`. |
| Project Rules | 10/10 | Двуязычный TSDoc, без `any`, без сокращений. |

## 2. Applied Immediate Fixes

### 2.1. `ListGo.ts:232-278` — P2 — Bugs & Edge Cases
- **Причина:** `stop()` сбрасывал `focus`, но оставлял старый `this.index`; `close()` использовал truthy-проверку `item.dataset.value` (отбрасывающую `""`); `toHighlight()` передавал `''` при отсутствии `data-value`, что могло случайно совпасть с элементом с пустым индексом.
- **Диф:**
```diff
-      const focus = item.dataset.value
+      const focus = item.dataset.value !== undefined
         ? this.data().getItemByIndex(item.dataset.value)
         : undefined
...
   stop(): void {
     this.stopAnimationFrame()
+    this.index = -1
     this.focus().reset()
   }
...
-    if (element) {
-      this.preparation(element.dataset.value ?? '')
+    if (element && element.dataset.value !== undefined) {
+      this.preparation(element.dataset.value)
```
- **Тесты:** `ListGo.test.ts` (`resets index on stop() and ignores [data-highlight] elements without data-value`) — пройдено.

### 2.2. `ListGo.ts:276-282` — P2 — Method Ordering
- **Причина:** `onUnmounted` стоял перед `set`/`reset`. Перенесён в конец публичных методов согласно правилам `functional-basic`.
- **Тесты:** `ListGo.test.ts` (5/5) — пройдено.

## 3. Detailed Findings & Bugs

1. ✅ **P2 — `ListGo.ts:250-256`**: `stop()` не сбрасывал `this.index = -1`. Исправлено.
2. ✅ **P2 — `ListGo.ts:236-240,268-276`**: Заменены truthy/fallback проверки `dataset.value` на `!== undefined`.
3. ✅ **P2 — `ListGo.ts:276-282`**: `onUnmounted` перенесён в конец публичных методов.
4. ℹ️ **P3 — `ListGo.ts:330-342`**: В `getMainItem()` при фокусе на открытом вложенном подменю возвращается `undefined`, и `close()` эмиттит событие `'close'` для закрытия родительского контейнера (ожидаемый контракт `Menu`).
