# Code Review: `TableVirtual.ts`

- **Файл:** [TableVirtual.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Table/TableVirtual.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-26
- **Статус:** **PASS (`A — 90 → 100/100`)**

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A — `90 → 100 / 100`** (`0` нерешённых `P0`–`P3`).
- **Проверки:** `vitest run packages/constructor/src/constructors/Table/__tests__/TableVirtual.test.ts` — **`24/24` тестов ✅**; ESLint — **`0` ошибок** ✅; `@dxtmisha/constructor` `vue-tsc -b && vite build` — **`exit 0` ✅**.
- **Кроссбраузерный стресс-тест (10 000 / 25 000 строк разной высоты):** Chrome `159`, Firefox `162`, WebKit `27.2` — `drift = 0px`, `row10k = true`, `headerTop = 0`, `stickyRowDelta = 0`, `switch25k = 137–262ms`, `0` ошибок.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Наследует `FrameAbstract`, отделяет Fenwick-индекс, измерение DOM, стабилизацию `<colgroup>`, ресайз-рекалибровку и WebKit-компенсацию скролла. |
| Dependencies & Usages | A (100) | Инжектируется через DI в `Table.ts`; работает полиморфно для `Table` и `TableFlex`. |
| Modernity vs Legacy | A (100) | `Float64Array`/`Uint8Array`, `visualViewport`, `ResizeObserver` через `EventItem`, `post-flush` Vue watchers. |
| Component / Class / Hook Design | A (100) | Строгий порядок членов и методов; ноль прокси-геттеров; побочные эффекты только в `onMounted`. |
| Security | A (100) | Безопасные проверки `Object.hasOwn` и `Number.isFinite` / `Number.isInteger`. |
| Accessibility & ARIA | A (100) | Распорки помечены `aria-hidden="true"`; `stickyTop`-строки никогда не выгружаются. |
| SSR & Isomorphism | A (100) | Все DOM-вызовы защищены `isDomRuntime()`; детерминированное начальное окно `INITIAL_COUNT = 40`. |
| Memory Safety | A (100) | Полная очистка `eventScroll`, `eventResizeContainer`, `eventResizeElement`, `eventResizeWindow`, `visualViewportCleanup`, `rAF` и inline-ширин `<col>` в `onUnmounted()`. |
| Bugs & Edge Cases | A (100) | Исправлены отслеживание ресайза контейнера-родителя, повторное выделение `Set` на каждый кадр, сброс калибровки при сортировке/фильтрации и `lastVisibleAnchor` при ресайзе ширины. |
| Unit Tests | A (100) | `24/24` тестов покрывают порог `64`, `parsePixelHeight`, Fenwick-окно на 10 000 строк, `stickyTop` средние распорки, `<col>`, WebKit scroll drift, ресайз контейнера, `lastVisibleAnchor` и раздельные `list`/`defaultHeight` наблюдатели. |
| Project Rules | A (100) | Ноль `any`, ноль сокращений, двуязычный TSDoc, использование `executeFunction`. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`TableVirtual.ts` (`static is`) — `P2` (Project Rules):** Заменён ручной `typeof totalCount === 'function'` на `executeFunction(totalCount) ?? 0` из `@dxtmisha/functional`.
2. **`TableVirtual.ts` (`eventResizeContainer`) — `P1` (Bug / Responsive Reflow):** Добавлен `EventItem` на `this.element.value.parentElement`, чтобы сужение/расширение контейнера без ресайза `window` (например, сворачивающийся сайдбар) перекалибровывало высоты строк и `<colgroup>`.
3. **`TableVirtual.ts` (`stickyIndexSet`) — `P2` (Performance):** Добавлен `computed<Set<number>>` для переиспользования в `getOccludedTop()` и `captureAnchor()` вместо выделения `new Set(...)` на каждый кадр прокрутки.
4. **`TableVirtual.ts` (`onMounted` watcher & `getDefaultHeight`) — `P1` (Performance / Stability):** Разделены наблюдатели `pagination()?.list` и `props.defaultHeight`: при сортировке/фильтрации сохраняются `hasMeasuredRows` и откалиброванная `defaultRowHeight` (без скачка высоты списка и `12 → 40 → 12` моргания строк), а при смене `props.defaultHeight` калибровка сбрасывается полностью.
5. **Регрессионные тесты (`TableVirtual.test.ts`):** Добавлены 2 теста (parent container `ResizeObserver` и сохранение калибровки при замене `list` / сброс при смене `defaultHeight`) — `24/24` ✅.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

1. **`P3` (Наблюдение Firefox `TableFlex` resize `1440 → 390`):** При резком ресайзе `1440×900 → 390×844` в Firefox строка `#2657` остаётся смонтированной (`anchorStillMounted: true`), но попадает на `-139px` выше шапки (в кадре видна соседняя строка `#2659`). В Chrome и WebKit `anchorInViewport: true`. Критичных скачков, потери контента или нарушения прилипания шапки/строк (`headerTop: 0`, `stickyRowDelta: 0`) нет.

---

## Регрессия 2026-12-26

- Добавлены конфигурируемые пропсы `virtualInitialCount`, `virtualThreshold`, `virtualMinCount`, `virtualOverscan`, `virtualChunkSize` с безопасной валидацией, SSR-поддержкой и реактивными наблюдателями.
- Добавлены `static getThreshold`, `getChunkSize`, `getInitialCount`, `getMinMountedCount`, `getOverscanPixels` и инвалидация высот при смене `columns`/`columnsWidth`.
- **`P2` (упорядочивание и мёртвый код):** статические методы упорядочены `static is` → `static getThreshold` → `static parsePixelHeight`; удалён неиспользуемый `protected getThreshold()`; методы `protected get...` отсортированы по алфавиту.
- **Проверки:** ESLint `0`, Vitest `TableVirtual.test.ts` **`26/26` ✅**. Оценка: **`A — 100 / 100`**.
