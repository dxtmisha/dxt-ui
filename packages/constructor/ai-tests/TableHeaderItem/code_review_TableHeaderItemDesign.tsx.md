# Code Review: `TableHeaderItemDesign.tsx`

- **Файл:** [TableHeaderItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableHeaderItem/TableHeaderItemDesign.tsx)

## 1. Executive Summary & Quality Score

- **Оценка:** **A (`94 → 100 / 100`)**.
- **Сводка:** Класс `TableHeaderItemDesign` чисто связывает оркестратор `TableHeaderItem` с рендерингом Vue VNode через `mergeProps`, `ref: this.element` и ленивые вызовы `this.item.callInstance(...)`. Выявлены и исправлены `P2`-замечания по порядку protected-методов (`initClasses → initExpose → initRender → initStyles`) и отсутствующим `@template`-тегам в TSDoc класса.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Рендер-хелперы `renderBody` и `renderTooltipControl` публичные (`readonly` arrow properties), без лишних обёрток. |
| Dependencies & Usages | A (100) | Корректно использует `mergeProps`, `DesignConstructorAbstract`, `TableHeaderItem`, `TableHeaderItemSort`. |
| Modernity vs Legacy | A (100) | Нет устаревших `toBind`/`toBinds`/`getRef`. |
| Component / Class / Hook Design | A (100) | `ref: this.element` привязан; системный блок `// :classes [!]` не изменён. |
| Security | A (100) | Безопасное построение VNode через `h(...)`. |
| Accessibility & ARIA | A (100) | Пробрасывает `this.item.binds` (с `aria-sort`/`scope`) и `this.item.tooltipControlBind` (с `dynamic: true` и `ariaLabel`). |
| SSR & Isomorphism | A (100) | Чистый рендеринг без обращений к DOM при SSR. |
| Memory Safety | A (100) | Нет подписок и таймеров. |
| Bugs & Edge Cases | A (100) | Пустой `__body` не создаётся при отсутствии детей; скрытие чипа при отключении `showSort` после создания работает через предикат `() => TableHeaderItemSort.is(this.props) && item.is`. |
| Unit Tests | A (100) | Покрыто в `TableHeaderItemDesign.test.ts`, `TableHeaderItem.test.ts`, `TableHeaderItem.ssr.test.ts`. |
| Project Rules | A (100) | Двуязычный TSDoc, порядок методов приведён к алфавитному `initClasses → initExpose → initRender → initStyles`. |

## 2. Applied Immediate Fixes

1. **`TableHeaderItemDesign.tsx:21-29` — `P2` (Project Rules / TSDoc)**
   - **Причина:** Отсутствовали `@template` описания для generic-параметров класса `COMP`, `EXPOSE`, `CLASSES`, `P`.
   - **Решение:** Добавлены двуязычные `@template` теги.
   ```diff
   + * @template COMP component map type / тип карты компонентов
   + * @template EXPOSE exposed API type / тип экспортируемого API
   + * @template CLASSES class names map type / тип карты имён классов
   + * @template P component props type / тип свойств компонента
   ```
   - **Проверка:** ESLint и Vitest пройдены (`0` ошибок).

2. **`TableHeaderItemDesign.tsx:135-207` — `P2` (Project Rules / Method Ordering)**
   - **Причина:** Методы `init*` шли в порядке `initExpose → initClasses → initStyles → initRender` вместо алфавитного `initClasses → initExpose → initRender → initStyles`.
   - **Решение:** Protected-методы отсортированы строго в алфавитном порядке; содержимое блока `// :classes [!]` сохранено без изменений.
   - **Проверка:** `TableHeaderItemDesign.test.ts` (`3/3`) и `TableHeaderItem.test.ts` (`5/5`) — пройдены.

## 3. Detailed Findings & Bugs

1. ✅ **`P2` (`TableHeaderItemDesign.tsx:21-29`) — Отсутствующие `@template` в TSDoc.** Исправлено.
2. ✅ **`P2` (`TableHeaderItemDesign.tsx:135-207`) — Нарушение алфавитного порядка `init*`-методов.** Исправлено.
3. **`P3` (Deferred / non-breaking note):** Generic-параметр элемента класса `TableHeaderItemDesign` использует `HTMLDivElement`, тогда как корневой тег по умолчанию — `th` (`HTMLTableCellElement`), а `TableHeaderItem` использует `HTMLElement`. Оставлено без изменений ради обратной совместимости с `TableItemExpose`/`TableFlexHeaderItemDesign`.
