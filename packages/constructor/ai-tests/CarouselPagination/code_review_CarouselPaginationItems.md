# Код-ревью: `CarouselPaginationItems.ts`

Файл: [CarouselPaginationItems.ts](../../src/constructors/CarouselPagination/CarouselPaginationItems.ts)

## 1. Итог и оценка качества

**Оценка: A (99/100)**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Замечаний нет |
| Зависимости и использование | A | Замечаний нет |
| Современность (vs Legacy) | A | `computed` для списка, `applyTemplate` для дроби |
| Дизайн сущности | A | Замечаний нет |
| Безопасность | A | Замечаний нет |
| Доступность и ARIA | A- | См. P3 |
| SSR и изоморфизм | A | Замечаний нет |
| Безопасность памяти | A | Замечаний нет |
| Баги и граничные случаи | A | Без слайдов компонент скрыт; `hideIfOne` учтён |
| Unit-тесты | A | `vitest`: 10/10 файлов, 124/124 тестов PASS; `eslint`: 0 ошибок; `vue-tsc --noEmit -p packages/constructor/tsconfig.app.json`: 0 ошибок |
| Правила проекта | A | Замечаний нет |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

### 2.1 `P2` (исправлено по замечанию автора): пустая плашка без слайдов

`isHide()`. При `count` 0 и `hideIfOne=false` рендерился пустой блок, а у `fraction` текст «1 / 0». Теперь без слайдов компонент не рендерится ни в одном типе.

```diff
   isHide(): boolean {
-    return Boolean(this.props.hideIfOne && this.selected().total.value <= 1)
+    const total = this.selected().total.value
+
+    return total <= 0 || Boolean(this.props.hideIfOne && total <= 1)
   }
```

Тест в `CarouselPaginationDesign.test.ts`, ожидавший пустую полосу прогресса при `count` 0, изменён.

## 3. Подробные находки (`P0`–`P3`)

- **P3** (не менялось): в динамическом режиме нет `aria-setsize`/`aria-posinset`, скринридер считает позицию внутри окна. Номер слайда при этом есть в подписи кнопки.
