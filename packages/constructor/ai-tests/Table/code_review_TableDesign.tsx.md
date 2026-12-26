# Code Review: `TableDesign.tsx`

- **Файл:** [TableDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableDesign.tsx)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-27 (ревизия `537387d99` + незакоммиченные изменения)
- **Статус:** **PASS** (есть рекомендация `P3` по ARIA)

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A — `100 / 100`**
- Проверены `renderColgroup` (включая смену `columnsWidth` при виртуализации в браузере: `auto → 420px → auto`), `renderList`, слоты, распорки, `scrollSticky`.
- Проверки после всех правок прогона: Vitest `src/constructors/Table/` — `17` файлов, `148/148` ✅ (вместе с наследниками по маске `src/constructors/Table` — `50` файлов, `369/369` ✅); ESLint — `0` замечаний; `vue-tsc --noEmit -p tsconfig.app.json` — `0` ошибок; `vite build` — успешно.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Только рендер; логика делегируется экземпляру `Table`. |
| Dependencies & Usages | A | `h`/`mergeProps`, `DesignConstructorAbstract`. |
| Modernity vs Legacy | A | Vue 3 / TS 5, без легаси-веток. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён, двуязычный TSDoc. |
| Security | A | Нет `v-html`/`innerHTML`, динамических регулярных выражений и записи по внешним ключам. |
| Accessibility & ARIA | B | Семантическая `<table>`, распорки `aria-hidden`; при виртуализации нет `aria-rowcount`/`aria-rowindex`. |
| SSR & Isomorphism | A | Начальное окно виртуализации детерминировано, DOM на сервере не читается. |
| Memory Safety | A | Подписок и ссылок, требующих отдельной очистки, нет. |
| Bugs & Edge Cases | A | Собственных дефектов нет; `P1` по `rowspan` лежит в классах виртуализации. |
| Unit Tests | A | `TableDesign.test.ts` 6 и интеграционные тесты `Table`. |
| Project Rules | A | Без `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean) — автоматические исправления не потребовались.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

1. **`P3` (A11Y, `renderList`/`renderTable`):** в виртуализированной таблице в DOM только часть строк, а `aria-rowcount`/`aria-rowindex` отсутствуют (в браузере — `null`), поэтому программа чтения с экрана считает смонтированные строки всей таблицей. Не применено: нужна сквозная нумерация строк шапки, тела и подвала в `TableDesign`, `TableRecord` и `TableFlex`, то есть новое ARIA-поведение нескольких сущностей.
