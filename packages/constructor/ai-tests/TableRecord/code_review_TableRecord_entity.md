# Code Review Entity: `TableRecord` (`src/constructors/TableRecord/`)

- **Сущность:** [packages/constructor/src/constructors/TableRecord](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableRecord) и обёртка [D1TableRecord.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/TableRecord/D1TableRecord.vue)
- **Пофайловые отчёты:**
  - [code_review_TableRecord.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableRecord/code_review_TableRecord.ts.md) — **A (`88 → 98 / 100`)**
  - [code_review_TableRecordDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableRecord/code_review_TableRecordDesign.tsx.md) — **A (`94 → 100 / 100`)**
  - [code_review_TableRecordInclude.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableRecord/code_review_TableRecordInclude.ts.md) — **A (`90 → 99 / 100`)**

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (`90 → 99 / 100`)**.
- **Сводка проверок:**
  - Vitest (`src/constructors/TableRecord`): **`5` файлов, `33` теста пройдено, `0` предупреждений/ошибок** ✅.
  - ESLint (`--fix` на всех изменённых `.ts`/`.tsx` файлах): **`0` ошибок, `0` предупреждений** ✅.
  - D1-обёртка (`D1TableRecord.vue`, `properties.json`, `props.ts`, `styleToken.scss`, `index.ts`, `wikiData.ts`): контракты, дефолты и системные блоки полностью согласованы с конструктором, правок в `packages/d1` не потребовалось.
  - Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`): чистые, все системные блоки `// :* [!]` сохранены без изменений; регенерация `npm run constructor` / `npm run ui` не требуется.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чёткое разделение `TableRecordAbstract` / `TableRecord` / `TableRecordDesign` / `TableRecordInclude`; корректное переиспользование в `TableFlexRecord` и `Table`. |
| Dependencies & Usages | A (98) | Нет циклических зависимостей; `TableRecordInclude` изолирован от тяжёлых импортов оркестратора. |
| Modernity vs Legacy | A (100) | Vue 3 / TypeScript 5 / `mergeProps` / `DesignLogicAbstract` / `Object.hasOwn`. |
| Component / Class / Hook Design | A (100) | Строгий порядок членов и методов во всех трёх логических файлах; `canCreate` и ленивая инстанциация соблюдены. |
| Security | A (100) | Нет `v-html`/`innerHTML`, ReDoS и небезопасных слияний; ключи и `tableRowAttrs` защищены `Object.hasOwn`. |
| Accessibility & ARIA | A (96) | Явный `scope` ячеек (`colgroup`/`rowgroup`) сохраняется; `aria-selected`/`aria-disabled` инкапсулированы в `get aria()` (см. `P3` по `table` vs `grid`). |
| SSR & Isomorphism | A (100) | `TableRecord.ssr.test.ts` (`3/3`) проходит в `node` без `window`/`document` и с `ServerStorage.init`. |
| Memory Safety | A (100) | Устранён общий `ref` в `TableRecordInclude` (`hasInitElement = false`); нет таймеров, слушателей и утечек. |
| Bugs & Edge Cases | A (100) | Исправлены перезапись внешнего `data-key` через `undefined` и перезапись `cell.scope`; проверены `0`, `'0'`, `NaN`, `Infinity`, `null`-прототип и примитивы. |
| Unit Tests | A (100) | `5` файлов, `33` теста (unit, integration, design, include, SSR) с контролем `testWarnings.ts`. |
| Project Rules | A (99) | Ноль сокращений, двуязычный TSDoc с `@template`, `style.scss` строго структурный, `// :* [!]` не затронуты. |

## 2. Applied Immediate Fixes

1. **`TableRecord.ts:6, 100-105` — `P2` (Correctness / `mergeProps`):** `get binds()` обёрнут в `getObjectNoUndefined({ 'data-key': this.key })`, исключив перезапись пользовательского `data-key` значением `undefined`.
2. **`TableRecord.ts:177-185, 211-239` — `P2` (Accessibility / Deduplication):** Выделен `protected getCell(index: string): unknown` и добавлено сохранение явного `cell.scope` (`colgroup`, `rowgroup`) в `renderColumn()`.
3. **`TableRecord.ts:35-39` и `TableRecordDesign.tsx:23-26` — `P2` (TSDoc):** Добавлены двуязычные теги `@template` в `TableRecordAbstract` и `TableRecordDesign`.
4. **`TableRecordDesign.tsx:58, 98-154` — `P2` (Project Rules & Ordering):** Параметр `args` переименован в `parameters`; методы упорядочены `initClasses → initExpose → initRender → initStyles`.
5. **`TableRecordInclude.ts:44-45, 95-115` — `P2` (Performance & Typing):** Добавлено `protected override readonly hasInitElement: boolean = false` (исключён лишний общий `ref` на каждой строке таблицы); удалено избыточное приведение `as Record<string, unknown>`.
6. **`__tests__/TableRecord.unit.test.ts`, `__tests__/TableRecord.test.ts`, `__tests__/TableRecordInclude.test.ts` — Tests:** Обновлена проверка отсутствия ключа `data-key` в `binds` и добавлены регрессионные тесты для внешнего `data-key`, явного `scope="colgroup"` / `scope="rowgroup"`, `null`-прототипов и `ref === null` в `renderRecord` (`33/33` ✅).
7. **`TableRecord.ts` — `P2` (WAI-ARIA & Performance, 2026-12-26):** Добавлено кэширование `lastVisibleColumn = computed(...)` вместо повторного вызова `getLastVisibleColumn()` на каждую колонку, а также проброс `isFoot: true` в `tableHeaderItem` при `props.isFoot`.

## 3. Detailed Findings & Bugs

1. ✅ **`P2` (`TableRecord.ts`, `TableRecordDesign.tsx`, `TableRecordInclude.ts`)** — Все `7` обнаруженных `P2`-замечаний устранены на уровне первопричины и покрыты тестами.
2. **`P3` (Shared / Cross-package — `Table` / `TableFlex`):** `Table/props.ts` задаёт `defaultsTable.lazy = true`, а `TableRecordInclude.ts` прокидывает `lazy` и `defaultHeight` в `tableRecord` (нужно для `TableFlexRecord`). Поскольку `TableRecordPropsBasic` не объявляет эти пропсы, обычный `<Table>` (`<D1Table>`) выводит fallthrough-атрибуты `lazy="true"` / `defaultheight` на тег `<tr>`. Рекомендуется вынести проброс `lazy`/`defaultHeight` в `TableFlexRecordInclude` (или исключить его в `Table`).
3. **`P3` (Вспомогательные файлы и обратная совместимость):**
   - `props.ts:29` (`item?: Record<string, TableRecordValue<...> | any>`) и `basicTypes.ts:20-21, 47-48, 57-58` (`Item = any, Value = any`) намеренно оставлены с `any` для открытого контракта произвольных строк таблицы (соответствует `TableSlots` и `D1TableRecord/wikiData.ts`).
   - `types.ts:27` и `TableRecordDesign.tsx:30` сохраняют `HTMLDivElement` для обратной совместимости с `TableFlexRecordExpose` и `TableFlexRecordDesign`.
   - `TableRecord.ts:81-86`: `aria-selected` и `aria-disabled` на `<tr>` сохранены для совместимости с `TableFlexRecord` и действующими тестами; для строгого соответствия WAI-ARIA 1.2 в обычном `<table>` стоит рассмотреть их ограничение режимом `grid`/`treegrid`.
   - `style.scss`: строго структурный (`--#{ui.n('?item.borderNone')}: 0` на `&:first-child` и `&--none { display: none; }`), соответствует `TableItem/style.scss:50` и `TableItemInclude.ts:218`; правки не требуются.

## Регресс 2026-12-27

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Код сущности перепроверен вместе с `Table` / `TableFlex`; новых дефектов нет.
