# Code Review Entity: `TableFlex` (`src/constructors/TableFlex/`)

- **Сущность:** [packages/constructor/src/constructors/TableFlex](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlex) и обёртка [D1TableFlex.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/TableFlex/D1TableFlex.vue)
- **Пофайловые отчёты:**
  - [code_review_TableFlex.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableFlex/code_review_TableFlex.ts.md) — **A (`88 → 100 / 100`)**
  - [code_review_TableFlexDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableFlex/code_review_TableFlexDesign.tsx.md) — **A (`90 → 100 / 100`)**

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (`89 → 100 / 100`)**.
- **Сводка проверок:**
  - Vitest (`src/constructors/TableFlex/__tests__`): **`4` файла, `22` теста пройдено, `0` предупреждений/ошибок** ✅.
  - ESLint (`--max-warnings=0` на всех изменённых `.ts`/`.tsx` файлах): **`0` ошибок, `0` предупреждений** ✅.
  - Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`): все системные метки `// :* [!]` сохранены без изменений; `properties.json` в конструкторе и D1 не менялся (`needs_constructor_regen = false`, `needs_d1_ui_regen = false`). Изменены исходники конструктора (`needs_d1_rebuild = true`).
  - D1-обёртка (`D1TableFlex.vue`, `properties.json`, `props.ts`, `styleToken.scss`, `index.ts`): контракты, токены, `defineRender`, `defineSlots`, `defineExpose`, `inheritAttrs: false` и привязка `D1TableFlexRecord`/`D1ScrollSticky` полностью согласованы с конструктором; правок в `packages/d1` не потребовалось.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Минималистичное и чистое расширение `Table`/`TableDesign`; все общие механизмы поиска, сортировки, пагинации и липких строк переиспользуются без дублирования. |
| Dependencies & Usages | A (99) | Корректная интеграция с `Table`, `CaptionInclude`, `AriaStaticInclude`, `TableFlexRecord`, `TableFlexHeaderItem`, `TableFlexItem` и `D1TableFlex`; два внешних улучшения вынесены в `shared_fixes_needed`. |
| Modernity vs Legacy | A (100) | Vue 3 / TS 5 / `mergeProps` / `getElementId` / `export type TableFlexExpose = TableExpose`. |
| Component / Class / Hook Design | A (100) | Строгий порядок членов и методов в `TableFlex.ts` и `TableFlexDesign.tsx`; полиморфизм `tag*`/`binds*`/`renderTable` соблюдён. |
| Security | A (100) | Нет `v-html`/`innerHTML`, ReDoS, прототипных записей и утечек данных. |
| Accessibility & ARIA | A (98) | `role="table"`, `role="rowgroup"`, `role="caption"` и `aria-labelledby` ↔ `id` (с исключением для `captionDecorative`). Внешний дефект `aria-sort` в футере зафиксирован в `shared_fixes_needed`. |
| SSR & Isomorphism | A (100) | `TableFlex.ssr.test.ts` (`4/4`) проверяет Node без `window`/`document`, `ServerStorage.init`, `initGetElementId(() => useId())`, изоляцию запросов и `captionDecorative`. |
| Memory Safety | A (100) | Стабильный `key: 'caption'` исключает лишний unmount/remount подписи; очистка наблюдателей/слушателей наследуется от `Table`. |
| Bugs & Edge Cases | A (100) | Покрыты `caption: ''`, `undefined`, `0`, `#caption` слот, переключение `captionDecorative`, ленивая инстанциация `lazy`/`defaultHeight` и контролируемый цикл `@sort`. |
| Unit Tests | A (100) | `4` файла, `22` теста (`unit`, `integration`, `design`, `SSR`) + строгий контроль `testWarnings.ts`. |
| Project Rules | A (99) | Ноль сокращений, двуязычный TSDoc, чистый структурный `style.scss` (`display: flex; flex-direction: column; order: 1`), системные блоки `// :* [!]` сохранены; `defaultsTableFlex.lazy = true` сохранён корректно для `TableFlexRecord`. |

## 2. Applied Immediate Fixes

1. **`TableFlex.ts:1-118` — `P1` (Accessibility / ARIA):** Добавлены `captionElementId`, `captionId`, `captionBinds` и `aria-labelledby` в `get aria()` для доступной связи `<div role="table">` с недекоративной подписью (`caption` / `#caption`, включая числовой `0`, исключая `captionDecorative: true`).
2. **`TableFlexDesign.tsx:1, 56-85` — `P1` (Accessibility / VNode Key Stability):** Переопределён `override readonly renderTable` для передачи `{ key: 'caption', ...this.item.captionBinds }` в `CaptionInclude.render(...)`, что даёт `id` и `role="caption"` и исключает пересоздание DOM-узла подписи при смене `captionDecorative`.
3. **`types.ts:29` — `P3` (Typing Cleanup):** Пустой `export interface TableFlexExpose extends TableExpose {}` заменён на `export type TableFlexExpose = TableExpose` по аналогии с `TableFlexComponents` и `TableFlexEmits`.
   ```diff
   -export interface TableFlexExpose extends TableExpose {
   -}
   +export type TableFlexExpose = TableExpose
   ```
4. **Тесты (`__tests__/TableFlex.unit.test.ts`, `TableFlex.test.ts`, `TableFlexDesign.test.ts`, `TableFlex.ssr.test.ts`):**
   - В `TableFlex.unit.test.ts` добавлены проверки `defaultsTableFlex`, `ariaSection`/`bindsSection`, `captionId`/`captionBinds`/`aria-labelledby` (`''`, `undefined`, строка, `0`, слот, `captionDecorative`), свежих копий объектов, ленивости `CaptionInclude` при чтении `aria`/`binds`, всех `8` DI-переопределений (добавлен `TableStickyRows`) и удалён неиспользуемый подкласс `InspectableTableFlex`.
   - В `TableFlex.test.ts` добавлены проверки связи `aria-labelledby` ↔ `id` + `role="caption"`, реактивного переключения `caption` (`undefined → 0 → 'Decorative Hint' (decorative) → non-decorative → ''`) на том же DOM-узле и контролируемого feedback loop `@sort`.
   - В `TableFlexDesign.test.ts` добавлены проверки `role="caption"`, `aria-labelledby` (для пропа, слота и пустой таблицы) и `role="rowgroup"`.
   - В `TableFlex.ssr.test.ts` расширена проверка нормализации `aria-labelledby` и `id`, добавлен тест детерминированной привязки через `initGetElementId(() => useId())` и тест `captionDecorative: true` в Node SSR (`22/22` ✅).

## 3. Detailed Findings & Bugs

1. ✅ **`P1` (`TableFlex.ts`, `TableFlexDesign.tsx`)** — Доступное имя `<div role="table">` через `aria-labelledby` ↔ `id` + `role="caption"` реализовано, стабилизировано ключом `key: 'caption'` и покрыто unit/integration/design/SSR-тестами.
2. ✅ **`P3` (`types.ts:29`)** — Пустой интерфейс `TableFlexExpose` заменён на канонический `type TableFlexExpose = TableExpose`.
3. ✅ **`P2` (исправлено 2026-12-26 — `TableHeaderItem` / `TableFlexHeaderItem` / `TableRecord`):** Ячейки подвала (`isFoot: true`) больше не получают `aria-sort`, `role="columnheader"` или `aria-selected`; используется `role="cell"`, подтверждено `TableFlex.ssr.test.ts` и браузерным прогоном (`footAriaSort = 0`).
4. ✅ **`P3` (подтверждено 2026-12-26 — `packages/constructor/src/types/roleTypes.ts`):** Литерал `'caption'` уже присутствует в union `RoleType`.
5. **`P3` (Намеренные контракты):**
   - `types.ts:36-39`: `TableFlexSlots<Item = any, Value = any> = TableSlots<Item, Value>` сохраняет открытый контракт слотов для произвольных строк/ячеек (как в `Table/types.ts`).
   - `TableFlex.ts`: унаследованный `tagCol = 'col'` не используется, так как `tagColgroup` возвращает `undefined` и `renderColgroup()` завершается досрочно.
   - `style.scss`: `caption-side: bottom` и `border-spacing: 0` из `table.mixinTable` безопасно игнорируются браузерами на `display: flex; flex-direction: column`, а `&--captionBottom` задаёт `order: 1` для `&__caption`.
   - `props.ts`: `defaultsTableFlex.lazy = true` намеренно сохранён (в отличие от `defaultsTable`), так как `TableFlexRecord` реализует ленивую виртуализацию строк через `TableFlexRecordLazy`.

---

## Полный регрессионный прогон 2026-12-26

- **Изменения:** `columnsWidth` (`--sys-columns`), многострочное объединение шапки/подвала (`colspan` 2..24 + `rowspan` 2..12, `--sys-columnsCount`, `initial` reset), `virtual*` пропсы, WCAG 2.1.1 фикс в `ScrollStickyDesign.tsx` (`tabindex: 0`), мобильный `overflow-x: auto` + исключение вложенного скролла `&__scroll` в `DemoTableFlexPage.vue`.
- **Проверки:** ESLint `0`, Vitest **`47/47` файлов, `389/389` тестов ✅**, сборки `exit 0`.
- **Кроссбраузерный Playwright (Chrome `159`, Firefox `162`, WebKit `27.2`):** `0` ошибок консоли/`pageerror`/сети, `overflow: false` (`light1440`, `dark1440`, `rtl1440`, `mobile390`, `reflow320`), `axe-core` **`0` нарушений** на всех 4 режимах (`light1440`, `dark1440`, `mobile390`, `reflow320`).
- **Итоговая оценка сущности:** **`A — 100 / 100`**.

## Регресс 2026-12-27 (после минимальной ширины колонки)

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Колонка без фиксированной ширины не уже `--<design>-tableFlex-columnMinWidth` (`80px`). Виртуализация `10 000` строк в Chrome, Firefox и iOS Safari: смещённых колонок `0`, смещение при прокрутке `0`; сортировка с клавиатуры и фокус работают.
- ⚠️ **Следствие исправления (`P2`, решение за автором):** сама библиотека не добавляет горизонтальную прокрутку. Таблица шире контейнера прокручивается только внутри обёртки с `overflow-x: auto`, иначе выходит за его края (раньше колонки сжимались по буквам). Демо такую обёртку задаёт своим CSS. Это заменяет прежний результат `TC-BND-003` «без распирания»: в узком контейнере таблица теперь `320px` и прокручивается.
- Исправлено в демо: в секции узкого контейнера обёртке возвращена прокрутка — на `320px` страница расширялась до `345px`.
- Исправлены устаревшие проверки stories (ячейки подвала имеют `role="cell"`, триггер подсказки — `role="button"`): было `3` падения.
- Открытый `P3`: в колонке `80px` слова от `8` букв и заголовок с двумя значками переносятся внутри слова; подпись широкой таблицы центрируется по всей её ширине (как у нативной `table`).
