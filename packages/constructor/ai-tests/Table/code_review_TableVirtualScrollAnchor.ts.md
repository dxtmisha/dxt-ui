# Code Review: `TableVirtualScrollAnchor.ts`

- **Файл:** [TableVirtualScrollAnchor.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableVirtualScrollAnchor.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-27 (ревизия `537387d99` + незакоммиченные изменения)
- **Статус:** **PASS**

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A — `100 / 100`**
- Проверены захват и восстановление якоря, учёт липкой шапки и строк.
- Проверки после всех правок прогона: Vitest `src/constructors/Table/` — `17` файлов, `148/148` ✅ (вместе с наследниками по маске `src/constructors/Table` — `50` файлов, `369/369` ✅); ESLint — `0` замечаний; `vue-tsc --noEmit -p tsconfig.app.json` — `0` ошибок; `vite build` — успешно.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Одна ответственность, зависимости приходят из мастер-класса `Table`. |
| Dependencies & Usages | A | Соседи подключаются ленивыми геттерами; циклов в рантайме не обнаружено. |
| Modernity vs Legacy | A | Vue 3 / TS 5, без легаси-веток. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён, двуязычный TSDoc. |
| Security | A | Нет `v-html`/`innerHTML`, динамических регулярных выражений и записи по внешним ключам. |
| Accessibility & ARIA | N/A | Класс не формирует разметку и ARIA. |
| SSR & Isomorphism | A | `isDomRuntime()` в `capture`/`restore`/`getOccludedTop`. |
| Memory Safety | A | Подписок и ссылок, требующих отдельной очистки, нет. |
| Bugs & Edge Cases | A | Липкие строки не выбираются якорем; дрейф меньше 1px игнорируется. |
| Unit Tests | A | `TableVirtualScrollAnchor.test.ts` 3, сценарии дрейфа — также в `TableVirtual.test.ts`. |
| Project Rules | A | Без `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean) — автоматические исправления не потребовались.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

1. **`P3` (`restore`, строки ~228-232):** `window.scrollBy(0, drift)` и `scrollTop += drift` следуют CSS `scroll-behavior`. На странице с `scroll-behavior: smooth` компенсация стала бы анимированной. Не воспроизводилось; возможная правка — `behavior: 'instant'` с обновлением ожиданий в тестах.
