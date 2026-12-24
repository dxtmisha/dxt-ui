# Код-ревью: `FieldCounterDesign.tsx`

## Итог
Оценка: **A (79 → 100/100)**.

## Исправления
- `renderAria`, P1, доступность, исправлено по запросу разработчика: живая область остаётся в DOM, пока задан `maxlength`, и меняется только её текст.

```diff
-if (ariaText) {
-  return [h('div', liveProps, [h('span', { role: 'img', 'aria-label': ariaText })])]
-}
+if (this.item.isMax()) {
+  return [h('div', liveProps, this.item.ariaText)]
+}
```
Тесты: пройдены. Настоящим скринридером не проверено.

## Замечания
Нет.
