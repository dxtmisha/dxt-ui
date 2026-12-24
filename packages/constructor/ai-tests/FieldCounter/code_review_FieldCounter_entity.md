# Код-ревью: конструктор `FieldCounter`

## Итог
Оценка: **A (76 → 99/100)**.

| Категория | Оценка |
| --- | --- |
| Архитектура, зависимости, современность | 10/10 |
| Дизайн компонента, безопасность, SSR и память | 10/10 |
| Доступность и ARIA | 9/10 (скринридер не проверялся; дерево доступности Chrome проверено) |
| Ошибки и граничные случаи | 9/10 |
| Тесты, правила проекта | 10/10 |

Проверки: vitest по `packages/constructor/src` 7389/7389 (после этого менялся только `FieldMessage/style.scss`, повторены 68 тестов `FieldCounter` и `FieldMessage`), eslint и `vue-tsc -b` без ошибок, сборка `constructor` и `d1` прошла.

## Исправления
1. P1, объявление для скринридера: [отчёт файла](./code_review_FieldCounterDesign.md).
2. P1, положение счётчика в RTL, `FieldMessage/style.scss`:

```diff
+  justify-content: flex-end;
   &__fieldCounter {
     flex-shrink: 0;
-    margin-inline-start: auto;
-    text-align: end;
```
3. P3, множественное число: ключ `textCharacterWords` (`character|characters`), метод `TextInclude.getPlural()`, текст по умолчанию `Remaining [count]`. Плейсхолдер `[left]` работает как раньше.

## Замечания
- **P3**, `style.scss`: без `dir` шаблон на языке с письмом справа налево переставляется. Задуманное поведение.
- Вне компонента: в `@dxtmisha/styles` при `dir="rtl"` на `<html>` функции `dirLeftAuto()` и `dirRightAuto()` дают `auto` с обеих сторон (`--d-dir-auto: unset` у корневого элемента). Не исправлялось.
- Формы слова выбираются по текущей локали `Geo`. Если она не английская, а тексты не переведены, форма английского слова может не совпасть (например, `21 character` при `ru`).
