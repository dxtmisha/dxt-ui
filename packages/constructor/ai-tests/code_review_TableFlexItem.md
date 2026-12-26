# Code Review: `TableFlexItem` (Entity Review)

## 1. Executive Summary & Quality Score

- **Сущность:** [TableFlexItem](../src/constructors/TableFlexItem) (`TableFlexItem.ts`, `TableFlexItemDesign.tsx`, `style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`) и обёртка `D1TableFlexItem`.
- **Оценка:** **61 (`D`) → 96 (`A`)**; регресс повторён, оценка файлов сущности не изменилась.
- **Пофайловые отчёты:** [TableFlexItem.ts](./code_review_TableFlexItem.ts.md), [TableFlexItemDesign](./code_review_TableFlexItemDesign.md).
- **Проверки:** vitest `StickyInclude` и табличные конструкторы 262/262; `classes`, `ScrollSticky`, `Table` 887/887; Storybook-тесты табличных компонентов 49/49; eslint `0`; `vue-tsc` `0`; сборки `constructor` и `d1`.
- **Визуальное тестирование:** [test-report.md](./TableFlexItem/test-report.md) — 34 ✅ / 7 ⚠️ / 0 ❌.

| Категория | Оценка |
|---|---|
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Applied Immediate Fixes

### P1. `stickyLeft` и `stickyTop` отменялись стилями базы ([style.scss](../src/constructors/TableFlexItem/style.scss))

`mixinTableFlexItemBase` подключался после `mixinTableItem`, и его `position: relative` перебивал `position: sticky` при равной специфичности. То же у `TableFlexHeaderItem` ([style.scss](../src/constructors/TableFlexHeaderItem/style.scss)).

```diff
 @mixin mixinTableFlexItem {
-  @include tableItem.mixinTableItem;
   @include mixinTableFlexItemBase;
+  @include tableItem.mixinTableItem;
 }
```

Проверка: `position: sticky` в трёх движках, колонка ID держится при прокрутке (TC-INT-002) и в iOS Safari.

### P1. `alignVertical` ничего не делал ([style.scss](../src/constructors/TableFlexItem/style.scss))

`vertical-align` не действует на блок во flex-строке.

```diff
+  &--alignVertical {
+    &--top { align-content: start; }
+    &--center { align-content: center; }
+    &--bottom { align-content: end; }
+  }
```

Проверка: отступ метки 7 / 41 / 74px в ячейке 96px (TC-VIS-003). `align-content` на блоках требует Chrome 123+, Firefox 125+, Safari 17.4+. Видимое следствие: по умолчанию (`center`) содержимое всех flex-ячеек теперь по центру по вертикали.

### P1. `stickyTop` не действовал во flex-строке ([style.scss](../src/constructors/TableFlexItem/style.scss))

Ячейка не может выйти за пределы своей строки, а высота строки равна высоте ячейки: при `scrollTop 90` заголовок уезжал на `-90px`. Теперь строка закрепляется вместе с ячейкой. Правило лежит в `mixinTableFlexItemBase`, поэтому действует и для `TableFlexHeaderItem`, и для строк `TableFlexRecord`, и для своих строк с `role="row"`.

```diff
+  [role="row"]:has(> &--stickyTop) {
+    position: sticky;
+    top: ui.v('?sys.sticky.top', 0);
+    z-index: 20;
+  }
```

Проверка: смещение `0px` в начале, середине и конце прокрутки в Chromium, Firefox, WebKit и iOS Safari (TC-INT-003). `:has()` требует Chrome 105+, Firefox 121+, Safari 15.4+.

### P2. Устаревшее описание `aria-selected`

Документация и ожидания play-тестов требовали `aria-selected` у ячейки данных, которого после прошлой правки `TableItem` нет. Исправлены [tableFlexItem.en.mdx](../../wiki/src/media/mdx/TableFlexItem/tableFlexItem.en.mdx), [tableFlexItem.ru.mdx](../../wiki/src/media/mdx/TableFlexItem/tableFlexItem.ru.mdx), [wikiDescriptionsTableFlexItem.ts](../../wiki/src/media/descriptions/wikiDescriptionsTableFlexItem.ts), [wikiDescriptionsTableItem.ts](../../wiki/src/media/descriptions/wikiDescriptionsTableItem.ts).

Сгенерированные `D1TableFlexItem.stories.ts` и `D1TableItem.stories.ts` перегенерированы (`dxt-ui --name table-flex-item`, `--name table-item`); их play-тесты проходят, 11 из 11.

### P1. Шапка `headerTop` после выключения и включения ([StickyInclude.ts](../src/classes/StickyInclude.ts))

Ошибка предыдущей правки, найдена этим регрессом. Наблюдатель `stickyEnable` срабатывал до обновления DOM: класс, делающий шапку липкой, ещё не стоял, режим определялся как скриптовый, и в Chrome 159 смещение удваивалось (шапка на 120px вместо 0px).

```diff
         () => this.reset(),
+        { flush: 'post' }
```

Проверка: новый тест в [StickyInclude.test.ts](../src/classes/__tests__/StickyInclude.test.ts) падал до правки и проходит после; TC-INT-013 в трёх движках.

### Демо

В [DemoTableFlexItemPage.vue](../../demo/src/pages/components/DemoTableFlexItemPage.vue) добавлены строки для вертикальной прокрутки, область прокрутки доступна с клавиатуры.

## 3. Detailed Findings & Bugs

### P1 (исправлено 2026-12-26, вне сущности). `stickyTop` в `TableFlex` по умолчанию не держался в Firefox и Safari

- **Причина:** `ScrollSticky` `.__context { overflow-x: auto; overflow-y: clip }` → Firefox и WebKit вычисляют `overflow-y: hidden` → обёртка становится скролл-контейнером.
- **Исправление:** [TableStickyRows.ts](../src/constructors/Table/TableStickyRows.ts) и стили `Table`: строка смещается CSS scroll-driven animation, без поддержки скриптом; нижний скролл не менялся. [TableFlexRecordLazy.ts](../src/constructors/TableFlexRecord/TableFlexRecordLazy.ts) не выгружает строки со `stickyTop`.
- **Уточнение:** там, где CSS sticky работает, под `headerTop` строка остаётся на нём и получает отступ на высоту шапки.
- **Шапка:** когда CSS sticky не работает, `TableStickyRows` удерживает и шапку, поэтому она движется вместе со строками и не прячется во время прокрутки.
- **Проверка:** TC-INT-017, TC-INT-010, TC-INT-011, TC-INT-015, TC-INT-016, TC-RSP-008; vitest `classes`, `ScrollSticky` и табличные конструкторы 1309/1309; `vue-tsc -p tsconfig.app.json` `0` (прежний запуск по `tsconfig.json` файлов не проверял).

### P2 (открыто). Колонки `stickyLeft` сами не расставляются

Все получают `left: var(--sys-sticky-left, 0)` и накладываются, если смещение не задано. Поведение общее с `Table`. Смещение задаётся переменной ячейки `--d1-tableFlexItem-sys-sticky-left` (проверено в трёх движках). Автоматический расчёт требует измерять ширины в DOM и следить за ними в каждой строке: это новый механизм для таблиц, а не правка стиля, поэтому не делался.

### P3 (не критичны, не исправлялись)

- `colspan`: границы колонок расходятся на 8,5px, потому что отступы ячейки не умножаются на `colspan`. Содержимое и управление не страдают.
- `rowspan` выводится только атрибутом `data-rowspan`: во flex-строке объединение по вертикали не поддерживается.

---

## Регрессия 2026-12-26

- В `TableFlexItem.ts` добавлены WAI-ARIA атрибуты `aria-colspan` и `aria-rowspan` (при значении `>= 2`), в `TableFlexItem/style.scss` расширены циклы `data-colspan` (`2..24`) и добавлены `data-rowspan` (`2..12`).
- Вертикальное объединение `rowspan` теперь поддерживается в шапке и подвале `TableFlex` через CSS Grid (`display: grid` + `display: contents` на `[role="row"]`).
- **Проверки:** ESLint `0`, Vitest (`TableFlexItem.unit.test.ts` `10/10`, `TableFlexItem.ssr.test.ts` `3/3`, общий прогон `47/47`, `389/389`), 3-браузерный прогон Playwright (`0` ошибок). Оценка: **`A — 96 / 100`**.
