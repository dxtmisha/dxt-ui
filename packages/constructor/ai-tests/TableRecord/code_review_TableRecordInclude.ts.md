# Code Review: `TableRecordInclude.ts`

- **Файл:** [TableRecordInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableRecord/TableRecordInclude.ts)
- **Класс:** `TableRecordInclude`

## 1. Executive Summary & Quality Score

- **Оценка:** **A (`90 → 99 / 100`)**.
- Реализация `ComponentIncludeAbstract` хорошо изолирована, корректно сохраняет `ComponentIncludeProps` и `ComponentIncludeExtra`, лениво инициализирует `ListSelectedRef`, защищает обращения к `item` и `tableRowAttrs` через `isObjectNotArray` и `Object.hasOwn`, и использует `mergeProps` для композиции обработчиков событий.
- Исправлен `P2`-дефект с общим `ref: this.element` на каждой строке таблицы (`hasInitElement = false`), а также удалено избыточное приведение типа `item as Record<string, unknown>` в `getKey()`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Корректный адаптер `ComponentIncludeAbstract`, не импортирует тяжёлый оркестратор `TableRecord`. |
| Dependencies & Usages | A (98) | Использует `ListSelectedRef`, `executeFunctionRef`, `getObjectNoUndefined`, `mergeProps`. |
| Modernity vs Legacy | A (100) | Vue 3 `mergeProps`, `Object.hasOwn`, строгие контракты включения. |
| Component / Class / Hook Design | A (100) | Сохранены родительские типы параметров `ComponentIncludeAbstract`; порядок членов и методов канонический. |
| Security | A (100) | Защита от prototype pollution в `getKey()`, `tableRowAttrs` и `item.disabled`. |
| Accessibility & ARIA | N/A | Делегирует рендеринг и ARIA в `TableRecord` / `TableFlexRecord`. |
| SSR & Isomorphism | A (100) | Нет браузерных API; проверено в `TableRecord.ssr.test.ts`. |
| Memory Safety | A (100) | Устранён общий `ref` на множестве строк (`hasInitElement = false`); `ListSelectedRef` ленивый. |
| Bugs & Edge Cases | A (98) | Проверены `0`, `'0'`, `NaN`, `Infinity`, `null`, примитивы, `null`-прототип и композиция `onClick`/`onSort`. |
| Unit Tests | A (100) | `TableRecordInclude.test.ts` (`10/10`) покрывает ключи, `selected`, `stickyTop`, `mergeProps` и отсутствие `ref`. |
| Project Rules | A (100) | Ноль `any`, ноль сокращений, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

1. **`TableRecordInclude.ts:44-45` — `P2` (Performance / Ref Churn):** Добавлено `protected override readonly hasInitElement: boolean = false`, так как один экземпляр `TableRecordInclude` рендерит множество строк таблицы, а `getElement()` / `expose` для `tableRecord` нигде не используются. Это устраняет ненужное перезаписывание общего `shallowRef` (`this.element`) при каждом рендере и размонтировании строки.
   ```diff
   +  /** Determines whether to initialize the element reference during binding / Определяет, нужно ли инициализировать ссылку на элемент при привязке */
   +  protected override readonly hasInitElement: boolean = false
   +
      /** Component sub-name / Дополнительное имя компонента */
      protected readonly name: string = 'tableRecord'
   ```
   - **Тест:** `TableRecordInclude.test.ts` (`firstVNode?.ref === null && secondVNode?.ref === null`). ✅

2. **`TableRecordInclude.ts:95-115` — `P2` (Strict Typing / Cleanup):** Удалено избыточное приведение типа `const record = item as Record<string, unknown>` после сужения `isObjectNotArray(item)`.
   - **Тест:** `TableRecordInclude.test.ts` (`10/10`, включая `Object.create(null)`), ESLint `0` ошибок. ✅

## 3. Detailed Findings & Bugs

1. ✅ **`P2` (`TableRecordInclude.ts:44-45`)** — `ComponentIncludeAbstract` по умолчанию ставит `hasInitElement = true`, из-за чего общий `ref: this.element` прикреплялся к каждой строке таблицы. Переопределено на `false`.
2. ✅ **`P2` (`TableRecordInclude.ts:95`)** — Избыточный type cast `item as Record<string, unknown>` после `isObjectNotArray(item)`. Удалён.
3. **`P3` (Cross-package / Fallthrough attrs):** `renderRecord()` прокидывает `lazy` и `defaultHeight` в `tableRecord` для поддержки `TableFlexRecord`. Поскольку `Table/props.ts` задаёт `lazy: true` по умолчанию, а `TableRecordPropsBasic` не объявляет `lazy` / `defaultHeight`, обычный `<Table>` (`<D1Table>`) получает fallthrough-атрибуты `lazy="true"` / `defaultheight` на DOM-элементе `<tr>`. Исправление относится к общим файлам `Table` / `TableFlex` и вынесено в `shared_fixes_needed`.
4. **`P3` (Performance minor):** `isArray(props.stickyTop) ? props.stickyTop.includes(index) : undefined` имеет сложность `O(N * M)`. На практике `M` (число липких строк) мало, поэтому кэширующий `Set` избыточен; при росте числа `stickyTop`-строк можно добавить ленивый `computed(() => new Set(...))`.
