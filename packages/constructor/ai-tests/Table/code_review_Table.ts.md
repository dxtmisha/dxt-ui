# Code Review: `Table.ts`

- **Файл:** [Table.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/Table.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-27, повторное ревью (ревизия `a449c7d51` + незакоммиченные изменения)
- **Статус:** **PASS**
- **Повторное ревью:** файл перечитан целиком; новых замечаний нет.

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A — `98 → 100 / 100`**
- Проверены все записи `constructorItems`, условия `canCreate`/`conditions`, переход через порог виртуализации `10 → 100` строк в браузере и полиморфные `tag*`-геттеры.
- Проверки повторного прогона: Vitest `src/constructors/Table/` — `18` файлов, `156/156` ✅ (вместе с наследниками по маске `src/constructors/Table` — `51` файл, `377/377` ✅); ESLint — `0` замечаний; `vue-tsc --noEmit -p tsconfig.app.json` — `0` ошибок; `vite build` — успешно.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | DI-оркестратор: `constructorItems` с ленивым созданием, `TableConstructors` объявлен в файле оркестратора (ai-memory #26). |
| Dependencies & Usages | A | Соседи подключаются ленивыми геттерами; циклов в рантайме не обнаружено. |
| Modernity vs Legacy | A | Vue 3 / TS 5, без легаси-веток. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён, двуязычный TSDoc. |
| Security | A | Нет `v-html`/`innerHTML`, динамических регулярных выражений и записи по внешним ключам. |
| Accessibility & ARIA | N/A | Разметку формирует `TableDesign.tsx`. |
| SSR & Isomorphism | A | `sort` создаётся в конструкторе ради `provide()` внутри `setup()`; SSR-тесты проходят. |
| Memory Safety | A | Жизненный цикл зависимостей ведёт `DesignLogicAbstract`. |
| Bugs & Edge Cases | A | Проверенные сценарии отрабатывают корректно. |
| Unit Tests | A | `Table.test.ts` 11, `Table.unit.test.ts` 8, `Table.ssr.test.ts` 4. |
| Project Rules | A | После переноса `TableRowItem` замечаний нет. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`Table.ts:32`, `basicTypes.ts:1-12` — `P2` (Project Rules, ai-memory #26):** вспомогательный тип `TableRowItem` объявлялся в файле реализации и не экспортировался, хотя фигурирует в экспортируемом `TableConstructors`. Перенесён в `basicTypes.ts`.

```diff
--- Table.ts
-type TableRowItem = TableItemPropsBasic & SearchItem
+import type { TableRowItem } from './basicTypes'
--- basicTypes.ts
+export type TableRowItem = TableItemPropsBasic & SearchItem
```

Тест: типы и Vitest без ошибок.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

1. **`P3`, вне файла:** `TableRecordInclude` (строка ~167) передаёт `lazy` в запись, и при явном `:lazy` в обычном `<Table>` значение попадает в DOM-атрибут `<tr lazy="false">`. Наблюдение из прошлого прогона; правка лежит в `TableRecord`.

## Доработка по запросу разработчика

- Новый метод `getAriaRows()`: число строк шапки, данных и подвала для виртуализированной таблицы; `binds` добавляет `aria-rowcount`. Тип `TableAriaRows` — в `basicTypes.ts`.
- Атрибуты не выставляются без виртуализации и при слотах `#body`, `#header`, `#items`, `#foot`: число их строк неизвестно.
- `TableFlex` наследует поведение (`role="table"` и `role="row"`).

Проверки после доработки: Vitest `src/constructors/Table/` — `18` файлов, `160/160` ✅ (по маске `src/constructors/Table` — `51` файл, `382/382` ✅); ESLint — `0` замечаний; `vue-tsc --noEmit -p tsconfig.app.json` — `0` ошибок; `vite build` — успешно.
