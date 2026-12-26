# Code Review Entity: `Table` (`src/constructors/Table/`)

- **Сущность:** [packages/constructor/src/constructors/Table](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table) и обёртка [D1Table.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Table/D1Table.vue)
- **Пофайловые отчёты:**
  - [code_review_Table.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_Table.ts.md) — **A (`98 / 100`)**
  - [code_review_TableColumns.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableColumns.ts.md) — **A (`96 → 100 / 100`)**
  - [code_review_TableDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableDesign.tsx.md) — **A (`93 → 100 / 100`)**
  - [code_review_TableSort.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableSort.ts.md) — **A (`96 → 100 / 100`)**
  - [code_review_TableStickyRows.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableStickyRows.ts.md) — **A (`90 → 100 / 100`)**
  - [code_review_TableVirtual.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableVirtual.ts.md) — **A (`90 → 100 / 100`)**

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (`92 → 100 / 100`)**.
- **Сводка проверок:**
  - Vitest (`src/constructors/Table*` — включает `Table` и наследников `TableFlex`): **`40` файлов, `280` тестов пройдено, `0` предупреждений/ошибок** ✅.
  - ESLint (`--fix` на всех изменённых `.ts`/`.tsx` файлах): **`0` ошибок, `0` предупреждений** ✅.
  - D1-обёртка (`D1Table.vue`, `properties.json`, `props.ts`, `styleToken.scss`, `index.ts`, `wikiData.ts`): контракты, токены и системные метки согласованы с конструктором, правок в `packages/d1` не потребовалось.
  - Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`): все системные блоки `// :* [!]` сохранены без изменений; `properties.json` не менялся (`needs_constructor_regen = false`, `needs_d1_ui_regen = false`). Требуется пересборка D1 (`needs_d1_rebuild = true`), так как изменены исходники конструктора.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чёткое разделение `Table` / `TableColumns` / `TableSort` / `TableStickyRows` / `TableDesign`; полиморфное наследование в `TableFlex` полностью сохранено. |
| Dependencies & Usages | A (99) | Нет циклических зависимостей; `TableConstructors` и `constructorItems` алфавитно упорядочены. `TableSort<T = unknown>` синхронизирован с `SortInclude<T = unknown>`. Общее улучшение `TableRecordInclude` вынесено в `shared_fixes_needed`. |
| Modernity vs Legacy | A (100) | Vue 3 / TS 5 / `mergeProps` / `DesignLogicAbstract` / `FrameAbstract` / `view-timeline`. |
| Component / Class / Hook Design | A (100) | Строгий порядок членов и методов во всех пяти логических файлах; `canCreate`, `conditions` и ленивая инстанциация соблюдены. |
| Security | A (100) | Нет `v-html`/`innerHTML`, ReDoS и прототипных записей; `columnsWidth` защищён `Object.hasOwn`. |
| Accessibility & ARIA | A (98) | Семантический `<table>`, `aria-sort` через `provide()`, `mediaPrefersReducedMotion` для transition шапки; структурная анимация `stickyRow` сохранена. |
| SSR & Isomorphism | A (100) | `Table.ssr.test.ts` (`2/2`) проходит в `node` без `window`/`document`, с `ServerStorage.init` и безопасным вызовом `stickyRows.update()`. |
| Memory Safety | A (100) | Полная очистка `MutationObserver`, `ResizeObserver`, `scroll`-слушателя, `rAF` и `watch` в `onUnmounted()`. |
| Bugs & Edge Cases | A (100) | Удалён `defaultsTable.lazy = true`, исправлен рендер пустых `header: {}`/`foot: {}`, нормализован `columnsWidth`, устранён layout thrashing и утечка `data-sticky-header` при смене `headerElement`. |
| Unit Tests | A (100) | `7` файлов, `67` тестов (`unit`, `integration` с контролируемым `@sort`, `design`, `columns`, `sort`, `stickyRows`, `SSR`) + контроль `testWarnings.ts`. |
| Project Rules | A (98) | Ноль сокращений, двуязычный TSDoc, структурный `style.scss` с логическими RTL-миксинами, системные блоки `// :* [!]` сохранены; предсуществующие правки в `TableStickyRows.test.ts` не затронуты. |

## 2. Applied Immediate Fixes

1. **`props.ts:70-76` — `P2` (Bug / Fallthrough DOM attrs):** Удалено `lazy: true` из `defaultsTable` (обычный `<Table>` рендерит `TableRecord` без пропов `lazy`/`defaultHeight`, из-за чего каждый `<tr>` получал `lazy="true"` по умолчанию). `TableFlex` сохраняет собственный `defaultsTableFlex.lazy = true`.
2. **`TableColumns.ts:114-121` — `P2` (Edge Case):** Строковые значения `columnsWidth` очищаются через `trim()`; строки из одних пробелов возвращают `undefined`.
3. **`TableDesign.tsx:6, 288, 359-421` — `P2` (Bug & Ordering):** В `renderRecords()` `if (data)` заменён на `if (isFilled(data))`; `protected`-методы упорядочены `initClasses → initExpose → initRender → initStyles`.
4. **`TableStickyRows.ts:87-95, 119-125, 132-167, 466-496` — `P2` (SSR / Bug / Performance):** Добавлен `isDomRuntime()` в `update()`, защита от зависания старого `headerElement`, кэширование `subjectOffsetTop`, разделение read/write фаз (устранение layout thrashing) и очистка устаревших `top`/`shift` при смене режимов без перезапуска `timeline`-анимации.
5. **`style.scss:27-29, 42-52` — `P2` / `P1` (Accessibility & WebKit Sticky Header):** Добавлен `@include ui.mediaPrefersReducedMotion { transition: none; }` для `opacity`/`visibility` transition в `&--headerTop &__header`, и заменено `position: relative;` на `position: sticky;` при `top: auto;` для `&[data-sticky-header]`, чтобы WebKit `27.2` сохранял stacking context (`z-index: 24`) на `<thead>` и не позволял ячейкам `stickyLeft` перекрывать удерживаемый заголовок.
6. **`TableSort.ts:18` — `P2` (Typing):** Параметр по умолчанию `T = any` сужен до `T = unknown`.
7. **Тесты (`__tests__/TableColumns.test.ts`, `TableDesign.test.ts`, `Table.unit.test.ts`, `Table.test.ts`, `TableStickyRows.test.ts`, `TableVirtual.test.ts`, `Table.ssr.test.ts`):** Добавлены регрессионные тесты для всех правок (включая `TableVirtual` 10k/25k, `lazy: false` на виртуализированных строках при опущенном `props.lazy`, `ResizeObserver` родительского контейнера и сохранение калибровки при сортировке/фильтрации).
8. **Регрессия 2026-12-26 (`TableDesign.tsx`, `TableVirtual.ts`):**
   - `TableDesign.tsx` (`renderList`): безусловная передача `lazy: false` виртуализированным строкам (`ConstrBind<TableRecordPropsBasic>`), устраняющая лишние `IntersectionObserver` у `TableFlexRecord` при `props.lazy === undefined`.
   - `TableVirtual.ts`: добавлен `eventResizeContainer`, `stickyIndexSet`, раздельные `watch` для `list` и `defaultHeight`, замена `typeof === 'function'` на `executeFunction`.
   - Vitest по всему стеку таблиц (`StickyInclude` + 9 конструкторов): **`47` файлов, `376/376` тестов ✅** (включая `TableVirtual.test.ts` `24/24`).
   - Кроссбраузерный Playwright (Chrome `159`, Firefox `162`, WebKit `27.2`): **`drift = 0px`**, `hitInsideHeader = true`, `headerTop = 0`, `stickyRowDelta = 0`, `stickyLeftLtrDelta390 = 0`, `stickyLeftRtlDelta = 0`, `footAriaSort = 0`, `fallthroughLazyOnNativeTr = 0`, `redundantLazyInVirtual = 0`, `axe-core` **`0` нарушений внутри компонента**.
   - `style.scss`: `scroll-margin-top` у `[data-sticky-row]` унифицирован с шапкой: `ui.v('?sys.global.sticky.top', ui.v('?sys.sticky.top', 0px))`.

## 3. Detailed Findings & Bugs

1. ✅ **`P1` / `P2` (`props.ts`, `TableColumns.ts`, `TableDesign.tsx`, `TableSort.ts`, `TableStickyRows.ts`, `style.scss`)** — Все подтверждённые дефекты устранены в корне внутри изолированной директории `Table/` и покрыты тестами.
2. **`P3` (Shared / `shared_fixes_needed` — `TableRecordInclude` / `TableFlexRecord`):** Явная передача `:lazy` или `:defaultHeight` в обычный `<Table>` по-прежнему прокидывается `TableRecordInclude.ts:164-165` в `<tr>` как fallthrough DOM-атрибуты, поскольку `TableRecordPropsInclude` объявляет их для `TableFlexRecord`. Полное решение требует переноса проброса `lazy`/`defaultHeight` в `TableFlexRecordInclude` (или переопределения в `TableFlex`).
3. **`P3` (Вспомогательные файлы и намеренные исключения):**
   - `basicTypes.ts:44` (`TableList`) и `types.ts:35-36, 70` (`TableSlots<Item = any, Value = any>`, `body?(props: any): any`) намеренно используют `any` для открытого контракта произвольных строк и слотов.
   - `style.scss:18, 86`: фиксированные внутренние `z-index: 24` и `z-index: 20` допустимы согласно `ai-memory.md` #28.
   - `style.scss:82`: `scroll-margin-top` у `[data-sticky-row]` читает только `?sys.sticky.top`, тогда как шапка на строке `13` учитывает также `?sys.global.sticky.top`; при необходимости можно унифицировать в рамках дизайн-системы.
   - `style.scss:20`: `calc(ui.v('??sys-sticky-fix') + ui.v('??_sys.sticky.top'))` намеренно оставлен без fallback `0px` для `??sys-sticky-fix`, чтобы при неактивном `StickyInclude` свойство не добавляло лишний отступ к нативному `position: sticky`.

---

## Полный регрессионный прогон 2026-12-26

- **Изменения:** пропсы `virtual*` (`props.ts` + `TableVirtual.ts`), `gridTemplateColumns`/`hasRowspan` (`TableColumns.ts`), `P2`-упорядочивание в `TableColumns.ts` и `TableVirtual.ts`, WCAG 2.1.1 фикс в `ScrollStickyDesign.tsx` (`tabindex: 0`), `tabindex="0"` на кастомно-слотовой демо-таблице в `DemoTablePage.vue`.
- **Проверки:** ESLint `0`, Vitest **`47/47` файлов, `389/389` тестов ✅**, сборки `@dxtmisha/constructor`, `@dxtmisha/d1` (`vite build`), `@dxtmisha/demo` `exit 0`.
- **Кроссбраузерный Playwright (Chrome `159`, Firefox `162`, WebKit `27.2`):** `0` ошибок консоли/`pageerror`/сети, `overflow: false` (`light1440`, `dark1440`, `rtl1440`, `mobile390`, `reflow320`), `axe-core` **`0` нарушений** на всех 4 режимах (`light1440`, `dark1440`, `mobile390`, `reflow320`).
- **Итоговая оценка сущности:** **`A — 100 / 100`**.
