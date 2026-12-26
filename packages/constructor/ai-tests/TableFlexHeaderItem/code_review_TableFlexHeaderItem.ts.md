# Code Review: `TableFlexHeaderItem.ts`

- **Файл:** [TableFlexHeaderItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlexHeaderItem/TableFlexHeaderItem.ts)

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A (`86 → 100 / 100`)**.
- Наследник `TableHeaderItem`, переопределяющий `aria`, `binds`, `tag` и `isAriaSelected()` для флекс-ячейки заголовка (`<div>` с `role="columnheader"` / `role="rowheader"`).
- Исправлена потеря `data-sticky-top` в `get binds()` (паритет контракта с `TableItemAbstract` и `TableFlexItem`) и уточнён двуязычный TSDoc для `binds`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистое наследование от `TableHeaderItem` без дублирования `constructorItems`. |
| Dependencies & Usages | A (100) | Минимальные импорты (`@dxtmisha/functional`, `AriaStaticInclude`, `TableHeaderItem`, `AriaList`). |
| Modernity vs Legacy | A (100) | Чистый TypeScript 5, `override`-модификаторы, `getObjectNoUndefined`. |
| Component / Class / Hook Design | A (100) | Правильный порядок методов: публичные геттеры `aria`, `binds`, `tag`, затем `protected isAriaSelected()`. |
| Security | A (100) | Нет `innerHTML`, `v-html`, небезопасных URL и прототипного загрязнения. |
| Accessibility & ARIA | A (100) | `role="rowheader"` для `scope` `'row'`/`'rowgroup'`, иначе `'columnheader'`; `isAriaSelected()` возвращает `true` для обеих ролей; нативные `colspan`/`rowspan`/`scope` не протекают на `<div>`. |
| SSR & Isomorphism | A (100) | Нет обращений к DOM/браузерным глобалам; полностью изоморфный класс. |
| Memory Safety | A (100) | Нет таймеров, слушателей событий и подписок. |
| Bugs & Edge Cases | A (100) | После фикса сохраняет `data-sticky-top="active"`, числовой `0` для `data-colspan`/`data-rowspan`/`data-index`/`data-value`, безопасный fallback `tag || 'div'`. |
| Unit Tests | A (100) | `TableFlexHeaderItem.unit.test.ts` (8/8), `TableFlexHeaderItem.test.ts` (5/5) и `TableFlexHeaderItem.ssr.test.ts` (3/3) проходят без предупреждений; исправлен устаревший assert для `tooltipControlBind.dynamic`. |
| Project Rules | A (100) | Ноль `any`, явные типы возврата, ноль сокращений, двуязычный TSDoc `English / Russian`. |

## 2. Applied Immediate Fixes

1. **`TableFlexHeaderItem.ts:35-52` — `P1` (Bug / Contract Parity):**
   - **Причина:** `get binds()` полностью пересобирал объект привязок без `...super.binds`, чтобы убрать невалидные для `<div>` атрибуты `colspan`, `rowspan` и `scope`, но при этом потерял `'data-sticky-top': this.props.stickyTop ? 'active' : undefined`, который присутствует в `TableItemAbstract.binds` (`src/constructors/TableItem/TableItem.ts:112`) и `TableFlexItem.binds` (`src/constructors/TableFlexItem/TableFlexItem.ts:41`) и используется `TableStickyRows` (`[data-sticky-top]`). Также обновлён TSDoc метода `binds`.
   - **Diff:**
     ```diff
        /**
         * Computed HTML attributes and bindings for the main element.
     +   * Maps spans to `data-colspan` / `data-rowspan`, preserves `data-sticky-top`, and omits native `scope` for flex header cells.
         *
         * Вычисляемые HTML-атрибуты и привязки для главного элемента.
     +   * Переносит объединения в `data-colspan` / `data-rowspan`, сохраняет `data-sticky-top` и опускает нативный `scope` для флекс-заголовков.
         * @returns HTML attributes and bindings object / объект HTML-атрибутов и привязок
         */
        override get binds(): ConstrBind {
          return getObjectNoUndefined({
            'data-colspan': this.props.colspan,
            'data-rowspan': this.props.rowspan,
            'data-index': this.props.index,
            'data-value': this.props.value,
     +      'data-sticky-top': this.props.stickyTop ? 'active' : undefined,
            'key': this.props.keyItem,
            ...this.aria
          })
        }
     ```
   - **Проверка:** Vitest `4` файла / `21` тест пройдены, `0` предупреждений; ESLint `0` ошибок/предупреждений.

## 3. Detailed Findings & Bugs

1. ✅ **`P1` (`TableFlexHeaderItem.ts:44-52`) — Потеря `data-sticky-top` в `get binds()`:**
   - **Воспроизведение:** `props = { stickyTop: true }` → вызов `item.binds` → ранее атрибут `data-sticky-top` отсутствовал (при том, что `TableItemAbstract.binds` и `TableFlexItem.binds` возвращают `'data-sticky-top': 'active'`, а `TableStickyRows` ищет `[data-sticky-top]`).
   - **Статус:** Исправлено на месте; покрыто unit-, integration-, design- и SSR-тестами.
2. ✅ **`P2` (`TableFlexHeaderItem.ts:35-42`) — Неполный TSDoc для `get binds()`:**
   - Уточнено поведение маппинга `data-colspan`/`data-rowspan`, `data-sticky-top` и намеренного пропуска `scope`.
3. **`P3` (Deferred / inherited):**
   - `tooltipControlBind` и `TableHeaderItemSort.chipExtra()` наследуются от `TableHeaderItem`; локализация `ariaLabel` через `TextInclude` вынесена на уровень родителя/общих файлов (см. entity-отчёт).
