# Code Review: `TableFlexRecord.ts`

- **Файл:** [TableFlexRecord.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlexRecord/TableFlexRecord.ts)
- **Роль:** Оркестратор строки флекс-таблицы (`DesignLogicAbstract` через `TableRecordAbstract`)

## 1. Executive Summary & Quality Score

- **Оценка:** **A (`96 → 100 / 100`)**
- **Сводка:** Чистый, лаконичный оркестратор, корректно наследующий `TableRecordAbstract` и добавляющий ленивое отслеживание видимости строки (`TableFlexRecordLazy`), ARIA-роль `row` и переопределение тега на `div`. Исправлено одно `P2`-замечание по алфавитному порядку ключей в `constructorItems`. Проверено `TableFlexRecord.unit.test.ts` (`5/5`), `TableFlexRecord.test.ts` (`6/6`), `TableFlexRecord.ssr.test.ts` (`3/3`) и ESLint (`0` ошибок/предупреждений).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Наследует `TableRecordAbstract`; `TableFlexRecordConstructors` объявлен локально в оркестраторе; делегирует логику в `TableFlexRecordLazy`. |
| Dependencies & Usages | A (100) | Нет циклических зависимостей, чистые импорты типов (`import type`), `lazy` подключается через `canCreate` и `conditions`. |
| Modernity vs Legacy | A (100) | Vue 3 / TS 5, `ConstrItems`, `override`, `AriaStaticInclude`, `callInstance`. |
| Component / Class / Hook Design | A (100) | Нет прокси-геттеров и пустых заглушек; все геттеры и `isRender()` агрегируют реальное состояние; порядок ключей `constructorItems` приведён к алфавитному. |
| Security | A (100) | Нет DOM-инъекций, динамических `RegExp` и небезопасных слияний. |
| Accessibility & ARIA | A (100) | `get aria()` инкапсулирует `super.aria` + `role="row"`, согласовано с `TableFlex` (`role="table"` / `role="rowgroup"`). |
| SSR & Isomorphism | A (100) | Нет обращений к `window`/`document` и глобального состояния; проходит `TableFlexRecord.ssr.test.ts` (`3/3`). |
| Memory Safety | A (100) | Ленивая инстанциация `lazy`, `tableHeaderItem`, `tableItem` без лишних выделений и утечек. |
| Bugs & Edge Cases | A (100) | `isRender()` возвращает `true` при отключённом `lazy`, в `isHeader`, `isFoot` и при `stickyTop`; после инстанциации `callInstance` корректно обновляет состояние существующего экземпляра. |
| Unit Tests | A (100) | Покрыты наследование, `canCreate`, DI-переопределения, `isHeader`/`isFoot`/`stickyTop`, `lazy: true -> false`, `role="row"`, отсутствие `'data-key': undefined` через `toStrictEqual`. |
| Project Rules | A (100) | Ноль `any`, явные типы возврата, ноль сокращений, двуязычный TSDoc, алфавитный порядок зависимостей. |

## 2. Applied Immediate Fixes

### Fix 1 — Алфавитный порядок ключей в `constructorItems`
- **Файл:** `TableFlexRecord.ts:39-53`
- **Критичность:** `P2` (Project Rules / Ordering)
- **Причина:** Ключ `lazy` был объявлен после `...this.sharedItems` (`tableHeaderItem`, `tableItem`). По правилам архитектуры конструктора записи `constructorItems` должны идти в алфавитном порядке.
- **Diff:**
```diff
   protected override readonly constructorItems: ConstrItems<TableFlexRecordConstructors> = {
-    ...this.sharedItems,
     lazy: {
       item: TableFlexRecordLazy,
       canCreate: () => TableFlexRecordLazy.is(this.props),
       conditions: () => TableFlexRecordLazy.is(this.props),
       parameters: () => [
         this.props,
         this.element,
         this.naming,
         this.isMounted
       ]
-    }
+    },
+    ...this.sharedItems
   }
```
- **Результат проверки:** `TableFlexRecord.unit.test.ts` (`5/5`), `TableFlexRecord.test.ts` (`6/6`), `TableFlexRecord.ssr.test.ts` (`3/3`), ESLint — `0` ошибок/предупреждений ✅.

## 3. Detailed Findings & Bugs

1. ✅ **`P2` (`TableFlexRecord.ts:39-53`):** Неалфавитный порядок ключей в `constructorItems` (`tableHeaderItem`, `tableItem`, затем `lazy`). Исправлено переносом `lazy` перед `...this.sharedItems`.
2. **Примечание (`P3`, вне файла):** `TableRecordAbstract.get binds()` в `TableRecord.ts` уже использует `getObjectNoUndefined({ 'data-key': this.key })`; тест в `TableFlexRecord.unit.test.ts` усилен проверкой `toStrictEqual({ role: 'row' })` для контроля отсутствия ключа `data-key: undefined`.
