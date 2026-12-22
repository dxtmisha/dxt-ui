# Код-ревью: `FieldSize.ts`

- **Файл:** [FieldSize.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/FieldSize.ts)
- **Изменён после записи в `ai-review.md` (`1b4653ddc`):** да, коммит `6915ca5ee` (RTL-расчёт `inline-start`/`inline-end`).
- **Тесты:** [FieldSize.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/__tests__/FieldSize.test.ts) — `10/10` passed.

## 1. Executive Summary & Quality Score

- **Оценка:** **98 / 100 (A)**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое разделение `isRtl()`, `getStartOffset()`, `make()` поверх `FrameAbstract` |
| Dependencies & Usages | A | Используются только `vue`, `@dxtmisha/functional` (`EventItem`, `isDomRuntime`, `DesignName`), `FrameAbstract` |
| Modernity vs Legacy | A | Нативный `getComputedStyle(...).direction`, `EventItem` с очисткой |
| Component / Class / Hook Design | A | Соблюдён порядок методов (`isRtl` → `get*` → `make`), корректный `override` хуков жизненного цикла |
| Security | N/A | Пользовательский ввод/HTML не интерполируется |
| Accessibility & ARIA | N/A | Управляет только CSS-переменными отступов |
| SSR & Isomorphism | A | Вызовы `window` и `getComputedStyle` защищены `isDomRuntime()` |
| Memory Safety | A | `stopAll()` и `stopFrame()` вызываются в `onUnmounted()` и при повторном `onMounted()` |
| Bugs & Edge Cases | A- | Безопасный fallback для `offsetParent`/`parentElement`; см. P3 по повторному замеру при смене `dir` |
| Unit Tests | A | `10/10`, включая RTL, лимит рекурсии, SSR и очистку подписок |
| Project Rules | A | Без `any`, сокращений и алиасов; полный двуязычный JSDoc |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (`FieldSize.ts:48-64`) — нет наблюдателя динамического `dir` для асимметричных слотов:** `onMounted` подписывается только на `watch(this.element)` и `window.resize`. Для симметричного и отзеркаленного флексбокса (например, `icon` слева + `×` справа) сохранённые логические `inline-start`/`inline-end` остаются точными и при динамическом переключении `dir` без перерендера; повторный `update()` может понадобиться только если ширина меняется именно из-за `dir` или шрифтов.
- **`P3` (`FieldSize.ts:103-112`) — цикл повторов `UPDATE_LIMIT` (128 rAF) при отсутствующем `elementSpace`:** pre-existing поведение (закреплено в `FieldSize.test.ts:117-146`); безвредно сбрасывается в `onUnmounted()`, но при отсутствии `__body__scoreboard__space` в скрытом DOM тратит до 128 кадров.
