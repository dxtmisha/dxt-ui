# Code Review: `TableVirtualBlocks.ts`

- **Файл:** [TableVirtualBlocks.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableVirtualBlocks.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-27, повторное ревью (ревизия `a449c7d51` + незакоммиченные изменения)
- **Статус:** `P1` по `rowspan` исправлен; файл занесён в `ai-review.md`
- **Повторное ревью:** файл перечитан целиком; новых замечаний нет.

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A — `100 / 100`** (до правки: C — `79`)
- Проверена сборка верхней, средних и нижней распорок вокруг липких строк.
- Проверки повторного прогона: Vitest `src/constructors/Table/` — `18` файлов, `156/156` ✅ (вместе с наследниками по маске `src/constructors/Table` — `51` файл, `377/377` ✅); ESLint — `0` замечаний; `vue-tsc --noEmit -p tsconfig.app.json` — `0` ошибок; `vite build` — успешно.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Одна ответственность, зависимости приходят из мастер-класса `Table`. |
| Dependencies & Usages | A | Соседи подключаются ленивыми геттерами; циклов в рантайме не обнаружено. |
| Modernity vs Legacy | A | Vue 3 / TS 5, без легаси-веток. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён, двуязычный TSDoc. |
| Security | A | Нет `v-html`/`innerHTML`, динамических регулярных выражений и записи по внешним ключам. |
| Accessibility & ARIA | N/A | Класс не формирует разметку и ARIA. |
| SSR & Isomorphism | A | `isMeasured()` отсекает обращение к вьюпорту при SSR. |
| Memory Safety | A | Подписок и ссылок, требующих отдельной очистки, нет. |
| Bugs & Edge Cases | A | Липкая строка монтируется вместе со своей группой. |
| Unit Tests | A | `TableVirtualBlocks.test.ts` 5, есть случай с группами `rowspan`. |
| Project Rules | A | Без `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

`P1` (Bug): липкие строки дополняются до целых групп (`getStickyRows`), распорки остаются только между группами.

```diff
-    const stickyRows = this.virtualSticky()?.indices.value ?? []
+    const stickyRows = this.getStickyRows()
```

Правка меняет поведение, поэтому выполнена после согласия разработчика.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

1. **`P3` (`:74-97`, `:120-147`):** два почти одинаковых цикла добавления липкой строки. Оставлено как есть: выигрыш в несколько строк, повторы не влияют на поведение.
