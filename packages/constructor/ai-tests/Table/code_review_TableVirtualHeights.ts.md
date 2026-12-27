# Code Review: `TableVirtualHeights.ts`

- **Файл:** [TableVirtualHeights.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableVirtualHeights.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-27, повторное ревью (ревизия `a449c7d51` + незакоммиченные изменения)
- **Статус:** **PASS**
- **Повторное ревью:** файл перечитан целиком; новых замечаний нет.

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A — `98 → 100 / 100`**
- Проверены `setAllHeights`, `setRowHeight`, калибровка, `findIndexByOffset`, `reset`/`ensure`.
- Проверки повторного прогона: Vitest `src/constructors/Table/` — `18` файлов, `156/156` ✅ (вместе с наследниками по маске `src/constructors/Table` — `51` файл, `377/377` ✅); ESLint — `0` замечаний; `vue-tsc --noEmit -p tsconfig.app.json` — `0` ошибок; `vite build` — успешно.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Индекс высот изолирован; построение дерева — в одном методе `buildTree()`. |
| Dependencies & Usages | A | Соседи подключаются ленивыми геттерами; циклов в рантайме не обнаружено. |
| Modernity vs Legacy | A | Vue 3 / TS 5, без легаси-веток. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён, двуязычный TSDoc. |
| Security | A | Нет `v-html`/`innerHTML`, динамических регулярных выражений и записи по внешним ключам. |
| Accessibility & ARIA | N/A | Класс не формирует разметку и ARIA. |
| SSR & Isomorphism | A | `updateMeasured()` защищён `isDomRuntime()`. |
| Memory Safety | A | Подписок и ссылок, требующих отдельной очистки, нет. |
| Bugs & Edge Cases | A | Границы индексов и неположительные высоты отсекаются. |
| Unit Tests | A | `TableVirtualHeights.test.ts` 18, включая калибровку и дерево Фенвика. |
| Project Rules | A | Без `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`TableVirtualHeights.ts` (`setAllHeights`, `updateMeasured`, `buildTree`) — `P2` (Deduplication):** построение дерева Фенвика за `O(N)` было записано дважды. Вынесено в `protected buildTree()`; поведение не меняется.

```diff
-    for (let index = 1; index <= count; index++) { /* построение дерева */ }
+    this.buildTree()
 ...
-        this.fenwick.fill(0)
-        for (...) { /* высоты и повторное построение дерева */ }
+        for (...) { if (!this.measuredFlags[rowIndex]) this.heights[rowIndex] = calibratedHeight }
+        this.buildTree()
```

Тест: `148/148` ✅.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

1. **`P3` (`ensure`, строки ~350-362):** при новой ссылке или длине `list` высоты строятся заново, поэтому при дозагрузке («load more») уже измеренные высоты теряются и распорки пересчитываются по оценке. Вывод по коду, в браузере не воспроизводился.
