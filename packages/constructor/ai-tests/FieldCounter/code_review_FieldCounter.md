# Код-ревью: `FieldCounter.ts`

## Итог
Оценка: **A (99 → 100/100)**.

## Исправления
- `ariaText`, P3, ошибки и граничные случаи: при остатке 1 выводилось `Remaining 1 characters`. Добавлен плейсхолдер `[count]`, форму слова выбирает `TextInclude.getPlural()` (внутри `GeoIntl.plural`).

```diff
-{ left: remaining }
+{ left: remaining, count: this.i('text').getPlural(remaining, 'textCharacterWords') ?? remaining }
```
Тесты: пройдены.

## Замечания
Нет.
