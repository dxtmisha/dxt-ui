# Code Review: `TableVirtualColumns.ts`

- **Файл:** [TableVirtualColumns.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableVirtualColumns.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-27 (ревизия `537387d99` + незакоммиченные изменения)
- **Статус:** **PASS**

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A — `96 → 100 / 100`**
- Проверены стабилизация ширин, выбор эталонной строки, сброс при смене `columns`/`columnsWidth`.
- Проверки после всех правок прогона: Vitest `src/constructors/Table/` — `17` файлов, `148/148` ✅ (вместе с наследниками по маске `src/constructors/Table` — `50` файлов, `369/369` ✅); ESLint — `0` замечаний; `vue-tsc --noEmit -p tsconfig.app.json` — `0` ошибок; `vite build` — успешно.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Одна ответственность, зависимости приходят из мастер-класса `Table`. |
| Dependencies & Usages | A | Соседи подключаются ленивыми геттерами; циклов в рантайме не обнаружено. |
| Modernity vs Legacy | A | Vue 3 / TS 5, без легаси-веток. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён, двуязычный TSDoc. |
| Security | A | Нет `v-html`/`innerHTML`, динамических регулярных выражений и записи по внешним ключам. |
| Accessibility & ARIA | N/A | Класс не формирует разметку и ARIA. |
| SSR & Isomorphism | A | `isDomRuntime()` перед обращением к DOM. |
| Memory Safety | A | `Map` очищается в `reset()`/`onUnmounted`. |
| Bugs & Edge Cases | A | Явная `columnsWidth` больше не стирается при `reset()`. |
| Unit Tests | A | `TableVirtualColumns.test.ts` 3 (один добавлен в этом прогоне). |
| Project Rules | A | Без `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`TableVirtualColumns.ts:111, 140-183` — `P2` (Bug):** `reset()` удалял inline-ширину у всех `<col data-virtual-width>`, в том числе ту, что рендер только что поставил из `columnsWidth` (наблюдатель выполняется `post-flush`, после рендера). Ширина возвращалась лишь следующим ре-рендером.

```diff
+  protected hasExplicitWidth(column?: string): boolean { /* непустое значение в columnsWidth */ }
   reset(): void {
-      colElement.style.removeProperty('width')
+      if (!this.hasExplicitWidth(colElement.dataset.col)) {
+        colElement.style.removeProperty('width')
+      }
```

Тест `should keep an explicit columnsWidth applied by render when reset drops a stabilized width`: до правки падал (`'' !== '420px'`), после — проходит. В браузере после пересборки: `87px → 420px → 88px → 420px → 88px`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Подтверждённых дефектов `P0`–`P3` не найдено.
