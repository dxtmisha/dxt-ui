# Code Review: `TableRecord.ts`

- **Файл:** [TableRecord.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableRecord/TableRecord.ts)
- **Классы:** `TableRecordAbstract`, `TableRecord`, тип `TableRecordConstructors`

## 1. Executive Summary & Quality Score

- **Оценка:** **A (`88 → 98 / 100`)**.
- Оркестратор строки таблицы реализован чисто: ленивое создание `tableHeaderItem` и `tableItem` через `canCreate` и `callInstance`, безопасная проверка собственных свойств через `Object.hasOwn`, строгий порядок членов и методов (`public → protected`), корректный тип `TableRecordConstructors` в самом файле оркестратора.
- Исправлены три точечных `P2`-дефекта: защита пользовательского атрибута `data-key` от перезаписи `undefined` при слиянии через `mergeProps`, сохранение явного `scope` на ячейке (например, `colgroup` / `rowgroup`) и добавление `@template` в TSDoc `TableRecordAbstract`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | `TableRecordAbstract` и `TableRecord` корректно разделены; `TableFlexRecord` наследует общую логику без дублирования. |
| Dependencies & Usages | A (98) | Только ленивые включения `TableHeaderItemInclude` и `TableItemInclude`, статический `AriaStaticInclude` и `getObjectNoUndefined`. |
| Modernity vs Legacy | A (100) | `DesignLogicAbstract`, `satisfies ConstrItems`, `Object.hasOwn`, строгие дженерики. |
| Component / Class / Hook Design | A (100) | Канонический порядок: свойства → геттеры → `is*` → прочие `public` → `protected` (`get*` → `is*` → прочие). |
| Security | A (100) | Доступ к полям `item` защищён `isObjectNotArray` и `Object.hasOwn`; нет `v-html`, `RegExp` или небезопасных операций. |
| Accessibility & ARIA | A (94) | Сохраняется явный `scope` ячейки (`colgroup`/`rowgroup`); `aria-selected`/`aria-disabled` инкапсулированы в `get aria()` (см. `P3` по строгой WAI-ARIA 1.2 модели для `<table>` vs `grid`). |
| SSR & Isomorphism | A (100) | Нет обращений к `window`/`document` и глобального состояния. |
| Memory Safety | A (100) | Нет слушателей, таймеров, наблюдателей или утечек. |
| Bugs & Edge Cases | A (100) | Исправлена перезапись `data-key` через `undefined` и перезапись явного `cell.scope`; корректно обрабатываются `0`, `'0'`, `NaN`, `Infinity`, `null`-прототипы и примитивы. |
| Unit Tests | A (100) | `TableRecord.unit.test.ts` (`10/10`) и `TableRecord.test.ts` (`7/7`) покрывают все ветви и регрессии. |
| Project Rules | A (98) | Ноль `any`, ноль сокращений, двуязычный TSDoc с `@template`, канонический алфавитный `TableRecordConstructors`. |

## 2. Applied Immediate Fixes

1. **`TableRecord.ts:6, 100-105` — `P2` (Correctness / `mergeProps`):** `get binds()` обёрнут в `getObjectNoUndefined({ 'data-key': this.key })`, чтобы отсутствие ключа строки не перезаписывало внешний `data-key` значением `undefined`.
   ```diff
   -      'data-key': this.key,
   +      ...getObjectNoUndefined({ 'data-key': this.key }),
   ```
   - **Тест:** `TableRecord.unit.test.ts` (`Object.hasOwn(record.binds, 'data-key') === false`), `TableRecord.test.ts` (сохранение внешнего `data-key="external-key"`). ✅

2. **`TableRecord.ts:177-185, 211-239` — `P2` (Accessibility / Correctness & Deduplication):** Выделен безопасный помощник `protected getCell(index: string): unknown` (устранено дублирование `isObjectNotArray` + `Object.hasOwn`), а в `renderColumn` добавлена проверка явного `cell.scope`, чтобы групповые заголовки (`scope: 'colgroup'`, `scope: 'rowgroup'`) не перезаписывались значением по умолчанию `'col'` / `'row'`.
   ```diff
   -      const scope = this.props.isHeader
   -        ? 'col'
   -        : (!this.props.isFoot ? 'row' : undefined)
   +      const cell = this.getCell(index)
   +      const hasExplicitScope = isObjectNotArray(cell)
   +        && Object.hasOwn(cell, 'scope')
   +        && cell.scope !== undefined
   +      const scope = hasExplicitScope
   +        ? undefined
   +        : this.props.isHeader
   +          ? 'col'
   +          : (!this.props.isFoot ? 'row' : undefined)
   ```
   - **Тест:** `TableRecord.unit.test.ts` (явный `colgroup`/`rowgroup` и `null`-прототип), `TableRecord.test.ts` (DOM-проверка `scope="colgroup"` и `colspan="2"`). ✅

3. **`TableRecord.ts:35-39` — `P2` (TSDoc):** Добавлены двуязычные теги `@template` для `E`, `COMP`, `SLOTS`, `P` и `CONSTRUCTORS` в `TableRecordAbstract`.
   - **Тест:** ESLint `0` ошибок/предупреждений. ✅

## 3. Detailed Findings & Bugs

1. ✅ **`P2` (`TableRecord.ts:102`)** — Перезапись внешнего `data-key` значением `undefined` в `get binds()` при использовании `mergeProps`. Исправлено через `getObjectNoUndefined`.
2. ✅ **`P2` (`TableRecord.ts:177-185`)** — Безусловная перезапись явного `cell.scope` значением по умолчанию `'col'` / `'row'` в `renderColumn()`. Исправлено сохранением явного `scope` и выделением `getCell()`.
3. ✅ **`P2` (`TableRecord.ts:35-39`)** — Отсутствовали `@template` в TSDoc абстрактного класса `TableRecordAbstract`. Добавлены.
4. **`P3` (Accessibility / Contract note):** В `get aria()` возвращаются `aria-selected` и `aria-disabled` на `<tr>` при `selected: true` / `disabled: true`. В строгой спецификации WAI-ARIA 1.2 `aria-selected` на `role="row"` формально относится к `grid`/`treegrid` (а не к обычному `<table>`), а `aria-disabled` не входит в список поддерживаемых состояний роли `row`. Поведение намеренно сохранено для обратной совместимости с `TableFlexRecord`, `D1TableRecord` и действующими тестами; при переходе к семантическому разделению `table`/`grid` можно вынести `aria-selected`/`aria-disabled` в `grid`-режим.
5. **`P3` (DRY / Cross-file):** `resolveKeyValue()` дублируется между `TableRecordAbstract` и `TableRecordInclude`. Намеренно не объединено через импорт из `TableRecord.ts`, чтобы `TableRecordInclude` не тянул в бандл `TableHeaderItemInclude`, `TableItemInclude` и `AriaStaticInclude`.
