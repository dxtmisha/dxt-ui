# Code Review Entity: `Table` (`src/constructors/Table/`)

- **Сущность:** [packages/constructor/src/constructors/Table](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table) и демо [DemoTablePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTablePage.vue)
- **Дата:** 2026-12-27 (ревизия `537387d99` + незакоммиченные изменения)
- **Статус:** `P1` по `rowspan` исправлен; открытых `P0`/`P1` нет.
- **Объём:** `16` файлов с логикой. Это больше лимита `12` классов за прогон: проверены все, потому что запрошено полное ревью сущности.

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A — `100 / 100`** (до правки `rowspan`: C — `79`). Открытыми остаются только `P3`.

| Файл | Оценка |
|---|---|
| [Table.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_Table.ts.md) | A — `98 → 100` |
| [TableColumns.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableColumns.ts.md) | A — `100` |
| [TableDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableDesign.tsx.md) | A — `100` |
| [TableSort.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableSort.ts.md) | A — `100` |
| [TableStickyRows.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableStickyRows.ts.md) | A — `100` |
| [TableStickyRowsHolder.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableStickyRowsHolder.ts.md) | A — `100` |
| [TableStickyRowsLayout.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableStickyRowsLayout.ts.md) | A — `100` |
| [TableVirtual.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableVirtual.ts.md) | A — `79 → 100` |
| [TableVirtualBlocks.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableVirtualBlocks.ts.md) | A — `79 → 100` |
| [TableVirtualColumns.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableVirtualColumns.ts.md) | A — `96 → 100` |
| [TableVirtualGroups.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableVirtualGroups.ts.md) | A — `100` |
| [TableVirtualHeights.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableVirtualHeights.ts.md) | A — `98 → 100` |
| [TableVirtualScrollAnchor.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableVirtualScrollAnchor.ts.md) | A — `100` |
| [TableVirtualSticky.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableVirtualSticky.ts.md) | A — `98 → 100` |
| [TableVirtualViewport.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableVirtualViewport.ts.md) | A — `100` |
| [TableVirtualWindow.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Table/code_review_TableVirtualWindow.ts.md) | A — `79 → 100` |

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | `Table` собирает помощников сортировки, липких строк и виртуализации через DI; у каждого одна ответственность. |
| Dependencies & Usages | A | `TableFlex` наследует те же классы; публичные классы и типы экспортируются из `index.ts`. |
| Modernity vs Legacy | A | `ResizeObserver` через `EventItem`, `view-timeline`, `Float64Array`, `post-flush` наблюдатели. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён, двуязычный TSDoc, вспомогательные типы в `basicTypes.ts`. |
| Security | A | Нет `v-html`; `columnsWidth` проверяется; XSS-строка выводится буквально (`img = 0`). |
| Accessibility & ARIA | B | `axe-core`: `0` нарушений внутри таблиц; нет `aria-rowcount`/`aria-rowindex` при виртуализации. |
| SSR & Isomorphism | A | `Table.ssr.test.ts` проходит; начальное окно строк детерминировано. |
| Memory Safety | A | Наблюдатели, слушатели и кадры анимации снимаются при размонтировании. |
| Bugs & Edge Cases | A | `rowspan` в строках данных учитывается виртуализацией. |
| Unit Tests | A | `18` файлов, `156/156` ✅, включая группы `rowspan`. |
| Project Rules | A | Без `any` (кроме открытых контрактов `TableList` и `TableSlots`) и сокращений. |

**Проверки:** ESLint `0`; `vue-tsc` `0` ошибок; Vitest `src/constructors/Table` с наследниками — `51` файл, `377/377` ✅; `vite build` конструктора успешен.

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

| Файл | Категория | Что сделано |
|---|---|---|
| `TableVirtualColumns.ts` + тест | Bug `P2` | `reset()` больше не стирает ширину, заданную в `columnsWidth`. |
| `Table.ts`, `basicTypes.ts` | Project Rules `P2` | Тип `TableRowItem` перенесён в `basicTypes.ts` и экспортирован. |
| `TableVirtualHeights.ts` | Deduplication `P2` | Построение дерева Фенвика вынесено в `buildTree()`. |
| `TableVirtualSticky.ts` | Dead Code `P2` | Убраны дублирующие проверки `in`. |
| `DemoTablePage.vue` | Bug `P1` (демо) | Кнопка `Clear Search` роняла рендер всей страницы: `D1Input` присылает `null`/`undefined`, а `splitSearchText` вызывал `query.trim()`. |

В демо также добавлены кнопки `Virtual: 10 Records`, `Virtual: 100 Records`, `Virtual: Toggle Name Width`, `Virtual: Toggle Body Rowspan` для воспроизведения сценариев. Диффы по файлам — в пофайловых отчётах.

```diff
--- DemoTablePage.vue
-const splitSearchText = (value: unknown, query: string) => { const trimmed = query.trim()
+const splitSearchText = (value: unknown, query?: string | null) => { const trimmed = query?.trim()
```

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### `P1` — `rowspan` в строках данных ломал виртуализированную таблицу — **исправлено**

- **Было:** окно и распорки разрывали группу `rowspan`: столбец `Status` пустел (ячейка липкой строки вырастала до `32927px`), у края окна значения сдвигались на колонку.
- **Решение:** окно расширяется до целых групп, липкая строка монтируется со своей группой. Виртуализация сохраняется.
- **Файлы:** новый `TableVirtualGroups.ts`; `TableVirtualWindow.ts`, `TableVirtualBlocks.ts`, `Table.ts`, `basicTypes.ts`, `index.ts`.
- **Проверено в браузере** (`10 000` строк, группы по `4`): неполных групп `0`, смещённых колонок `0`, высота объединённой ячейки `316–336px`, ошибок консоли нет.
- **Доказательство:** `screenshots/TC-BND-004-chrome-rowspan-virtual-fixed.jpg` (до правки — `TC-BND-004-chrome-rowspan-virtual.jpg`).

### `P3` и наблюдения

1. **Две липкие левые колонки накладываются.** При `stickyLeft: ['id', 'name']` обе встают в `inset 0`. `TableItem` даёт переменную `--d1-tableItem-sys-sticky-left` (и такую же для заголовка), но `Table` смещения не считает, а демо их не задаёт. Поведение существует с коммита `30b930df2`; в скиле про таблицы не описано.
2. **Нет `aria-rowcount`/`aria-rowindex`** при виртуализации (подробнее в отчёте `TableDesign.tsx`).
3. **`lazy` в DOM:** при явном `:lazy` у обычного `<Table>` на `<tr>` появляется атрибут `lazy` (`TableRecordInclude`, вне сущности).
4. **Ячейка со значением `false` пустая:** `LabelInclude` выводит только строки и числа (`isFilledOrNumber`), вне сущности.
5. **Чип сортировки** называется только именем колонки, без указания на сортировку (`TableHeaderItem`, вне сущности).
6. **`D1Input` присылает `null`/`undefined`**, когда родитель ставит `''` (вне сущности, причина не разбиралась).
7. **`scroll-behavior: smooth`** может анимировать компенсацию прокрутки (не воспроизводилось, отчёт `TableVirtualScrollAnchor.ts`).
8. **Дозагрузка строк** сбрасывает измеренные высоты (по коду, отчёт `TableVirtualHeights.ts`).
9. **Липкая строка с `rowspan`** своей объединённой ячейкой закрывает эту колонку у строк, прокручивающихся под ней. Так же ведёт себя таблица без виртуализации (проверено на `10` строках) — это поведение HTML.
10. **Пагинация режет группы `rowspan`** на границе страницы (по коду, не проверялось): страница начнётся со скрытых ячеек без объединяющей. Виртуализация к этому не относится.

### Вспомогательные файлы

`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts` согласованы с логикой; системные блоки `// :* [!]` не менялись, перегенерация не нужна.
