# Код-ревью: PaginationButton

## 1. Итог и оценка
**Оценка: A — 90 → 100/100**. Файл: [PaginationButton](../../src/constructors/Pagination/PaginationButton.ts).

| Категория | Оценка |
| --- | --- |
| Архитектура и модульность | A |
| Зависимости | A |
| Современность | A |
| Дизайн класса | A |
| Безопасность | A |
| Доступность | A |
| SSR | A |
| Память | A |
| Ошибки и граничные случаи | A |
| Unit-тесты | A |
| Правила проекта | A |

## 2. Применённые исправления
- `PaginationButton.ts`, геттеры `back`, `next`, `first`, `last`. P1 без изменения контракта, RTL: стрелки не зеркалились и смотрели внутрь.
```diff
+'iconDir': true,
 ...this.binds,
```
- Геттер `menu`. P2, доступность (WCAG 2.5.3): имя кнопки не содержало видимое значение.
```diff
-...AriaStaticInclude.label(this.text().rowsPerPage)
+...AriaStaticInclude.label(`${this.text().rowsPerPage}: ${rows}`)
```
Проверка: unit-тесты Pagination, демо в Chrome и Firefox.

- `binds`: убран `tabindex=-1`, кнопки доступны по Tab (P1, см. [ревью Pagination](./code_review_Pagination.md)).

## 3. Находки
Находок нет.
