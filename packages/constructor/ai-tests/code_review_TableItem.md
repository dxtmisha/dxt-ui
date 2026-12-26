# Code Review: `TableItem` (Entity Review)

## 1. Executive Summary & Quality Score

- **Сущность:** [TableItem](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableItem) (`TableItem.ts`, `TableItemDesign.tsx`, `TableItemInclude.ts`, `style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`) и обёртка `D1TableItem`.
- **Оценка:** **регрессия 86 (`B`) → 96 (`A`)** после исправлений.
- **Пофайловые отчёты:** [TableItem.ts](./code_review_TableItem.ts.md), [TableItemDesign](./code_review_TableItemDesign.md), [TableItemInclude.ts](./code_review_TableItemInclude.ts.md).
- **Проверки:** vitest `39/39` файлов, `225/225` тестов (TableItem, TableHeaderItem, TableFlexItem, TableRecord, Table); eslint `0`; `vue-tsc` `0`.
- **Визуальное тестирование:** [test-report.md](./TableItem/test-report.md).
- **Реестр:** три файла уже числились в `ai-review.md` и с тех пор не менялись; ревью повторено по прямому запросу.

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

### P1. Закреплённый угол перекрывается ячейками левой колонки ([style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableItem/style.scss))

У ячейки с `stickyTop` и `stickyLeft` был `z-index: 16`, как у любой левой ячейки. При равенстве выигрывает более поздняя в DOM, и при вертикальной прокрутке она ложилась поверх угла (Chromium, Firefox, WebKit).

```diff
+  &--stickyTop#{&}--stickyLeft {
+    z-index: 20;
+  }
```

Правка наследуется `TableHeaderItem` и `TableFlexItem` через `mixinTableItem`. Проверено: Sass компилирует ожидаемый селектор; с этим правилом, добавленным на демо-страницу, в трёх движках сверху оказывается угол. После пересборки проверено на демо.

### P2. Фон закреплённых ячеек (`d1`)

Исправлено по запросу разработчика в `TableItem/properties.json`, стили перегенерированы для `TableItem`, `TableHeaderItem`, `TableFlexItem`, `TableFlexHeaderItem`: у `stickyTop` непрозрачный фон `surface`, выбранная `stickyTop`/`stickyLeft` ячейка получает поверх него цвет выбора градиентом. После пересборки `constructor` и `d1` проверено на `TableItem` в Chromium, Firefox и WebKit (светлая и тёмная темы); остальные три компонента в браузере не проверялись.

### Исправлено по запросу разработчика

- `aria-selected` выводится только у ячеек-заголовков (см. [TableItem.ts](./code_review_TableItem.ts.md)).
- `value` выводится как `data-value`, `keyItem` задаёт `key` элемента ячейки.
- `labelClamp` переносит длинное слово (`ui.wrapAnywhere` на метке).

### Регрессионное ревью

- **P1.** Пустые `value` / `index` затирали переданные `data-value` / `data-index`: исправлено, см. [TableItem.ts](./code_review_TableItem.ts.md).
- **P2.** В forced-colors выбранная и отключённая ячейки не отличались от обычных (фон убирается браузером). В [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableItem/style.scss) добавлены `ui.forcedColorsSelected` и `ui.forcedColorsDisabled`; наследуют `TableHeaderItem` и flex-варианты (в браузере проверен только `TableItem`).

```diff
+  &--selected {
+    @include ui.forcedColorsSelected;
+  }
+
+  &--disabled {
+    @include ui.forcedColorsDisabled;
+  }
```

## 3. Detailed Findings & Bugs

### P3

- `Date`, `Map` и булево значение ячейки выводятся пустыми: см. [TableItemInclude.ts](./code_review_TableItemInclude.ts.md).
- Выбранная `td` не имеет ARIA-состояния: в обычной таблице выбор сообщает строка.
- Тип корневого элемента `HTMLDivElement`: см. [TableItemDesign](./code_review_TableItemDesign.md).

---

## Регрессия 2026-12-26

- Добавлен общий метод `protected getSpanValue()` в `TableItem.ts` для унификации обработки `colspan`/`rowspan` (используется наследниками `TableFlexItem`/`TableFlexHeaderItem` для `aria-colspan`/`aria-rowspan`).
- **Проверки:** ESLint `0`, Vitest (`TableItem.unit.test.ts` `9/9`, `TableItemInclude.test.ts` `10/10`, `TableItem.ssr.test.ts` `3/3`, общий прогон таблиц `47/47`, `389/389`), 3-браузерный прогон Playwright (`0` ошибок). Оценка: **`A — 96 / 100`**.

