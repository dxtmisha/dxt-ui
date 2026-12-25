# Code review: TableItem.ts

## 1. Executive Summary & Quality Score

**Регрессия: A, 90 → 100.** [TableItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableItem/TableItem.ts): ленивая координация `label`, `description`, `skeleton`. Открытых замечаний нет.

| Категория | Оценка |
|---|---|
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Applied Immediate Fixes

### P2. `aria-selected` на обычной ячейке

axe давал `aria-allowed-attr` (critical): роли `cell` атрибут не разрешён. Теперь `aria-selected` выводится только у ячеек-заголовков: `TableItem` проверяет тег `th` через `isAriaSelected()`, `TableFlexHeaderItem` (роли `columnheader` / `rowheader`) переопределяет метод. `td` и `TableFlexItem` (`role="cell"`) атрибут больше не получают; выбор строки по-прежнему сообщает `TableRecord`.

### `value` и `keyItem`

`value` выводится как `data-value` (как в `BreadcrumbItem` и `CarouselItem`), `keyItem` задаёт `key` элемента ячейки. То же в `binds` у `TableFlexItem` и `TableFlexHeaderItem`.

### P1. Пустые `value` / `index` затирали атрибуты (регрессионное ревью, `binds`)

`binds` возвращал `'data-value': undefined` и `'data-index': undefined`, а `mergeProps` записывает такие значения поверх переданных атрибутов: `<D1TableItem data-value="manual">` терял атрибут (подтверждено рендером в jsdom). Для `data-value` это регрессия предыдущей правки. Исправлено в `TableItem`, `TableFlexItem`, `TableFlexHeaderItem`:

```diff
-    return {
+    return getObjectNoUndefined({
       ...
-    }
+    })
```

Результат: vitest таблиц 225/225.

## 3. Detailed Findings

Открытых замечаний нет. Ограничение: внутри `role="grid"` обычная `td` сама `aria-selected` не выведет, его нужно передать атрибутом (теперь он не затирается).
