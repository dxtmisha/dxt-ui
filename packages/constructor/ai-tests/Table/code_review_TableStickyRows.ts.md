# Code Review: `TableStickyRows.ts`

- **Файл:** [TableStickyRows.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableStickyRows.ts)
- **Сущность:** `Table` (контроллер липких строк `stickyTop` в режимах `native`, `timeline`, `script`)

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A (`90 → 100 / 100`)**.
- **Сводка проверок:** Vitest (`TableStickyRows.test.ts`): **`31/31` тестов пройдено, `0` предупреждений/ошибок** ✅ (исходные незакоммиченные правки в `TableStickyRows.test.ts` полностью сохранены); ESLint: **`0` ошибок, `0` предупреждений** ✅.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Расширяет `FrameAbstract` (`DesignLifecycleAbstract`), переиспользует `StickyInclude.getScrollport` и `EventItem` (`ResizeObserver`). |
| Dependencies & Usages | A (100) | Минимальные импорты из `vue`, `@dxtmisha/functional`, `FrameAbstract`, `StickyInclude`. |
| Modernity vs Legacy | A (100) | `view-timeline` / `animation-range` с fallback на `script`-режим, `passive: true` + `capture: true` на `scroll`. |
| Component / Class / Hook Design | A (100) | Строгий порядок членов и методов: `static is` → `protected`-поля → `constructor` → `update`/`onMounted`/`onScroll`/`onUnmounted` → `is*`/`get*`/`reset`/остальные по алфавиту. |
| Security | A (100) | Без небезопасного HTML/CSS-инъектирования; все имена CSS-переменных формируются через `naming.getStyle`. |
| Accessibility & ARIA | A (100) | Читает `scroll-margin-top`, не ломает семантику таблицы и пропускает вложенные таблицы. |
| SSR & Isomorphism | A (100) | В `update()` и `start()` присутствует `isDomRuntime()`; проверено в `Table.ssr.test.ts` (`expect(() => table.i('stickyRows').update()).not.toThrow()`). |
| Memory Safety | A (100) | `MutationObserver`, `ResizeObserver` (`EventItem`), `scroll`-слушатель, `rAF` и `watch` полностью очищаются в `onUnmounted()`. |
| Bugs & Edge Cases | A (100) | Устранён layout thrashing, кэширован `subjectOffsetTop`, предотвращена утечка старого `data-sticky-header` при подмене `headerElement`, очищаются устаревшие `top`/`shift` при смене режима без перезапуска `timeline`-анимации. |
| Unit Tests | A (100) | `TableStickyRows.test.ts` расширен с `28` до `31` теста, покрывая переходы `native → timeline`, `script → timeline` и подмену `headerElement`. |
| Project Rules | A (100) | Ноль `any`, ноль сокращений, двуязычный TSDoc на всех методах. |

## 2. Applied Immediate Fixes

1. **`TableStickyRows.ts:87-95` — `P2` (SSR Safety):** В публичный метод `update()` добавлен явный guard `!isDomRuntime() || !element?.isConnected`.
2. **`TableStickyRows.ts:119-125` — `P2` (Bug / Orphan Header):** Перед `this.restore(...)` добавлена проверка `if (this.header && this.header !== this.headerElement.value) { this.releaseHeader() }`, исключающая потерю ссылки и зависание `data-sticky-header` на старом узле при прямом вызове `update()` до срабатывания post-flush watcher.
3. **`TableStickyRows.ts:132-167, 466-496` — `P2` (Performance / Layout Thrashing & Mode Transitions):**
   - `subjectOffsetTop = this.getOffsetTop(subject)` вычисляется один раз вместо обхода `offsetParent` на каждой строке и в `holdHeader()`.
   - Чтение метрик (`getOffsetTop`, `getComputedStyle(row).scrollMarginTop`, `row.offsetHeight`) отделено от фазы записи (`dataset`, `style.setProperty`), что устраняет forced synchronous reflow на каждой строке.
   - При реальной смене режима (`native → blocked` или `script → timeline`) удаляются устаревшие inline-переменные `sticky-row-top` / `sticky-row-shift` на строках и заголовке без вызова `removeProperty` при повторном измерении в том же `timeline`-режиме (анимация не перезапускается).
   - **Тест:** `TableStickyRows.test.ts` (`31/31` ✅, включая сохранение исходного `onTestFinished` и существующего теста отсутствия `removeProperty` на повторном `update()`).

## 3. Detailed Findings & Bugs

1. ✅ **`P2` (`TableStickyRows.ts:87-95`)** — Добавлен `isDomRuntime()` в публичный метод `update()`.
2. ✅ **`P2` (`TableStickyRows.ts:119-125`)** — Исключена утечка `data-sticky-header` при подмене `headerElement` до post-flush watcher.
3. ✅ **`P2` (`TableStickyRows.ts:132-167, 466-496`)** — Устранён layout thrashing, кэширован `subjectOffsetTop`, очищаются устаревшие переменные `top`/`shift` при смене режимов.
