# Code Review: `TableColumns.ts`

- **Файл:** [TableColumns.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableColumns.ts)
- **Сущность:** `Table` (помощник колонок и ширин `<colgroup>`)

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A (`96 → 100 / 100`)**.
- **Сводка проверок:** Vitest (`TableColumns.test.ts`): **`9/9` тестов пройдено, `0` предупреждений/ошибок** ✅; ESLint: **`0` ошибок, `0` предупреждений** ✅.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Изолированный чистый класс с `static is(props)` и без лишних зависимостей. |
| Dependencies & Usages | A (100) | Переиспользует `getLast`, `isArray`, `isFilled`, `isObjectNotArray` из `@dxtmisha/functional`. |
| Modernity vs Legacy | A (100) | `Object.hasOwn`, `Number.isFinite`, `Readonly<TableProps>`. |
| Component / Class / Hook Design | A (100) | Строгий порядок: `static is` → `constructor` → `get cols` → `get list` → `getCol` → `getColStyle`. |
| Security | A (100) | Доступ к `columnsWidth` защищён `Object.hasOwn` от прототипных ключей (`toString`, `constructor`). |
| Accessibility & ARIA | N/A | Чистый хелпер вычисления ключей колонок и стилей `<col>`. |
| SSR & Isomorphism | A (100) | Без обращений к DOM/браузерным глобалям. |
| Memory Safety | A (100) | Без состояния, подписок, таймеров и кэшей. |
| Bugs & Edge Cases | A (100) | Исправлена обработка пробельных строк в `columnsWidth` (`'   '` → `undefined`, `' 30% '` → `'30%'`). |
| Unit Tests | A (100) | `TableColumns.test.ts` (`9/9`) покрывает `0`, `NaN`, `Infinity`, пустые и пробельные строки, прототипные ключи и многострочные заголовки. |
| Project Rules | A (100) | Ноль `any`, ноль сокращений, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

1. **`TableColumns.ts:114-121` — `P2` (Bugs & Edge Cases):** В `getColStyle(column)` добавлена нормализация `width.trim()` для строковых значений ширины, чтобы строки из одних пробелов (`'   '`) не порождали невалидный стиль `{ width: '   ' }`, а значения с внешними пробелами (`' 30% '`) возвращались очищенными.
   ```diff
   -      if (typeof width === 'string' && width !== '') {
   -        return {
   -          width
   -        }
   +      if (typeof width === 'string') {
   +        const trimmedWidth = width.trim()
   +
   +        if (trimmedWidth !== '') {
   +          return {
   +            width: trimmedWidth
   +          }
   +        }
          }
   ```
   - **Тест:** `TableColumns.test.ts` (`9/9` ✅).

## 3. Detailed Findings & Bugs

1. ✅ **`P2` (`TableColumns.ts:114-121`)** — Пробельные строки в `columnsWidth` отфильтрованы и нормализованы через `trim()`, покрыто тестом `padded`/`whitespace`.

---

## Регрессия 2026-12-26

- Добавлены `getColWidth`, `gridTemplateColumns` (нормализация одиночных `fr` в `minmax(0, <value>)`, fallback `minmax(0, 1fr)`, защита `REGEXP_UNSAFE_CSS`) и `static hasRowspan(section)`.
- **`P2` (строгий порядок методов):** `static is` размещён перед `static hasRowspan`.
- **Проверки:** ESLint `0`, Vitest `TableColumns.test.ts` **`14/14` ✅**. Оценка: **`A — 100 / 100`**.
